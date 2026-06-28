import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        pH: '',
        TDS: '',
        water_level: '',
        DHT_temp: '',
        DHT_humidity: '',
        water_temp: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('actuator-prediction.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                            Simulasi Prediksi Aktuator Baru
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Masukkan data sensor hidroponik secara manual untuk memprediksi respon aktuator
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="Simulasi Prediksi Aktuator Baru" />

            <div className="py-6">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Panduan Input */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">Petunjuk Pengisian</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                            Form ini digunakan untuk menguji fungsionalitas sistem pendukung keputusan (aktuator). Anda dapat memasukkan nilai sensor mentah hasil pembacaan fisik lapangan atau hasil rata-rata klaster data mining (misal: Cluster 2 dengan pH 6.79, TDS 1265, water_level 0.94, dsb.) untuk melihat aktuator mana yang menyala secara otomatis.
                        </p>
                    </div>

                    {/* Form Input */}
                    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* pH */}
                            <div>
                                <label htmlFor="pH" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Derajat Keasaman (pH)
                                </label>
                                <input
                                    id="pH"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    max="14"
                                    placeholder="Rentang: 0 - 14 (misal: 5.63)"
                                    value={data.pH}
                                    onChange={(e) => setData('pH', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-350 bg-white dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.pH ? 'border-rose-550 focus:border-rose-500 focus:ring-rose-500' : ''}`}
                                    required
                                />
                                {errors.pH && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.pH}</p>}
                            </div>

                            {/* TDS */}
                            <div>
                                <label htmlFor="TDS" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Kepekatan Nutrisi (TDS - PPM)
                                </label>
                                <input
                                    id="TDS"
                                    type="number"
                                    step="1"
                                    min="0"
                                    max="5000"
                                    placeholder="Rentang: 0 - 5000 (misal: 996)"
                                    value={data.TDS}
                                    onChange={(e) => setData('TDS', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-355 bg-white dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.TDS ? 'border-rose-550 focus:border-rose-500 focus:ring-rose-500' : ''}`}
                                    required
                                />
                                {errors.TDS && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.TDS}</p>}
                            </div>

                            {/* Water Level */}
                            <div>
                                <label htmlFor="water_level" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Ketinggian Air (Skala 0 - 3)
                                </label>
                                <input
                                    id="water_level"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    max="3"
                                    placeholder="Skala 0-3 (misal: 1.00 atau 0.94)"
                                    value={data.water_level}
                                    onChange={(e) => setData('water_level', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-355 bg-white dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.water_level ? 'border-rose-550 focus:border-rose-500 focus:ring-rose-500' : ''}`}
                                    required
                                />
                                <p className="mt-1 text-[10px] text-gray-450 dark:text-gray-500">
                                    Panduan: 0 (Kosong), 1 (33% Air), 2 (66% Air), 3 (99% Air penuh). Mendukung pecahan desimal.
                                </p>
                                {errors.water_level && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.water_level}</p>}
                            </div>

                            {/* DHT Temp */}
                            <div>
                                <label htmlFor="DHT_temp" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Suhu Udara Lingkungan (°C)
                                </label>
                                <input
                                    id="DHT_temp"
                                    type="number"
                                    step="0.1"
                                    min="-10"
                                    max="60"
                                    placeholder="Rentang: -10 - 60 (misal: 24.48)"
                                    value={data.DHT_temp}
                                    onChange={(e) => setData('DHT_temp', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-355 bg-white dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.DHT_temp ? 'border-rose-550 focus:border-rose-500 focus:ring-rose-500' : ''}`}
                                    required
                                />
                                {errors.DHT_temp && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.DHT_temp}</p>}
                            </div>

                            {/* DHT Humidity */}
                            <div>
                                <label htmlFor="DHT_humidity" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Kelembapan Udara (%)
                                </label>
                                <input
                                    id="DHT_humidity"
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="100"
                                    placeholder="Rentang: 0 - 100 (misal: 68.01)"
                                    value={data.DHT_humidity}
                                    onChange={(e) => setData('DHT_humidity', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-355 bg-white dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.DHT_humidity ? 'border-rose-550 focus:border-rose-500 focus:ring-rose-500' : ''}`}
                                    required
                                />
                                {errors.DHT_humidity && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.DHT_humidity}</p>}
                            </div>

                            {/* Water Temp */}
                            <div>
                                <label htmlFor="water_temp" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Suhu Air Larutan (°C)
                                </label>
                                <input
                                    id="water_temp"
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="50"
                                    placeholder="Rentang: 0 - 50 (misal: 21.55)"
                                    value={data.water_temp}
                                    onChange={(e) => setData('water_temp', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-355 bg-white dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.water_temp ? 'border-rose-550 focus:border-rose-500 focus:ring-rose-500' : ''}`}
                                    required
                                />
                                {errors.water_temp && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.water_temp}</p>}
                            </div>

                        </div>

                        {/* Submit Actions */}
                        <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex justify-end gap-3">
                            <Link
                                href={route('actuator-prediction.index')}
                                className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition shadow disabled:opacity-50"
                            >
                                {processing ? 'Memproses Prediksi...' : 'Kirim & Hitung Prediksi'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
