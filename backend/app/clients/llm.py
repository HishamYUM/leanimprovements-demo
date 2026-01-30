from abc import ABC, abstractmethod
import asyncio

class LLMClient(ABC):
    @abstractmethod
    async def summarize(self, text: str) -> str:
        """Generate a summary for the given text."""
        pass

class MockLLMClient(LLMClient):
    async def summarize(self, text: str) -> str:
        await asyncio.sleep(1)
        summary = text.split('.')[0] if '.' in text else text[:50]
        return f"[AI Summary]: {summary}..."

class OpenAILLMClient(LLMClient):
    def __init__(self, api_key: str):
        self.api_key = api_key
        # In a real app, initialize OpenAI client here

    async def summarize(self, text: str) -> str:
        return "Real AI summary not implemented yet, but structure is ready."

def get_llm_client() -> LLMClient:
    return MockLLMClient()
