from abc import ABC, abstractmethod
import asyncio

class LLMClient(ABC):
    @abstractmethod
    async def summarize(self, text: str) -> str:
        """Generate a summary for the given text."""
        pass

class MockLLMClient(LLMClient):
    async def summarize(self, text: str) -> str:
        # Simulate network latency
        await asyncio.sleep(1)
        # Simple mock logic: take first sentence or first 50 chars
        summary = text.split('.')[0] if '.' in text else text[:50]
        return f"[AI Summary]: {summary}..."

class OpenAILLMClient(LLMClient):
    def __init__(self, api_key: str):
        self.api_key = api_key
        # In a real app, initialize OpenAI client here

    async def summarize(self, text: str) -> str:
        # Placeholder for real implementation if needed
        # client = AsyncOpenAI(api_key=self.api_key)
        # response = await client.chat.completions.create(...)
        return "Real AI summary not implemented yet, but structure is ready."

def get_llm_client() -> LLMClient:
    # Factory function to choose implementation
    # can check settings.OPENAI_API_KEY to switch
    return MockLLMClient()
