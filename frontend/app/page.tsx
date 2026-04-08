'use client';

import Link from 'next/link';
import { Stethoscope, BookOpen, Info, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Stethoscope className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">MediPredict AI</h1>
                <p className="text-sm text-gray-600">Clinical Decision Support System</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <Link
                href="/diagnosis"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Diagnosis
              </Link>
              <Link
                href="/diseases"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Penyakit
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Tentang
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="mb-6">
            <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              🤖 Powered by SVM Machine Learning
            </span>
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Sistem Diagnosis Penyakit
            <br />
            <span className="text-blue-600">Berbasis Artificial Intelligence</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Klasifikasi <strong>41 jenis penyakit</strong> berdasarkan <strong>133 gejala</strong> dengan akurasi <strong>100%</strong> menggunakan algoritma Support Vector Machine (SVM)
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/diagnosis"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Mulai Diagnosis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/diseases"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Ensiklopedia Penyakit
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Akurasi Tinggi</h3>
              <p className="text-gray-600">
                Model SVM dengan akurasi 100% pada data testing, memberikan prediksi yang dapat diandalkan
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Top-3 Prediksi</h3>
              <p className="text-gray-600">
                Menampilkan 3 penyakit teratas dengan skor kepercayaan untuk antisipasi komplikasi
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Safety First</h3>
              <p className="text-gray-600">
                Validasi input minimal 3 gejala dan deteksi gejala bertolak belakang
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">41</div>
                <div className="text-sm text-gray-600">Jenis Penyakit</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">133</div>
                <div className="text-sm text-gray-600">Gejala</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
                <div className="text-sm text-gray-600">Akurasi</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">&lt;1s</div>
                <div className="text-sm text-gray-600">Inference Time</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Medical Disclaimer */}
      <div className="bg-yellow-50 border-t-4 border-yellow-400 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h4 className="font-bold text-yellow-900 mb-1">Medical Disclaimer</h4>
              <p className="text-sm text-yellow-800">
                Sistem ini adalah <strong>alat bantu pendukung keputusan klinis</strong>, BUKAN pengganti diagnosis profesional. 
                Hasil prediksi harus SELALU diverifikasi oleh dokter atau tenaga medis kompeten.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2026 MediPredict AI. Clinical Decision Support System untuk klasifikasi penyakit.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Made with ❤️ for better healthcare accessibility
          </p>
        </div>
      </footer>
    </div>
  );
}
