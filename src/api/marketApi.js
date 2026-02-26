import axios from 'axios';

/**
 * In development:
 * Browser -> Vite (localhost:5173/api) -> Express Proxy (localhost:3001/api) -> API
 */
const BASE_URL = 'https://market-fiyat.onrender.com/api/v2';

/**
 * Default payload for the /search endpoint.
 * This endpoint supports BROAD keyword search and returns multiple products.
 * No identity/identityType needed!
 */
const DEFAULT_PAYLOAD = {
    keywords: '',
    pages: 0,
    size: 20,
    latitude: 39.7965202515046,
    longitude: 30.480523342641,
    distance: 1,
    depots: [
        'sok-10283', 'bim-A263', 'bim-7360', 'sok-5826',
        'a101-5448', 'a101-J845', 'a101-8097', 'tarim_kredi-5574',
        'sok-1281', 'a101-8742', 'sok-11231', 'bim-R865',
        'bim-C216', 'bim-6231', 'sok-10216', 'migros-4212', 'a101-0327',
    ],
};

function validatePayload(payload) {
    if (!payload.depots || payload.depots.length === 0) {
        return 'En az bir depo (market şubesi) seçili olmalıdır.';
    }
    return null;
}

function classifyError(err) {
    if (!err.response && err.request) {
        return {
            type: 'NETWORK_ERROR',
            title: '🌐 Ağ Hatası (Network Error)',
            message: 'Sunucuya ulaşılamadı. Proxy sunucusu çalışıyor mu kontrol edin (npm run proxy).',
            details: err.message,
        };
    }

    if (err.response) {
        const status = err.response.status;
        const statusText = err.response.statusText || '';
        const responseBody = err.response.data
            ? (typeof err.response.data === 'string' ? err.response.data.substring(0, 500) : JSON.stringify(err.response.data))
            : '';

        const map = {
            400: { type: 'BAD_REQUEST', title: '⚠️ Geçersiz İstek (400)', message: 'Payload API tarafından kabul edilmedi.' },
            401: { type: 'AUTH_ERROR', title: '🔒 Yetkisiz (401)', message: 'API erişim anahtarı gerekiyor.' },
            403: { type: 'AUTH_ERROR', title: '🔒 Erişim Engeli (403)', message: 'API erişimi reddedildi.' },
            404: { type: 'NOT_FOUND', title: '🔍 Bulunamadı (404)', message: 'API endpoint bulunamadı.' },
            418: { type: 'BOT_PROTECTION', title: '🛡️ Bot Koruması (418)', message: 'API bot koruması devrede. Proxy sunucusunu kontrol edin.' },
            429: { type: 'RATE_LIMIT', title: '⏳ İstek Limiti (429)', message: 'Çok fazla istek. Birkaç saniye bekleyin.' },
            502: { type: 'PROXY_ERROR', title: '🔄 Proxy Hatası (502)', message: 'Proxy sunucusu API\'ye ulaşamadı.' },
        };

        if (map[status]) {
            return { ...map[status], details: `HTTP ${status} ${statusText}\n\n${responseBody}` };
        }
        if (status >= 500) {
            return { type: 'SERVER_ERROR', title: `🔥 Sunucu Hatası (${status})`, message: 'Sunucuda sorun var.', details: `HTTP ${status} ${statusText}\n\n${responseBody}` };
        }
        return { type: 'HTTP_ERROR', title: `❌ HTTP Hatası (${status})`, message: 'Beklenmeyen HTTP hatası.', details: `HTTP ${status} ${statusText}\n\n${responseBody}` };
    }

    if (err.code === 'ECONNABORTED') {
        return { type: 'TIMEOUT', title: '⏱️ Zaman Aşımı', message: 'Sunucu yanıt vermedi.', details: err.message };
    }

    return { type: 'UNKNOWN', title: '❓ Bilinmeyen Hata', message: err.message || 'Beklenmeyen hata.', details: String(err) };
}

/**
 * Extracts product items from the API response.
 * The /search endpoint returns: { numberOfFound, content: [...products], facetMap }
 */
function extractProducts(data) {
    if (!data) return [];

    if (Array.isArray(data)) return data;

    if (typeof data === 'object') {
        // The API uses "content" key
        if (Array.isArray(data.content)) return data.content;
        // Fallback keys
        const keys = ['searchProductDTOList', 'data', 'result', 'results', 'products', 'items', 'list'];
        for (const key of keys) {
            if (Array.isArray(data[key]) && data[key].length > 0) {
                console.log(`✅ Ürünler "${key}" anahtarından çıkarıldı (${data[key].length} adet)`);
                return data[key];
            }
        }
    }

    return [];
}

/**
 * Searches ALL products matching the keyword using /api/v2/search endpoint.
 * Supports pagination.
 * Returns { items, rawData, totalFound, currentPage }
 */
export async function searchProducts(overrides = {}) {
    const payload = { ...DEFAULT_PAYLOAD, ...overrides };

    const validationError = validatePayload(payload);
    if (validationError) {
        throw { type: 'VALIDATION_ERROR', title: '📋 Doğrulama Hatası', message: validationError, details: '' };
    }

    console.group('🛒 Market Fiyat API İsteği');
    console.log('📤 Endpoint: /api/v2/search');
    console.log('📤 Payload:', JSON.stringify(payload, null, 2));

    try {
        const response = await axios.post(
            `${BASE_URL}/search`,
            payload,
            {
                headers: { 'Content-Type': 'application/json' },
                timeout: 15000,
            }
        );

        const rawData = response.data;

        console.log('📥 Status:', response.status);
        console.log('📥 numberOfFound:', rawData?.numberOfFound);

        // Check if proxy returned an error object
        if (rawData && rawData.error === true) {
            console.warn('⚠️ Proxy error:', rawData.message);
            console.groupEnd();
            throw {
                type: 'BOT_PROTECTION',
                title: '🛡️ API Bot Koruması',
                message: rawData.message || 'API bot koruması aktif.',
                details: rawData.htmlPreview || JSON.stringify(rawData),
            };
        }

        console.groupEnd();

        const items = extractProducts(rawData);
        const totalFound = rawData?.numberOfFound || items.length;

        return {
            items,
            rawData,
            totalFound,
            currentPage: payload.pages || 0,
        };

    } catch (err) {
        console.error('❌ API Hatası:', err);
        if (err.response) {
            console.error('❌ Status:', err.response.status);
        }
        console.groupEnd();
        if (err.type) throw err;
        throw classifyError(err);
    }
}

export { DEFAULT_PAYLOAD };
