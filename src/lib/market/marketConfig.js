export const MARKET_CONFIG = {
  mode: process.env.MARKET_DATA_MODE || 'production',
  requestTimeoutMs: 6000,
  cacheTtlMs: {
    indices: 60_000,
    forex: 60_000,
    crypto: 45_000,
  },
  symbols: {
    indices: [
      { symbol: 'SENSEX', name: 'BSE SENSEX', currency: 'INR', providerSymbol: 'SENSEX' },
      { symbol: 'NIFTY 50', name: 'NSE NIFTY 50', currency: 'INR', providerSymbol: 'NIFTY 50' },
    ],
    forex: [
      { symbol: 'USD/INR', name: 'US Dollar / Indian Rupee', currency: 'INR', providerSymbol: 'USD/INR' },
      { symbol: 'EUR/USD', name: 'Euro / US Dollar', currency: 'USD', providerSymbol: 'EUR/USD' },
      { symbol: 'GBP/USD', name: 'British Pound / US Dollar', currency: 'USD', providerSymbol: 'GBP/USD' },
    ],
    crypto: [
      { symbol: 'BTC/USD', name: 'Bitcoin / US Dollar', currency: 'USD', providerSymbol: 'bitcoin' },
    ],
  },
};
