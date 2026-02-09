from core.config import settings
from huggingface_hub import InferenceClient
import uuid
import os

def image_generation(prompt: str) -> str:
    """
    Generates an image using the Hugging Face InferenceClient with fal-ai provider.
    Saves the image locally and returns the file path.
    """
    client = InferenceClient(
        provider="nscale",
        api_key=settings.HUGGINGFACE_API_KEY,
    )

    try:
        # text_to_image returns a PIL Image
        image = client.text_to_image(
            prompt,
            model="black-forest-labs/FLUX.1-schnell",
        )
        
        output_dir = "static/generated_images"
        os.makedirs(output_dir, exist_ok=True)
        
        filename = f"{uuid.uuid4()}.png"
        file_path = os.path.join(output_dir, filename)
        
        image.save(file_path)
            
        print(f"Image saved to {file_path}")
        return file_path
        
    except Exception as e:
        error_msg = f"Image generation failed: {str(e)}"
        print(error_msg)
        return error_msg
