// node-functions/price.js
export async function onRequest(context) {
    const { request } = context;
    const url = new URL(request.url);
    const symbol = url.searchParams.get('symbol');
    
    if (!symbol) {
        return new Response(JSON.stringify({ error: 'Missing symbol parameter' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });
    }
    
    try {
        const targetUrl = `https://fapi.binance.com/fapi/v1/ticker/price?symbol=${symbol.toUpperCase()}`;
        const response = await fetch(targetUrl);
        if (!response.ok) {
            throw new Error(`API responded with status ${response.status}`);
        }
        const data = await response.json();
        return new Response(JSON.stringify(data), {
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Failed to fetch price data' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}