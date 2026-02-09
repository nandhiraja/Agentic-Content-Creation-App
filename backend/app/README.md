# Agentic Content Creation App - Backend

A simple FastAPI backend that orchestrates content and image generation using LLMs and AI models.

## Prerequisites
- Python 3.12+
- Groq API Key
- Hugging Face API Key (for image generation)

## Setup

1.  **Clone the repository** and navigate to `backend/app`.
2.  **Create a virtual environment**:
    ```bash
    python -m venv .venv
    # Windows
    .venv\Scripts\activate
    # Mac/Linux
    source .venv/bin/activate
    ```
3.  **Install dependencies**:
    ```bash
    pip install fastapi uvicorn requests groq pydantic-settings huggingface-hub pillow
    ```

4.  **Configure Environment**:
    Create a `.env` file in `backend/app` with the following:
    ```env
    GROQ_API_KEY=your_groq_api_key
    HUGGINGFACE_API_KEY=your_hf_api_key
    # Optional: Customize models if needed (defaults are set in core/config.py)
    ```

## Running the Application

Start the development server:
```bash
uvicorn main:app --reload
```
The server will start at `http://localhost:8000`.

## API Usage

### Generate Content/Image
**Endpoint**: `POST /v1/generate`

**Body**:
```json
{
  "prompt": "Write a story about a robot and generate an image of it."
}
```

**Response**:
```json
{
  "content": "Once upon a time...",
  "image": "static/generated_images/uuid.png"
}
```

## Logging
- Console output shows real-time activity.
- detailed logs are saved to `app.log`.
