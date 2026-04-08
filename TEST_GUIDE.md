# 🧪 Quick Test Guide - MediPredict AI

**Test waktu**: < 5 menit

---

## 🚀 Step-by-Step Test

### Step 1: Start Backend

```bash
cd backend
python main.py
```

**Expected output:**
```
✅ Model loaded successfully
   - Model type: SVC
   - Classes: 41
   - Features: 133
   - Support probability: True
INFO:     Uvicorn running on http://0.0.0.0:8000
```

✅ **Check**: Buka http://localhost:8000/api/health
- Should show: `{"status": "healthy", "model_loaded": true, ...}`

---

### Step 2: Start Frontend

Open **new terminal**:

```bash
cd frontend
npm run dev
```

**Expected output:**
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000

✓ Ready in x.xs
```

✅ **Check**: Buka http://localhost:3000
- Should show: Landing page with hero section

---

### Step 3: Test Landing Page

**URL**: http://localhost:3000

**Check:**
- ✅ Hero section dengan "Sistem Diagnosis Penyakit Berbasis AI"
- ✅ Stats: 41 Penyakit, 133 Gejala, 100% Akurasi
- ✅ 3 feature cards
- ✅ Medical disclaimer di footer
- ✅ Buttons "Mulai Diagnosis" dan "Ensiklopedia Penyakit"

---

### Step 4: Test Diagnosis Flow

**URL**: Click "Mulai Diagnosis" atau buka http://localhost:3000/diagnosis

#### 4.1 Test Minimum Validation
1. Pilih **1-2 gejala** (click checkbox)
2. Lihat **yellow warning**: "Pilih minimal 3 gejala..."
3. Button "Analisis Penyakit" **disabled**

✅ **Expected**: Warning message appears

#### 4.2 Test Full Prediction
1. Pilih **3+ gejala**, contoh:
   - "Gatal-gatal" (itching)
   - "Ruam Kulit" (skin_rash)
   - "Bintil di Kulit" (nodal_skin_eruptions)

2. Click **"🔍 Analisis Penyakit"**

3. Loading state muncul (spinner)

4. **Results page** muncul dengan:
   - ✅ Confidence level badge (High/Medium/Low)
   - ✅ Top prediction dengan confidence meter bar
   - ✅ Alternative predictions (#2, #3)
   - ✅ Recommendation text
   - ✅ Medical disclaimer
   - ✅ "Diagnosis Baru" button

✅ **Expected**: Top prediction = "Infeksi Jamur" (Fungal infection)

#### 4.3 Test Back Button
1. Click **"Diagnosis Baru"**
2. Back to symptom selector

✅ **Expected**: Reset form, ready for new diagnosis

---

### Step 5: Test Diseases Encyclopedia

**URL**: Click "Penyakit" atau buka http://localhost:3000/diseases

#### 5.1 Test List View
1. Lihat grid **41 diseases**
2. Each card shows:
   - ✅ Disease name
   - ✅ Category badge
   - ✅ Severity badge (🔴/🟡/🟢)
   - ✅ Short description

#### 5.2 Test Search
1. Type "jamur" di search box
2. Filtered to "Infeksi Jamur"

✅ **Expected**: Real-time filtering

#### 5.3 Test Detail View
1. Click "Infeksi Jamur" card
2. Detail page muncul dengan:
   - ✅ Full description
   - ✅ Gejala umum (tags)
   - ✅ Langkah pencegahan (checklist)
   - ✅ Faktor risiko
   - ✅ Kapan harus ke dokter (red alert box)
   - ✅ "Kembali" button

✅ **Expected**: Complete disease information

#### 5.4 Test Back
1. Click **"Kembali"**
2. Back to diseases list

✅ **Expected**: Return to grid view

---

### Step 6: Test About Page

**URL**: Click "Tentang" atau buka http://localhost:3000/about

**Check:**
- ✅ System overview
- ✅ Model performance stats (4 badges: 100%, 100%, 100%, <1s)
- ✅ Model configuration table
- ✅ Confidence levels explanation (4 colored boxes)
- ✅ Dataset source info
- ✅ Medical disclaimer (red box)

---

### Step 7: Test Different Predictions

#### Test Case 1: GERD
**Symptoms:**
- "Nyeri Perut" (stomach_pain)
- "Asam Lambung" (acidity)
- "Mual" (nausea)
- "Muntah" (vomiting)
- "Batuk" (cough)

**Expected Top Prediction**: GERD

#### Test Case 2: Diabetes
**Symptoms:**
- "Sering Buang Air Kecil" (polyuria)
- "Lapar Berlebihan" (polyphagia)
- "Kelelahan" (fatigue)
- "Penurunan Berat Badan" (weight_loss)
- "Obesitas" (obesity)

**Expected Top Prediction**: Diabetes

#### Test Case 3: Migraine
**Symptoms:**
- "Sakit Kepala" (headache)
- "Mual" (nausea)
- "Penglihatan Buram" (blurred_and_distorted_vision)
- "Sangat Lapar" (excessive_hunger)
- "Leher Kaku" (stiff_neck)

**Expected Top Prediction**: Migraine

---

## 🐛 Common Issues & Solutions

### Issue 1: "Failed to fetch"

**Symptom**: Error message saat click "Analisis Penyakit"

**Solution:**
```bash
# Check backend running
curl http://localhost:8000/api/health

