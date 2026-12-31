'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV_TRAINING } from './navbar-links';
import { TRANSLATIONS, type Locale } from '@/lib/seo';

const PRIMARY = [
  { href: '/', label: 'Hem' },
  { href: '/klasser', label: 'Klasser' },
  { href: '/schema', label: 'Schema' },
  { href: '/medlemskap', label: 'Medlemskap' },
  { href: '/pt', label: 'Personlig träning' },
];

const SECONDARY = [
  { href: '/foretag', label: 'Företag' },
  { href: '/sociala-projekt', label: 'Sociala projekt' },
  { href: '/kontakt', label: 'Kontakt' },
];

const PRIMARY_EN = [
  { href: '/en/', label: 'Home' },
  { href: '/en/classes', label: 'Classes' },
  { href: '/en/membership', label: 'Membership' },
  { href: '/en/contact', label: 'Contact' },
];

const TEXT = {
  sv: {
    home: 'Kampsportstadion — startsida', nav: 'Primär navigation', join: 'Bli medlem', open: 'Öppna meny',
    close: 'Stäng meny', menu: 'Meny', shut: 'Stäng', buy: 'Köp medlemskap', contact: 'Kontakt', follow: 'Följ oss',
  },
  en: {
    home: 'Kampsportstadion, home', nav: 'Primary navigation', join: 'Join', open: 'Open menu',
    close: 'Close menu', menu: 'Menu', shut: 'Close', buy: 'Buy membership', contact: 'Contact', follow: 'Follow us',
  },
};

const bare = (path: string) => path.replace(/\/$/, '');

/** The same page in the other language, or its start page. */
function otherLanguage(pathname: string, locale: Locale): string {
  const [from, to] = locale === 'en' ? [1, 0] : [0, 1];
  const pair = TRANSLATIONS.find((p) => bare(p[from]) === bare(pathname));
  return pair ? pair[to] : TRANSLATIONS[0][to];
}

const MEMBERSHIP_URL =
  'https://www.gymcontrol.se/global/webshop/index.php?uid=8975&action=home';

