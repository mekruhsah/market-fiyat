/**
 * No results state component.
 */
export default function NoResults({ query }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            {/* Icon */}
            <div className="mb-6 animate-float">
                <div className="w-20 h-20 rounded-2xl bg-warning-500/10 border border-warning-500/20 flex items-center justify-center">
                    <span className="text-4xl">📭</span>
                </div>
            </div>

            {/* Text */}
            <h3 className="text-lg font-bold text-surface-50 mb-2">Sonuç Bulunamadı</h3>
            <p className="text-sm text-surface-200/40 max-w-sm">
                <span className="text-primary-400 font-medium">"{query}"</span> için herhangi bir ürün bulunamadı.
                Farklı bir arama terimi deneyin.
            </p>
        </div>
    );
}
