import type { Metadata, Viewport } from "next";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";

export const viewport: Viewport = {
  themeColor: '#0F0F11',
};

export const metadata: Metadata = {
  title: 'VoltNaira | Track every watt, save every naira',
  description: 'The intelligent solar companion for Nigerian households. Monitor your hybrid inverter, track real Naira savings, get load-shedding alerts, and find vetted solar installers — all in one app.',
  keywords: ['solar monitoring Nigeria', 'inverter app', 'solar savings calculator', 'DISCO tariff', 'generator vs solar', 'Nigeria energy app'],
  metadataBase: new URL('https://voltnaira.vercel.app'),
  openGraph: {
    title: 'VoltNaira | Track every watt, save every naira',
    description: 'The intelligent solar companion for Nigerian households.',
    url: 'https://voltnaira.vercel.app',
    siteName: 'VoltNaira',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_NG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VoltNaira | Track every watt, save every naira',
    description: 'The intelligent solar companion for Nigerian households.',
    images: ['/og-image.png'],
  },
  manifest: '/manifest.json',
  icons: {
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased bg-vn-bg text-[#F5F5F5]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