export default function Navbar({ overImage = false, locale = 'sv' }: { overImage?: boolean; locale?: Locale }) {
  const pathname = usePathname();
  const en = locale === 'en';
  const t = TEXT[locale];
  const primary = en ? PRIMARY_EN : PRIMARY;
  const all = en ? PRIMARY_EN : [...PRIMARY, ...SECONDARY];
  const home = en ? '/en/' : '/';
  // Next's Link drops the slash in /en/, which would cost a redirect.
  const linkFor = (href: string) => (href === '/en/' ? 'a' : Link);
  const HomeLink = linkFor(home);
  const language = (
    <a
      href={otherLanguage(pathname, locale)}
      hrefLang={en ? 'sv' : 'en'}
      lang={en ? 'sv' : 'en'}
      className="text-[15px] text-ink underline underline-offset-4 decoration-graphite-300 hover:text-accent hover:decoration-accent"
    >
      {en ? 'Svenska' : 'English'}
    </a>
  );
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    closeRef.current?.focus({ preventScroll: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const surface = overImage && !scrolled
    ? 'bg-transparent border-transparent'
    : 'bg-paper/85 backdrop-blur-md border-graphite-300/70';

  const inkColor = overImage && !scrolled ? 'text-paper' : 'text-ink';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 border-b transition-colors duration-300 ease-out-quint ${surface}`}
      >
        <div className="max-w-wide mx-auto edge h-20 w-900:h-24 flex items-center justify-between gap-6">
          {/* Wordmark */}
          <HomeLink href={home} className={`flex items-center gap-3 w-900:gap-4 ${inkColor} transition-colors`} aria-label={t.home}>
            <img src="/dif.png" alt="" width={56} height={56} className="w-12 h-12 w-900:w-14 w-900:h-14 object-contain" />
            <img
              src={overImage && !scrolled ? '/ks-logo-vector-white.svg' : '/ks-logo-vector.svg'}
              alt="Kampsportstadion"
              width={386}
              height={208}
              className="h-12 w-900:h-14 w-auto object-contain"
            />
          </HomeLink>

          {/* Desktop nav */}
          <nav className="hidden w-900:flex items-center gap-1" aria-label={t.nav}>
            {primary.map((l) => {
              const active = bare(pathname) === bare(l.href);
              const NavLink = linkFor(l.href);
              return (
                <NavLink
                  key={l.href}
                  href={l.href}
                  className={`px-3 py-2 text-[14px] tracking-[-0.005em] rounded transition-colors ${
                    active
                      ? `${inkColor} underline underline-offset-[6px] decoration-accent decoration-2`
                      : `${inkColor} hover:text-accent`
                  }`}
                >
                  {l.label}
                </NavLink>
              );
            })}
            <span className={`mx-3 h-4 w-px ${overImage && !scrolled ? 'bg-paper/40' : 'bg-graphite-300'}`} aria-hidden="true" />
            <a
              href={MEMBERSHIP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center h-10 px-4 text-[14px] font-medium rounded-full bg-ink text-paper border border-ink hover:bg-accent hover:border-accent transition-colors"
            >
              {t.join}
            </a>
            <button
              onClick={() => setOpen(true)}
              className={`ml-2 w-10 h-10 inline-flex items-center justify-center rounded-full border ${overImage && !scrolled ? 'border-paper/40 text-paper' : 'border-graphite-300 text-ink'} hover:border-accent hover:text-accent transition-colors`}
              aria-label={t.open}
              aria-expanded={open}
            >
              <Hamburger open={false} />
            </button>
          </nav>

          {/* Mobile trigger */}
          <button
            onClick={() => setOpen(true)}
            className={`w-900:hidden h-10 px-4 inline-flex items-center gap-2 rounded-full border ${overImage && !scrolled ? 'border-paper/50 text-paper' : 'border-graphite-300 text-ink'}`}
            aria-label={t.open}
            aria-expanded={open}
          >
            <Hamburger open={false} />
            <span className="text-sm">{t.menu}</span>
          </button>
        </div>
      </header>

      {/* Slide-down panel */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        inert={!open}
      >
        <button
          className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          aria-label={t.close}
        />
        <div
          className={`absolute top-0 right-0 left-0 max-h-[100dvh] overflow-y-auto bg-paper border-b border-graphite-300 shadow-[0_30px_80px_-30px_rgba(15,16,18,0.30)] transition-transform duration-500 ease-out-quint ${open ? 'translate-y-0' : '-translate-y-full'}`}
        >
          <div className="max-w-wide mx-auto edge pt-6 pb-10 w-900:pt-8 w-900:pb-16">
            <div className="flex items-center justify-between h-14">
              <HomeLink href={home} className="flex items-center gap-3 text-ink">
                <img src="/dif.png" alt="" width={56} height={56} className="w-12 h-12 object-contain" />
                <img
                  src="/ks-logo-vector.svg"
                  alt="Kampsportstadion"
                  width={386}
                  height={208}
                  className="h-11 w-auto object-contain"
                />
              </HomeLink>
              <div className="flex items-center gap-5">
                {language}
                <button
                  ref={closeRef}
                  onClick={() => setOpen(false)}
                  className="h-10 px-4 inline-flex items-center gap-2 rounded-full border border-graphite-300 text-ink hover:border-accent hover:text-accent transition-colors"
                  aria-label={t.close}
                >
                  <Hamburger open={true} />
                  <span className="text-sm">{t.shut}</span>
                </button>
              </div>
            </div>

            <div className={`mt-10 grid gap-10 w-900:gap-[clamp(2rem,5vw,4rem)] ${en ? 'w-900:grid-cols-[minmax(0,1fr)_auto]' : 'w-900:grid-cols-[minmax(0,1fr)_auto_auto]'}`}>
              <div>
                <p className="eyebrow mb-6">Navigation</p>
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-y-4 gap-x-10">
                  {all.map((l, i) => {
                    const active = bare(pathname) === bare(l.href);
                    const NavLink = linkFor(l.href);
                    return (
                      <li key={l.href}>
                        <NavLink
                          href={l.href}
                          target={'external' in l && l.external ? '_blank' : undefined}
                          rel={'external' in l && l.external ? 'noopener noreferrer' : undefined}
                          className={`group flex items-baseline gap-4 py-3 border-b border-graphite-300 transition-colors ${
                            active ? 'text-accent' : 'text-ink hover:text-accent'
                          }`}
                        >
                          <span className="tabular text-[11px] text-graphite-500 mt-1 w-6">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display text-[1.65rem] w-900:text-[2rem] leading-[1.05] tracking-[-0.025em]">
                            {l.label}
                          </span>
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {!en && (
                <div>
                  <p className="eyebrow mb-6">Träning</p>
                  <ul className="grid grid-cols-2 w-900:grid-cols-1 gap-x-10 gap-y-3 w-900:pt-2 text-[16px]">
                    {NAV_TRAINING.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className={pathname === l.href ? 'text-accent' : 'text-ink hover:text-accent'}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <aside className="flex flex-col gap-6">
                <div>
                  <p className="eyebrow mb-3">{t.join}</p>
                  <a
                    href={MEMBERSHIP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center h-12 px-6 text-sm font-medium rounded-full bg-ink text-paper hover:bg-accent transition-colors"
                  >
                    {t.buy}
                  </a>
                </div>
                <div>
                  <p className="eyebrow mb-3">{t.contact}</p>
                  <ul className="space-y-1 text-[15px] text-ink-soft">
                    <li><a className="hover:text-accent" href="mailto:info@kampsportstadion.se">info@kampsportstadion.se</a></li>
                    <li><a className="hover:text-accent" href="tel:0766082803">076-608 28 03</a></li>
                    <li className="text-graphite-500">Lidingövägen 1, 11433 Stockholm</li>
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-3">{t.follow}</p>
                  <ul className="flex gap-3">
                    <li>
                      <a href="https://instagram.com/kampsportstadion" target="_blank" rel="noopener noreferrer" className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-graphite-300 hover:border-accent hover:text-accent transition-colors" aria-label="Instagram">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://facebook.com/kampsportstadion" target="_blank" rel="noopener noreferrer" className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-graphite-300 hover:border-accent hover:text-accent transition-colors" aria-label="Facebook">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 9h3V5h-3a4 4 0 00-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9z"/></svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Hamburger({ open }: { open: boolean }) {
  return (
    <span className="relative inline-block w-4 h-3" aria-hidden="true">
      <span
        className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ease-out-quint ${open ? 'translate-y-[6px] rotate-45' : ''}`}
      />
      <span
        className={`absolute left-0 top-1/2 -translate-y-1/2 h-px w-full bg-current transition-opacity duration-200 ${open ? 'opacity-0' : ''}`}
      />
      <span
        className={`absolute left-0 bottom-0 h-px w-full bg-current transition-transform duration-300 ease-out-quint ${open ? '-translate-y-[6px] -rotate-45' : ''}`}
      />
    </span>
  );
}
