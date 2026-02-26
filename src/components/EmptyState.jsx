/**
 * Empty state component shown when no search is active.
 */
export default function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            {/* Animated Icon */}
            <div className="animate-float mb-8">
                <div className="relative">
                    <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-white/5 flex items-center justify-center backdrop-blur-sm">
                        <span className="text-5xl">🔍</span>
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-primary-500/5 rounded-full blur-md" />
                </div>
            </div>

            {/* Text */}
            <h2 className="text-xl sm:text-2xl font-bold text-surface-50 mb-3">
                Ürün Aramanıza Başlayın
            </h2>
            <p className="text-sm sm:text-base text-surface-200/40 max-w-md leading-relaxed mb-8">
                Yukarıdaki arama çubuğuna bir ürün adı yazarak marketteki fiyatları karşılaştırabilirsiniz.
            </p>

            {/* Suggestion Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs text-surface-200/30 mr-2">Popüler:</span>
                {['Süt', 'Ekmek', 'Yumurta', 'Peynir', 'Makarna', 'Ayçiçek Yağı'].map((item) => (
                    <span
                        key={item}
                        className="px-3 py-1.5 text-xs font-medium rounded-full bg-white/5 text-surface-200/50 border border-white/5 hover:bg-primary-500/10 hover:text-primary-400 hover:border-primary-500/20 transition-all cursor-default"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}
