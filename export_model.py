"""
Export SVM Model dari Notebook ke Production-Ready Format

Script ini akan:
1. Load dataset dari Kaggle
2. Retrain SVM dengan probability=True
3. Save model ke .pkl file
4. Save symptoms list ke .pkl file
5. Validate model yang di-export
"""

import pandas as pd
import numpy as np
import joblib
import kagglehub
from sklearn.svm import SVC
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
from sklearn.preprocessing import LabelEncoder

print("="*80)
print("🚀 MEDI_PREDICT AI - SVM MODEL EXPORTER")
print("="*80)

# ============================================
# 1. LOAD DATASET
# ============================================
print("\n📥 Step 1: Loading dataset...")
dataset_path = kagglehub.dataset_download("kaushil268/disease-prediction-using-machine-learning")

train_df = pd.read_csv(f"{dataset_path}/Training.csv")
test_df = pd.read_csv(f"{dataset_path}/Testing.csv")

print(f"✓ Training dataset: {train_df.shape}")
print(f"✓ Testing dataset: {test_df.shape}")

# ============================================
# 2. PREPARE DATA
# ============================================
print("\n🔧 Step 2: Preparing data...")

# Get symptom columns (all columns except 'prognosis' and 'Unnamed: 133')
symptom_columns = [col for col in train_df.columns if col not in ['prognosis', 'Unnamed: 133']]
print(f"✓ Jumlah gejala: {len(symptom_columns)}")

# Combine train & test
df_train = train_df[symptom_columns + ['prognosis']].copy()
df_test = test_df[symptom_columns + ['prognosis']].copy()

# Handle NaN values
df_train = df_train.fillna(0)
df_test = df_test.fillna(0)

# Encode target
le = LabelEncoder()
df_train['prognosis_encoded'] = le.fit_transform(df_train['prognosis'])
df_test['prognosis_encoded'] = le.transform(df_test['prognosis'])

X_train = df_train[symptom_columns].values
y_train = df_train['prognosis_encoded'].values
X_test = df_test[symptom_columns].values
y_test = df_test['prognosis_encoded'].values

print(f"✓ Features shape: {X_train.shape}")
print(f"✓ Classes: {len(le.classes_)} diseases")

# ============================================
# 3. TRAIN SVM WITH PROBABILITY=TRUE
# ============================================
print("\n🎯 Step 3: Training SVM with probability=True...")

# Best hyperparameters dari notebook
svm_model = SVC(
    kernel='rbf',
    C=0.1,
    gamma='scale',
    degree=3,
    coef0=0.0,
    probability=True,  # WAJIB untuk predict_proba()
    random_state=42
)

print("⏳ Training... (ini akan memakan waktu beberapa menit)")
svm_model.fit(X_train, y_train)
print("✓ Model training selesai!")

# ============================================
# 4. VALIDATE MODEL
# ============================================
print("\n📊 Step 4: Validating model...")

# Training accuracy
train_acc = accuracy_score(y_train, svm_model.predict(X_train))
print(f"✓ Training Accuracy: {train_acc*100:.2f}%")

# Testing accuracy
test_acc = accuracy_score(y_test, svm_model.predict(X_test))
print(f"✓ Testing Accuracy: {test_acc*100:.2f}%")

# Test predict_proba
test_proba = svm_model.predict_proba(X_test[:5])
print(f"✓ predict_proba() shape: {test_proba.shape}")
print(f"✓ Sum of probabilities: {test_proba.sum(axis=1)}")

# Classification report (show sample for first 5 classes)
print("\n📋 Classification Report (Test Set):")
print(classification_report(y_test, svm_model.predict(X_test)))

# ============================================
# 5. SAVE MODEL & ARTIFACTS
# ============================================
print("\n💾 Step 5: Saving model and artifacts...")

import os
os.makedirs('model', exist_ok=True)

# Save SVM model
model_path = 'model/svm_best.pkl'
joblib.dump(svm_model, model_path)
print(f"✓ Model saved: {model_path}")

# Save label encoder
le_path = 'model/label_encoder.pkl'
joblib.dump(le, le_path)
print(f"✓ Label encoder saved: {le_path}")

# Save symptoms list
symptoms_path = 'model/symptoms_list.pkl'
joblib.dump(symptom_columns, symptoms_path)
print(f"✓ Symptoms list saved: {symptoms_path} ({len(symptom_columns)} symptoms)")

# ============================================
# 6. VALIDATE SAVED MODEL
# ============================================
print("\n✅ Step 6: Validating saved model...")

# Load model back
loaded_model = joblib.load(model_path)
loaded_le = joblib.load(le_path)
loaded_symptoms = joblib.load(symptoms_path)

# Test prediction
test_pred = loaded_model.predict(X_test[:3])
test_proba = loaded_model.predict_proba(X_test[:3])

print(f"✓ Loaded model predictions: {test_pred}")
print(f"✓ Probability shape: {test_proba.shape}")
print(f"✓ Top predictions: {loaded_le.inverse_transform(test_pred)}")

# Verify symptoms count
print(f"✓ Symptoms count: {len(loaded_symptoms)}")

# ============================================
# 7. CREATE SAMPLE PREDICTION
# ============================================
print("\n🧪 Step 7: Sample prediction test...")

# Ambil 1 sample dari test
sample_idx = 0
sample_symptoms = X_test[sample_idx]
actual_disease = le.inverse_transform([y_test[sample_idx]])[0]

# Predict
pred_idx = loaded_model.predict([sample_symptoms])[0]
pred_proba = loaded_model.predict_proba([sample_symptoms])[0]
predicted_disease = loaded_le.inverse_transform([pred_idx])[0]

# Get top 3
top3_idx = np.argsort(pred_proba)[::-1][:3]
top3_diseases = loaded_le.inverse_transform(top3_idx)
top3_probabilities = pred_proba[top3_idx][::-1]

print(f"\n📝 Sample Input (Index {sample_idx}):")
print(f"   Actual: {actual_disease}")
print(f"   Predicted: {predicted_disease}")
print(f"   Confidence: {top3_probabilities[0]*100:.2f}%")
print(f"\n🏆 Top 3 Predictions:")
for i, (disease, prob) in enumerate(zip(top3_diseases, top3_probabilities), 1):
    print(f"   {i}. {disease}: {prob*100:.2f}%")

# ============================================
# SUMMARY
# ============================================
print("\n" + "="*80)
print("🎉 EXPORT SELESAI!")
print("="*80)
print(f"\n📦 Artifacts yang telah dibuat:")
print(f"   ✓ Model: {model_path}")
print(f"   ✓ Label Encoder: {le_path}")
print(f"   ✓ Symptoms List: {symptoms_path}")
print(f"\n📊 Model Performance:")
print(f"   ✓ Training Accuracy: {train_acc*100:.2f}%")
print(f"   ✓ Testing Accuracy: {test_acc*100:.2f}%")
print(f"   ✓ Support predict_proba(): YES")
print(f"   ✓ Number of classes: {len(le.classes_)}")
print(f"   ✓ Number of features: {len(symptom_columns)}")
print(f"\n✅ Model siap digunakan untuk deployment!")
print("="*80)
