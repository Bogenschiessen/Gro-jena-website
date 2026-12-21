import React, { useEffect, useState } from 'react';
import { ArrowUp, Menu, X } from 'lucide-react';
import { CLUB_INFO, NAV_ITEMS, type RoutePath } from '../data/clubData';
import { ClubLogo, FacebookIcon } from './Primitives';

export function SiteHeader({
  currentRoute,
  onNavigate,
}: {
  currentRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLink = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[200] flex h-[84px] items-center border-b border-tan/[0.18] backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'bg-ink/[0.98]' : 'bg-ink/[0.92]'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-4 md:px-6 lg:px-8">
        <a
          href="#/"
          onClick={(e) => handleLink(e, '/')}
          className="flex shrink-0 items-center"
          aria-label={`${CLUB_INFO.name} Startseite`}
        >
          <ClubLogo />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-[3px] text-sand transition-colors hover:bg-tan/15 lg:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <nav className="hidden items-center gap-0.5 xl:gap-1 lg:flex" aria-label="Hauptnavigation">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.path;
            if (item.isCta) {
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => handleLink(e, item.path)}
                  className="ml-2 whitespace-nowrap rounded-[3px] bg-leather px-5 py-2.5 text-[14.5px] font-medium text-white transition-colors hover:bg-leather-light"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <a
                key={item.path}
                href={`#${item.path}`}
                onClick={(e) => handleLink(e, item.path)}
                className={`whitespace-nowrap rounded-[3px] px-2 py-2.5 text-[13.5px] font-medium transition-colors hover:bg-tan/15 hover:text-white xl:px-3 xl:text-[14px] ${
                  active ? 'text-tan' : 'text-sand-2'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={CLUB_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="ml-2.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-tan bg-tan/[0.14] text-tan transition-all hover:-translate-y-0.5 hover:bg-tan hover:text-ink"
          >
            <FacebookIcon />
          </a>
        </nav>
      </div>

      {menuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[84px] overflow-y-auto bg-ink px-5 py-5 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.path;
              if (item.isCta) {
                return (
                  <a
                    key={item.path}
                    href={`#${item.path}`}
                    onClick={(e) => handleLink(e, item.path)}
                    className="mt-4 rounded-[3px] bg-leather px-5 py-4 text-center text-[17px] font-medium text-white transition-colors hover:bg-leather-light"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => handleLink(e, item.path)}
                  className={`border-b border-sand/[0.08] px-2 py-4 text-[17px] font-medium transition-colors ${
                    active ? 'text-tan' : 'text-sand-2 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={CLUB_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-tan bg-tan/[0.14] text-tan transition-colors hover:bg-tan hover:text-ink"
            >
              <FacebookIcon />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const handleLink = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-ink pt-[72px] text-sand-2">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-sand/[0.12] pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1fr] lg:gap-10">
          <div>
            <a
              href="#/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block"
              aria-label={CLUB_INFO.name}
            >
              <ClubLogo compact />
            </a>
            <p className="mt-4 max-w-[32ch] text-[14px] text-sand-2">
              {CLUB_INFO.section} – Bogenschießen im Feld, Wald und auf dem Turnierplatz. Seit
              vielen Jahren Ausrichter des jährlichen 3D&nbsp;Bogenjagd-Turniers in Großjena.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={CLUB_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-tan bg-tan/[0.14] text-tan transition-all hover:-translate-y-0.5 hover:bg-tan hover:text-ink"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-body text-[12.5px] font-bold uppercase tracking-[0.1em] text-tan">
              Navigation
            </h4>
            <ul className="space-y-3 text-[14.5px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={`#${item.path}`}
                    onClick={(e) => handleLink(e, item.path)}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-body text-[12.5px] font-bold uppercase tracking-[0.1em] text-tan">
              Rechtliches
            </h4>
            <ul className="space-y-3 text-[14.5px]">
              <li>
                <a
                  href="#/impressum"
                  onClick={(e) => handleLink(e, '/impressum')}
                  className="transition-colors hover:text-white"
                >
                  Impressum
                </a>
              </li>
              <li>
                <a
                  href="#/datenschutz"
                  onClick={(e) => handleLink(e, '/datenschutz')}
                  className="transition-colors hover:text-white"
                >
                  Datenschutzerklärung
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-body text-[12.5px] font-bold uppercase tracking-[0.1em] text-tan">
              Kontakt
            </h4>
            <address className="not-italic text-[14.5px] leading-[1.8] text-sand-2">
              {CLUB_INFO.street}
              <br />
              {CLUB_INFO.zipCity}
              <br />
              <br />
              Tel: {CLUB_INFO.phone}
              <br />
              Fax: {CLUB_INFO.fax}
              <br />
              <a
                href={`mailto:${CLUB_INFO.email}`}
                className="transition-colors hover:text-white"
              >
                {CLUB_INFO.email}
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-6 text-[13px] text-sand/50">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} {CLUB_INFO.name} – {CLUB_INFO.section}
            </span>
            <span aria-hidden="true" className="text-sand/25">
              &middot;
            </span>
            <a
              href="#/admin"
              onClick={(e) => handleLink(e, '/admin')}
              className="text-sand/45 underline-offset-4 transition-colors hover:text-tan hover:underline"
            >
              Admin-Bereich
            </a>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Nach oben scrollen"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-sand/25 text-sand-2 transition-all hover:-translate-y-0.5 hover:border-tan hover:text-tan"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
