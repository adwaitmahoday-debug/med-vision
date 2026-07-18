# MedLens System Architecture

## Overview

MedLens is an AI-powered healthcare assistant platform designed for medicine verification, voice-based symptom analysis, and fake medicine detection.

The system follows a modular architecture:

- Next.js Progressive Web App (Frontend)
- Node.js Express API Gateway
- Supabase PostgreSQL Database
- Redis Cache Layer
- Python FastAPI AI Services
- External AI Models and Government Data Sources


---

# High Level Architecture


```mermaid
flowchart TD

    A[Rural Citizen / Patient]

    A -->|Scan Barcode / Voice Input| B[Next.js PWA Client]

    B -->|API Request| C[Node.js Express API]

    C <-->|Verify Medicine Data| D[(Supabase PostgreSQL)]

    C <-->|Cache Frequently Used Data| E[(Redis Cache)]

    B -->|Image / Audio Upload| F[Python FastAPI AI Service]

    F -->|Voice Processing| G[Whisper ASR]

    F -->|Image Analysis| H[OpenCV + TensorFlow Lite]

    F -->|Medical Triage| I[Sarvam AI + LangChain]

    I --> C

    J[LangChain CDSCO Data Poller]

    J -->|Fetch Medicine Recalls| K[CDSCO Portal]

    J -->|Update Safety Alerts| D