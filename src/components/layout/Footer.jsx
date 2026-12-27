import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="glass-panel text-dark-on-surface-variant border-t border-white/10 py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div data-reveal="text" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-dark-outline-variant/50">
          <div className="space-y-gutter-md">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo/edufinix-logo-transparent.png"
                alt="EduFinix Academy"
                width={180}
                height={82}
                className="h-10 w-auto object-contain hover:drop-shadow-[0_0_10px_rgba(38,155,208,0.45)] transition-[filter] duration-200"
              />
            </Link>
            <p className="font-body text-body-sm text-dark-on-surface-variant leading-relaxed">
              Structured financial market education for aspiring traders and investors across Stock
              Markets, Forex, and Crypto.
            </p>
          </div>

          <div>
            <h3 className="font-body text-label-lg text-white mb-gutter-md">Academy</h3>
            <ul className="space-y-gutter-sm font-body text-body-sm">
              <li>
                <Link href="/about" className="hover:text-cyan transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-cyan transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/market-insights" className="hover:text-cyan transition-colors">
                  Market Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan transition-colors">
                  Contact &amp; Admissions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-label-lg text-white mb-gutter-md">Programs</h3>
            <ul className="space-y-gutter-sm font-body text-body-sm">
              <li>
                <Link href="/courses/stock-market-mastery" className="hover:text-cyan transition-colors">
                  Stock Market Mastery
                </Link>
              </li>
              <li>
                <Link href="/forex" className="hover:text-cyan transition-colors">
                  Forex Trading
                </Link>
              </li>
              <li>
                <Link href="/crypto" className="hover:text-cyan transition-colors">
                  Crypto &amp; Digital Assets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-label-lg text-white mb-gutter-md">Legal</h3>
            <ul className="space-y-gutter-sm font-body text-body-sm">
              <li>
                <Link href="/privacy-policy" className="hover:text-cyan transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
            <p className="mt-gutter-md font-body text-label-sm text-dark-outline">
              Educational purposes only. Trading involves market risk.
            </p>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-dark-outline">
          <p>&copy; {new Date().getFullYear()} EduFinix Academy. All rights reserved.</p>
          <p>Learn &middot; Trade &middot; Grow</p>
        </div>
      </div>
    </footer>
  );
}
