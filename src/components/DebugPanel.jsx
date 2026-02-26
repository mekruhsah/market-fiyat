import { useState } from 'react';

/**
 * Debug panel that displays raw API response data.
 * Can be toggled on/off.
 */
export default function DebugPanel({ rawData, payload }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [activeTab, setActiveTab] = useState('response');

    if (!rawData && !payload) return null;

    return (
        <div className="mt-8 border border-white/10 rounded-2xl overflow-hidden bg-surface-900/80 backdrop-blur-sm">
            {/* Toggle Header */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between px-5 py-3.5 bg-surface-800/50 hover:bg-surface-800/80 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-sm font-semibold text-surface-200/70">
                        🐛 Debug Modu — Ham API Verisi
                    </span>
                    {rawData && (
                        <span className="text-xs px-2 py-0.5 rounded-md bg-primary-500/10 text-primary-400 border border-primary-500/20 font-mono">
                            {typeof rawData === 'object' ? (Array.isArray(rawData) ? `Array[${rawData.length}]` : `Object{${Object.keys(rawData).length} keys}`) : typeof rawData}
                        </span>
                    )}
                </div>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`w-5 h-5 text-surface-200/40 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Content */}
            {isExpanded && (
                <div>
                    {/* Tabs */}
                    <div className="flex border-b border-white/5">
                        <button
                            onClick={() => setActiveTab('response')}
                            className={`px-5 py-2.5 text-xs font-semibold transition-colors ${activeTab === 'response'
                                    ? 'text-primary-400 border-b-2 border-primary-400 bg-primary-500/5'
                                    : 'text-surface-200/40 hover:text-surface-200/60'
                                }`}
                        >
                            📥 API Yanıtı (Raw Response)
                        </button>
                        {payload && (
                            <button
                                onClick={() => setActiveTab('payload')}
                                className={`px-5 py-2.5 text-xs font-semibold transition-colors ${activeTab === 'payload'
                                        ? 'text-primary-400 border-b-2 border-primary-400 bg-primary-500/5'
                                        : 'text-surface-200/40 hover:text-surface-200/60'
                                    }`}
                            >
                                📤 Gönderilen Payload
                            </button>
                        )}
                    </div>

                    {/* Data Display */}
                    <div className="p-4 max-h-96 overflow-auto">
                        <pre className="text-xs font-mono text-surface-200/60 whitespace-pre-wrap break-all leading-relaxed">
                            {activeTab === 'response'
                                ? JSON.stringify(rawData, null, 2)
                                : JSON.stringify(payload, null, 2)
                            }
                        </pre>
                    </div>
                </div>
            )}
        </div>
    );
}
