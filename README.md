# Agentic Content Creation App

This project is an AI-powered content creation tool that generates both text content and images based on user prompts. It features a modern, chat-like interface with theme support and history persistence.


<img width="1915" height="977" alt="Image" src="https://github.com/user-attachments/assets/89b397d2-db4d-4072-aea3-479b3ba26e70" />

---

<img width="1914" height="976" alt="Image" src="https://github.com/user-attachments/assets/c93f0732-018f-44cc-8930-7b9e286fe08e" />

 ---
<img width="822" height="974" alt="Image" src="https://github.com/user-attachments/assets/9e027da4-c351-4129-82ee-83fb9016b34d" />


## Project Structure

- **frontend/**: React + Vite application for the user interface.
- **backend/**: Python FastAPI application for orchestrating AI services.

## Tech Stack

### Frontend
- **React**: UI Library
- **Vite**: Build Tool
- **Tailwind CSS** (via standard CSS variables for theming)
- **Lucide React**: Icons
- **React Markdown**: Content rendering

### Backend
- **FastAPI**: Web Framework
- **Groq API**: Text Content Generation (Llama 3)
- **Hugging Face API**: Image Generation (Flux Schnell)
- **Uvicorn**: ASGI Server

## Features
- **Chat Interface**: Conversational UI with history.
- **Dual Output**: Generates text and images in parallel.
- **Themes**: Light, Dark, and Nebula (Cyberpunk) modes.
- **Persistence**: Saves chat history across sessions.
- **Export**: Copy text and download generated images.

## Setup Instructions

### Prerequisites
- Node.js & npm
- Python 3.8+
- API Keys for Groq and Hugging Face

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Create a virtual environment:
```bash
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Configure Environment Variables:
Create a `.env` file in the `backend` directory with your keys:
```env
GROQ_API_KEY=your_groq_api_key
HUGGINGFACE_API_KEY=your_huggingface_api_key
```

Run the server:
```bash
python app/main.py
```
The backend will start at `http://localhost:8000`.

### 2. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```
The frontend will start at `http://localhost:5173`.

## Usage
1. Open the frontend URL in your browser.
2. Enter a prompt (e.g., "Create a blog post about AI agents and an image of a futuristic robot").
3. View the generated content and image side-by-side.
4. Switch themes or copy/download content as needed.

