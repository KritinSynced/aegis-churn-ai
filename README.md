# 🛡️ Aegis Churn AI Suite

👉 **[Live Demo: https://aegis-churn-ai.vercel.app](https://aegis-churn-ai.vercel.app/)**

An enterprise-grade Customer Churn Prediction and Retention Strategic ROI sandboxing application. Built with a high-performance **Python FastAPI Machine Learning Backend** and a beautiful, modern **React + TypeScript + Vanilla CSS Frontend** featuring a premium Stripe/Linear-style HSL design system.

Aegis uses a real **Scikit-Learn Random Forest Classifier** trained on synthetic customer logs to predict individual churn probabilities, analyze billing databases in bulk, and simulate the exact financial return (ROI) of company-wide retention campaigns.

---

## 🎨 Design System & Aesthetic Overview

* **Space Navy Premium Aesthetic**: Sleek space navy dark mode (`#030712`) with glassmorphic cards (`#0B0F19`) and indigo/cyan glowing highlights.
* **100% Legible Light Mode**: Zero contrast bugs, beautifully tuned borders (`#E2E8F0`), charcoal text (`#0F172A`), and dark steel descriptors.
* **Theme-Aware HSL Engine**: Native HSL variables guarantee instant, smooth transitions with perfect text contrast in both modes.

---

## 🛡️ Core Features

* **Enterprise Command Center Dashboard**: Real-time aggregate KPIs (Average Churn Rate, MRR Exposure, and Database Health Index) featuring animated, glowing SVG sparklines.
* **Single Customer Churn Profiler**: An interactive form utilizing a simulated multi-step pipeline (One-Hot categorical encoding, StandardScaler scaling) to output a dynamic radial SVG risk gauge, contributory risk drivers (amplifiers vs. stability anchors), and targeted retention playbooks.
* **Batch CSV Analyzer**: Drag-and-drop landing pad to score thousands of customer accounts concurrently. Includes search, risk level filtering, contract isolation, and outreach assignment triggers.
* **Playbook ROI Strategy Simulator**: An interactive "What-If" playbook planner. Adjust company-wide retention policies (e.g. tech support upgrades, contracts discount transitions, CS outreach hours) and watch aggregate risk, MRR saved, campaign implementation costs, and net ROI adjust dynamically in real-time.
* **Active CRM Database Grid**: Dedicated list views of active customer nodes and subscription properties featuring demographic indicators and tags.
* **Zero-Barrier Offline Fallback**: Automatically redirects to a high-fidelity client-side mathematical scoring engine in the browser if the FastAPI server is loading or offline, keeping the visuals 100% interactive.

---

## 🛠️ Technology Stack

### Backend
* **FastAPI** & **Uvicorn** (Asynchronous, high-performance API server)
* **Scikit-Learn** (Random Forest Classifier pipeline model)
* **Pandas** & **NumPy** (Data cleaning and batch transformations)
* **Joblib** (ML Pipeline serialization)

### Frontend
* **React 18** & **TypeScript** (Component architecture and strict type safety)
* **Vite** (Next-generation lightning-fast build tool)
* **Vanilla CSS** (Frosted glassmorphism, responsive grids, HSL variables, and keyframe animations)
* **Lucide React** (Premium, lightweight icons)

---

## 📂 Project Structure

```
customer-churn-predictor/
├── backend/                         # Python FastAPI Backend
│   ├── main.py                     # API controller (inference, batch scoring, ROI simulation)
│   ├── train_model.py              # ML training script (generates data, scales features, serializes pipeline)
│   ├── requirements.txt            # Python backend dependencies
│   ├── Dockerfile                  # Production container recipe
│   └── model/                      # Serialized model directory
│       └── churn_model.joblib      # Trained Random Forest classifier binary
│
├── frontend/                        # React + TypeScript Frontend
│   ├── package.json                 # Frontend build dependencies
│   ├── tsconfig.json                # TypeScript compilation config
│   ├── vite.config.ts               # Vite configuration (development proxy)
│   ├── index.html                   # Entry page (Plus Jakarta Sans typography)
│   └── src/
│       ├── main.tsx                 # React mounting entry point
│       ├── App.tsx                  # Core state orchestrator and API connector
│       ├── index.css                # Global CSS stylesheet & HSL variables
│       ├── components/              # Modular UI components
│       │   ├── Sidebar.tsx          # Navigation sidebar with ping monitor
│       │   ├── MetricsGrid.tsx      # Aggregate KPI tiles with SVG sparklines
│       │   ├── PredictorForm.tsx    # Individual customer form & radial gauge
│       │   ├── BatchPredictor.tsx   # Bulk CSV upload & filtered data grid
│       │   ├── AnalyticsDashboard.tsx # Custom SVG analytics and importance charts
│       │   └── RetentionSimulator.tsx # Policy switches & ROI ledger
│       └── utils/
│           └── demoData.ts          # Mock CRM records and browser math engines
└── README.md                        # Project documentation
```

---

## 🚀 Local Quickstart

### 1. Run the Python Backend
Navigate to the backend directory, install packages, and boot the server:
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
> **Note**: The backend automatically trains a new ML model and serializes it to `model/churn_model.joblib` on the fly if the binary is missing.

### 2. Run the React Frontend
Open a separate terminal, navigate to the frontend directory, and launch the dev server:
```bash
cd frontend
npm install
npm run dev -- --port 3000
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser!

---

## ☁️ Cloud Deployment (Free Tiers)

### 1. Backend on Render
1. Create a **Web Service** on Render connected to your GitHub repository.
2. Set **Root Directory** to `backend`.
3. Set **Language** to `Docker` (it will automatically build the `Dockerfile`).
4. Select the **Free** instance tier and deploy. Render will give you a live API URL like `https://your-api.onrender.com`.

### 2. Frontend on Vercel
1. Import your GitHub repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Expand **Environment Variables** and add:
   * **Key**: `VITE_API_URL`
   * **Value**: `https://your-api.onrender.com` *(Your Render URL)*
4. Click **Deploy**!
