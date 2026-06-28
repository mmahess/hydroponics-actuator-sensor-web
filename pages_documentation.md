# Dokumentasi Halaman Aplikasi Web (Pages & Routes)

Dokumen ini menjelaskan struktur navigasi, rute, file React, serta fungsi dari setiap halaman yang ada pada aplikasi **Smart Farming Hidroponik (HydroSmart AI)** untuk mempermudah penyusunan laporan proyek akhir Anda.

---

## 1. Daftar Halaman Publik & Autentikasi

### A. Landing Page (Welcome)
*   **Rute / URL**: `/`
*   **File Page**: [Welcome.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/Welcome.jsx)
*   **Deskripsi & Fungsi**: 
    Halaman utama publik untuk memperkenalkan sistem *HydroSmart AI*. Dilengkapi dengan desain bertema agrikultur digital premium, kartu pratinjau status aktuator otomatis, serta tombol navigasi langsung menuju halaman login/register bagi operator.

### B. Login Page
*   **Rute / URL**: `/login`
*   **File Page**: [Login.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/Auth/Login.jsx)
*   **Deskripsi & Fungsi**:
    Halaman masuk sistem bagi Admin dan Operator. Didesain ulang menggunakan konsep *glassmorphism* dengan latar belakang pendaran gradien hijau organik.

### C. Register Page
*   **Rute / URL**: `/register`
*   **File Page**: [Register.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/Auth/Register.jsx)
*   **Deskripsi & Fungsi**:
    Halaman pendaftaran untuk membuat akun operator baru ke dalam sistem.

---

## 2. Halaman Inti Pemantauan & Analisis (Dashboard)

### A. Dashboard Utama
*   **Rute / URL**: `/dashboard`
*   **File Page**: [Dashboard.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/Dashboard.jsx)
*   **Deskripsi & Fungsi**:
    Pusat pemantauan real-time. Menampilkan:
    *   Indikator status integrasi Machine Learning secara langsung: **Random Forest ML (ONLINE)** atau **Fallback Rule-Based (OFFLINE)**.
    *   Panel 6 parameter sensor fisik dengan lencana batas kenyamanan tanaman (Normal, Warning, Bahaya).
    *   Status 4 aktuator hidroponik terkomputerisasi.
    *   Statistik jumlah data, ringkasan rerata parameter sensor, dan tabel 10 riwayat sensor teratas.

### B. Profil Lingkungan K-Means (Clustering)
*   **Rute / URL**: `/environmental-profile`
*   **File Page**: [Index.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/EnvironmentalProfile/Index.jsx)
*   **Deskripsi & Fungsi**:
    Halaman analisis pembagian kondisi lingkungan. Menampilkan 4 kartu referensi profil klaster (Cluster 0-3), bilah formulir pencarian sensor dinamis, serta tabel riwayat sensor lengkap dengan warna lencana identifikasi klaster berbasis algoritma K-Means.

### C. Detail Rekomendasi Klaster
*   **Rute / URL**: `/environmental-profile/cluster/{cluster_id}`
*   **File Page**: [ClusterDetails.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/EnvironmentalProfile/ClusterDetails.jsx)
*   **Deskripsi & Fungsi**:
    Halaman khusus yang menampilkan visualisasi rerata nilai sensor untuk klaster yang dipilih, penjelasan ciri-ciri fisik lingkungan, serta rekomendasi penanganan hidroponik (seperti dosis sirkulasi, penambahan air baku, atau pengenceran nutrisi).

---

## 3. Modul Prediksi Aktuator Random Forest (Simulasi)

### A. Formulir Simulasi Prediksi Baru
*   **Rute / URL**: `/actuator-prediction/new`
*   **File Page**: [Create.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/ActuatorPrediction/Create.jsx)
*   **Deskripsi & Fungsi**:
    Formulir yang digunakan oleh operator untuk memasukkan data sensor simulasi secara manual guna melihat respon keputusan menyala/matinya 4 jenis aktuator secara virtual.

### B. Hasil Keputusan Prediksi Aktuator
*   **Rute / URL**: `/actuator-prediction/result/{history_id}`
*   **File Page**: [Result.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/ActuatorPrediction/Result.jsx)
*   **Deskripsi & Fungsi**:
    Menampilkan data sensor yang diinput, visualisasi glowing neon dari aktuator yang diaktifkan oleh algoritma Random Forest, rekomendasi penanganan otomatis, serta **Kartu Analisis Profil K-Means** (kalkulasi jarak Euclidean dinamis) untuk mendeteksi profil data simulasi tersebut masuk ke klaster mana.

### C. Riwayat Simulasi Prediksi
*   **Rute / URL**: `/actuator-prediction`
*   **File Page**: [Index.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/ActuatorPrediction/Index.jsx)
*   **Deskripsi & Fungsi**:
    Tabel log pencatatan riwayat pengujian simulasi aktuator yang pernah dilakukan oleh operator di sistem lengkap dengan paginasi.

---

## 4. Halaman Khusus Manajemen (Admin Only)

### A. Kelola Data Sensor (CRUD)
*   **Rute / URL**: `/sensor-data` (serta `/sensor-data/create`, `/sensor-data/{id}/edit`)
*   **File Page**: [Index.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/SensorData/Index.jsx), [Create.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/SensorData/Create.jsx), [Edit.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/SensorData/Edit.jsx)
*   **Deskripsi & Fungsi**:
    Halaman khusus bagi Admin untuk mengelola data sensor mentah (CRUD). Saat Admin menyimpan data baru atau memperbarui data lama, sistem di backend otomatis menghitung klaster K-Means yang tepat sebelum data disimpan ke database.

### B. Kelola Pengguna (CRUD)
*   **Rute / URL**: `/users` (serta `/users/{id}/edit`)
*   **File Page**: [Index.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/Users/Index.jsx), [Edit.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/Users/Edit.jsx)
*   **Deskripsi & Fungsi**:
    Halaman pengelolaan akun pengguna sistem. Hanya diakses oleh Admin untuk memantau daftar operator, mengubah peran wewenang (role), atau menghapus akun operator lain. Dilengkapi fitur pencegahan demosi diri sendiri (*self-demotion*) dan hapus diri sendiri (*self-delete*) demi keamanan akun utama.

---

## 5. Halaman Informasi Akademik & Panduan

### A. Tentang Proyek (About)
*   **Rute / URL**: `/about`
*   **File Page**: [About.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/About.jsx)
*   **Deskripsi & Fungsi**:
    Halaman yang menjelaskan latar belakang ilmiah integrasi Kecerdasan Buatan (K-Means & Random Forest) dalam pertanian hidroponik, tabel visual koordinat centroid K-Means, serta laporan akurasi tinggi (lebih dari 99%) model Random Forest untuk bahan pertanggungjawaban akademis.

### B. Dokumentasi Sistem
*   **Rute / URL**: `/documentation`
*   **File Page**: [Documentation.jsx](file:///c:/Users/USER/Desktop/Folder%20Kuliah/MATKUL%20SMS%204/WEB%20FRAMEWORK/uas/resources/js/Pages/Documentation.jsx)
*   **Deskripsi & Fungsi**:
    Halaman panduan operasional sistem dan langkah troubleshooting server ML Python Flask untuk mempermudah pemeliharaan sistem di masa mendatang.
