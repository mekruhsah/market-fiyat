import { useState } from 'react';

/**
 * Header component with animated logo and search bar.
 */
export default function Header({ onSearch, isLoading }) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSubmit(e);
        }
    };

    return (
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-surface-900/80 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Top Bar */}
                <div className="flex items-center justify-between py-4">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                                </svg>
                            </div>
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-success-500 rounded-full border-2 border-surface-900 animate-pulse" />
                        </div>
                        <div>
                            <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                                Market Fiyat
                            </h1>
                            <p className="text-[10px] sm:text-xs text-surface-200/50 font-medium tracking-wider uppercase">
                                Fiyat Takip Sistemi
                            </p>
                        </div>
                    </div>

                    {/* Market Badges (desktop) */}
                    <div className="hidden md:flex items-center gap-2">
                        {['BİM', 'A101', 'ŞOK', 'Migros'].map((market) => (
                            <span
                                key={market}
                                className="px-3 py-1 text-xs font-semibold rounded-full bg-white/5 text-surface-200/70 border border-white/5 hover:bg-white/10 transition-colors cursor-default"
                            >
                                {market}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Search Bar */}
                <div className="pb-4">
                    <form onSubmit={handleSubmit} className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                        <div className="relative flex items-center bg-surface-800/80 border border-white/10 rounded-2xl overflow-hidden group-focus-within:border-primary-500/50 transition-all duration-300">
                            {/* Search Icon */}
                            <div className="pl-5 pr-2 text-surface-200/40 group-focus-within:text-primary-400 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>

                            {/* Input */}
                            <input
                                id="search-input"
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ürün adı yazın... (örn: süt, ekmek, yumurta)"
                                className="flex-1 bg-transparent py-4 px-3 text-sm sm:text-base text-surface-50 placeholder-surface-200/30 outline-none"
                                autoComplete="off"
                            />

                            {/* Clear Button */}
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => { setQuery(''); }}
                                    className="p-2 mr-1 text-surface-200/40 hover:text-surface-200 transition-colors"
                                    aria-label="Temizle"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            )}

                            {/* Search Button */}
                            <button
                                id="search-button"
                                type="submit"
                                disabled={isLoading || !query.trim()}
                                className="m-2 px-5 sm:px-8 py-2.5 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-accent-500 text-white text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 active:scale-95"
                            >
                                {isLoading ? (
                                    <div className="flex items-center gap-2">
                                        <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        <span className="hidden sm:inline">Aranıyor...</span>
                                    </div>
                                ) : (
                                    <span>Ara</span>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </header>
    );
}
