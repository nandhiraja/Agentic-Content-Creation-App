from core.config import settings
from llm.groq import client
from prompts.content_generation_prompt import content_generation_prompt

def generate_content(prompt: str) -> str:
    chat_completion = client.chat.completions.create(
        messages=[
            {
                "role": "system",
                "content": content_generation_prompt
            },
            {
                "role": "user",
                "content": prompt,
            }
        ],
        model=settings.GROQ_MODEL,
    )
    return chat_completion.choices[0].message.content
