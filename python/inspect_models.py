import os
import joblib

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODELS_DIR = os.path.join(BASE_DIR, 'models')
actuators = ['add_water', 'nutrients_adder', 'pH_reducer', 'humidifier']

print("==================================================")
print("           INSPEKSI MODEL RANDOM FOREST           ")
print("==================================================")

for name in actuators:
    model_path = os.path.join(MODELS_DIR, f'{name}_model.joblib')
    if os.path.exists(model_path):
        print(f"\n[Model: {name}]")
        try:
            model = joblib.load(model_path)
            print(f"  Tipe Kelas        : {type(model)}")
            if hasattr(model, 'n_features_in_'):
                print(f"  Jumlah Fitur      : {model.n_features_in_}")
            if hasattr(model, 'feature_names_in_'):
                print(f"  Nama Fitur (Colab): {list(model.feature_names_in_)}")
            else:
                print("  Nama Fitur (Colab): (Tidak tersimpan / Model dilatih menggunakan numpy array mentah)")
            
            if hasattr(model, 'classes_'):
                print(f"  Kelas Output      : {model.classes_}")
        except Exception as e:
            print(f"  [ERROR] Gagal memuat: {e}")
    else:
        print(f"\n[Model: {name}] File tidak ditemukan di {model_path}")
print("\n==================================================")
