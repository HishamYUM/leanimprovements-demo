import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_create_note(client: AsyncClient):
    response = await client.post(
        "/api/v1/notes/",
        json={"title": "Test Note", "content": "This is a test note content."}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test Note"
    assert "id" in data

@pytest.mark.asyncio
async def test_read_notes(client: AsyncClient):
    # Create a note first
    await client.post(
        "/api/v1/notes/",
        json={"title": "Note 1", "content": "Content 1"}
    )
    await client.post(
        "/api/v1/notes/",
        json={"title": "Note 2", "content": "Content 2"}
    )

    response = await client.get("/api/v1/notes/")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2

@pytest.mark.asyncio
async def test_read_note_detail(client: AsyncClient):
    create_res = await client.post(
        "/api/v1/notes/",
        json={"title": "Detail Note", "content": "Detail Content"}
    )
    note_id = create_res.json()["id"]

    response = await client.get(f"/api/v1/notes/{note_id}")
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Detail Note"

@pytest.mark.asyncio
async def test_summarize_note(client: AsyncClient):
    create_res = await client.post(
        "/api/v1/notes/",
        json={"title": "To Summarize", "content": "Long content needing summary."}
    )
    note_id = create_res.json()["id"]

    # Mock LLM is used, so it should return a summary
    response = await client.post(f"/api/v1/notes/{note_id}/summarize")
    assert response.status_code == 200
    data = response.json()
    assert "summary" in data
    assert "[AI Summary]" in data["summary"]

@pytest.mark.asyncio
async def test_read_nonexistent_note(client: AsyncClient):
    import uuid
    random_id = uuid.uuid4()
    response = await client.get(f"/api/v1/notes/{random_id}")
    assert response.status_code == 404
