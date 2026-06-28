import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-black p-4 selection:bg-emerald-500 selection:text-white overflow-hidden">
            {/* Soft glows */}
            <div className="absolute top-[-30%] left-[-20%] w-[60%] h-[60%] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-30%] right-[-20%] w-[60%] h-[60%] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[120px]" />

            <div className="relative z-10 flex flex-col items-center mb-6">
                <Link href="/">
                    <ApplicationLogo className="h-16 w-16 text-emerald-500 dark:text-emerald-400 drop-shadow-md" />
                </Link>
                <h1 className="mt-4 text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                    HydroSmart <span className="text-emerald-500 dark:text-emerald-400">AI</span>
                </h1>
                <p className="text-xs text-gray-550 dark:text-gray-400 mt-1">Smart Farming Hidroponik System</p>
            </div>

            <div className="relative z-10 w-full overflow-hidden bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 px-8 py-8 shadow-xl backdrop-blur-sm sm:max-w-md sm:rounded-2xl">
                {children}
            </div>
        </div>
    );
}
