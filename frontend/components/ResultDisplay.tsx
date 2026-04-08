'use client';

import { PredictionResponse } from '@/types';
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  FileText,
} from 'lucide-react';

interface ResultDisplayProps {
  result: PredictionResponse;
  onBack: () => void;
}

const getConfidenceColor = (level: string) => {
  switch (level) {
    case 'High':
      return 'text-green-600 bg-green-100';
    case 'Medium':
      return 'text-yellow-600 bg-yellow-100';
    case 'Low':
      return 'text-orange-600 bg-orange-100';
    case 'Ambiguous':
      return 'text-red-600 bg-red-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

const getConfidenceIcon = (level: string) => {
  switch (level) {
    case 'High':
      return <CheckCircle className="h-6 w-6" />;
    case 'Medium':
      return <TrendingUp className="h-6 w-6" />;
    case 'Low':
      return <AlertTriangle className="h-6 w-6" />;
    case 'Ambiguous':
      return <AlertCircle className="h-6 w-6" />;
    default:
      return <AlertCircle className="h-6 w-6" />;
  }
};

export default function ResultDisplay({ result, onBack }: ResultDisplayProps) {
  const topPrediction = result.top_predictions[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="inline-flex items-center text-gray-700 hover:text-blue-600 mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Diagnosis Baru
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Hasil Analisis</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Warnings */}
        {result.warning && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <p className="text-sm text-yellow-900">{result.warning}</p>
            </div>
          </div>
        )}

        {result.conflicting_warnings.map((warning, index) => (
          <div key={index} className="bg-orange-50 border-l-4 border-orange-400 p-4 mb-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
              <p className="text-sm text-orange-900">{warning}</p>
            </div>
          </div>
        ))}

        {/* Confidence Level */}
        <div className={`rounded-lg p-6 mb-6 ${getConfidenceColor(result.confidence_level)}`}>
          <div className="flex items-center space-x-3 mb-3">
            {getConfidenceIcon(result.confidence_level)}
            <h2 className="text-xl font-bold">
              Tingkat Kepercayaan: {result.confidence_level}
            </h2>
          </div>
          <p className="text-sm opacity-90">{result.recommendation}</p>
        </div>

        {/* Top Prediction */}
        {topPrediction && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-blue-600 text-white px-4 py-2 rounded-full font-bold text-lg">
                #1
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                {topPrediction.disease}
              </h3>
            </div>

            {/* Confidence Meter */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Confidence Score</span>
                <span className="text-lg font-bold text-blue-600">
                  {topPrediction.percentage}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all"
                  style={{ width: `${topPrediction.probability * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>Probabilitas:</strong> {topPrediction.probability.toFixed(4)}
              </p>
            </div>
          </div>
        )}

        {/* Alternative Predictions */}
        {result.top_predictions.length > 1 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Prediksi Alternatif
            </h3>
            <div className="space-y-3">
              {result.top_predictions.slice(1).map((prediction, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full font-semibold text-sm">
                        #{index + 2}
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        {prediction.disease}
                      </h4>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">
                        {prediction.percentage}
                      </div>
                      <div className="text-xs text-gray-500">
                        {prediction.probability.toFixed(4)}
                      </div>
                    </div>
                  </div>
                  {/* Mini confidence bar */}
                  <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-400 h-2 rounded-full transition-all"
                      style={{ width: `${prediction.probability * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Summary Info */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Informasi Diagnosis
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Gejala Dianalisis</p>
              <p className="text-2xl font-bold text-gray-900">{result.symptom_count}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Waktu Proses</p>
              <p className="text-2xl font-bold text-gray-900">
                {result.processing_time.toFixed(3)}s
              </p>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <FileText className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-yellow-900 mb-2">Medical Disclaimer</h4>
              <p className="text-sm text-yellow-800">
                Hasil prediksi ini adalah <strong>alat bantu pendukung</strong>, bukan diagnosis final. 
                SELALU konsultasikan dengan dokter atau tenaga medis kompeten untuk verifikasi dan 
                penanganan yang tepat.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
