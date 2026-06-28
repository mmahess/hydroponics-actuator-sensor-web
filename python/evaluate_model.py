import os
import joblib
import pandas as pd
from sklearn.metrics import accuracy_score, classification_report

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODELS_DIR = os.path.join(BASE_DIR, 'models')
csv_path = os.path.join(BASE_DIR, 'IoTData --Raw--.csv')

# Muat model
models = {}
actuators = ['add_water', 'nutrients_adder', 'pH_reducer', 'humidifier']
for name in actuators:
    model_path = os.path.join(MODELS_DIR, f'{name}_model.joblib')
    if os.path.exists(model_path):
        models[name] = joblib.load(model_path)

# Baca CSV
print("Membaca dan memproses dataset...")
df = pd.read_csv(csv_path)

# Siapkan input features: pH, TDS, water_level, DHT_temp, DHT_humidity, water_temp
X = df[['pH', 'TDS', 'water_level', 'DHT_temp', 'DHT_humidity', 'water_temp']]

print("\n==================================================")
print("     EVALUASI AKURASI MODEL RANDOM FOREST DI WEB  ")
print("==================================================")

for name in actuators:
    if name in models:
        # Siapkan target actual (ganti NaN dengan OFF, lalu petakan ON=1, lainnya=0)
        y_actual = df[name].fillna('OFF').astype(str).str.strip().str.upper().apply(lambda x: 1 if x == 'ON' else 0)
        
        # Prediksi menggunakan model yang terpasang
        print(f"Menghitung prediksi untuk aktuator: {name}...")
        y_pred = models[name].predict(X)
        
        # Hitung akurasi
        acc = accuracy_score(y_actual, y_pred)
        print(f"-> Akurasi '{name}': {acc * 100:.4f}%")
    else:
        print(f"Model '{name}' tidak tersedia untuk dievaluasi.")

print("==================================================")
