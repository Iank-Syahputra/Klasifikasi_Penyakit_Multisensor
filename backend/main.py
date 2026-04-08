"""
MediPredict AI - FastAPI Backend
Clinical Decision Support System untuk Klasifikasi 41 Penyakit
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import numpy as np

from api.predict import router as predict_router
from api.diseases import router as diseases_router

# ============================================
# CREATE FASTAPI APP
# ============================================
app = FastAPI(
    title="MediPredict AI",
    description="Clinical Decision Support System - Klasifikasi 41 Penyakit berdasarkan 133 Gejala",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# ============================================
# CORS MIDDLEWARE (Allow Frontend Access)
# ============================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Production: ganti dengan URL frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================
# INCLUDE ROUTERS
# ============================================
app.include_router(predict_router, prefix="/api")
app.include_router(diseases_router, prefix="/api")

# ============================================
# ROOT ENDPOINT
# ============================================
@app.get("/")
async def root():
    return {
        "app": "MediPredict AI",
        "version": "1.0.0",
        "description": "Clinical Decision Support System",
        "endpoints": {
            "health": "/api/health",
            "predict": "/api/predict",
            "diseases": "/api/diseases",
            "symptoms": "/api/symptoms",
            "docs": "/api/docs"
        }
    }

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    try:
        # Check if model is loaded
        from ml.model import load_model
        model, le, symptoms = load_model()
        
        return {
            "status": "healthy",
            "model_loaded": True,
            "model_type": "SVM (Support Vector Machine)",
            "num_classes": len(le.classes_),
            "num_features": len(symptoms),
            "support_probability": True
        }
    except Exception as e:
        return {
            "status": "unhealthy",
            "model_loaded": False,
            "error": str(e)
        }

# ============================================
# RUN SERVER
# ============================================
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
