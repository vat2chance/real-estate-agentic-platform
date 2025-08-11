# Architecture (Mermaid)
```mermaid
flowchart LR
  UI[Next.js Web] -- REST/WebSocket --> API[FastAPI App Server]
  API -- Mongo --> MDB[(MongoDB)]
  API -- Bolt --> NEO[(Neo4j)]
  API -- Cache --> REDIS[(Redis)]
  API -- TTS --> ElevenLabs[(TTS)]
  API -- LLM --> Provider[(LLM API)]
```
