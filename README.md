# 🏥 MediPredict AI - Clinical Decision Support System

Sistem pendukung keputusan klinis berbasis web yang menggunakan **Machine Learning (SVM)** untuk mengklasifikasikan **41 jenis penyakit** berdasarkan **133 gejala**. Aplikasi ini dirancang untuk membantu tenaga medis dalam mendiagnosis kondisi pasien secara **cepat** dan **akurat**.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Model Performance](#-model-performance)
- [Deployment](#-deployment)
- [Medical Disclaimer](#-medical-disclaimer)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎯 Core Features

- **Smart Symptom Selector**: Pencarian gejala berbasis kategori untuk navigasi 133 gejala dengan mudah
- **Probability-Based Predictions**: Hasil prediksi berbasis probabilitas, bukan sekadar prediksi tunggal
- **Top-3 Differential Diagnosis**: Menampilkan 3 kemungkinan penyakit teratas untuk mengantisipasi kasus komplikasi
- **Confidence Meter**: Visualisasi seberapa yakin AI terhadap prediksinya (0-100%)
- **Dynamic Warning System**: Notifikasi otomatis jika gejala bertolak belakang atau tidak umum
- **Disease Encyclopedia**: Informasi lengkap 41 penyakit dengan bahasa Indonesia
- **PDF Report Export**: Laporan hasil diagnosis yang rapi untuk dibawa ke dokter

### 🛡️ Safety Features

- **Minimum Symptom Validation**: Peringatan jika user memasukkan < 3 gejala
- **Ambiguity Detection**: Sistem mendeteksi jika confidence score < 40%
- **Confidence Gap Alert**: Peringatan jika selisih Top-1 dan Top-2 < 5%
- **Medical Disclaimer**: Disclaimer dinamis berdasarkan tingkat keyakinan model

---

## 💻 Tech Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **Scikit-learn**: Machine Learning (SVM)
- **Pandas & NumPy**: Data processing
- **Joblib**: Model serialization
- **Pydantic**: Data validation

### Frontend (Phase 2 - Coming Soon)
- **Next.js 14**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling
- **Shadcn/UI**: Beautiful components
- **jsPDF**: PDF generation

### Database (Optional)
- **Supabase**: PostgreSQL for production

---

## 📁 Project Structure

```
diagnosis_klasifikasi/
├── backend/                      # FastAPI Backend
│   ├── api/
│   │   ├── predict.py           # Prediction endpoint
│   │   └── diseases.py          # Disease info API
│   ├── ml/
│   │   ├── model.py             # Load SVM model
│   │   └── preprocess.py        # Input validation
│   ├── data/
│   │   ├── diseases.json        # 41 diseases database
│   │   └── symptoms.json        # 133 symptoms catalog
│   ├── model/                   # ML model files (created after export)
│   ├── main.py                  # FastAPI app entry
│   └── requirements.txt         # Python dependencies
│
├── data/                         # Shared data files
│   ├── diseases.json            # Disease information
│   └── symptoms.json            # Symptoms catalog
│
├── model/                        # Trained ML models (created after export)
│   ├── svm_best.pkl             # SVM model
│   ├── label_encoder.pkl        # Label encoder
│   └── symptoms_list.pkl        # Symptoms list
│
├── export_model.py              # Script to export model from notebook
├── requirements.txt             # Python dependencies
└── README.md                    # This file
```

---

## 🚀 Installation

### Prerequisites

- Python 3.10+
- pip
- Kaggle API credentials (for dataset download)

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd diagnosis_klasifikasi
```

### Step 2: Install Dependencies

```bash
pip install -r requirements.txt
pip install -r backend/requirements.txt
```

### Step 3: Export ML Model

Model SVM perlu di-export dari notebook dengan `probability=True`:

```bash
python export_model.py
```

Script ini akan:
1. Download dataset dari Kaggle
2. Retrain SVM dengan `probability=True`
3. Save model ke `model/svm_best.pkl`
4. Save label encoder dan symptoms list

**Output yang diharapkan:**
```
🎉 EXPORT SELESAI!
📦 Artifacts yang telah dibuat:
   ✓ Model: model/svm_best.pkl
   ✓ Label Encoder: model/label_encoder.pkl
   ✓ Symptoms List: model/symptoms_list.pkl
```

### Step 4: Run Backend Server

```bash
cd backend
python main.py
```

Server akan berjalan di: **http://localhost:8000**

API Documentation tersedia di: **http://localhost:8000/api/docs**

---

## 📖 Usage

### API Endpoints

#### 1. Health Check

```bash
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true,
  "model_type": "SVM (Support Vector Machine)",
  "num_classes": 41,
  "num_features": 133,
  "support_probability": true
}
```

#### 2. Predict Disease

```bash
POST /api/predict/
Content-Type: application/json

{
  "symptoms": ["itching", "skin_rash", "nodal_skin_eruptions"],
  "user_id": "optional_user_id"
}
```

**Response:**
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
    },
    {
      "disease": "Drug Reaction",
      "probability": 0.0121,
      "percentage": "1.21%"
    }
  ],
  "confidence_level": "High",
  "warning": null,
  "conflicting_warnings": [],
  "symptom_count": 3,
  "processing_time": 0.0234,
  "recommendation": "✅ Model sangat yakin dengan prediksi ini. Namun, tetap konsultasikan dengan dokter."
}
```

#### 3. Get All Diseases

```bash
GET /api/diseases/
```

#### 4. Get Disease Detail

```bash
GET /api/diseases/Fungal%20infection
```

#### 5. Get All Symptoms

```bash
GET /api/diseases/symptoms/all
```

#### 6. Search Diseases

```bash
GET /api/diseases/search/jamur
```

### Testing with cURL

```bash
# Test prediction
curl -X POST http://localhost:8000/api/predict/ \
  -H "Content-Type: application/json" \
  -d '{"symptoms": ["itching", "skin_rash", "fever"]}'

# Quick test endpoint
curl http://localhost:8000/api/predict/test
```

---

## 📊 Model Performance

### SVM Model Specifications

| Metric | Value |
|--------|-------|
| **Algorithm** | Support Vector Machine (SVM) |
| **Kernel** | Radial Basis Function (RBF) |
| **C** | 0.1 |
| **Gamma** | scale |
| **Training Accuracy** | 100.00% |
| **Testing Accuracy** | 100.00% |
| **Precision (Macro)** | 100.00% |
| **Recall (Macro)** | 100.00% |
| **F1-Score (Macro)** | 100.00% |
| **Inference Time** | ~0.6 detik |
| **Number of Classes** | 41 diseases |
| **Number of Features** | 133 symptoms |

### Confidence Levels

| Confidence | Range | Action |
|------------|-------|--------|
| **High** | ≥ 80% | Prediksi sangat yakin |
| **Medium** | 60-79% | Prediksi cukup yakin |
| **Low** | 40-59% | Prediksi kurang yakin |
| **Ambiguous** | < 40% | Tidak dapat menentukan diagnosis |

### Validation Rules

1. **Minimum Symptoms**: ≥ 3 gejala diperlukan untuk prediksi akurat
2. **Conflict Detection**: Mendeteksi gejala bertolak belakang
3. **Gap Alert**: Peringatan jika selisih Top-1 & Top-2 < 5%

---

## 🌐 Deployment

### Deploy Backend to Railway

1. Create account at [Railway.app](https://railway.app)
2. Connect GitHub repository
3. Add environment variables
4. Deploy!

**railway.json:**
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT"
  }
}
```

### Deploy Backend to Render

1. Create account at [Render.com](https://render.com)
2. Create new Web Service
3. Connect repository
4. Configure build settings

**render.yaml:**
```yaml
services:
  - type: web
    name: medipredict-api
    env: python
    buildCommand: pip install -r backend/requirements.txt
    startCommand: cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Environment Variables

```env
# Optional: For production
CORS_ORIGINS=https://your-frontend-domain.com
MODEL_PATH=./model/svm_best.pkl
```

---

## ⚠️ Medical Disclaimer

> **PENTING**: Sistem ini adalah **alat bantu pendukung keputusan klinis**, BUKAN pengganti diagnosis profesional. Hasil prediksi harus **SELALU** diverifikasi oleh dokter atau tenaga medis kompeten.

### Guidelines:

1. ✅ Gunakan sebagai **referensi awal** untuk diagnosis
2. ✅ **Konsultasikan** hasil prediksi ke dokter
3. ✅ **Jangan** self-diagnosis berdasarkan prediksi AI
4. ✅ **Verifikasi** dengan pemeriksaan medis lengkap
5. ✅ **Catat** gejala secara akurat untuk membantu dokter

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is for educational and research purposes.

---

## 👥 Authors

- **Your Name** - *Initial Work*

---

## 🙏 Acknowledgments

- Dataset: [kaushil268/disease-prediction-using-machine-learning](https://www.kaggle.com/datasets/kaushil268/disease-prediction-using-machine-learning)
- Scikit-learn team for excellent ML tools
- FastAPI team for amazing framework

---

## 📞 Support

If you have questions or need help:

1. Check the [API Documentation](http://localhost:8000/api/docs)
2. Open an [Issue](github-issues-url)
3. Contact the development team

---

## 🔮 Future Enhancements (Phase 2)

- [ ] Next.js 14 Frontend with professional UI
- [ ] User authentication & accounts
- [ ] Prediction history tracking
- [ ] Supabase database integration
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Doctor consultation booking

---

**Made with ❤️ for better healthcare accessibility**
