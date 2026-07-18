# MedVision AI (MedLens / SahiDawa) 🔍💊

MedVision AI is a premium, state-of-the-art **medicine verification and healthcare assistant platform** designed to combat counterfeit pharmaceuticals. By analyzing physical container profiles and labels using computer vision and cross-referencing registries, MedVision AI helps users ensure their medication is authentic, safe, and correctly dosed.

---

## 📺 Project Demo Video & Screenshots

### 5-Minute Workflow Walkthrough
> [!TIP]
> To view the walkthrough video locally, play the recording located at:
> `docs/assets/workflow_demo.mp4` (or upload your demo to this path).

---

### App Interface Gallery

| Landing Page | Dashboard |
|---|---|
| ![Landing Page](docs/assets/screens/landingpage.png) | ![Dashboard](docs/assets/screens/dashboard.png) |

| Live Pack Scanner | AI Dosage & Verification Report |
|---|---|
| ![OCR Scanner](docs/assets/screens/scanning%20screen.png) | ![AI Dosage Report](docs/assets/screens/dosage_report.png) |

---

## ✨ Key Features

1. **Live Pack OCR Scanner & Barcode Verifier**
   - Live camera stream or file upload to scan medicine packaging.
   - Detects EAN-13/EAN-8 barcodes via OpenCV and matches against a central medicine registry.
   - Computes edge density, Laplacian variance (blur check), and red-channel ratio to verify CDSCO safety indicators.

2. **AI-Reasoned Dosage Guidelines (Gemini 3.5 Flash)**
   - Queries Google's Gemini models dynamically to calculate typical adult dosages, pediatric precautions, food guidelines, and maximum safety limits.
   - Graceful offline fallback database if no API key is present.

3. **Multilingual AI Clinical Triage Assistant**
   - Smart chat assistant wired to Gemini 3.5 Flash for symptom triage and safety consulting.
   - Supports **English, Hindi, Tamil, and Telugu** natively.
   - Safety-first disclaimers integrated to warn users to consult doctors for critical cases.

4. **CDSCO Alerts & Recall Feed**
   - Displays real-time quality and safety recalls issued by the Central Drugs Standard Control Organisation.

5. **Historical Logs**
   - Tracks all scans locally using Zustand and localStorage for persistent offline availability.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS & Premium Glassmorphic UI Components
- **State Management**: Zustand
- **Icons**: Lucide React
- **Animations**: Framer Motion

### Backend (ML & AI Microservice)
- **Framework**: FastAPI (Python 3.13)
- **Computer Vision**: OpenCV (`cv2`)
- **AI Models**: Gemini 3.5 Flash (via REST API)
- **Server**: Uvicorn with Auto-reload

---

## 📐 System Architecture

```mermaid
graph TB
    subgraph Frontend["Next.js 16 Frontend (port 3000)"]
        LP[Landing Page]
        DB[Dashboard]
        SC[Scanner - Camera / File]
        SR[Scan Result Report]
        HI[History Log]
        AL[CDSCO Alerts]
        AS[AI Triage Assistant]
    end

    subgraph Backend["FastAPI ML Backend (port 8000)"]
        VP["/verify-packaging"]
        AC["/assistant/chat"]
        GD["query_gemini_dosage()"]
        GA["query_gemini_assistant()"]
    end

    SC -->|"Upload Pack Image"| VP
    VP -->|"OpenCV Label Analysis"| VP
    VP -->|"EAN Barcode Matching"| VP
    VP -->|"Gemini Dosage Query"| GD
    AS -->|"Symptom Query"| AC
    AC -->|"Gemini Chat Agent"| GA
    SR -->|"Renders safety status & dosage"| SR
```

---

## 🚀 Getting Started

### 1. Clone & Set Up ML Backend

Navigate to the `apps/ml` directory, configure the environment, and run the service:

```bash
cd apps/ml

# Create python virtual environment (optional)
python -m venv venv
venv\Scripts\activate

# Install dependencies
pip install fastapi uvicorn opencv-python numpy python-dotenv

# Configure Gemini API Key
# Create a .env file:
echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env

# Run FastAPI Server
python -m uvicorn main:app --port 8000 --reload
```

The backend API documentation is available at `http://localhost:8000/docs`.

### 2. Set Up Frontend Web Application

Navigate to the root directory, install dependencies, and launch the dev server:

```bash
# Return to root directory
cd ../..

# Install packages
npm install

# Run Dev Server
npm run dev
```

Open `http://localhost:3000` on your browser to view the application.

---

## 🧪 Running Smoke Tests

An automated smoke test script is provided to verify that both Next.js frontend pages and FastAPI endpoint systems are up:

```bash
python apps/ml/smoke_test.py
```
