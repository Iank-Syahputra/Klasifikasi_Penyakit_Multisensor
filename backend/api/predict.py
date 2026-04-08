"""
Prediction API Endpoint
Handle prediction requests with probability scores
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List, Dict, Optional
import numpy as np
import time

from ml.model import load_model
from ml.preprocess import prepare_input_vector, detect_conflicting_symptoms

router = APIRouter(prefix="/predict", tags=["Prediction"])

# ============================================
# REQUEST MODEL
# ============================================
class PredictionRequest(BaseModel):
    symptoms: List[str] = Field(
        ...,
        description="List of symptoms selected by user",
        example=["itching", "skin_rash", "nodal_skin_eruptions"]
    )
    user_id: Optional[str] = Field(
        None,
        description="Optional user ID for tracking"
    )

# ============================================
# RESPONSE MODEL
# ============================================
class PredictionResult(BaseModel):
    success: bool
    top_predictions: List[Dict]
    confidence_level: str  # "High", "Medium", "Low", "Ambiguous"
    warning: Optional[str] = None
    conflicting_warnings: List[str] = []
    symptom_count: int
    processing_time: float
    recommendation: str

# ============================================
# PREDICTION ENDPOINT
# ============================================
@router.post("/", response_model=PredictionResult)
async def predict_disease(request: PredictionRequest):
    """
    Predict disease based on selected symptoms
    
    Returns Top-3 predictions with confidence scores
    """
    start_time = time.time()
    
    try:
        # 1. Load model
        model, le, symptoms_list = load_model()
        
        # 2. Prepare input vector
        input_data = prepare_input_vector(
            request.symptoms,
            symptoms_list,
            min_symptoms=3
        )
        
        # Check validation
        if not input_data['is_valid']:
            return PredictionResult(
                success=False,
                top_predictions=[],
                confidence_level="Invalid",
                warning=input_data['warning'],
                symptom_count=input_data['symptom_count'],
                processing_time=time.time() - start_time,
                recommendation="Silakan tambahkan lebih banyak gejala untuk hasil yang akurat."
            )
        
        # 3. Get prediction probabilities
        input_vector = input_data['vector']
        probabilities = model.predict_proba(input_vector)[0]
        
        # 4. Get Top-3 predictions
        top3_indices = np.argsort(probabilities)[::-1][:3]
        top3_diseases = le.inverse_transform(top3_indices)
        top3_probabilities = probabilities[top3_indices][::-1]
        
        # 5. Determine confidence level
        max_prob = top3_probabilities[0]
        prob_gap = top3_probabilities[0] - top3_probabilities[1] if len(top3_probabilities) > 1 else 1.0
        
        if max_prob >= 0.80:
            confidence_level = "High"
            recommendation = "✅ Model sangat yakin dengan prediksi ini. Namun, tetap konsultasikan dengan dokter."
        elif max_prob >= 0.60:
            confidence_level = "Medium"
            recommendation = "⚠️ Prediksi cukup yakin. Disarankan untuk konsultasi dokter jika gejala berlanjut."
        elif max_prob >= 0.40:
            confidence_level = "Low"
            recommendation = "⚠️ Prediksi kurang yakin. Pertimbangkan untuk menambahkan gejala lain atau konsultasi dokter."
        else:
            confidence_level = "Ambiguous"
            recommendation = "❌ Sistem tidak dapat menentukan diagnosis yang pasti. Mohon konsultasikan ke dokter."
        
        # Additional check: Small gap between Top-1 and Top-2
        if prob_gap < 0.05 and max_prob >= 0.40:
            recommendation += " ⚠️ Gejala Anda menunjukkan kemiripan kuat antara dua kondisi teratas."
        
        # 6. Build response
        top_predictions = []
        for disease, prob in zip(top3_diseases, top3_probabilities):
            top_predictions.append({
                "disease": disease,
                "probability": float(round(prob, 4)),
                "percentage": f"{prob*100:.2f}%"
            })
        
        # 7. Detect conflicting symptoms
        conflicting_warnings = detect_conflicting_symptoms(request.symptoms)
        
        processing_time = time.time() - start_time
        
        return PredictionResult(
            success=True,
            top_predictions=top_predictions,
            confidence_level=confidence_level,
            warning=input_data['warning'],
            conflicting_warnings=conflicting_warnings,
            symptom_count=input_data['symptom_count'],
            processing_time=round(processing_time, 4),
            recommendation=recommendation
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction error: {str(e)}"
        )


# ============================================
# QUICK TEST ENDPOINT
# ============================================
@router.get("/test")
async def test_prediction():
    """Quick test dengan sample data"""
    test_symptoms = ["itching", "skin_rash", "nodal_skin_eruptions"]
    
    return await predict_disease(PredictionRequest(symptoms=test_symptoms))
