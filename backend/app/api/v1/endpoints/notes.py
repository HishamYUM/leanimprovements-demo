from typing import List, Any
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.note import Note, NoteCreate, NoteSummaryResponse
from app.repositories.note_repository import NoteRepository
from app.services.note_service import NoteService
from app.clients.llm import get_llm_client, LLMClient

router = APIRouter()

def get_note_service(
    db: AsyncSession = Depends(get_db),
    llm_client: LLMClient = Depends(get_llm_client)
) -> NoteService:
    repo = NoteRepository(db)
    return NoteService(repo, llm_client)

@router.get("/", response_model=List[Note])
async def read_notes(
    skip: int = 0,
    limit: int = 10,
    service: NoteService = Depends(get_note_service)
) -> Any:
    return await service.get_notes(skip=skip, limit=limit)

@router.post("/", response_model=Note)
async def create_note(
    note_in: NoteCreate,
    service: NoteService = Depends(get_note_service)
) -> Any:
    return await service.create_note(note_in)

@router.get("/{note_id}", response_model=Note)
async def read_note(
    note_id: UUID,
    service: NoteService = Depends(get_note_service)
) -> Any:
    note = await service.get_note(note_id)
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    return note

@router.post("/{note_id}/summarize", response_model=NoteSummaryResponse)
async def summarize_note(
    note_id: UUID,
    service: NoteService = Depends(get_note_service)
) -> Any:
    note = await service.summarize_note(note_id)
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    # If summary is somehow None (it shouldn't be based on service logic), handle it
    if not note.summary:
         raise HTTPException(status_code=500, detail="Summarization failed")
    
    return NoteSummaryResponse(summary=note.summary)
