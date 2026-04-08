# 🚀 Quick Start Guide - MediPredict AI

Panduan cepat untuk menjalankan aplikasi MediPredict AI dalam 5 menit!

---

## 📋 Prerequisites

Pastikan sudah terinstall:
- ✅ Python 3.10 atau lebih tinggi
- ✅ pip (Python package manager)

---

## 🔧 Step-by-Step

### Step 1: Install Dependencies

```bash
# Install backend dependencies
pip install -r backend/requirements.txt

# Install root dependencies (untuk export model)
pip install -r requirements.txt
```

### Step 2: Export ML Model

Model SVM perlu di-export dari notebook ke file `.pkl`:

```bash
python export_model.py
```

**Tunggu beberapa menit...** Script akan:
- Download dataset dari Kaggle
- Retrain SVM dengan `probability=True`
- Save model dan artifacts

**Expected Output:**
```
🎉 EXPORT SELESAI!
📦 Artifacts yang telah dibuat:
   ✓ Model: model/svm_best.pkl
   ✓ Label Encoder: model/label_encoder.pkl
   ✓ Symptoms List: model/symptoms_list.pkl

📊 Model Performance:
   ✓ Training Accuracy: 100.00%
   ✓ Testing Accuracy: 100.00%
   ✓ Support predict_proba(): YES

✅ Model siap digunakan untuk deployment!
```

### Step 3: Run Backend Server

```bash
cd backend
python main.py
```

**Server akan berjalan di:** http://localhost:8000

### Step 4: Test API

Buka browser dan kunjungi:

1. **API Documentation (Swagger UI)**: http://localhost:8000/api/docs
2. **Health Check**: http://localhost:8000/api/health
3. **Quick Test**: http://localhost:8000/api/predict/test

### Step 5: Make Your First Prediction

**Option A: Via Swagger UI**

1. Buka http://localhost:8000/api/docs
2. Click `POST /api/predict/`
3. Click "Try it out"
4. Masukkan symptoms:
```json
{
  "symptoms": ["itching", "skin_rash", "nodal_skin_eruptions"]
}
```
5. Click "Execute"
6. Lihat hasil prediksi!

**Option B: Via cURL**

```bash
curl -X POST http://localhost:8000/api/predict/ \
  -H "Content-Type: application/json" \
  -d '{
    "symptoms": ["itching", "skin_rash", "nodal_skin_eruptions"]
  }'
```

**Option C: Via Python**

```python
import requests

response = requests.post(
    "http://localhost:8000/api/predict/",
    json={
        "symptoms": ["itching", "skin_rash", "nodal_skin_eruptions"]
    }
)

print(response.json())
```

---

## 📊 Understanding Results

Contoh response:

```json
{
  "success": true,
  "top_predictions": [
    {
      "disease": "Fungal infection",
      "probability": 0.9523,
      "percentage": "95.23%"
    },
    {
      "disease": "Allergy",
      "probability": 0.0234,
      "percentage": "2.34%"
    }
  ],
  "confidence_level": "High",
  "symptom_count": 3,
  "processing_time": 0.0234,
  "recommendation": "✅ Model sangat yakin..."
}
```

**Confidence Levels:**
- `High` (≥80%): Prediksi sangat yakin
- `Medium` (60-79%): Prediksi cukup yakin
- `Low` (40-59%): Prediksi kurang yakin
- `Ambiguous` (<40%): Tidak dapat menentukan diagnosis

---

## 🔍 Explore Diseases & Symptoms

### Get All Diseases

```bash
curl http://localhost:8000/api/diseases/
```

### Get Disease Detail

```bash
curl http://localhost:8000/api/diseases/Fungal%20infection
```

### Get All Symptoms

```bash
curl http://localhost:8000/api/diseases/symptoms/all
```

### Search Diseases

```bash
curl http://localhost:8000/api/diseases/search/jamur
```

---

## 🆘 Troubleshooting

### Error: "Model file not found"

**Solution:**
```bash
python export_model.py
```

### Error: "Module not found"

**Solution:**
```bash
pip install -r backend/requirements.txt
```

### Port 8000 already in use

**Solution:**
Edit `backend/main.py`, ganti port:
```python
uvicorn.run(
    "main:app",
    host="0.0.0.0",
    port=8001,  # Ganti ke port lain
    reload=True
)
```

### Kaggle API Error

**Solution:**
1. Setup Kaggle credentials:
```bash
# Windows
mkdir %USERPROFILE%\.kaggle
# Buat file kaggle.json dengan credentials dari Kaggle
```

2. Atau manual download dataset dari:
https://www.kaggle.com/datasets/kaushil268/disease-prediction-using-machine-learning

---

## 📚 Next Steps

Setelah berhasil menjalankan backend:

1. ✅ Explore semua API endpoints di http://localhost:8000/api/docs
2. ✅ Baca [API Documentation](#api-documentation)
3. ✅ Baca [Model Performance](#-model-performance)
4. 🔄 [Coming Soon] Setup Frontend dengan Next.js

---

## 💡 Tips

### Test dengan gejala yang berbeda

**Example 1 - Fungal Infection:**
```json
{
  "symptoms": ["itching", "skin_rash", "nodal_skin_eruptions"]
}
```

**Example 2 - GERD:**
```json
{
  "symptoms": ["stomach_pain", "acidity", "vomiting", "cough"]
}
```

**Example 3 - Diabetes:**
```json
{
  "symptoms": ["polyuria", "polyphagia", "fatigue", "weight_loss"]
}
```

### Check Confidence Level

Semakin banyak gejala yang relevan → confidence score semakin tinggi!

---

## 📞 Need Help?

- 📖 Full documentation: [README.md](README.md)
- 🐛 Issues: [GitHub Issues](github-issues-url)
- 💬 API Docs: http://localhost:8000/api/docs

---

**Happy Coding! 🎉**
