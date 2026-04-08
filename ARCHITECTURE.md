# 🏗️ Architecture - MediPredict AI

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        USER BROWSER                          │
│                     (Future: Next.js UI)                     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTP Requests
                         │
┌────────────────────────▼────────────────────────────────────┐
│                   FASTAPI BACKEND                            │
│                    (Port 8000)                               │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API ENDPOINTS                            │  │
│  │                                                       │  │
│  │  GET  /api/health          → Health Check            │  │
│  │  POST /api/predict/        → Disease Prediction      │  │
│  │  GET  /api/diseases/       → Disease List            │  │
│  │  GET  /api/diseases/{name} → Disease Detail          │  │
│  │  GET  /api/symptoms/all    → Symptoms Catalog        │  │
│  │  GET  /api/diseases/search → Search                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                  │
│  ┌───────────────────────▼──────────────────────────────┐  │
│  │           BUSINESS LOGIC LAYER                        │  │
│  │                                                       │  │
│  │  • Input Validation (min 3 symptoms)                 │  │
│  │  • Conflict Detection                                │  │
│  │  • Confidence Level Calculation                      │  │
│  │  • Top-3 Predictions Sorting                         │  │
│  │  • Recommendation Generation                         │  │
│  └───────────────────────┬──────────────────────────────┘  │
│                          │                                  │
│  ┌───────────────────────▼──────────────────────────────┐  │
│  │            ML MODEL LAYER                             │  │
│  │                                                       │  │
│  │  • Load SVM Model (svm_best.pkl)                     │  │
│  │  • Load Label Encoder (label_encoder.pkl)            │  │
│  │  • Load Symptoms List (symptoms_list.pkl)            │  │
│  │  • predict_proba() → Probability Scores              │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                         │
                         │ File I/O
                         │
┌────────────────────────▼─────────────────────────────────────┐
│                    DATA LAYER                                 │
│                                                               │
│  ┌──────────────────┐    ┌──────────────────┐               │
│  │  diseases.json   │    │  symptoms.json   │               │
│  │  (41 diseases)   │    │  (133 symptoms)  │               │
│  └──────────────────┘    └──────────────────┘               │
│                                                               │
│  ┌──────────────────────────────────────────┐               │
│  │  model/                                   │               │
│  │  ├── svm_best.pkl        (ML Model)      │               │
│  │  ├── label_encoder.pkl   (Encoder)       │               │
│  │  └── symptoms_list.pkl   (Feature List)  │               │
│  └──────────────────────────────────────────┘               │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow: Prediction Request

```
1. USER INPUT
   └─→ POST /api/predict/
       Body: { "symptoms": ["itching", "skin_rash", ...] }

2. VALIDATION (ml/preprocess.py)
   ├─→ Check minimum 3 symptoms
   ├─→ Detect conflicting symptoms
   └─→ Create binary input vector (133 features)

3. MODEL LOADING (ml/model.py)
   └─→ Load svm_best.pkl (cached)
   └─→ Load label_encoder.pkl
   └─→ Load symptoms_list.pkl

4. PREDICTION (api/predict.py)
   ├─→ model.predict_proba(input_vector)
   ├─→ Get probability scores for all 41 diseases
   └─→ Sort to get Top-3 predictions

5. CONFIDENCE CALCULATION
   ├─→ Max probability → Confidence Level
   ├─→ Gap between Top-1 & Top-2 → Ambiguity Check
   └─→ Generate recommendation text

6. RESPONSE
   └─→ JSON with:
       • Top-3 predictions
       • Confidence level
       • Warnings (if any)
       • Processing time
       • Recommendation
```

---

## Component Diagram

