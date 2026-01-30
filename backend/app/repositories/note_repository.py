from typing import Sequence, Optional
from uuid import UUID
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.note import Note

class NoteRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, note: Note) -> Note:
        self.db.add(note)
        await self.db.commit()
        await self.db.refresh(note)
        return note

    async def get(self, note_id: UUID) -> Optional[Note]:
        result = await self.db.execute(select(Note).where(Note.id == note_id))
        return result.scalar_one_or_none()

    async def get_all(self, skip: int = 0, limit: int = 10) -> Sequence[Note]:
        result = await self.db.execute(select(Note).offset(skip).limit(limit))
        return result.scalars().all()

    async def update(self, note: Note) -> Note:
        await self.db.commit()
        await self.db.refresh(note)
        return note
