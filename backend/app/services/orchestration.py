from core.config import settings
from llm.groq import client as groq_client
import json
from prompts.orchestration_prompt import orchestration_prompt
from services.content_generation import generate_content
from services.image_generation import image_generation
from utils.validator import validate_content, validate_image
from core.logger import get_logger

logger = get_logger("orchestrator")

def orchestrate(prompt: str):
    """
    Orchestrates the user request by determining the intent and calling the appropriate service.
    """
    logger.info(f"Received prompt: {prompt}")
    
    # 1. Intent Detection
    try:
        chat_completion = groq_client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": orchestration_prompt,
                },
                {
                    "role": "user",
                    "content": prompt,
                }
            ],
            model=settings.GROQ_MODEL, 
        )
        
        intent_response = chat_completion.choices[0].message.content
        logger.info(f"Intent detected: {intent_response}")

        # Parse JSON intent
        try:
            # Clean up potential markdown code blocks
            clean_intent = intent_response.strip()
            if clean_intent.startswith("```"):
                clean_intent = clean_intent.split("\n", 1)[1]
                if clean_intent.endswith("```"):
                    clean_intent = clean_intent.rsplit("\n", 1)[0]
            
            intent_data = json.loads(clean_intent)
            intent = intent_data.get("intent", "").lower()
            reasoning = intent_data.get("reasoning", "")
            logger.info(f"Parsed intent: {intent}, Reasoning: {reasoning}")
            
        except json.JSONDecodeError:
            logger.error(f"Failed to parse intent JSON: {intent_response}")
            # Fallback to string matching or return error
            intent = "unknown"
            if "both" in intent_response.lower(): intent = "both"
            elif "image" in intent_response.lower(): intent = "image_generation"
            elif "content" in intent_response.lower(): intent = "generate_content"

        response = {}

        # 2. Routing based on Intent
        if intent == "both":
            logger.info("Routing to BOTH Content and Image Generation services")
            
            raw_content = generate_content(prompt)
            validated_content = validate_content(raw_content)
            
            raw_image = image_generation(prompt)
            validated_image = validate_image(raw_image)
            
            response["content"] = validated_content
            response["image"] = validated_image
            
        elif intent == "generate_content":
            logger.info("Routing to Content Generation service")
            
            raw_content = generate_content(prompt)
            validated_content = validate_content(raw_content)
            
            response["content"] = validated_content

        elif intent == "image_generation":
            logger.info("Routing to Image Generation service")
            
            raw_image = image_generation(prompt)
            validated_image = validate_image(raw_image)
            
            response["image"] = validated_image
        
        else:
            logger.warning(f"Could not determine intent from response: {intent_response}")
            response["error"] = "Could not determine intent."
            response["raw_intent"] = intent_response

        return response

    except Exception as e:
        logger.error(f"Error during orchestration: {str(e)}", exc_info=True)
        return {"error": str(e)}
