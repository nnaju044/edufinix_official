import http from 'node:http';

const API_KEY = process.env.SIFTINGIO_API_KEY;
const PORT = Number(process.env.STREAM_PORT || 4005);
const WS_URL = 'wss://stream.sifting.io/ws/v1';
const SYMBOLS = ['EURUSD', 'GBPUSD', 'USDJPY', 'USDCHF', 'AUDUSD'];
const STALE_AFTER_MS = 30_000;

if (!API_KEY) {
  console.error('[siftingio-stream] SIFTINGIO_API_KEY is missing.');
  process.exit(1);
}

const state = {
  status: 'disconnected',
  connectedAt: null,
  lastMessageAt: null,
  reconnectAttempts: 0,
  quotes: new Map(),
};

let ws = null;
let pingTimer = null;
let reconnectTimer = null;
let shuttingDown = false;

function normalizeTick(msg) {
  const bid = Number.parseFloat(msg.b);
  const ask = Number.parseFloat(msg.a);
  if (!Number.isFinite(bid) || !Number.isFinite(ask)) return null;

  const providerMs = typeof msg.t === 'number' ? msg.t : Date.now();
  const stale = Date.now() - providerMs > STALE_AFTER_MS;

  return {
    symbol: msg.s,
    bid,
    ask,
    midpoint: (bid + ask) / 2,
    timestamp: new Date(providerMs).toISOString(),
    providerMs,
    receivedAt: Date.now(),
    stale,
    provider: 'SiftingIO',
  };
}

function connect() {
  if (shuttingDown) return;
  state.status = 'connecting';
  ws = new WebSocket(WS_URL);

  ws.addEventListener('open', () => {
    state.status = 'connected';
    state.connectedAt = new Date().toISOString();
    state.reconnectAttempts = 0;
    console.log('[siftingio-stream] Connected to SiftingIO WebSocket');

    ws.send(JSON.stringify({ op: 'auth', key: API_KEY }));
    ws.send(JSON.stringify({ op: 'subscribe', product: 'fx', symbols: SYMBOLS }));

    pingTimer = setInterval(() => {
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ op: 'ping' }));
      }
    }, 60_000);
  });

  ws.addEventListener('message', (event) => {
    try {
      const msg = JSON.parse(event.data);
      state.lastMessageAt = new Date().toISOString();

      if (msg.f === 'tick' && msg.s) {
        const normalized = normalizeTick(msg);
        if (normalized) {
          const existing = state.quotes.get(msg.s);
          // Do not overwrite a fresher quote with a stale message
          if (!normalized.stale || !existing) {
            state.quotes.set(msg.s, normalized);
          }
          console.log(
            `[tick] ${normalized.symbol} bid=${normalized.bid} ask=${normalized.ask} stale=${normalized.stale}`
          );
        }
      }
    } catch {
      // Ignore malformed frames
    }
  });

  ws.addEventListener('close', () => {
    clearInterval(pingTimer);
    state.status = 'disconnected';
    if (!shuttingDown) {
      const delay = Math.min(30_000, 1000 * 2 ** state.reconnectAttempts);
      state.reconnectAttempts += 1;
      console.log(`[siftingio-stream] Disconnected. Reconnecting in ${delay}ms...`);
      reconnectTimer = setTimeout(connect, delay);
    }
  });

  ws.addEventListener('error', () => {
    state.status = 'disconnected';
  });
}

const server = http.createServer((req, res) => {
  if (req.url === '/quotes' && req.method === 'GET') {
    const now = Date.now();
    const quotes = Array.from(state.quotes.values()).map((q) => ({
      symbol: q.symbol,
      bid: q.bid,
      ask: q.ask,
      midpoint: q.midpoint,
      timestamp: q.timestamp,
      provider: q.provider,
      stale: q.stale || now - q.providerMs > STALE_AFTER_MS,
    }));

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        status: state.status,
        connectedAt: state.connectedAt,
        lastMessageAt: state.lastMessageAt,
        quotes,
      })
    );
    return;
  }

  res.writeHead(404);
  res.end('Not Found');
});

function shutdown() {
  shuttingDown = true;
  clearInterval(pingTimer);
  clearTimeout(reconnectTimer);
  if (ws) ws.close(1000, 'Graceful shutdown');
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[siftingio-stream] HTTP cache server listening on http://127.0.0.1:${PORT}/quotes`);
  connect();
});
