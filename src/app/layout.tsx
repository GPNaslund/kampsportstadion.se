import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

// The html element is in (sv)/layout.tsx, en/layout.tsx and not-found.tsx.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
