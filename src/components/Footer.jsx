/**
 * Footer component.
 */
export default function Footer() {
    return (
        <footer className="mt-auto border-t border-white/5 bg-surface-900/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-surface-200/30">
                        © 2026 Market Fiyat Takip. Tüm hakları saklıdır.
                    </p>
                    <div className="flex items-center gap-1 text-xs text-surface-200/20">
                        <span>Powered by</span>
                        <span className="text-primary-400 font-medium">marketfiyati.org.tr</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
