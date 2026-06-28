import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="HydroSmart AI - Smart Farming Hidroponik" />
            <div className="relative min-h-screen bg-gray-50 text-gray-900 dark:bg-black dark:text-gray-100 overflow-hidden flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
                
                {/* Background soft glowing blur effects */}
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[120px]" />

                {/* Header Navbar */}
                <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-gray-200/40 dark:border-gray-800/40 bg-white/40 dark:bg-black/40 backdrop-blur-md rounded-2xl mt-4">
                    <div className="flex items-center gap-2">
                        <div className="rounded-xl bg-emerald-500 p-2 text-white shadow-md shadow-emerald-500/20">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                            </svg>
                        </div>
                        <span className="text-lg font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-1.5">
                            HydroSmart <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">AI</span>
                        </span>
                    </div>

                    <nav className="flex items-center gap-4">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="inline-flex items-center justify-center rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2.5 text-sm font-semibold shadow hover:bg-gray-800 dark:hover:bg-gray-100 transition"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="text-sm font-semibold text-gray-650 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="inline-flex items-center justify-center rounded-xl bg-emerald-500 text-white px-4 py-2.5 text-sm font-semibold shadow-md shadow-emerald-500/20 hover:bg-emerald-600 transition"
                                >
                                    Daftar Akun
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                {/* Hero Section */}
                <main className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-grow">
                    <div className="space-y-6 text-left">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                            🌿 IoT & Machine Learning Smart Farming
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight">
                            Otomatisasi & Optimalisasi Hidroponik Berbasis <span className="bg-gradient-to-r from-emerald-500 to-indigo-500 bg-clip-text text-transparent">Kecerdasan Buatan</span>
                        </h1>
                        <p className="text-base text-gray-600 dark:text-gray-350 leading-relaxed max-w-xl">
                            Integrasi cerdas memadukan **K-Means Clustering** untuk mengelompokkan profil lingkungan bak hidroponik, dan model **Random Forest Classifier** untuk memprediksi saklar aktuator otomatis secara presisi.
                        </p>
                        
                        <div className="flex flex-wrap gap-4 pt-2">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="inline-flex items-center justify-center rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 text-base font-semibold shadow hover:bg-gray-800 dark:hover:bg-gray-100 transition"
                                >
                                    Buka Dashboard Monitoring
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="inline-flex items-center justify-center rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 text-base font-semibold shadow hover:bg-gray-800 dark:hover:bg-gray-100 transition"
                                    >
                                        Mulai Memantau
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="inline-flex items-center justify-center rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800/40 text-gray-700 dark:text-gray-300 px-6 py-3 text-base font-semibold shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                                    >
                                        Buat Akun Staf
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Ilustrasi Visual Fitur (UI Mockup Card) */}
                    <div className="relative border border-gray-200 dark:border-gray-800 rounded-2xl bg-white/70 dark:bg-gray-900/70 p-6 md:p-8 shadow-xl backdrop-blur-sm space-y-6">
                        <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                            Status Kontrol Pompa Pintar (Prediksi AI)
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Card 1 */}
                            <div className="border border-emerald-200 dark:border-emerald-500/20 rounded-xl p-4 bg-emerald-500/5">
                                <span className="block text-xs font-bold text-gray-500 dark:text-gray-400">Pompa Air Bersih</span>
                                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 block">MENYALA (ON)</span>
                                <span className="text-[10px] text-gray-400 block mt-0.5">Air kurang / Suhu tinggi</span>
                            </div>
                            {/* Card 2 */}
                            <div className="border border-gray-100 dark:border-gray-850 rounded-xl p-4 bg-gray-50/50 dark:bg-gray-800/10">
                                <span className="block text-xs font-bold text-gray-500 dark:text-gray-400">Pompa Nutrisi</span>
                                <span className="text-sm font-extrabold text-gray-400 mt-1 block">MATI (OFF)</span>
                                <span className="text-[10px] text-gray-400 block mt-0.5">Nutrisi tercukupi</span>
                            </div>
                            {/* Card 3 */}
                            <div className="border border-emerald-200 dark:border-emerald-500/20 rounded-xl p-4 bg-emerald-500/5">
                                <span className="block text-xs font-bold text-gray-500 dark:text-gray-400">pH Reducer (Asam)</span>
                                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 block">MENYALA (ON)</span>
                                <span className="text-[10px] text-gray-400 block mt-0.5">pH Air &gt; 6.5 (Basa)</span>
                            </div>
                            {/* Card 4 */}
                            <div className="border border-gray-100 dark:border-gray-850 rounded-xl p-4 bg-gray-50/50 dark:bg-gray-800/10">
                                <span className="block text-xs font-bold text-gray-500 dark:text-gray-400">Humidifier</span>
                                <span className="text-sm font-extrabold text-gray-400 mt-1 block">MATI (OFF)</span>
                                <span className="text-[10px] text-gray-400 block mt-0.5">Udara lembap stabil</span>
                            </div>
                        </div>

                        {/* Statistik Singkat */}
                        <div className="border-t border-gray-250 dark:border-gray-800 pt-4 flex justify-between text-xs text-gray-500">
                            <span>Akurasi Model: <strong className="text-gray-900 dark:text-white">&gt; 99.9%</strong></span>
                            <span>Dataset Training: <strong className="text-gray-900 dark:text-white">50.572 baris</strong></span>
                        </div>
                    </div>
                </main>

                {/* Footer Informasi Mata Kuliah / Presentasi */}
                <footer className="relative z-10 w-full border-t border-gray-200 dark:border-gray-800 bg-white/20 dark:bg-black/20 py-8 text-center text-xs text-gray-500">
                    <div className="max-w-7xl mx-auto px-6 space-y-2">
                        <p className="font-bold text-gray-700 dark:text-gray-400">
                            Project Akhir Mata Kuliah Pemrograman Web Framework
                        </p>
                        <p>
                            Menerapkan Laravel 12, Inertia.js, React, K-Means Clustering, dan Random Forest Classifier.
                        </p>
                        <p className="text-[10px] opacity-70">
                            © {new Date().getFullYear()} HydroSmart AI. Designed for Final Term Examination.
                        </p>
                    </div>
                </footer>

            </div>
        </>
    );
}