# If fails, restart backend
cd backend
python main.py
```

### Issue 2: "Module not found" di Frontend

**Solution:**
```bash
cd frontend
npm install
npm run dev
```

### Issue 3: Port already in use

**Backend port 8000 in use:**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Frontend port 3000 in use:**
```bash
# Use different port
PORT=3001 npm run dev
```

### Issue 4: Model not found

**Solution:**
```bash
# Re-export model
python export_model.py
```

---

## ✅ Test Checklist

Use this checklist to verify everything works:

### Backend
- [ ] Backend starts without errors
- [ ] Health check returns `{"status": "healthy"}`
- [ ] Model loaded successfully (41 classes, 133 features)

### Frontend - Landing Page
- [ ] Landing page loads
- [ ] Hero section visible
- [ ] Stats display correct (41, 133, 100%, <1s)
- [ ] Navigation links work
- [ ] Medical disclaimer visible

### Frontend - Diagnosis
- [ ] Symptom selector loads
- [ ] Search works
- [ ] Category filter works
- [ ] Checkbox selection works
- [ ] Selected symptoms display
- [ ] Warning appears with < 3 symptoms
- [ ] Button disabled with < 3 symptoms
- [ ] Prediction works with 3+ symptoms
- [ ] Loading state shows
- [ ] Results page displays
- [ ] Confidence meter visible
- [ ] Top-3 predictions shown
- [ ] Back button works

### Frontend - Diseases
- [ ] Diseases grid loads (41 items)
- [ ] Search/filter works
- [ ] Detail page opens on click
- [ ] Full disease info displays
- [ ] Back button works

### Frontend - About
- [ ] About page loads
- [ ] Model stats visible
- [ ] Confidence levels explained
- [ ] Medical disclaimer visible

---

## 🎉 Success Criteria

**If all checks pass, you have:**

✅ Working backend API  
✅ Working frontend UI  
✅ ML model predictions  
✅ Disease information system  
✅ Full-stack application  

**Status**: 🚀 **PRODUCTION READY!**

---

## 📊 Next Steps After Testing

1. **Deploy to Production**
   - Backend → Railway/Render
   - Frontend → Vercel

2. **Add Features**
   - PDF report export
   - User authentication
   - Prediction history
   - Multi-language support

3. **Optimize**
   - Add caching
   - Improve performance
   - Add analytics

---

**Happy Testing! 🎯**
