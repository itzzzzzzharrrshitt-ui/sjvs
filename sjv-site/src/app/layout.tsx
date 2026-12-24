import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { defaultSettings } from '@/lib/site';

const display = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
});

const sans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.stjohnvianneygwalior.org';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'St. John Vianney School, Gwalior — CBSE Affiliated (1030452)',
    template: '%s · St. John Vianney School',
  },
  description:
    'St. John Vianney School, Purani Chawani, Gwalior — an unaided Christian minority institution affiliated to CBSE (No. 1030452). Nursery to Class XII. Learn to Love & Serve.',
  keywords: [
    'St John Vianney School Gwalior',
    'SJV Gwalior',
    'CBSE school Gwalior',
    'Purani Chawani school',
    'best school in Gwalior',
  ],
  openGraph: {
    type: 'website',
    title: 'St. John Vianney School, Gwalior',
    description: 'Learn to Love & Serve — CBSE affiliated school in Purani Chawani, Gwalior.',
    url: siteUrl,
    siteName: 'St. John Vianney School',
    images: [{ url: '/images/hero-campus.jpg', width: 1200, height: 630, alt: 'St. John Vianney School campus' }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = defaultSettings;
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: settings.schoolName,
    alternateName: settings.shortName,
    slogan: `${settings.motto} — ${settings.tagline}`,
    foundingDate: settings.established,
    url: siteUrl,
    email: settings.email,
    telephone: settings.phones[0],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Purani Chawani',
      addressLocality: 'Gwalior',
      addressRegion: 'Madhya Pradesh',
      postalCode: '474001',
      addressCountry: 'IN',
    },
  };

  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
