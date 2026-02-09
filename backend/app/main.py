from fastapi import FastAPI, APIRouter
from api.v1 import v1_router
from fastapi.middleware.cors import CORSMiddleware
from services.orchestration import orchestrate

## Implement the cors and routes to V1 

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(v1_router, prefix="/v1")

from fastapi.staticfiles import StaticFiles
import os

# Ensure static directory exists
os.makedirs("static", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.post("/")
def generate(prompt: str):
    return orchestrate(prompt)  



if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="localhost", port=8000)


