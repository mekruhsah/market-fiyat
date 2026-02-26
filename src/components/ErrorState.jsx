import { useState } from 'react';

/**
 * Enhanced error state component with error type details.
 */
export default function ErrorState({ error, onRetry }) {
    const [showDetails, setShowDetails] = useState(false);

    // Support both string and classified error objects
    const isClassified = typeof error === 'object' && error !== null && error.title;
    const title = isClassified ? error.title : '❌ Bir Hata Oluştu';
    const message = isClassified ? error.message : (typeof error === 'string' ? error : 'Veriler yüklenirken bir sorun oluştu.');
    const errorType = isClassified ? error.type : 'UNKNOWN';
    const details = isClassified ? error.details : null;

    // Color based on error type
    const colorMap = {
        NETWORK_ERROR: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: 'text-amber-500' },
        AUTH_ERROR: { bg: 'bg-red-500/10', border: 'border-red-500/20', icon: 'text-red-500' },
        BAD_REQUEST: { bg: 'bg-orange-500/10', border: 'border-orange-500/20', icon: 'text-orange-500' },
        SERVER_ERROR: { bg: 'bg-rose-500/10', border: 'border-rose-500/20', icon: 'text-rose-500' },
        RATE_LIMIT: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', icon: 'text-yellow-500' },
        TIMEOUT: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', icon: 'text-purple-500' },
        VALIDATION_ERROR: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: 'text-blue-500' },
    };
    const colors = colorMap[errorType] || { bg: 'bg-danger-500/10', border: 'border-danger-500/20', icon: 'text-danger-500' };

    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            {/* Error Icon */}
            <div className="mb-6">
                <div className={`w-20 h-20 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-10 h-10 ${colors.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                </div>
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-surface-50 mb-2">{title}</h3>

            {/* Message */}
            <p className="text-sm text-surface-200/50 max-w-lg mb-4 leading-relaxed">
                {message}
            </p>

            {/* Error Type Badge */}
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold rounded-lg ${colors.bg} ${colors.icon} border ${colors.border} mb-4`}>
                {errorType}
            </span>

            {/* Details Toggle */}
            {details && (
                <div className="w-full max-w-lg mb-6">
                    <button
                        onClick={() => setShowDetails(!showDetails)}
                        className="text-xs text-surface-200/30 hover:text-surface-200/60 transition-colors underline underline-offset-2 mb-2"
                    >
                        {showDetails ? 'Detayları gizle ▲' : 'Teknik detayları göster ▼'}
                    </button>
                    {showDetails && (
                        <div className="mt-2 p-4 rounded-xl bg-surface-800/50 border border-white/5 text-left">
                            <pre className="text-xs text-surface-200/40 font-mono whitespace-pre-wrap break-all">
                                {details}
                            </pre>
                        </div>
                    )}
                </div>
            )}

            {/* Retry Button */}
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-accent-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 active:scale-95"
                >
                    Tekrar Dene
                </button>
            )}
        </div>
    );
}
