import { ReactNode } from 'react';
import Button from './button';
import Footer from './footer';
import Navbar from './navbar';
import PageHeader from './page-header';
import type { Locale } from '@/lib/seo';

/** Menu, heading with "Boka prova på", the page's blocks and the footer. */
export default function TextPage({
  eyebrow,
  title,
  description,
  action,
  locale = 'sv',
  children,
}: {
  eyebrow: string;
  title: string;
  description: ReactNode;
  action?: string;
  locale?: Locale;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar locale={locale} />
      <main>
        <PageHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          actions={
            <Button href="mailto:info@kampsportstadion.se" size="lg">
              {action ?? (locale === 'en' ? 'Book a trial class' : 'Boka prova på')}
            </Button>
          }
        />
        {children}
      </main>
      <Footer locale={locale} />
    </>
  );
}
