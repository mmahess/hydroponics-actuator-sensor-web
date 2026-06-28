import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ sensorData }) {
    const { data, setData, put, processing, errors } = useForm({
        pH: sensorData.pH || '',
        TDS: sensorData.TDS || '',
        water_level: sensorData.water_level || '',
        DHT_temp: sensorData.DHT_temp || '',
        DHT_humidity: sensorData.DHT_humidity || '',
        water_temp: sensorData.water_temp || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('sensor-data.update', sensorData.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                        Edit Data Sensor #{sensorData.id}
                    </h2>
                    <p className="text-sm text-gray-650 dark:text-gray-400">
                        Perbarui parameter data sensor fisik di dalam dataset training
                    </p>
                </div>
            }
        >
            <Head title={`Edit Data Sensor #${sensorData.id}`} />

            <div className="py-6">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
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
                                    value={data.pH}
                                    onChange={(e) => setData('pH', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-300 dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.pH ? 'border-rose-500' : ''}`}
                                    required
                                />
                                {errors.pH && <p className="mt-1 text-xs text-rose-600">{errors.pH}</p>}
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
                                    value={data.TDS}
                                    onChange={(e) => setData('TDS', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-300 dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.TDS ? 'border-rose-500' : ''}`}
                                    required
                                />
                                {errors.TDS && <p className="mt-1 text-xs text-rose-600">{errors.TDS}</p>}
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
                                    value={data.water_level}
                                    onChange={(e) => setData('water_level', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-300 dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.water_level ? 'border-rose-500' : ''}`}
                                    required
                                />
                                {errors.water_level && <p className="mt-1 text-xs text-rose-600">{errors.water_level}</p>}
                            </div>

                            {/* DHT Temp */}
                            <div>
                                <label htmlFor="DHT_temp" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Suhu Udara (°C)
                                </label>
                                <input
                                    id="DHT_temp"
                                    type="number"
                                    step="0.1"
                                    value={data.DHT_temp}
                                    onChange={(e) => setData('DHT_temp', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-300 dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.DHT_temp ? 'border-rose-500' : ''}`}
                                    required
                                />
                                {errors.DHT_temp && <p className="mt-1 text-xs text-rose-600">{errors.DHT_temp}</p>}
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
                                    value={data.DHT_humidity}
                                    onChange={(e) => setData('DHT_humidity', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-300 dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.DHT_humidity ? 'border-rose-500' : ''}`}
                                    required
                                />
                                {errors.DHT_humidity && <p className="mt-1 text-xs text-rose-600">{errors.DHT_humidity}</p>}
                            </div>

                            {/* Water Temp */}
                            <div>
                                <label htmlFor="water_temp" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Suhu Air (°C)
                                </label>
                                <input
                                    id="water_temp"
                                    type="number"
                                    step="0.1"
                                    value={data.water_temp}
                                    onChange={(e) => setData('water_temp', e.target.value)}
                                    className={`mt-1.5 block w-full rounded-xl text-sm border-gray-300 dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${errors.water_temp ? 'border-rose-500' : ''}`}
                                    required
                                />
                                {errors.water_temp && <p className="mt-1 text-xs text-rose-600">{errors.water_temp}</p>}
                            </div>
                        </div>

                        {/* Submit Actions */}
                        <div className="pt-4 border-t border-gray-250 dark:border-gray-800 flex justify-end gap-3">
                            <Link
                                href={route('sensor-data.index')}
                                className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition shadow disabled:opacity-50"
                            >
                                {processing ? 'Memproses...' : 'Simpan Perubahan'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
