from fastapi import FastAPI, Form, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import time
import asyncio

app = FastAPI(title="Cyber Brutalist Showcase API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Cyber Brutalist Backend is running."}

@app.post("/api/mock-submit")
async def mock_submit(username: str = Form(...), message: str = Form(...)):
    """
    Mock endpoint to demonstrate form submission with a simulated delay.
    """
    await asyncio.sleep(1.5) # Simulate processing time
    return {
        "status": "success",
        "data": {
            "username": username,
            "message": message,
            "received_at": time.time()
        }
    }
