import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Documentation() {
    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                        Panduan Penggunaan Sistem
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Dokumentasi Operasional dan Panduan Teknis Simulasi Sistem Smart Farming
                    </p>
                </div>
            }
        >
            <Head title="Panduan & Dokumentasi" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Alur Kerja Sistem */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-indigo-500/10 p-2 text-indigo-600 dark:text-indigo-400">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Alur Operasional Penggunaan</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                            <div className="border border-gray-100 dark:border-gray-850 p-5 rounded-xl bg-gray-50/30 dark:bg-gray-800/5 space-y-2">
                                <h4 className="font-bold text-gray-900 dark:text-white">1. Pantau Dashboard</h4>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    Lihat status rata-rata kumulatif parameter larutan bak hidroponik, riwayat data telemetri IoT terbaru, dan status menyala dari saklar aktuator fisik secara real-time.
                                </p>
                            </div>
                            <div className="border border-gray-100 dark:border-gray-855 p-5 rounded-xl bg-gray-50/30 dark:bg-gray-800/5 space-y-2">
                                <h4 className="font-bold text-gray-900 dark:text-white">2. Simulasi Prediksi</h4>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    Buka menu "Prediksi Aktuator" &rarr; "Mulai Prediksi Baru". Masukkan data sensor manual (misalnya dari pengamatan langsung) untuk melihat prediksi respon saklar pompa dari model Random Forest.
                                </p>
                            </div>
                            <div className="border border-gray-100 dark:border-gray-850 p-5 rounded-xl bg-gray-50/30 dark:bg-gray-800/5 space-y-2">
                                <h4 className="font-bold text-gray-900 dark:text-white">3. Evaluasi & Profiling</h4>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    Buka menu "Profil Lingkungan" untuk mencari dan menyortir klasifikasi profil data sensor ke dalam 4 klaster K-Means guna memantau pola kesehatan lingkungan jangka panjang.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Panduan Teknis & Troubleshooting */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-red-500/10 p-2 text-red-600 dark:text-red-400">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Panduan Teknis (Troubleshooting Server ML)</h3>
                        </div>

                        <div className="space-y-4">
                            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                Sistem integrasi AI ini terbagi menjadi dua server independen. Jika server prediksi Machine Learning mengalami kendala (misal: port ditutup atau python terhenti), Laravel akan otomatis beralih ke logika Rule-Based untuk keamanan sistem.
                            </p>
                            
                            <div className="border border-yellow-200 dark:border-yellow-500/20 bg-yellow-50/50 dark:bg-yellow-500/5 p-5 rounded-xl space-y-2">
                                <h4 className="text-sm font-bold text-yellow-800 dark:text-yellow-400">Cara Mengaktifkan Server Flask ML (Jika Status Offline):</h4>
                                <ol className="list-decimal list-inside text-xs text-yellow-700 dark:text-yellow-400/80 space-y-1.5 leading-relaxed">
                                    <li>Buka terminal / CMD baru di folder proyek Anda.</li>
                                    <li>Pastikan dependensi pustaka Python sudah terpasang: <code className="bg-white/60 dark:bg-black/35 px-1 rounded font-mono">pip install -r python/requirements.txt</code></li>
                                    <li>Jalankan perintah server Flask: <code className="bg-white/60 dark:bg-black/35 px-1 rounded font-mono">python python/predict_service.py</code></li>
                                    <li>Server Flask akan aktif di alamat port lokal <code className="bg-white/60 dark:bg-black/35 px-1 rounded font-mono">http://127.0.0.1:5000</code> dan siap menerima request kalkulasi prediksi.</li>
                                </ol>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
