from fastapi import FastAPI
from pydantic import BaseModel
import os

app = FastAPI(title="Agentic SaaS App Server", version="0.1.0")

class SearchQuery(BaseModel):
    beds: int | None = None
    max_price: int | None = None
    zipcode: str | None = None

@app.get("/health")
def health():
    return {"ok": True}

@app.get("/search")
def search(beds: int | None = None, max_price: int | None = None, zipcode: str | None = None):
    sample = [
        {"id": "prop_1", "title": "Modern 3BR in 11211", "price": 695000, "beds": 3, "zipcode": "11211" },
        {"id": "prop_2", "title": "Cozy 2BR near park", "price": 520000, "beds": 2, "zipcode": "11222" }
    ]
    results = [p for p in sample if (beds is None or p["beds"] >= beds) and (max_price is None or p["price"] <= max_price) and (zipcode is None or p["zipcode"] == zipcode)]
    return results

class TTSRequest(BaseModel):
    text: str

@app.post("/voice/speak")
def voice_speak(req: TTSRequest):
    if not os.getenv("ELEVENLABS_API_KEY"):
        return {"audio_url": "/mock/audio/welcome.mp3", "provider": "mock"}
    # Real integration would stream or return a presigned URL
    return {"audio_url": "/api/elevenlabs/stream", "provider": "elevenlabs"}
