import Link from 'next/link';
import { ArrowRight, BarChart3, ShieldCheck } from 'lucide-react';
import ForexGlobe from '@/components/hero/ForexGlobe';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[640px] lg:min-h-[720px] flex items-center bg-transparent border-b border-dark-outline-variant/40"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section-lg w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="order-2 lg:order-1 lg:col-span-7 max-w-3xl space-y-gutter-lg">
              <div data-reveal="label" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-deep-navy/80 backdrop-blur-sm border border-dark-outline-variant/70">
                <span className="w-2 h-2 rounded-full bg-teal" aria-hidden="true" />
                <span className="font-body text-label-sm text-teal uppercase tracking-wider">
                  Structured Market Education
                </span>
              </div>

              <h1 data-reveal="heading" className="font-headline text-fluid-hero font-bold tracking-tight text-white drop-shadow-sm">
                Master the Markets.{' '}
                <span className="text-cyan">Build Your Knowledge.</span>
              </h1>

              <p data-reveal="text" className="font-body text-body-md sm:text-body-lg text-dark-on-surface-variant max-w-2xl">
                Learn disciplined technical analysis, price action, and risk management across
                Indian Equities, Forex, and Digital Assets—online or in-person.
              </p>

              <div data-reveal="button" className="flex flex-col sm:flex-row gap-gutter-md pt-gutter-xs">
                <Link
                  href="#admissions"
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 rounded bg-cyan text-dark-on-primary font-body text-label-lg hover:bg-teal transition-colors duration-state-change"
                >
                  Request Admission Info
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3.5 rounded border border-dark-outline-variant bg-deep-navy/75 backdrop-blur-sm text-white font-body text-label-lg hover:border-cyan hover:text-cyan transition-colors duration-state-change"
                >
                  Explore Courses
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm text-dark-on-surface-variant font-body text-body-sm">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-teal" />
                  <span>Stocks &middot; Forex &middot; Crypto</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan" />
                  <span>Online &amp; Offline Batches</span>
                </div>
              </div>
            </div>

              <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
                <ForexGlobe />
              </div>
            </div>
          </div>
        </section>
        );
}
