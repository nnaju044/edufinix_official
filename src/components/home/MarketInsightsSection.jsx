import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const INSIGHTS = [
  {
    slug: 'understanding-support-resistance-zones',
    category: 'Technical Analysis',
    title: 'Understanding Support & Resistance Zones Beyond Single Lines',
    excerpt:
      'Why institutional order flow clusters around zones rather than exact price ticks, and how to mark them cleanly.',
  },
  {
    slug: 'position-sizing-for-volatile-markets',
    category: 'Risk Management',
    title: 'Position Sizing Frameworks for High-Volatility Sessions',
    excerpt:
      'How to normalize risk per trade across equities, forex pairs, and digital assets using ATR-based stops.',
  },
  {
    slug: 'reading-candlestick-wicks-and-rejection',
    category: 'Price Action',
    title: 'Reading Candlestick Wicks and Liquidity Rejection',
    excerpt:
      'A practical guide to interpreting upper and lower wicks at key higher-timeframe levels.',
  },
];

export default function MarketInsightsSection() {
  return (
    <section
      id="insights"
      className="glass-section py-section-sm lg:py-section-lg border-b border-dark-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin space-y-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="space-y-gutter-xs">
            <span data-reveal="label" className="font-body text-label-sm text-teal uppercase tracking-widest">
              Market Insights
            </span>
            <h2 data-reveal="heading" className="font-headline text-fluid-h2 font-semibold text-white">
              Research &amp; Educational Notes
            </h2>
          </div>
          <Link
            href="/market-insights"
            className="font-body text-label-lg text-cyan hover:text-teal transition-colors"
          >
            All insights &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {INSIGHTS.map((item) => (
            <article
              key={item.slug}
              data-reveal="card"
              className="flex flex-col justify-between rounded-lg glass-card p-gutter-lg space-y-gutter-md"
            >
              <div className="space-y-gutter-sm">
                <span className="font-body text-label-sm text-cyan uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="font-headline text-title-lg text-white">{item.title}</h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  {item.excerpt}
                </p>
              </div>
              <Link
                href={`/market-insights/${item.slug}`}
                className="inline-flex items-center gap-1 font-body text-label-lg text-teal hover:text-cyan transition-colors"
              >
                Read article
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
