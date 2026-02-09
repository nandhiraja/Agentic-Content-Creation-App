from core.config import settings
from llm.groq import client
from prompts.validator_prompt import validator_prompt
from services.content_generation import generate_content
from services.image_generation import image_generation

def validate_content(content: str) -> str:
    chat_completion = client.chat.completions.create(
        messages=[
            {
                "role": "system",
                "content": validator_prompt
            },
            {
                "role": "user",
                "content": content,
            }
        ],
        model=settings.GROQ_MODEL,
    )
    response = chat_completion.choices[0].message.content
    if "valid" in response.lower():
        return content
    else:
        feedback = response
        return generate_content(content+ "Rewrite the content based on the feedback : "+ feedback)

def validate_image(image_description: str) -> str:
    """
    Bypasses image validation as requested.
    Returns the image path/description as-is.
    """
    return image_description

