# Agent Router (Mermaid)
```mermaid
flowchart TD
  A[Intake] -->|classify| R{Router}
  R --> S[Search Agent]
  R --> F[Finance Agent]
  R --> C[Comms Agent]
  S --> M[Merge]
  F --> M
  C --> M
  M --> O[Summary + Memory Update]
```
