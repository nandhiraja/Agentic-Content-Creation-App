import sys
print("Starting test script...", flush=True)
from services.orchestration import orchestrate
import logging

# Configure root logger to output to console so we can see what's happening
logging.basicConfig(level=logging.INFO)

def test_gen_content():
    print("\n--- Testing Content Generation ---")
    response = orchestrate("Write a short poem about coding.")
    print("Response:", response)

def test_gen_image():
    print("\n--- Testing Image Generation ---")
    # This might fail if the API key is not valid or network is down, but we want to see the intent routing
    response = orchestrate("Generate an image of a futuristic city.")
    print("Response:", response)

def test_both():
    print("\n--- Testing Both ---")
    response = orchestrate("Write a story about a dragon and generate an image of it.")
    print("Response:", response)

if __name__ == "__main__":
    test_gen_content()
    test_gen_image() 
    test_both() 
