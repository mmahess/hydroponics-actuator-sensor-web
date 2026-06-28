import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function About() {
    const clusterProfiles = [
        {
            id: 0,
            name: 'Cluster 0: Kondisi Optimal (Nutrisi Stabil)',
            pH: '5.63',
            TDS: '996.05 PPM',
            water: '33% (Lvl 1.00)',
            temp: '24.48 °C',
            humidity: '68.01%',
            waterTemp: '21.55 °C',
            desc: 'Kondisi lingkungan hidroponik yang paling ideal dan seimbang untuk mendukung pertumbuhan vegetatif tanaman secara optimal.',
            themeColor: 'border-emerald-300 dark:border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-500/5 text-emerald-800 dark:text-emerald-400'
        },
        {
            id: 1,
            name: 'Cluster 1: Nutrisi Rendah & Air Melimpah',
            pH: '5.73',
            TDS: '772.02 PPM',
            water: '66% (Lvl 2.00)',
            temp: '23.24 °C',
            humidity: '74.06%',
            waterTemp: '21.51 °C',
            desc: 'Menunjukkan kondisi air penampung yang melimpah namun kepekatan garam nutrisi memudar (rendah), memerlukan penambahan nutrisi A & B.',
            themeColor: 'border-blue-300 dark:border-blue-500/20 bg-blue-50/30 dark:bg-blue-500/5 text-blue-800 dark:text-blue-400'
        },
        {
            id: 2,
            name: 'Cluster 2: Nutrisi Pekat & Air Menyusut',
            pH: '6.79',
            TDS: '1265.10 PPM',
            water: '31% (Lvl 0.94)',
            temp: '25.24 °C',
            humidity: '65.63%',
            waterTemp: '21.40 °C',
            desc: 'Ketinggian air mendekati kosong, memicu larutan nutrisi memekat sangat tinggi dan derajat keasaman pH meningkat ke arah basa.',
            themeColor: 'border-amber-300 dark:border-amber-500/20 bg-amber-50/30 dark:bg-amber-500/5 text-amber-800 dark:text-amber-400'
        },
        {
            id: 3,
            name: 'Cluster 3: Kelebihan Nutrisi (TDS Tinggi)',
            pH: '5.73',
            TDS: '1318.30 PPM',
            water: '48% (Lvl 1.44)',
            temp: '23.83 °C',
            humidity: '77.98%',
            waterTemp: '21.53 °C',
            desc: 'Tingkat kepekatan nutrisi melebihi ambang ideal meskipun volume air cukup stabil. Berisiko menyebabkan daun terbakar jika dibiarkan.',
            themeColor: 'border-rose-300 dark:border-rose-500/20 bg-rose-50/30 dark:bg-rose-500/5 text-rose-800 dark:text-rose-400'
        }
    ];

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                        Tentang Proyek Smart Farming
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Penjelasan Ilmiah Integrasi Data Mining & Machine Learning pada Sistem Hidroponik
                    </p>
                </div>
            }
        >
            <Head title="Tentang Proyek" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Latar Belakang */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-indigo-500/10 p-2 text-indigo-600 dark:text-indigo-400">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Latar Belakang Smart Farming</h3>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            Hidroponik merupakan metode budidaya tanaman tanpa tanah yang sangat bergantung pada stabilitas parameter kimia dan fisika air larutan nutrisi. Perubahan suhu udara, kelembapan, kepekatan mineral (TDS), dan keasaman (pH) yang tidak terkontrol dapat menyebabkan gagal panen.
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            Aplikasi ini hadir untuk menjembatani sistem kontrol pertanian fisik dengan ilmu **Kecerdasan Buatan (AI)**. Melalui data historis sensor IoT sebanyak **50.572 baris data**, kita menerapkan metode pengelompokan (*Clustering*) untuk memprofilkan lingkungan dan model klasifikasi (*Random Forest*) untuk mengotomatisasi saklar pompa dan humidifier secara presisi.
                        </p>
                    </div>

                    {/* Pembagian AI 1: K-Means */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-teal-500/10 p-2 text-teal-600 dark:text-teal-400">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">K-Means Clustering: Profiling Lingkungan</h3>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            Algoritma **K-Means Clustering** digunakan untuk mengelompokkan data historis sensor ke dalam 4 klaster alami berdasarkan kemiripan karakteristik fiturnya. Hasil pengelompokan rata-rata tiap klaster dari analisis data mining adalah sebagai berikut:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {clusterProfiles.map((cluster) => (
                                <div key={cluster.id} className={`border rounded-xl p-5 space-y-3 ${cluster.themeColor}`}>
                                    <h4 className="font-bold text-sm">{cluster.name}</h4>
                                    <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                                        <div className="bg-white/40 dark:bg-black/20 p-1.5 rounded text-center">pH: {cluster.pH}</div>
                                        <div className="bg-white/40 dark:bg-black/20 p-1.5 rounded text-center">TDS: {cluster.TDS}</div>
                                        <div className="bg-white/40 dark:bg-black/20 p-1.5 rounded text-center">Air: {cluster.water}</div>
                                        <div className="bg-white/40 dark:bg-black/20 p-1.5 rounded text-center">Suhu: {cluster.temp}</div>
                                        <div className="bg-white/40 dark:bg-black/20 p-1.5 rounded text-center">Humid: {cluster.humidity}</div>
                                        <div className="bg-white/40 dark:bg-black/20 p-1.5 rounded text-center">Suhu Air: {cluster.waterTemp}</div>
                                    </div>
                                    <p className="text-xs leading-relaxed opacity-90">{cluster.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pembagian AI 2: Random Forest */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-orange-500/10 p-2 text-orange-600 dark:text-orange-400">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Random Forest Classifier: Prediksi Aktuator</h3>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            Untuk mengotomatisasi tindakan koreksi (mengaktifkan pompa penambah air bersih, pompa nutrisi pekat, penetral pH, dan humidifier), sistem menggunakan algoritma **Random Forest Classifier** yang dilatih tanpa penskalaan buatan (*no scaling*).
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                            <div className="border border-gray-100 dark:border-gray-850 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/10 text-center">
                                <span className="block text-xs font-bold text-gray-500 dark:text-gray-400">Akurasi Pompa Air</span>
                                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">99.90%</span>
                            </div>
                            <div className="border border-gray-100 dark:border-gray-850 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/10 text-center">
                                <span className="block text-xs font-bold text-gray-500 dark:text-gray-400">Akurasi Pompa Nutrisi</span>
                                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">99.99%</span>
                            </div>
                            <div className="border border-gray-100 dark:border-gray-850 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/10 text-center">
                                <span className="block text-xs font-bold text-gray-500 dark:text-gray-400">Akurasi pH Reducer</span>
                                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">99.94%</span>
                            </div>
                            <div className="border border-gray-100 dark:border-gray-850 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/10 text-center">
                                <span className="block text-xs font-bold text-gray-500 dark:text-gray-400">Akurasi Humidifier</span>
                                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">99.97%</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed pt-2">
                            *Catatan Pengujian: Tingginya nilai akurasi ini dikarenakan dataset memiliki batas transisi nilai keputusan yang konsisten antara kondisi anomali sensor dengan respon pompa fisik lapangan.*
                        </p>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
