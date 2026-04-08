'use client';

import { useState, useEffect } from 'react';
import { getAllSymptoms, predictDisease } from '@/lib/api';
import { Symptom } from '@/types';
import {
  Search,
  CheckCircle,
  AlertTriangle,
  Activity,
  ArrowLeft,
  Loader2,
  X,
} from 'lucide-react';
import Link from 'next/link';
import ResultDisplay from '@/components/ResultDisplay';

export default function DiagnosisPage() {
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSymptoms = async () => {
      try {
        const response = await getAllSymptoms();
        setSymptoms(response.symptoms);
      } catch (err) {
        setError('Gagal memuat data gejala. Pastikan backend sudah berjalan.');
      }
    };
    loadSymptoms();
  }, []);

  // Get unique categories
  const categories = ['all', ...new Set(symptoms.map(s => s.category))];

  // Filter symptoms based on search and category
  const filteredSymptoms = symptoms.filter(symptom => {
    const matchesSearch = symptom.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         symptom.key.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || symptom.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleSymptom = (key: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(key)
        ? prev.filter(s => s !== key)
        : [...prev, key]
    );
  };

  const handlePredict = async () => {
    if (selectedSymptoms.length < 3) {
      setError('⚠️ Minimum 3 gejala diperlukan untuk prediksi yang akurat');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const predictionResult = await predictDisease(selectedSymptoms);
      setResult(predictionResult);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Terjadi kesalahan saat prediksi');
    } finally {
      setLoading(false);
    }
  };

  const removeSymptom = (key: string) => {
    setSelectedSymptoms(prev => prev.filter(s => s !== key));
  };

  if (result) {
    return <ResultDisplay result={result} onBack={() => setResult(null)} />;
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
              <Activity className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Diagnosis Penyakit</h1>
              <p className="text-sm text-gray-600">Pilih gejala yang Anda alami</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Warning if less than 3 symptoms */}
        {selectedSymptoms.length > 0 && selectedSymptoms.length < 3 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="text-sm text-yellow-900 font-medium">
                  Pilih minimal 3 gejala untuk hasil yang akurat
                </p>
                <p className="text-xs text-yellow-700 mt-1">
                  Saat ini: {selectedSymptoms.length} gejala (minimum: 3)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Selected Symptoms */}
        {selectedSymptoms.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Gejala Terpilih ({selectedSymptoms.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {selectedSymptoms.map(key => {
                const symptom = symptoms.find(s => s.key === key);
                return (
                  <span
                    key={key}
                    className="inline-flex items-center px-3 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                  >
                    {symptom?.name || key}
                    <button
                      onClick={() => removeSymptom(key)}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </span>
                );
              })}
            </div>
            <button
              onClick={handlePredict}
              disabled={loading || selectedSymptoms.length < 3}
              className="mt-4 w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Menganalisis...
                </span>
              ) : (
                '🔍 Analisis Penyakit'
              )}
            </button>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
              <p className="text-sm text-red-900">{error}</p>
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari gejala..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category === 'all' ? 'Semua' : category}
              </button>
            ))}
          </div>

          {/* Symptoms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
            {filteredSymptoms.map(symptom => {
              const isSelected = selectedSymptoms.includes(symptom.key);
              return (
                <button
                  key={symptom.key}
                  onClick={() => toggleSymptom(symptom.key)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center ${
                        isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && <CheckCircle className="h-4 w-4 text-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {symptom.name}
                      </p>
                      <p className="text-xs text-gray-500">{symptom.category}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