```
┌─────────────────────────────────────────────────────┐
│                  main.py (FastAPI)                   │
│                                                      │
│  ┌────────────────┐    ┌──────────────────┐        │
│  │  CORS Middleware│    │  Route Handlers  │        │
│  └────────────────┘    └────────┬─────────┘        │
│                                 │                    │
│  ┌──────────────────────────────▼───────────────┐  │
│  │          api/predict.py                       │  │
│  │                                               │  │
│  │  POST /api/predict/                          │  │
│  │  ├─→ validate_input()                        │  │
│  │  ├─→ prepare_input_vector()                  │  │
│  │  ├─→ model.predict_proba()                   │  │
│  │  ├─→ calculate_confidence()                  │  │
│  │  └─→ format_response()                       │  │
│  └───────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │          api/diseases.py                      │  │
│  │                                               │  │
│  │  GET /api/diseases/                          │  │
│  │  GET /api/diseases/{name}                    │  │
│  │  GET /api/symptoms/all                       │  │
│  │  GET /api/diseases/search/{query}            │  │
│  └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## File Structure

```
diagnosis_klasifikasi/
│
├── backend/                          # Backend Application
│   ├── api/                          # API Routes
│   │   ├── __init__.py
│   │   ├── predict.py               # Prediction endpoint
│   │   │   ├── POST /api/predict/
│   │   │   ├── GET  /api/predict/test
│   │   │   └── Logic:
│   │   │       ├── Validate input
│   │   │       ├── Prepare vector
│   │   │       ├── Run prediction
│   │   │       ├── Calculate confidence
│   │   │       └── Return Top-3
│   │   │
│   │   └── diseases.py              # Disease info endpoint
│   │       ├── GET /api/diseases/
│   │       ├── GET /api/diseases/{name}
│   │       ├── GET /api/symptoms/all
│   │       └── GET /api/diseases/search/{query}
│   │
│   ├── ml/                           # Machine Learning
│   │   ├── __init__.py
│   │   ├── model.py                 # Model loader
│   │   │   ├── load_model()
│   │   │   ├── clear_cache()
│   │   │   └── Cache mechanism
│   │   │
│   │   └── preprocess.py            # Preprocessing
│   │       ├── prepare_input_vector()
│   │       ├── detect_conflicting_symptoms()
│   │       └── Validation logic
│   │
│   ├── main.py                       # FastAPI app entry
│   │   ├── Create app
│   │   ├── Setup CORS
│   │   ├── Include routers
│   │   └── Run uvicorn
│   │
│   └── requirements.txt              # Python dependencies
│
├── data/                             # Data Files
│   ├── diseases.json                 # 41 diseases info
│   │   ├── name (ID/EN)
│   │   ├── description
│   │   ├── category
│   │   ├── severity
│   │   ├── common_symptoms
│   │   ├── precautions
│   │   ├── when_to_see_doctor
│   │   └── risk_factors
│   │
│   └── symptoms.json                 # 133 symptoms catalog
│       ├── key (technical name)
│       ├── name (Indonesian display)
│       └── category
│
├── model/                            # ML Model Files
│   ├── svm_best.pkl                  # Trained SVM model
│   ├── label_encoder.pkl             # Disease name encoder
│   └── symptoms_list.pkl             # 133 symptoms list
│
├── export_model.py                   # Model export script
│   ├── Download dataset
│   ├── Retrain SVM with probability=True
│   ├── Validate performance
│   └── Save artifacts
│
├── railway.json                      # Railway deployment config
├── render.yaml                       # Render deployment config
├── .gitignore                        # Git ignore rules
├── README.md                         # Main documentation
├── QUICKSTART.md                     # Quick start guide
├── NEXT_STEPS.md                     # Next steps guide
└── IMPLEMENTATION_SUMMARY.md         # Implementation summary
```

---

## Technology Stack

### Backend
```
FastAPI 0.109.0
├── Uvicorn (ASGI Server)
├── Pydantic (Data Validation)
└── Python-Multipart (File Uploads)

Scikit-learn 1.4.0
├── SVM (Support Vector Machine)
├── LabelEncoder
└── Metrics

Pandas 2.2.0
└── Data Processing

NumPy 1.26.3
└── Numerical Operations

Joblib 1.3.2
└── Model Serialization
```

### Future Frontend (Phase 2)
```
Next.js 14
├── React 18
├── TypeScript
├── Tailwind CSS
├── Shadcn/UI
└── jsPDF (PDF Export)
```

---

## API Request/Response Flow

### Prediction Request
```
Client Request:
POST /api/predict/
Content-Type: application/json

{
  "symptoms": ["itching", "skin_rash", "nodal_skin_eruptions"]
}
         │
         ▼
FastAPI Router (api/predict.py)
         │
         ▼
