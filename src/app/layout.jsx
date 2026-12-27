import { Urbanist } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GlobalMarketBackground from '@/components/three/GlobalMarketBackground';
import ScrollRevealProvider from '@/components/animations/ScrollRevealProvider';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-urbanist',
  display: 'swap',
});

export const metadata = {
  title: 'EduFinix Academy — Master the Markets. Build Your Knowledge.',
  description:
    'Structured financial market education across Stock Markets, Forex, and Crypto. Learn technical analysis, risk management, and disciplined trading.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${urbanist.variable}`}
    >
      <body className="min-h-screen bg-dark-navy text-white font-body antialiased selection:bg-cyan selection:text-dark-on-primary">
        <GlobalMarketBackground />
        <div className="relative z-10">
          <Header />
          <ScrollRevealProvider>
            <main>{children}</main>
            <Footer />
          </ScrollRevealProvider>
        </div>
      </body>
    </html>
  );
}
