import os
# pyrefly: ignore [missing-import]
import joblib
from flask import Flask, request, jsonify

app = Flask(__name__)

# Tentukan direktori penyimpanan model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODELS_DIR = os.path.join(BASE_DIR, 'models')

# Kamus untuk menyimpan model yang telah dimuat
models = {}
actuators = ['add_water', 'nutrients_adder', 'pH_reducer', 'humidifier']

print("==================================================")
print("  Memuat Model Random Forest (.joblib) Ke Memori  ")
print("==================================================")

for name in actuators:
    model_path = os.path.join(MODELS_DIR, f'{name}_model.joblib')
    if os.path.exists(model_path):
        try:
            models[name] = joblib.load(model_path)
            print(f"[SUCCESS] Model '{name}' berhasil dimuat.")
        except Exception as e:
            print(f"[ERROR] Gagal memuat model '{name}': {e}")
    else:
        print(f"[WARNING] File model untuk '{name}' tidak ditemukan di {model_path}")

print("==================================================")

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'Payload data sensor kosong'}), 400

        # Ambil nilai sensor dan konversi ke tipe numerik yang tepat
        # Urutan input harus cocok dengan urutan saat training:
        # 1. pH, 2. TDS, 3. water_level, 4. DHT_temp, 5. DHT_humidity, 6. water_temp
        features = [
            float(data.get('pH', 0)),
            int(data.get('TDS', 0)),
            float(data.get('water_level', 0)),
            float(data.get('DHT_temp', 0)),
            float(data.get('DHT_humidity', 0)),
            float(data.get('water_temp', 0))
        ]

        # Buat format input 2D array untuk Scikit-Learn
        X_new = [features]

        # Lakukan prediksi untuk masing-masing aktuator
        predictions = {}
        for name in actuators:
            if name in models:
                # sklearn .predict() mengembalikan array numpy [0] atau [1]
                pred_val = models[name].predict(X_new)[0]
                predictions[name] = bool(pred_val)
            else:
                # Fallback mati jika model tidak tersedia
                predictions[name] = False

        return jsonify(predictions)

    except Exception as e:
        return jsonify({'error': f'Terjadi error saat prediksi: {str(e)}'}), 500

if __name__ == '__main__':
    print("Server Flask Integrasi ML Hidroponik Aktif di http://127.0.0.1:5000")
    app.run(host='127.0.0.1', port=5000, debug=False)
