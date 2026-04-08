📋 DOKUMEN PERENCANAAN STRATEGIS: MEDIPREDICT AI
1. PROJECT OVERVIEW
MediPredict AI adalah sistem pendukung keputusan klinis (Clinical Decision Support System) berbasis Web yang menggunakan algoritma SVM (Support Vector Machine) untuk mengklasifikasikan 41 jenis penyakit berdasarkan 133 gejala. Aplikasi ini dirancang untuk menangani ambiguitas data dunia nyata dengan memberikan hasil berbasis probabilitas, bukan sekadar prediksi tunggal.
2. ALUR APLIKASI (SYSTEM FLOW) - ANTISIPASI DATA REAL
Untuk menangani masalah "model bingung" atau "input minimal", alur aplikasi dimodifikasi sebagai berikut:
Input Layer (Frontend): * User memilih gejala melalui Smart Search.
Validation Check: Jika user memilih < 3 gejala, sistem memberikan peringatan bahwa hasil mungkin tidak akurat.
Processing Layer (Backend - FastAPI):
Vectorization: Mengubah input menjadi array biner [0, 1] sepanjang 133 fitur.
Inference (Probability Mode): Menggunakan predict_proba() (bukan predict()) untuk mendapatkan skor keyakinan untuk ke-41 penyakit.
Ambiguity Logic: * Jika Confidence Score tertinggi < 40%, sistem akan mengembalikan status "Ambiguous/Inconclusive".
Sistem mengambil Top 3 prediksi tertinggi untuk mendeteksi potensi komplikasi.
Result Layer: * Menampilkan hasil utama dan kemungkinan penyakit pendamping.
Menyertakan Medical Disclaimer yang dinamis berdasarkan tingkat keyakinan model.
3. CORE FEATURES (PROFESSIONAL GRADE)
Smart Multi-Symptom Search: Komponen pencarian berbasis kategori untuk navigasi 133 gejala tanpa membuat user pusing.
Probability Dashboard (Confidence Meter): Visualisasi seberapa yakin AI terhadap prediksinya (misal: "85% Kecenderungan GERD").
Top-3 Differential Diagnosis: Menampilkan 3 kemungkinan penyakit teratas untuk mengantisipasi kasus gejala yang tumpang tindih atau komplikasi.
Dynamic Warning System: Notifikasi otomatis jika user memasukkan gejala yang secara medis jarang terjadi bersamaan (bertolak belakang).
Professional PDF Report: Laporan hasil diagnosis yang rapi untuk dibawa ke dokter manusia.
Encyclopedia & Precautionary Advice: Informasi langkah pertama yang harus dilakukan berdasarkan penyakit yang terdeteksi.
4. TECH STACK (SCALABLE & MODULAR)
Frontend: Next.js 14 (App Router) + Tailwind CSS + Shadcn/UI (untuk komponen Combobox gejala yang elegan).
Backend: FastAPI (Python) untuk eksekusi model ML yang cepat dan asinkron.
Machine Learning: Scikit-learn (SVM Model dengan probability=True).
Database: Supabase (PostgreSQL) untuk menyimpan data penyakit, gejala, dan riwayat user.
State Management: Zustand atau React Query untuk mengelola data input gejala.
5. DATABASE SCHEMA
Table: diseases (Informasi Penyakit)
Column
Type
Description
id
serial (PK)
ID unik penyakit
name
varchar
Nama penyakit (ID/EN)
description
text
Penjelasan mendalam
precaution
text[]
Array langkah pencegahan
severity
varchar
Level: Low, Medium, High

Table: symptoms (Master Data 133 Gejala)
Column
Type
Description
id
serial (PK)
ID sesuai urutan fitur model (0-132)
symptom_key
varchar
Nama teknis (sesuai dataset)
display_name
varchar
Nama ramah pengguna (Indonesian)
category
varchar
Kategori (misal: Kulit, Sendi, Pernapasan)

Table: diagnostic_history
Column
Type
Description
id
uuid (PK)
ID Riwayat
user_id
uuid (FK)
Relasi ke tabel User
input_vector
text
JSON string dari gejala yang dipilih
top_predictions
jsonb
Menyimpan Top 3 penyakit & probabilitasnya
created_at
timestamp
Waktu diagnosis

💡 STRATEGI PENANGANAN OVERFITTING & BINGUNG
Untuk menjawab keraguan Anda mengenai model yang "bingung" di data real:
Thresholding: Jika probabilitas tertinggi sangat rendah (misal < 0.35), aplikasi tidak akan menampilkan "Penyakit Anda adalah X", melainkan "Sistem tidak dapat menentukan diagnosis yang pasti. Mohon tambahkan gejala lain atau konsultasikan ke dokter."
Top-K Analysis: Daripada hanya satu jawaban, tampilkan 3 besar. Jika user menginput gejala komplikasi, kemungkinan besar dua penyakit terkait akan muncul di Top 1 dan Top 2.
Confidence Check: Jika selisih probabilitas antara Top 1 dan Top 2 sangat tipis (misal < 5%), sistem akan memberi catatan: "Gejala Anda menunjukkan kemiripan kuat antara dua kondisi berikut."
