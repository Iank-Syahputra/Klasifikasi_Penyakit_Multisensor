'use client';

import { useState, useEffect } from 'react';
import { getAllDiseases, getDiseaseDetail } from '@/lib/api';
import { Disease } from '@/types';
import {
  Search,
  ArrowLeft,
  BookOpen,
  AlertTriangle,
  Shield,
  Activity,
  Users,
  Clock,
  X,
} from 'lucide-react';
import Link from 'next/link';

export default function DiseasesPage() {
  const [diseases, setDiseases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    const loadDiseases = async () => {
      try {
        const response = await getAllDiseases();
        setDiseases(response.diseases);
      } catch (error) {
        console.error('Failed to load diseases:', error);
      } finally {
        setLoading(false);
      }
    };
    loadDiseases();
  }, []);

  const handleDiseaseClick = async (id: string) => {
    setDetailLoading(true);
    try {
      const response = await getDiseaseDetail(id);
      setSelectedDisease(response.disease);
    } catch (error) {
      console.error('Failed to load disease detail:', error);
    } finally {
      setDetailLoading(false);
    }
  };

  const filteredDiseases = diseases.filter(disease =>
    disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    disease.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (selectedDisease) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <button
              onClick={() => setSelectedDisease(null)}
              className="inline-flex items-center text-gray-700 hover:text-blue-600"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Kembali
            </button>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {selectedDisease.name}
              </h1>
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {selectedDisease.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(selectedDisease.severity)}`}>
                  {selectedDisease.severity === 'High' ? '🔴' : selectedDisease.severity === 'Medium' ? '🟡' : '🟢'}{' '}
                  {selectedDisease.severity}
                </span>
              </div>
            </div>

            <div className="prose max-w-none">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Deskripsi</h3>
                <p className="text-gray-700 leading-relaxed">{selectedDisease.description}</p>
              </div>

              {selectedDisease.common_symptoms && selectedDisease.common_symptoms.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Gejala Umum</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedDisease.common_symptoms.map((symptom, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                      >
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedDisease.precautions && selectedDisease.precautions.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    <Shield className="inline h-5 w-5 mr-1" />
                    Langkah Pencegahan
                  </h3>
                  <ul className="space-y-2">
                    {selectedDisease.precautions.map((precaution, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-green-600 mt-1">✓</span>
                        <span className="text-gray-700">{precaution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedDisease.risk_factors && selectedDisease.risk_factors.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    <Users className="inline h-5 w-5 mr-1" />
                    Faktor Risiko
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedDisease.risk_factors.map((factor, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm"
                      >
                        {factor}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedDisease.when_to_see_doctor && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-red-900 mb-1">Kapan Harus ke Dokter</h3>
                      <p className="text-sm text-red-800">{selectedDisease.when_to_see_doctor}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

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
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Ensiklopedia Penyakit</h1>
              <p className="text-sm text-gray-600">Informasi lengkap tentang 41 jenis penyakit</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari penyakit atau kategori..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Diseases Grid */}
        {loading ? (
          <div className="text-center py-12">
            <Activity className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">Memuat data penyakit...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDiseases.map(disease => (
              <button
                key={disease.id}
                onClick={() => handleDiseaseClick(disease.id)}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow text-left"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900 flex-1">
                    {disease.name}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(disease.severity)}`}>
                    {disease.severity}
                  </span>
                </div>
                <p className="text-sm text-blue-600 mb-2">{disease.category}</p>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {disease.description_short}
                </p>
              </button>
            ))}
          </div>
        )}

        {filteredDiseases.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600">Tidak ada penyakit yang ditemukan</p>
          </div>
        )}
      </main>
    </div>
  );
}
