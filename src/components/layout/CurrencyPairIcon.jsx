'use client';

function FlagSvg({ code }) {
  switch (code) {
    case 'US':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <rect width="24" height="24" fill="#B22234" />
          <path d="M0 3.7h24M0 7.4h24M0 11.1h24M0 14.8h24M0 18.5h24M0 22.2h24" stroke="#FFF" strokeWidth="1.85" />
          <rect width="11" height="13" fill="#3C3B6E" />
          <circle cx="3" cy="3.5" r="0.8" fill="#FFF" />
          <circle cx="6" cy="3.5" r="0.8" fill="#FFF" />
          <circle cx="9" cy="3.5" r="0.8" fill="#FFF" />
          <circle cx="4.5" cy="6.5" r="0.8" fill="#FFF" />
          <circle cx="7.5" cy="6.5" r="0.8" fill="#FFF" />
          <circle cx="3" cy="9.5" r="0.8" fill="#FFF" />
          <circle cx="6" cy="9.5" r="0.8" fill="#FFF" />
          <circle cx="9" cy="9.5" r="0.8" fill="#FFF" />
        </svg>
      );
    case 'IN':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <rect width="24" height="8" y="0" fill="#FF9933" />
          <rect width="24" height="8" y="8" fill="#FFFFFF" />
          <rect width="24" height="8" y="16" fill="#138808" />
          <circle cx="12" cy="12" r="2.8" fill="none" stroke="#000080" strokeWidth="1.1" />
          <circle cx="12" cy="12" r="0.8" fill="#000080" />
        </svg>
      );
    case 'EU':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <rect width="24" height="24" fill="#003399" />
          <circle cx="12" cy="5.5" r="0.9" fill="#FFCC00" />
          <circle cx="15.2" cy="6.5" r="0.9" fill="#FFCC00" />
          <circle cx="17.5" cy="9" r="0.9" fill="#FFCC00" />
          <circle cx="18.3" cy="12" r="0.9" fill="#FFCC00" />
          <circle cx="17.5" cy="15" r="0.9" fill="#FFCC00" />
          <circle cx="15.2" cy="17.5" r="0.9" fill="#FFCC00" />
          <circle cx="12" cy="18.5" r="0.9" fill="#FFCC00" />
          <circle cx="8.8" cy="17.5" r="0.9" fill="#FFCC00" />
          <circle cx="6.5" cy="15" r="0.9" fill="#FFCC00" />
          <circle cx="5.7" cy="12" r="0.9" fill="#FFCC00" />
          <circle cx="6.5" cy="9" r="0.9" fill="#FFCC00" />
          <circle cx="8.8" cy="6.5" r="0.9" fill="#FFCC00" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <rect width="24" height="24" fill="#012169" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#FFF" strokeWidth="4" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2" />
          <path d="M12 0V24M0 12H24" stroke="#FFF" strokeWidth="6" />
          <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.5" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <rect width="24" height="24" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="5.5" fill="#BC002D" />
        </svg>
      );
    case 'CH':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <rect width="24" height="24" fill="#D52B1E" />
          <path d="M10 5H14V10H19V14H14V19H10V14H5V10H10V5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <rect width="24" height="24" fill="#00008B" />
          <rect width="12" height="12" fill="#012169" />
          <path d="M0 0L12 12M12 0L0 12" stroke="#FFF" strokeWidth="2" />
          <path d="M6 0V12M0 6H12" stroke="#FFF" strokeWidth="3" />
          <path d="M6 0V12M0 6H12" stroke="#C8102E" strokeWidth="1.6" />
          <circle cx="18" cy="7" r="1" fill="#FFF" />
          <circle cx="16" cy="13" r="1" fill="#FFF" />
          <circle cx="20" cy="15" r="1" fill="#FFF" />
          <circle cx="17" cy="19" r="1.2" fill="#FFF" />
        </svg>
      );
    case 'BTC':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <rect width="24" height="24" fill="#F7931A" />
          <text
            x="12"
            y="16.5"
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill="#FFFFFF"
            fontFamily="sans-serif"
          >
            ₿
          </text>
        </svg>
      );
    case 'XAU':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="xau-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#A16207" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" fill="url(#xau-gold)" />
          <path d="M7 15.5L8.6 9.5H15.4L17 15.5H7Z" fill="#FFFBEB" fillOpacity="0.92" />
          <path d="M8.6 9.5L9.5 11.2H14.5L15.4 9.5H8.6Z" fill="#FEF08A" />
        </svg>
      );
    default:
      return <svg viewBox="0 0 24 24" className="w-full h-full bg-royal-blue" />;
  }
}

const PAIR_MAP = {
  'USD/INR': ['US', 'IN'],
  'EUR/USD': ['EU', 'US'],
  'GBP/USD': ['GB', 'US'],
  'USD/JPY': ['US', 'JP'],
  'USD/CHF': ['US', 'CH'],
  'AUD/USD': ['AU', 'US'],
  'BTC/USD': ['BTC', 'US'],
  'XAU/USD': ['XAU', 'US'],
};

export default function CurrencyPairIcon({ symbol }) {
  const pair = PAIR_MAP[symbol];
  if (!pair) return null;

  const [base, quote] = pair;

  return (
    <span className="inline-flex items-center shrink-0" aria-hidden="true">
      <span className="w-[18px] h-[18px] sm:w-[21px] sm:h-[21px] rounded-full overflow-hidden ring-2 ring-dark-surface-container-lowest">
        <FlagSvg code={base} />
      </span>
      <span className="-ml-2 w-[18px] h-[18px] sm:w-[21px] sm:h-[21px] rounded-full overflow-hidden ring-2 ring-dark-surface-container-lowest">
        <FlagSvg code={quote} />
      </span>
    </span>
  );
}
