# HydroSmart AI 🌿🤖
### Smart Farming & IoT Hydroponics Management System with AI Integration

**HydroSmart AI** adalah platform web modern untuk monitoring dan otomasi sistem pertanian hidroponik berbasis IoT (Internet of Things) yang diintegrasikan dengan kecerdasan buatan. Aplikasi ini menggabungkan analisis **K-Means Clustering** untuk profiling kondisi lingkungan hidroponik dan algoritma klasifikasi **Random Forest** untuk kendali aktuator/pompa secara cerdas.

---

## 🚀 Fitur Utama

1. **Monitoring Parameter Real-Time**: Pemantauan 6 parameter krusial hidroponik:
   * 🧪 Derajat Keasaman Air (pH)
   * 🧂 Kepekatan Larutan Nutrisi (TDS - PPM)
   * 💧 Ketinggian Wadah Air (Water Level)
   * 🌡️ Suhu Udara Lingkungan (DHT Temp)
   * 🌫️ Kelembapan Udara Lingkungan (DHT Humidity)
   * 🌡️ Suhu Larutan Air (Water Temp)
2. **K-Means Clustering Profiling**: Sistem mengelompokkan kondisi lingkungan hidroponik menjadi 4 klaster utama secara otomatis:
   * **Cluster 0**: Kondisi Optimal (Nutrisi Stabil)
   * **Cluster 1**: Nutrisi Rendah & Air Melimpah
   * **Cluster 2**: Nutrisi Pekat & Air Menyusut
   * **Cluster 3**: Kelebihan Nutrisi (TDS Sangat Tinggi)
3. **Smart Actuator Control (Random Forest)**: Pengambilan keputusan nyala/mati otomatis untuk 4 aktuator berdasarkan prediksi model machine learning:
   * 🚰 Pompa Air Bersih (`add_water`)
   * 🧪 Pompa Cairan Nutrisi (`nutrients_adder`)
   * 🍋 Pompa Penurun pH (`pH_reducer`)
   * 🌫️ Humidifier Kabut (`humidifier`)
4. **Robust Fallback Mechanism**: Ketahanan sistem tinggi. Jika Flask Microservice Python offline, Laravel otomatis mendeteksi kegagalan koneksi dan mengalihkan logika kendali ke *Rule-Based Simulation* agar aplikasi tetap berjalan normal.
5. **Manajemen Pengguna & CRUD Sensor (Admin Only)**: Hak akses khusus admin untuk mengelola dataset sensor dan akun operator.
6. **Simulasi Prediksi Manual & Log Riwayat**: Operator dapat mencoba memasukkan data sensor secara manual untuk simulasi dan mencatat riwayat hasil keputusan pompa.

---

## 🛠️ Tech Stack

### Backend & Frontend (Web App)
* **Framework**: Laravel 12 & Inertia.js (React)
* **CSS Styling**: Vanilla CSS & TailwindCSS (Modern Dark/Light Mode & Glassmorphism)
* **Database**: SQLite (dapat dikonfigurasi ke MySQL/PostgreSQL)

### Machine Learning Service (Python Microservice)
* **Python**: Versi 3.8+
* **Framework API**: Flask
* **Libraries**: `scikit-learn`, `joblib`, `numpy`, `pandas`
* **Models**: 4 model Random Forest terlatih dalam format `.joblib`

---

## 🗺️ Entity Relationship Diagram (ERD)

Sistem menggunakan relasi antartabel database sebagai berikut:

```mermaid
erGuide
erDiagram
    USERS ||--o{ PREDICTION_HISTORIES : "melakukan"
    
    USERS {
        bigint id PK
        string name "Nama Pengguna"
        string email UK "Email unik untuk login"
        string password "Password terenkripsi"
        string role "Peran wewenang: admin | user"
        timestamp created_at
        timestamp updated_at
    }

    SENSOR_DATA {
        bigint id PK
        double pH "Derajat keasaman larutan"
        integer TDS "Kepekatan nutrisi larutan"
        double water_level "Ketinggian bak air"
        double DHT_temp "Suhu udara lingkungan"
        double DHT_humidity "Kelembapan udara"
        double water_temp "Suhu air larutan"
        integer cluster "Indeks klaster K-Means (0-3)"
        timestamp created_at
        timestamp updated_at
    }

    PREDICTION_HISTORIES {
        bigint id PK
        bigint user_id FK "Relasi ke tabel users"
        double pH "Input pH Air"
        integer TDS "Input kepekatan TDS"
        double water_level "Input Tinggi Air"
        double DHT_temp "Input Suhu Udara"
        double DHT_humidity "Input Kelembapan"
        double water_temp "Input Suhu Air"
        boolean add_water "Output pompa air"
        boolean nutrients_adder "Output pompa nutrisi"
        boolean pH_reducer "Output pH reducer"
        boolean humidifier "Output humidifier"
        timestamp created_at
        timestamp updated_at
    }
```

---

## 💻 Cara Menjalankan Aplikasi Secara Lokal

Ikuti langkah-langkah di bawah untuk menjalankan ekosistem aplikasi ini:

### 1. Persiapan Proyek Web (Laravel & React)
Buka terminal baru di folder utama proyek, kemudian jalankan:
```bash
# Pasang dependensi PHP (Composer)
composer install

# Salin konfigurasi environment & atur database
copy .env.example .env
php artisan key:generate

# Lakukan migrasi skema tabel & seeder admin default
php artisan migrate --seed

# Pasang dependensi NodeJS (React)
npm install

# Jalankan server aset hot-reload Vite
npm run dev
```

Buka terminal kedua dan jalankan server lokal Laravel:
```bash
php artisan serve
```
Aplikasi Laravel kini aktif di: `http://127.0.0.1:8000`.

### 2. Persiapan Python Machine Learning Service
Buka terminal ketiga di folder utama proyek, kemudian jalankan:
```bash
# Masuk ke direktori python / persiapkan requirements
pip install -r python/requirements.txt

# Jalankan Flask microservice untuk inferensi Random Forest
python python/predict_service.py
```
Flask Microservice kini aktif mendengarkan di: `http://127.0.0.1:5000`.

---

## 📂 Dokumentasi Tambahan

Untuk panduan yang lebih mendalam, silakan baca dokumentasi proyek berikut:
* 📁 **[Dokumentasi Halaman & Rute URL](pages_documentation.md)**
* 📁 **[Dokumentasi Database & Spesifikasi Kolom](database_documentation.md)**
