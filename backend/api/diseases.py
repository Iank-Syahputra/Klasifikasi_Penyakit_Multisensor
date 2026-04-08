"""
Disease Information API Endpoint
Provide disease details, symptoms, and precautions
"""

from fastapi import APIRouter, HTTPException
from typing import List, Dict, Optional
import json
import os

router = APIRouter(prefix="/diseases", tags=["Diseases"])

# ============================================
# LOAD DISEASE DATABASE
# ============================================
def load_disease_database():
    """Load disease information from JSON file"""
    # Try backend/data first, then root data directory
    db_path = os.path.join(
        os.path.dirname(__file__),
        '..',
        'data',
        'diseases.json'
    )
    
    if not os.path.exists(db_path):
        db_path = os.path.join(
            os.path.dirname(__file__),
            '..',
            '..',
            'data',
            'diseases.json'
        )

    if not os.path.exists(db_path):
        return {}

    with open(db_path, 'r', encoding='utf-8') as f:
        return json.load(f)

# ============================================
# GET ALL DISEASES
# ============================================
@router.get("/")
async def get_all_diseases():
    """Get list of all 41 diseases"""
    try:
        diseases_db = load_disease_database()
        
        diseases_list = []
        for disease_id, info in diseases_db.items():
            diseases_list.append({
                "id": disease_id,
                "name": info.get("name", disease_id),
                "category": info.get("category", "Unknown"),
                "severity": info.get("severity", "Medium"),
                "description_short": info.get("description_short", "")
            })
        
        return {
            "success": True,
            "count": len(diseases_list),
            "diseases": diseases_list
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error loading diseases: {str(e)}"
        )

# ============================================
# GET DISEASE BY NAME
# ============================================
@router.get("/{disease_name}")
async def get_disease_detail(disease_name: str):
    """Get detailed information about specific disease"""
    try:
        diseases_db = load_disease_database()
        
        if disease_name not in diseases_db:
            raise HTTPException(
                status_code=404,
                detail=f"Disease '{disease_name}' not found"
            )
        
        disease_info = diseases_db[disease_name]
        
        return {
            "success": True,
            "disease": disease_info
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error loading disease: {str(e)}"
        )

# ============================================
# GET SYMPTOMS LIST
# ============================================
@router.get("/symptoms/all")
async def get_all_symptoms():
    """Get all 133 symptoms with categories"""
    try:
        symptoms_path = os.path.join(
            os.path.dirname(__file__),
            '..',
            'data',
            'symptoms.json'
        )
        
        if not os.path.exists(symptoms_path):
            symptoms_path = os.path.join(
                os.path.dirname(__file__),
                '..',
                '..',
                'data',
                'symptoms.json'
            )

        if not os.path.exists(symptoms_path):
            raise HTTPException(
                status_code=404,
                detail="Symptoms database not found"
            )

        with open(symptoms_path, 'r', encoding='utf-8') as f:
            symptoms_data = json.load(f)
        
        # Handle both array and object with "symptoms" key
        if isinstance(symptoms_data, dict):
            symptoms_list = symptoms_data.get("symptoms", [])
        else:
            symptoms_list = symptoms_data

        return {
            "success": True,
            "count": len(symptoms_list),
            "symptoms": symptoms_list
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error loading symptoms: {str(e)}"
        )

# ============================================
# SEARCH DISEASES
# ============================================
@router.get("/search/{query}")
async def search_diseases(query: str):
    """Search diseases by name or keyword"""
    try:
        diseases_db = load_disease_database()
        
        results = []
        query_lower = query.lower()
        
        for disease_id, info in diseases_db.items():
            # Search in name, description, symptoms
            if (query_lower in disease_id.lower() or
                query_lower in info.get("name", "").lower() or
                query_lower in info.get("description_short", "").lower()):
                results.append({
                    "id": disease_id,
                    "name": info.get("name", disease_id),
                    "category": info.get("category", "Unknown"),
                    "severity": info.get("severity", "Medium")
                })
        
        return {
            "success": True,
            "query": query,
            "count": len(results),
            "results": results
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Search error: {str(e)}"
        )
