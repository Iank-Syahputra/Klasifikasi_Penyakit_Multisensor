export interface Symptom {
  key: string;
  name: string;
  category: string;
}

export interface Disease {
  id: string;
  name: string;
  category: string;
  severity: string;
  description: string;
  description_short: string;
  common_symptoms: string[];
  precautions: string[];
  when_to_see_doctor: string;
  risk_factors: string[];
}

export interface Prediction {
  disease: string;
  probability: number;
  percentage: string;
}

export interface PredictionResponse {
  success: boolean;
  top_predictions: Prediction[];
  confidence_level: 'High' | 'Medium' | 'Low' | 'Ambiguous' | 'Invalid';
  warning: string | null;
  conflicting_warnings: string[];
  symptom_count: number;
  processing_time: number;
  recommendation: string;
}

export interface DiseasesResponse {
  success: boolean;
  count: number;
  diseases: Array<{
    id: string;
    name: string;
    category: string;
    severity: string;
    description_short: string;
  }>;
}

export interface DiseaseDetailResponse {
  success: boolean;
  disease: Disease;
}

export interface SymptomsResponse {
  success: boolean;
  count: number;
  symptoms: Symptom[];
}
