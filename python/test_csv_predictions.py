import os
import joblib
import pandas as pd
import numpy as np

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
print("Membaca data dari CSV...")
df = pd.read_csv(csv_path)

# Cari baris yang bervariasi untuk pengujian (misalnya ada ON dan OFF)
test_rows = []
# Cari baris dengan target menyala (ON) dan mati (OFF) untuk diuji
# Kita ganti NaN menjadi "OFF" untuk target aktuator
for act in actuators:
    df[act] = df[act].fillna('OFF').astype(str).str.strip().str.upper()

# Ambil 10 baris pertama untuk sampel pengujian awal
print("\n=== Menguji 10 Baris Pertama ===")
for i in range(10):
    row = df.iloc[i]
    
    # Input sensor
    pH = float(row['pH'])
    TDS = float(row['TDS'])
    water_level = float(row['water_level'])
    DHT_temp = float(row['DHT_temp'])
    DHT_humidity = float(row['DHT_humidity'])
    water_temp = float(row['water_temp'])
    
    X_test = [[pH, TDS, water_level, DHT_temp, DHT_humidity, water_temp]]
    
    print(f"\nBaris {i+1} (ID: {row['id']}):")
    print(f"  Inputs: pH={pH}, TDS={TDS}, Level Air={water_level}, Suhu Udara={DHT_temp}, Kelembapan={DHT_humidity}, Suhu Air={water_temp}")
    
    for act in actuators:
        actual = row[act] == 'ON'
        if act in models:
            pred = bool(models[act].predict(X_test)[0])
        else:
            pred = "Model tidak terpasang"
            
        status_match = "COCOK" if actual == pred else "TIDAK COCOK !!!"
        print(f"  Aktuator [{act}]: Aktual={actual} | Prediksi={pred} -> {status_match}")

# Mari kita cari beberapa baris acak di mana add_water bernilai ON
print("\n=== Mencari baris acak di mana add_water = ON ===")
on_rows = df[df['add_water'] == 'ON'].head(3)
for idx, row in on_rows.iterrows():
    pH = float(row['pH'])
    TDS = float(row['TDS'])
    water_level = float(row['water_level'])
    DHT_temp = float(row['DHT_temp'])
    DHT_humidity = float(row['DHT_humidity'])
    water_temp = float(row['water_temp'])
    X_test = [[pH, TDS, water_level, DHT_temp, DHT_humidity, water_temp]]
    print(f"\nBaris {idx} (ID: {row['id']}):")
    print(f"  Inputs: pH={pH}, TDS={TDS}, Level Air={water_level}")
    for act in actuators:
        actual = row[act] == 'ON'
        pred = bool(models[act].predict(X_test)[0]) if act in models else None
        print(f"  [{act}]: Aktual={actual} | Prediksi={pred} -> {'COCOK' if actual == pred else 'TIDAK COCOK !!!'}")
