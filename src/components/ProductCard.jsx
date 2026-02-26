/**
 * Market brand info with colors and icons.
 */
const MARKET_INFO = {
    bim: { name: 'BİM', color: 'from-rose-600 to-rose-500', bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20', icon: '🏪' },
    a101: { name: 'A101', color: 'from-red-600 to-red-500', bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20', icon: '🏬' },
    sok: { name: 'ŞOK', color: 'from-amber-600 to-amber-500', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', icon: '⚡' },
    migros: { name: 'Migros', color: 'from-orange-600 to-orange-500', bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/20', icon: '🛒' },
    tarim_kredi: { name: 'Tarım Kredi', color: 'from-emerald-600 to-emerald-500', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', icon: '🌾' },
    carrefour: { name: 'CarrefourSA', color: 'from-blue-600 to-blue-500', bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', icon: '🛍️' },
};

function getMarketInfo(marketAdi) {
    if (!marketAdi) return { name: 'Market', color: 'from-slate-600 to-slate-500', bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/20', icon: '🏪' };
    const key = marketAdi.toLowerCase().replace(/\s+/g, '_');
    return MARKET_INFO[key] || { name: marketAdi, color: 'from-slate-600 to-slate-500', bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/20', icon: '🏪' };
}

/**
 * Product Card component.
 *
 * Handles the REAL API structure:
 * - product.title (ürün adı)
 * - product.brand
 * - product.imageUrl
 * - product.productDepotInfoList[] (her marketteki fiyat)
 *   - { depotId, depotName, price, unitPrice, marketAdi, discount, promotionText, ... }
 */
export default function ProductCard({ product }) {
    const title = product.title || product.name || product.productName || 'Ürün';
    const brand = product.brand || '';
    const imageUrl = product.imageUrl || product.image || null;
    const category = product.main_category || product.menu_category || '';
    const weight = product.refinedVolumeOrWeight || '';
    const depotList = product.productDepotInfoList || [];

    return (
        <div className="card-hover group relative bg-gradient-to-br from-surface-800/80 to-surface-900/80 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
            {/* Top gradient accent */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 opacity-40 group-hover:opacity-100 transition-opacity" />

            <div className="p-5">
                {/* Product Header */}
                <div className="flex gap-4 mb-4">
                    {/* Product Image */}
                    <div className="relative flex-shrink-0">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white/5 border border-white/5 overflow-hidden flex items-center justify-center">
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt={title}
                                    className="w-full h-full object-contain p-1 transition-transform duration-300 group-hover:scale-110"
                                    loading="lazy"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                            ) : null}
                            <div
                                className="items-center justify-center w-full h-full text-3xl"
                                style={{ display: imageUrl ? 'none' : 'flex' }}
                            >
                                🛍️
                            </div>
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                        {/* Brand & Category */}
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            {brand && (
                                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-400/70">
                                    {brand}
                                </span>
                            )}
                            {category && (
                                <span className="text-[10px] text-surface-200/30">
                                    • {category}
                                </span>
                            )}
                        </div>

                        {/* Product Name */}
                        <h3 className="text-sm sm:text-base font-semibold text-surface-50 leading-snug mb-1 line-clamp-2 group-hover:text-primary-300 transition-colors">
                            {title}
                        </h3>

                        {/* Weight */}
                        {weight && (
                            <p className="text-xs text-surface-200/40 font-medium">
                                {weight}
                            </p>
                        )}
                    </div>
                </div>

                {/* Market Prices List */}
                {depotList.length > 0 ? (
                    <div className="space-y-2">
                        <p className="text-[10px] uppercase tracking-wider text-surface-200/30 font-semibold mb-2">
                            Market Fiyatları ({depotList.length} market)
                        </p>
                        {depotList.map((depot, i) => {
                            const market = getMarketInfo(depot.marketAdi);
                            return (
                                <div
                                    key={depot.depotId || i}
                                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-colors`}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold rounded-md ${market.bg} ${market.text} border ${market.border}`}>
                                            <span className="text-xs">{market.icon}</span>
                                            {market.name}
                                        </span>
                                        <span className="text-[11px] text-surface-200/30 truncate hidden sm:block">
                                            {depot.depotName}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 flex-shrink-0">
                                        {/* Discount badge */}
                                        {depot.discount && (
                                            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                İNDİRİM
                                            </span>
                                        )}
                                        {depot.promotionText && (
                                            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 max-w-[100px] truncate">
                                                {depot.promotionText}
                                            </span>
                                        )}

                                        {/* Unit Price */}
                                        {depot.unitPrice && (
                                            <span className="text-[10px] text-surface-200/30 hidden md:block">
                                                {depot.unitPrice}
                                            </span>
                                        )}

                                        {/* Price */}
                                        <span className="text-lg font-extrabold bg-gradient-to-br from-primary-300 to-primary-500 bg-clip-text text-transparent min-w-[70px] text-right">
                                            ₺{typeof depot.price === 'number' ? depot.price.toFixed(2) : depot.price}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    /* Fallback: show simple price if no depot list */
                    <div className="flex items-center justify-end">
                        {(product.price || product.salePrice) && (
                            <span className="text-2xl font-extrabold bg-gradient-to-br from-primary-300 to-primary-500 bg-clip-text text-transparent">
                                ₺{(product.price || product.salePrice || 0).toFixed(2)}
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Bottom shimmer on hover */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
    );
}
