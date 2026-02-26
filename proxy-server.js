/**
 * Local proxy server for Market Fiyat API.
 *
 * The API (api.marketfiyati.org.tr) has bot protection that blocks
 * requests from browsers (CORS) and from automated tools with certain
 * header combinations. This proxy uses Node.js native https to forward
 * requests with minimal headers, which the API accepts.
 *
 * Usage: node proxy-server.js
 * Listens on http://localhost:3001
 */

import express from 'express';
import cors from 'cors';
import https from 'https';

const app = express();
const PORT = 3001;
const API_HOST = 'api.marketfiyati.org.tr';

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Proxy endpoint
app.post('/api/v2/:endpoint', (req, res) => {
    const endpoint = req.params.endpoint;
    const payload = JSON.stringify(req.body);

    console.log(`\n🔄 Proxying: /api/v2/${endpoint}`);
    console.log(`📤 Payload: ${payload.substring(0, 200)}...`);

    const options = {
        hostname: API_HOST,
        port: 443,
        path: `/api/v2/${endpoint}`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(payload),
            // Minimal headers — the API blocks requests with too many browser-like headers
        },
    };

    const proxyReq = https.request(options, (proxyRes) => {
        let body = '';
        proxyRes.on('data', (chunk) => { body += chunk; });
        proxyRes.on('end', () => {
            console.log(`📥 API Status: ${proxyRes.statusCode}`);
            console.log(`📥 Response length: ${body.length} chars`);

            // If API returned HTML (bot protection page), try with different headers
            if (body.startsWith('<html') || body.startsWith('<!')) {
                console.log('⚠️ Got HTML response (likely bot protection). Retrying with User-Agent...');

                const retryOptions = {
                    ...options,
                    headers: {
                        'Content-Type': 'application/json',
                        'Content-Length': Buffer.byteLength(payload),
                        'User-Agent': 'MarketFiyat/1.0',
                    },
                };

                const retryReq = https.request(retryOptions, (retryRes) => {
                    let retryBody = '';
                    retryRes.on('data', (chunk) => { retryBody += chunk; });
                    retryRes.on('end', () => {
                        console.log(`📥 Retry Status: ${retryRes.statusCode}`);

                        if (retryBody.startsWith('<html') || retryBody.startsWith('<!')) {
                            console.log('❌ Still getting HTML. API might be blocking this IP temporarily.');
                            res.status(retryRes.statusCode).json({
                                error: true,
                                message: 'API bot koruması aktif. Lütfen birkaç dakika bekleyip tekrar deneyin.',
                                statusCode: retryRes.statusCode,
                                htmlPreview: retryBody.substring(0, 500),
                            });
                        } else {
                            try {
                                const json = JSON.parse(retryBody);
                                res.json(json);
                            } catch (e) {
                                res.status(retryRes.statusCode).send(retryBody);
                            }
                        }
                    });
                });
                retryReq.on('error', (e) => {
                    console.error('❌ Retry error:', e.message);
                    res.status(502).json({ error: true, message: e.message });
                });
                retryReq.write(payload);
                retryReq.end();
            } else {
                // Got JSON response
                try {
                    const json = JSON.parse(body);
                    console.log(`✅ JSON keys: ${Object.keys(json).join(', ')}`);
                    res.json(json);
                } catch (e) {
                    res.status(proxyRes.statusCode).send(body);
                }
            }
        });
    });

    proxyReq.on('error', (err) => {
        console.error('❌ Proxy error:', err.message);
        res.status(502).json({ error: true, message: `Proxy error: ${err.message}` });
    });

    proxyReq.write(payload);
    proxyReq.end();
});

app.listen(PORT, () => {
    console.log('');
    console.log('🚀 Market Fiyat Proxy Server');
    console.log(`📡 Listening on http://localhost:${PORT}`);
    console.log(`🔗 Proxying to https://${API_HOST}`);
    console.log('');
});
