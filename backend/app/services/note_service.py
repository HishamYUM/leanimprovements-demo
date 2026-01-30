from typing import Sequence, Optional
from uuid import UUID
from app.repositories.note_repository import NoteRepository
from app.clients.llm import LLMClient
from app.schemas.note import NoteCreate, NoteUpdate
from app.models.note import Note

class NoteService:
    def __init__(self, note_repo: NoteRepository, llm_client: LLMClient):
        self.note_repo = note_repo
        self.llm_client = llm_client

    async def get_notes(self, skip: int = 0, limit: int = 10) -> Sequence[Note]:
        return await self.note_repo.get_all(skip, limit)

    async def get_note(self, note_id: UUID) -> Optional[Note]:
        return await self.note_repo.get(note_id)

    async def create_note(self, note_in: NoteCreate) -> Note:
        note_data = note_in.model_dump()
        note = Note(**note_data)
        return await self.note_repo.create(note)

    async def summarize_note(self, note_id: UUID) -> Optional[Note]:
        note = await self.note_repo.get(note_id)
        if not note:
            return None
        
        summary = await self.llm_client.summarize(note.content)
        note.summary = summary
        return await self.note_repo.update(note)
