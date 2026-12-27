import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const COURSES = [
  {
    slug: 'stock-market-mastery',
    tag: 'Equities & Derivatives',
    title: 'Stock Market Mastery',
    description:
      'Master Indian equities, candlestick patterns, support/resistance, and disciplined swing & intraday frameworks.',
    mode: 'Online & Offline',
    href: '/courses/stock-market-mastery',
  },
  {
    slug: 'forex-trading',
    tag: 'Currency Markets',
    title: 'Forex Trading Program',
    description:
      'Understand major currency pairs, macroeconomic drivers, liquidity zones, and session-based execution.',
    mode: 'Online & Offline',
    href: '/forex',
  },
  {
    slug: 'crypto-digital-assets',
    tag: 'Digital Assets',
    title: 'Crypto & Digital Assets',
    description:
      'Navigate spot and perpetual markets, on-chain context, volatility management, and portfolio security.',
    mode: 'Online & Offline',
    href: '/crypto',
  },
];

export default function CoursesSection() {
  return (
    <section
      id="courses"
      className="glass-section py-section-sm lg:py-section-lg border-b border-dark-outline-variant/40"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin space-y-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="space-y-gutter-xs">
            <span data-reveal="label" className="font-body text-label-sm text-teal uppercase tracking-widest">
              Our Programs
            </span>
            <h2 data-reveal="heading" className="font-headline text-fluid-h2 font-semibold text-white">
              Focused Courses for Every Market
            </h2>
          </div>
          <Link
            href="/courses"
            className="font-body text-label-lg text-cyan hover:text-teal transition-colors"
          >
            View all courses &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {COURSES.map((course) => (
            <article
              key={course.slug}
              data-reveal="card"
              className="flex flex-col justify-between rounded-lg glass-card overflow-hidden hover:border-cyan/70 transition-colors duration-state-change"
            >
              <div className="p-gutter-lg space-y-gutter-md">
                <span className="inline-block font-body text-label-sm text-teal uppercase tracking-wider">
                  {course.tag}
                </span>
                <h3 className="font-headline text-headline-md text-white">{course.title}</h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant leading-relaxed">
                  {course.description}
                </p>
              </div>

              <footer className="px-gutter-lg py-gutter-md border-t border-white/10 glass-card-strong flex items-center justify-between">
                <span className="font-body text-label-sm text-dark-on-surface-variant">
                  {course.mode}
                </span>
                <Link
                  href={course.href}
                  className="inline-flex items-center gap-1 font-body text-label-lg text-cyan hover:text-teal transition-colors"
                >
                  Explore
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
