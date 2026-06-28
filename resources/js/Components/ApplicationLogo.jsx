export default function ApplicationLogo(props) {
    return (
        <svg
            {...props}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {/* Premium Smart Agriculture Leaf Icon */}
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 8a7 7 0 0 1-9 10Z" className="text-emerald-500 dark:text-emerald-400" />
            <path d="M9 22v-4" />
            <path d="M19 10a7 7 0 0 1-7 7" />
        </svg>
    );
}
