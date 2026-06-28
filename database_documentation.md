# Dokumentasi Struktur Database & ERD Proyek Smart Farming

Dokumen ini menjelaskan rancangan basis data (*database schema*) yang digunakan dalam proyek **Smart Farming Hidroponik**. Basis data ini menyimpan data akun operator, log sensor fisik IoT untuk pemodelan klastering (K-Means), dan riwayat uji simulasi kendali aktuator (Random Forest).

---

## 1. Entity Relationship Diagram (ERD)

Berikut adalah diagram hubungan antar entitas (ERD) dalam proyek ini yang digambarkan menggunakan notasi Crow's Foot (Mermaid Syntax):

```mermaid
erDiagram
    USERS ||--o{ PREDICTION_HISTORIES : "melakukan"
    
    USERS {
        bigint id PK
        string name "Nama Pengguna"
        string email UK "Email unik untuk login"
        timestamp email_verified_at "Waktu verifikasi email"
        string password "Password terenkripsi (bcrypt)"
        string role "Peran wewenang: admin | user"
        string remember_token "Token otentikasi sesi"
        timestamp created_at "Waktu registrasi akun"
        timestamp updated_at "Waktu akun diperbarui"
    }

    SENSOR_DATA {
        bigint id PK
        double pH "Derajat keasaman larutan (0-14)"
        integer TDS "Kepekatan nutrisi larutan (PPM)"
        double water_level "Ketinggian bak air (skala 0-3)"
        double DHT_temp "Suhu udara lingkungan (°C)"
        double DHT_humidity "Kelembapan udara (%)"
        double water_temp "Suhu air larutan (°C)"
        integer cluster "Indeks klaster K-Means (0-3, nullable)"
        timestamp created_at "Waktu data sensor masuk"
        timestamp updated_at "Waktu data sensor diperbarui"
    }

    PREDICTION_HISTORIES {
        bigint id PK
        bigint user_id FK "Relasi ke tabel users (nullable)"
        double pH "Input pH Air simulasi"
        integer TDS "Input kepekatan TDS simulasi"
        double water_level "Input Tinggi Air simulasi"
        double DHT_temp "Input Suhu Udara simulasi"
        double DHT_humidity "Input Kelembapan simulasi"
        double water_temp "Input Suhu Air simulasi"
        boolean add_water "Output pompa air: 1 (ON) | 0 (OFF)"
        boolean nutrients_adder "Output pompa nutrisi: 1 (ON) | 0 (OFF)"
        boolean pH_reducer "Output pH reducer: 1 (ON) | 0 (OFF)"
        boolean humidifier "Output humidifier: 1 (ON) | 0 (OFF)"
        timestamp created_at "Waktu pengujian simulasi"
        timestamp updated_at "Waktu log simulasi diperbarui"
    }
```

---

## 2. Struktur Spesifikasi Tabel

### A. Tabel `users`
Tabel ini digunakan untuk mengelola data akun pengguna/operator sistem yang memiliki wewenang akses tersendiri.

| Nama Kolom | Tipe Data | Atribut | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `bigint` | Primary Key, Auto Increment | Identifikasi unik untuk setiap akun pengguna. |
| `name` | `varchar(255)` | Required | Nama lengkap pengguna. |
| `email` | `varchar(255)` | Unique, Required | Alamat email unik untuk keperluan otentikasi (login). |
| `email_verified_at`| `timestamp` | Nullable | Waktu verifikasi email ketika pertama kali diaktifkan. |
| `password` | `varchar(255)` | Required | Kata sandi akun yang dienkripsi menggunakan algoritma Bcrypt. |
| `role` | `varchar(255)` | Default: `'user'` | Menentukan level hak akses pengguna (`admin` atau `user`). |
| `remember_token` | `varchar(100)` | Nullable | Token pengingat sesi masuk pengguna (*remember me*). |
| `created_at` | `timestamp` | Nullable | Waktu pembuatan baris akun pengguna. |
| `updated_at` | `timestamp` | Nullable | Waktu perubahan/pembaruan informasi akun pengguna. |

---

### B. Tabel `sensor_data`
Tabel ini mencatat log pembacaan sensor fisik dari lapangan hidroponik. Data pada tabel ini digunakan sebagai landasan analisis *clustering* (profiling lingkungan) K-Means.

| Nama Kolom | Tipe Data | Atribut | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `bigint` | Primary Key, Auto Increment | Identifikasi unik setiap rekaman sensor. |
| `pH` | `double` | Required | Nilai tingkat asam basa larutan nutrisi (skala 0 - 14). |
| `TDS` | `integer` | Required | Nilai kepekatan garam pupuk terlarut (skala PPM). |
| `water_level` | `double` | Required | Volume air di bak penampungan (skala 0 - 3). |
| `DHT_temp` | `double` | Required | Suhu udara di sekitar tanaman (°C). |
| `DHT_humidity` | `double` | Required | Persentase kelembapan relatif udara sekitar (%). |
| `water_temp` | `double` | Required | Suhu air larutan nutrisi (°C). |
| `cluster` | `integer` | Nullable | Indeks klasifikasi klaster K-Means (angka `0, 1, 2,` atau `3`). |
| `created_at` | `timestamp` | Nullable | Waktu data sensor tercatat masuk ke database. |
| `updated_at` | `timestamp` | Nullable | Waktu data sensor diperbarui di database. |

---

### C. Tabel `prediction_histories`
Tabel ini digunakan untuk mencatat riwayat log dari pengujian simulasi kendali aktuator (prediksi pompa) yang dilakukan oleh pengguna menggunakan algoritma klasifikasi Random Forest.

| Nama Kolom | Tipe Data | Atribut | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `bigint` | Primary Key, Auto Increment | Identifikasi unik setiap baris log simulasi prediksi. |
| `user_id` | `bigint` | Foreign Key (Set Null), Nullable | Relasi ke `users.id` (siapa pengguna yang memicu prediksi). |
| `pH` | `double` | Required | Angka pH yang diinputkan saat simulasi. |
| `TDS` | `integer` | Required | Angka kepekatan TDS yang diinputkan saat simulasi. |
| `water_level` | `double` | Required | Angka Tinggi Air (skala 0-3) yang diinputkan saat simulasi. |
| `DHT_temp` | `double` | Required | Angka Suhu Udara yang diinputkan saat simulasi. |
| `DHT_humidity` | `double` | Required | Angka Kelembapan Udara yang diinputkan saat simulasi. |
| `water_temp` | `double` | Required | Angka Suhu Air yang diinputkan saat simulasi. |
| `add_water` | `boolean` | Required | Respon prediksi pompa air bersih (`1` = ON, `0` = OFF). |
| `nutrients_adder`| `boolean` | Required | Respon prediksi pompa nutrisi (`1` = ON, `0` = OFF). |
| `pH_reducer` | `boolean` | Required | Respon prediksi pompa penetral pH asam (`1` = ON, `0` = OFF). |
| `humidifier` | `boolean` | Required | Respon prediksi alat pembuat kabut (`1` = ON, `0` = OFF). |
| `created_at` | `timestamp` | Nullable | Waktu simulasi dihitung dan dicatat. |
| `updated_at` | `timestamp` | Nullable | Waktu baris riwayat prediksi diperbarui. |
