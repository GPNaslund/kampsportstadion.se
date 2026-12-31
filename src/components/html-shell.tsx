import { Inter } from 'next/font/google';
import { ReactNode } from 'react';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

/** The html element. Each language has its own, so that lang is right. */
export default function HtmlShell({ lang, children }: { lang: 'sv' | 'en'; children: ReactNode }) {
  return (
    <html lang={lang} className={inter.variable}>
      <body className="font-sans bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
