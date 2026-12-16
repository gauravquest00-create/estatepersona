import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { getSiteConfig, getThemeCssVariables } from '@/lib/config';
import { createPageMetadata } from '@/lib/seo';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import ScrollToTop from '@/components/common/ScrollToTop/ScrollToTop';
import WhatsAppButton from '@/components/common/WhatsAppButton/WhatsAppButton';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = createPageMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSiteConfig();
  const themeVars = getThemeCssVariables() as React.CSSProperties;

  return (
    <html lang={site.language} className={`${cormorant.variable} ${plusJakarta.variable}`} style={themeVars}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <ScrollToTop />
        {site.features.showWhatsAppFloating && <WhatsAppButton floating />}
      </body>
    </html>
  );
}
