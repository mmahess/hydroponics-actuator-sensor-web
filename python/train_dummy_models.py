import os
# pyrefly: ignore [missing-import]
import joblib
# pyrefly: ignore [missing-import]
import numpy as np
from sklearn.ensemble import RandomForestClassifier

def train_and_save_dummy_models():
    # Buat direktori python/models jika belum ada
    os.makedirs('python/models', exist_ok=True)
    print("Mempersiapkan data pelatihan acak sesuai ambang batas sensor...")

    # Generate 100 baris data dummy sensor acak
    # Input order: pH, TDS, water_level, DHT_temp, DHT_humidity, water_temp
    np.random.seed(42)
    X = np.random.rand(150, 6)
    
    # pH: skala 0-14
    X[:, 0] = 4.0 + X[:, 0] * 5.0
    # TDS: skala 0-2000 (PPM)
    X[:, 1] = 500 + X[:, 1] * 1200
    # water_level: skala 0-3
    X[:, 2] = X[:, 2] * 3.0
    # DHT_temp: skala 15-40 (°C)
    X[:, 3] = 18 + X[:, 3] * 20
    # DHT_humidity: skala 30-95 (%)
    X[:, 4] = 40 + X[:, 4] * 50
    # water_temp: skala 15-35 (°C)
    X[:, 5] = 18 + X[:, 5] * 15

    # Aturan dasar pelabelan klasifikasi (Target output)
    # add_water (Pompa air): Aktif jika water_level < 1.5 atau water_temp > 28
    y_add_water = (X[:, 2] < 1.5) | (X[:, 5] > 28)
    
    # nutrients_adder (Pompa nutrisi): Aktif jika TDS < 800
    y_nutrients_adder = X[:, 1] < 800
    
    # pH_reducer (pH Down): Aktif jika pH > 6.5
    y_pH_reducer = X[:, 0] > 6.5
    
    # humidifier: Aktif jika DHT_temp > 32 atau DHT_humidity < 50
    y_humidifier = (X[:, 3] > 32) | (X[:, 4] < 50)

    models_map = {
        'add_water': y_add_water,
        'nutrients_adder': y_nutrients_adder,
        'pH_reducer': y_pH_reducer,
        'humidifier': y_humidifier
    }

    for name, y in models_map.items():
        # Latih model Random Forest Classifier sederhana
        clf = RandomForestClassifier(n_estimators=15, random_state=42)
        clf.fit(X, y.astype(int))
        
        # Simpan ke file .joblib
        model_filepath = f'python/models/{name}_model.joblib'
        joblib.dump(clf, model_filepath)
        print(f"-> Model '{name}' berhasil dilatih & disimpan ke: {model_filepath}")

if __name__ == '__main__':
    train_and_save_dummy_models()
