'use client';

import Link from 'next/link';
import { ArrowLeft, Brain, Database, Target, Shield, Zap, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-gray-700 hover:text-blue-600 mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Kembali
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tentang MediPredict AI</h1>
            <p className="text-sm text-gray-600">Informasi sistem dan metodologi</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Apa itu MediPredict AI?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>MediPredict AI</strong> adalah sistem pendukung keputusan klinis (Clinical Decision Support System) 
            yang menggunakan algoritma <strong>Machine Learning Support Vector Machine (SVM)</strong> untuk 
            mengklasifikasikan <strong>41 jenis penyakit</strong> berdasarkan <strong>133 gejala</strong> yang dialami pasien.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Sistem ini dirancang untuk membantu tenaga medis dalam mendiagnosis kondisi pasien secara 
            <strong> cepat </strong> dan <strong> akurat </strong> dengan memberikan prediksi berbasis probabilitas.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Brain className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Machine Learning SVM</h3>
            <p className="text-gray-600">
              Menggunakan algoritma Support Vector Machine dengan kernel RBF untuk klasifikasi multikelas yang akurat
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Database className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Database Komprehensif</h3>
            <p className="text-gray-600">
              41 jenis penyakit dan 133 gejala dengan informasi lengkap dalam Bahasa Indonesia
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Top-3 Predictions</h3>
            <p className="text-gray-600">
              Menampilkan 3 penyakit teratas dengan skor kepercayaan untuk antisipasi komplikasi
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Safety Features</h3>
            <p className="text-gray-600">
              Validasi input minimal 3 gejala dan deteksi gejala yang bertolak belakang
            </p>
          </div>
        </div>

        {/* Model Performance */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Performa Model</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-1">100%</div>
              <div className="text-sm text-gray-600">Training Accuracy</div>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-1">100%</div>
              <div className="text-sm text-gray-600">Testing Accuracy</div>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-1">100%</div>
              <div className="text-sm text-gray-600">F1-Score</div>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Zap className="h-8 w-8 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-orange-600 mb-1">&lt;1s</div>
              <div className="text-sm text-gray-600">Inference Time</div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Model Configuration</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Algorithm:</span>
                <span className="ml-2 font-medium">Support Vector Machine (SVM)</span>
              </div>
              <div>
                <span className="text-gray-600">Kernel:</span>
                <span className="ml-2 font-medium">Radial Basis Function (RBF)</span>
              </div>
              <div>
                <span className="text-gray-600">C Parameter:</span>
                <span className="ml-2 font-medium">0.1</span>
              </div>
              <div>
                <span className="text-gray-600">Gamma:</span>
                <span className="ml-2 font-medium">scale</span>
              </div>
              <div>
                <span className="text-gray-600">Number of Classes:</span>
                <span className="ml-2 font-medium">41 diseases</span>
              </div>
              <div>
                <span className="text-gray-600">Number of Features:</span>
                <span className="ml-2 font-medium">133 symptoms</span>
              </div>
            </div>
          </div>
        </div>

        {/* Confidence Levels */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Tingkat Kepercayaan</h2>
          <p className="text-gray-700 mb-6">
            Sistem memberikan prediksi berbasis probabilitas dengan tingkat kepercayaan:
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                ≥80%
              </div>
              <div>
                <h3 className="font-bold text-green-900">High Confidence</h3>
                <p className="text-sm text-green-700">Model sangat yakin dengan prediksi ini</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-yellow-50 rounded-lg">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                60-79%
              </div>
              <div>
                <h3 className="font-bold text-yellow-900">Medium Confidence</h3>
                <p className="text-sm text-yellow-700">Prediksi cukup yakin, konsultasi dokter disarankan</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                40-59%
              </div>
              <div>
                <h3 className="font-bold text-orange-900">Low Confidence</h3>
                <p className="text-sm text-orange-700">Prediksi kurang yakin, pertimbangkan gejala tambahan</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                &lt;40%
              </div>
              <div>
                <h3 className="font-bold text-red-900">Ambiguous</h3>
                <p className="text-sm text-red-700">Sistem tidak dapat menentukan diagnosis yang pasti</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dataset Source */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Sumber Data</h2>
          <p className="text-gray-700 mb-4">
            Dataset yang digunakan untuk training dan testing model berasal dari:
          </p>
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>Source:</strong> Kaggle - kaushil268/disease-prediction-using-machine-learning
              <br />
              <strong>Training Samples:</strong> 4,920 records
              <br />
              <strong>Testing Samples:</strong> 42 records
              <br />
              <strong>Total Features:</strong> 133 symptoms
              <br />
              <strong>Target Classes:</strong> 41 diseases
            </p>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="bg-red-50 border-2 border-red-400 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <Shield className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xl font-bold text-red-900 mb-2">Disclaimer Medis</h3>
              <p className="text-sm text-red-800 mb-3">
                Sistem ini adalah <strong>alat bantu pendukung keputusan klinis</strong>, BUKAN pengganti 
                diagnosis profesional. Hasil prediksi harus SELALU diverifikasi oleh dokter atau tenaga 
                medis kompeten.
              </p>
              <ul className="text-sm text-red-800 space-y-1">
                <li>✓ Gunakan sebagai referensi awal untuk diagnosis</li>
                <li>✓ Konsultasikan hasil prediksi ke dokter</li>
                <li>✗ Jangan self-diagnosis berdasarkan prediksi AI</li>
                <li>✗ Jangan menggantikan pemeriksaan medis lengkap</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2026 MediPredict AI. Clinical Decision Support System.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Made with ❤️ for better healthcare accessibility
          </p>
        </div>
      </footer>
    </div>
  );
}
