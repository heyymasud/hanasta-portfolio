'use client';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-black">
            <div className="text-center px-6">
                <h1 className="text-4xl md:text-6xl font-bold font-orbitron text-white mb-4">
                    Something went wrong
                </h1>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    We encountered an unexpected error. Please try again.
                </p>
                <button
                    onClick={() => reset()}
                    className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-violet-600 text-white rounded-full font-medium hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all"
                >
                    Try again
                </button>
            </div>
        </div>
    );
}
