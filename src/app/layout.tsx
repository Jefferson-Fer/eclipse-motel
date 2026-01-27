import type { Metadata } from 'next';
import { Playfair_Display, Poppins } from 'next/font/google';
import type React from 'react';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';
import Providers from './provider';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'Eclipse Motel - Sua Fuga Perfeita',
  description:
    'Descubra conforto e elegância no Eclipse Motel. Quartos sofisticados, acomodação premium e uma experiência inesquecível.',
  generator: 'v0.app',
  other: {
    google: 'notranslate',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${playfairDisplay.variable} ${poppins.variable} bg-background font-body text-foreground antialiased transition-colors`}
      >
        <Providers>
          <main>{children}</main>
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}