Validation (ml/preprocess.py)
         │
         ├─→ Check: len(symptoms) >= 3?
         │   └─→ NO → Return error
         │   └─→ YES → Continue
         │
         ├─→ Create binary vector (133 features)
         │   └─→ [0, 1, 1, 0, 1, 0, ...]
         │
         └─→ Detect conflicts
             └─→ Add warnings if needed
         │
         ▼
Model Prediction (ml/model.py)
         │
         ├─→ Load model (from cache)
         ├─→ model.predict_proba(vector)
         │   └─→ [0.02, 0.95, 0.01, ...] (41 probabilities)
         │
         └─→ Get Top-3 indices
             └─→ [1, 5, 12]
         │
         ▼
Response Formatting
         │
         ├─→ Map indices to disease names
         │   └─→ ["Fungal infection", "Allergy", ...]
         │
         ├─→ Calculate confidence level
         │   └─→ 95% → "High"
         │
         ├─→ Generate recommendation
         │   └─→ "✅ Model sangat yakin..."
         │
         └─→ Calculate processing time
         │
         ▼
Client Response:
{
  "success": true,
  "top_predictions": [
    { "disease": "Fungal infection", "probability": 0.95, "percentage": "95.00%" },
    { "disease": "Allergy", "probability": 0.03, "percentage": "3.00%" },
    { "disease": "Drug Reaction", "probability": 0.01, "percentage": "1.00%" }
  ],
  "confidence_level": "High",
  "warning": null,
  "conflicting_warnings": [],
  "symptom_count": 3,
  "processing_time": 0.0234,
  "recommendation": "✅ Model sangat yakin..."
}
```

---

## Deployment Architecture

### Production (Railway/Render)

```
┌──────────────────────────────────────────────────────┐
│              Cloud Provider (Railway)                 │
│                                                       │
│  ┌──────────────────────────────────────────────┐   │
│  │         Docker Container                      │   │
│  │                                                │   │
│  │  ┌────────────────────────────────────────┐  │   │
│  │  │  FastAPI Server (Uvicorn)              │  │   │
│  │  │  Port: $PORT (dynamic)                 │  │   │
│  │  │  Workers: 1 (can scale)                │  │   │
│  │  └────────────────────────────────────────┘  │   │
│  │                                                │   │
│  │  ┌────────────────────────────────────────┐  │   │
│  │  │  ML Model Files                        │  │   │
│  │  │  - svm_best.pkl                        │  │   │
│  │  │  - label_encoder.pkl                   │  │   │
│  │  │  - symptoms_list.pkl                   │  │   │
│  │  └────────────────────────────────────────┘  │   │
│  │                                                │   │
│  │  ┌────────────────────────────────────────┐  │   │
│  │  │  Data Files                            │  │   │
│  │  │  - diseases.json                       │  │   │
│  │  │  - symptoms.json                       │  │   │
│  │  └────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────┘   │
│                                                       │
│  Environment Variables:                              │
│  - PORT (auto-set)                                   │
│  - CORS_ORIGINS (frontend URL)                       │
│                                                       │
│  Health Check: /api/health                           │
│  Auto-Restart: On failure                            │
└──────────────────────────────────────────────────────┘
           │
           │ Public URL
           │
           ▼
    https://medipredict-api.railway.app
```

---

## Security Considerations

### Current Implementation
✅ CORS configured for frontend access  
✅ Input validation (Pydantic)  
✅ Model caching (memory efficiency)  
✅ Error handling (no sensitive data leaks)  

### Future Enhancements (Phase 2)
🔄 Rate limiting (prevent abuse)  
🔄 API authentication (API keys)  
🔄 User authentication (JWT tokens)  
🔄 HTTPS enforcement  
🔄 Input sanitization  
🔄 Request logging  

---

## Performance Optimization

### Current Optimizations
- ✅ **Model Caching**: Model loaded once, reused across requests
- ✅ **Efficient Vector Creation**: NumPy arrays for fast operations
- ✅ **Minimal Dependencies**: Only essential packages
- ✅ **Async Endpoints**: Fast async processing

### Metrics
- **Inference Time**: ~0.01-0.1 seconds
- **Memory Usage**: ~50-100 MB
- **Model Size**: ~2-5 MB
- **Concurrent Requests**: 10-50 (depends on server)

---

**Architecture designed for scalability and production-ready deployment!** 🚀
