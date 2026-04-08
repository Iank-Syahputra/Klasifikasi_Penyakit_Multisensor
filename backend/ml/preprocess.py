"""
Preprocessing Module
Convert user input to model-ready feature vector
"""

import numpy as np
from typing import List, Dict

def prepare_input_vector(
    selected_symptoms: List[str],
    symptoms_list: list,
    min_symptoms: int = 3
) -> Dict:
    """
    Prepare input vector dari gejala yang dipilih user
    
    Args:
        selected_symptoms: List of symptom names chosen by user
        symptoms_list: Master list of 133 symptoms
        min_symptoms: Minimum symptoms required for reliable prediction
    
    Returns:
        dict: {
            'vector': numpy array (1, 133),
            'warning': str or None,
            'is_valid': bool
        }
    """
    
    # Validation: Check minimum symptoms
    if len(selected_symptoms) < min_symptoms:
        return {
            'vector': None,
            'warning': f"⚠️ Minimum {min_symptoms} gejala diperlukan untuk prediksi yang akurat. Anda baru memasukkan {len(selected_symptoms)} gejala.",
            'is_valid': False,
            'symptom_count': len(selected_symptoms)
        }
    
    # Create binary vector (0 or 1)
    input_vector = np.zeros((1, len(symptoms_list)))
    
    for symptom in selected_symptoms:
        if symptom in symptoms_list:
            idx = symptoms_list.index(symptom)
            input_vector[0, idx] = 1
        else:
            # Symptom not found in list - could be typo
            print(f"⚠️ Warning: Symptom '{symptom}' not found in master list")
    
    return {
        'vector': input_vector,
        'warning': None,
        'is_valid': True,
        'symptom_count': len(selected_symptoms)
    }


def detect_conflicting_symptoms(selected_symptoms: List[str]) -> List[str]:
    """
    Detect symptoms yang secara medis jarang terjadi bersamaan
    
    Returns:
        list: List of warning messages
    """
    warnings = []
    
    # Example: Hypothyroidism dan Hyperthyroidism symptoms jarang terjadi bersamaan
    # Ini bisa di-expand dengan medical knowledge base
    
    # Placeholder logic - bisa di-customize
    hypo_symptoms = ['weight_gain', 'cold_intolerance', 'fatigue']
    hyper_symptoms = ['weight_loss', 'heat_intolerance', 'palpitations']
    
    has_hypo = any(s in selected_symptoms for s in hypo_symptoms)
    has_hyper = any(s in selected_symptoms for s in hyper_symptoms)
    
    if has_hypo and has_hyper:
        warnings.append(
            "⚠️ Terdeteksi gejala yang bertolak belakang (Hipotiroid vs Hipertiroid). "
            "Silakan konsultasikan dengan dokter untuk diagnosis yang akurat."
        )
    
    return warnings
