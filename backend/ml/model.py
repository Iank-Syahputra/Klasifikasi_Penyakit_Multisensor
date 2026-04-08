"""
ML Model Loader
Load SVM model, label encoder, and symptoms list
"""

import joblib
import os
from typing import Tuple, List

# Paths - look in root model/ directory
MODEL_DIR = os.path.join(os.path.dirname(__file__), '..', '..', 'model')
MODEL_PATH = os.path.join(MODEL_DIR, 'svm_best.pkl')
LABEL_ENCODER_PATH = os.path.join(MODEL_DIR, 'label_encoder.pkl')
SYMPTOMS_PATH = os.path.join(MODEL_DIR, 'symptoms_list.pkl')

# Cache untuk menghindari reload berulang
_model_cache = None

def load_model() -> Tuple:
    """
    Load SVM model, label encoder, dan symptoms list
    
    Returns:
        tuple: (svm_model, label_encoder, symptoms_list)
    """
    global _model_cache
    
    # Return dari cache jika sudah ada
    if _model_cache is not None:
        return _model_cache
    
    try:
        # Load model
        if not os.path.exists(MODEL_PATH):
            raise FileNotFoundError(
                f"Model file not found: {MODEL_PATH}\n"
                "Please run 'python export_model.py' first."
            )
        
        model = joblib.load(MODEL_PATH)
        le = joblib.load(LABEL_ENCODER_PATH)
        symptoms = joblib.load(SYMPTOMS_PATH)
        
        # Cache
        _model_cache = (model, le, symptoms)
        
        print(f"✅ Model loaded successfully")
        print(f"   - Model type: {type(model).__name__}")
        print(f"   - Classes: {len(le.classes_)}")
        print(f"   - Features: {len(symptoms)}")
        print(f"   - Support probability: {model.probability}")
        
        return _model_cache
        
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        raise

def clear_cache():
    """Clear model cache (untuk reload)"""
    global _model_cache
    _model_cache = None
    print("🔄 Model cache cleared")
