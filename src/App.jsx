import { useState, useCallback } from 'react';
import { searchProducts, DEFAULT_PAYLOAD } from './api/marketApi';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import SkeletonCard from './components/SkeletonCard';
import EmptyState from './components/EmptyState';
import ErrorState from './components/ErrorState';
import NoResults from './components/NoResults';
import SettingsPanel from './components/SettingsPanel';
import DebugPanel from './components/DebugPanel';
import Footer from './components/Footer';

export default function App() {
  // ---------- State ----------
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState({
    latitude: DEFAULT_PAYLOAD.latitude,
    longitude: DEFAULT_PAYLOAD.longitude,
    depots: DEFAULT_PAYLOAD.depots,
  });
  const [totalFound, setTotalFound] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [rawData, setRawData] = useState(null);
  const [lastPayload, setLastPayload] = useState(null);
  const PAGE_SIZE = 20;

  // ---------- Search Handler ----------
  const handleSearch = useCallback(async (query) => {
    if (!query || !query.trim()) return;

    setSearchQuery(query);
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setProducts([]);
    setRawData(null);
    setCurrentPage(0);
    setTotalFound(0);

    const payload = {
      keywords: query,
      latitude: settings.latitude,
      longitude: settings.longitude,
      depots: settings.depots,
      size: PAGE_SIZE,
      pages: 0,
    };

    setLastPayload(payload);

    try {
      const result = await searchProducts(payload);
      setRawData(result.rawData);
      setProducts(result.items);
      setTotalFound(result.totalFound);
      setCurrentPage(0);
    } catch (err) {
      console.error('🔴 Search error:', err);
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, [settings]);

  // ---------- Load More ----------
  const handleLoadMore = useCallback(async () => {
    if (isLoadingMore) return;

    const nextPage = currentPage + 1;
    setIsLoadingMore(true);

    const payload = {
      keywords: searchQuery,
      latitude: settings.latitude,
      longitude: settings.longitude,
      depots: settings.depots,
      size: PAGE_SIZE,
      pages: nextPage,
    };

    try {
      const result = await searchProducts(payload);
      setProducts(prev => [...prev, ...result.items]);
      setCurrentPage(nextPage);
      setRawData(result.rawData);
    } catch (err) {
      console.error('🔴 Load more error:', err);
      setError(err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [currentPage, searchQuery, settings, isLoadingMore]);

  // ---------- Retry ----------
  const handleRetry = () => {
    if (searchQuery) {
      handleSearch(searchQuery);
    }
  };

  const hasMore = products.length < totalFound;

  // ---------- Render ----------
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header onSearch={handleSearch} isLoading={isLoading} />

      {/* Settings Toggle Button */}
      <button
        id="settings-button"
        onClick={() => setSettingsOpen(true)}
        className="fixed bottom-6 right-6 z-30 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 text-white shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="Ayarlar"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {/* Settings Panel */}
      <SettingsPanel
        settings={settings}
        onSettingsChange={setSettings}
        isOpen={settingsOpen}
        onToggle={() => setSettingsOpen(false)}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Results Header */}
        {hasSearched && !isLoading && !error && products.length > 0 && (
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-surface-50">
                Arama Sonuçları
              </h2>
              <p className="text-xs text-surface-200/40 mt-0.5">
                <span className="text-primary-400 font-medium">"{searchQuery}"</span> için{' '}
                <span className="text-surface-200/60 font-semibold">{totalFound}</span> ürün bulundu
                {products.length < totalFound && (
                  <span className="text-surface-200/30"> · {products.length} tanesi gösteriliyor</span>
                )}
              </p>
            </div>

            {/* Stats badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-surface-200/40">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
              </svg>
              Sayfa {currentPage + 1} / {Math.ceil(totalFound / PAGE_SIZE)}
            </div>
          </div>
        )}

        {/* Content Area */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SkeletonCard count={6} />
          </div>
        ) : error ? (
          <ErrorState error={error} onRetry={handleRetry} />
        ) : !hasSearched ? (
          <EmptyState />
        ) : products.length === 0 ? (
          <NoResults query={searchQuery} />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id || product.productId || `p-${index}`}
                  product={product}
                />
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="group px-8 py-3.5 bg-gradient-to-r from-surface-800 to-surface-800 hover:from-primary-600/20 hover:to-accent-600/20 border border-white/10 hover:border-primary-500/30 text-surface-200/70 hover:text-primary-300 text-sm font-semibold rounded-2xl transition-all duration-300 disabled:opacity-50"
                >
                  {isLoadingMore ? (
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Yükleniyor...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>Daha Fazla Göster</span>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-primary-500/10 text-primary-400 border border-primary-500/20">
                        +{Math.min(PAGE_SIZE, totalFound - products.length)} ürün
                      </span>
                    </div>
                  )}
                </button>
              </div>
            )}

            {/* All loaded indicator */}
            {!hasMore && products.length > 0 && (
              <div className="flex justify-center mt-8">
                <span className="text-xs text-surface-200/30 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                  ✅ Tüm {totalFound} ürün yüklendi
                </span>
              </div>
            )}
          </>
        )}

        {/* Debug Panel */}
        {hasSearched && (
          <DebugPanel rawData={rawData} payload={lastPayload} />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
