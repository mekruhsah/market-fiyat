import { useState } from 'react';
import { DEFAULT_PAYLOAD } from '../api/marketApi';

/**
 * Settings panel for configuring API payload dynamically.
 * Only latitude, longitude, and depots are configurable.
 */
export default function SettingsPanel({ settings, onSettingsChange, isOpen, onToggle }) {
    const [localSettings, setLocalSettings] = useState({
        latitude: settings.latitude || DEFAULT_PAYLOAD.latitude,
        longitude: settings.longitude || DEFAULT_PAYLOAD.longitude,
        depots: (settings.depots || DEFAULT_PAYLOAD.depots).join(', '),
    });

    const handleSave = () => {
        onSettingsChange({
            latitude: parseFloat(localSettings.latitude) || DEFAULT_PAYLOAD.latitude,
            longitude: parseFloat(localSettings.longitude) || DEFAULT_PAYLOAD.longitude,
            depots: localSettings.depots.split(',').map((d) => d.trim()).filter(Boolean),
        });
        onToggle();
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                onClick={onToggle}
            />

            {/* Panel */}
            <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-surface-900/95 backdrop-blur-xl border-l border-white/5 z-50 overflow-y-auto shadow-2xl">
                <div className="p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-lg font-bold text-surface-50">Ayarlar</h2>
                            <p className="text-xs text-surface-200/40 mt-1">Konum ve market parametreleri</p>
                        </div>
                        <button
                            onClick={onToggle}
                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-surface-200/50 hover:text-surface-50 hover:bg-white/10 transition-all"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Fields */}
                    <div className="space-y-5">
                        {/* Latitude */}
                        <div>
                            <label className="block text-xs font-semibold text-surface-200/60 uppercase tracking-wider mb-2">
                                📍 Enlem (Latitude)
                            </label>
                            <input
                                type="number"
                                step="any"
                                value={localSettings.latitude}
                                onChange={(e) => setLocalSettings({ ...localSettings, latitude: e.target.value })}
                                className="w-full bg-surface-800/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface-50 placeholder-surface-200/30 outline-none focus:border-primary-500/50 transition-colors"
                                placeholder="39.7965..."
                            />
                        </div>

                        {/* Longitude */}
                        <div>
                            <label className="block text-xs font-semibold text-surface-200/60 uppercase tracking-wider mb-2">
                                📍 Boylam (Longitude)
                            </label>
                            <input
                                type="number"
                                step="any"
                                value={localSettings.longitude}
                                onChange={(e) => setLocalSettings({ ...localSettings, longitude: e.target.value })}
                                className="w-full bg-surface-800/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface-50 placeholder-surface-200/30 outline-none focus:border-primary-500/50 transition-colors"
                                placeholder="30.4805..."
                            />
                        </div>

                        {/* Depots */}
                        <div>
                            <label className="block text-xs font-semibold text-surface-200/60 uppercase tracking-wider mb-2">
                                🏪 Depolar (virgülle ayırın)
                            </label>
                            <textarea
                                value={localSettings.depots}
                                onChange={(e) => setLocalSettings({ ...localSettings, depots: e.target.value })}
                                rows={5}
                                className="w-full bg-surface-800/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface-50 placeholder-surface-200/30 outline-none focus:border-primary-500/50 transition-colors resize-none font-mono text-xs"
                                placeholder="sok-10283, bim-A263, ..."
                            />
                            <p className="text-[10px] text-surface-200/30 mt-1.5">
                                Yakınınızdaki market şubelerinin kodları. Virgülle ayırarak birden fazla ekleyebilirsiniz.
                            </p>
                        </div>
                    </div>

                    {/* Save Button */}
                    <button
                        onClick={handleSave}
                        className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-accent-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 active:scale-[0.98]"
                    >
                        Kaydet
                    </button>
                </div>
            </div>
        </>
    );
}
