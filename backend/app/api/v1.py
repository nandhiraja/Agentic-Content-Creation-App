from fastapi import APIRouter
from services.orchestration import orchestrate

v1_router = APIRouter()

@v1_router.get("/")
def health_check():
    return {"status": "ok","message":"Agentic AI App is running","version":"1.0.0","author":"NandhiRaja"}

@v1_router.post("/generate")
def generate(prompt: str):
    return orchestrate(prompt)  