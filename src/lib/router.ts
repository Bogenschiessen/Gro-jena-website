import { useCallback, useEffect, useState } from 'react';
import { ROUTE_TITLES, type RoutePath } from '../data/clubData';

const VALID_ROUTES = new Set<RoutePath>([
  '/',
  '/einladung',
  '/termine',
  '/video',
  '/links',
  '/fuer-einsteiger',
  '/probetraining',
  '/turnier-anmeldung',
  '/impressum',
  '/datenschutz',
  '/admin',
]);

function normalizePath(raw: string): RoutePath {
  const cleaned = raw.replace(/^#/, '').split('?')[0].replace(/\.html$/, '');
  const withSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (withSlash === '/index' || withSlash === '/') {
    return '/';
  }
  return VALID_ROUTES.has(withSlash as RoutePath) ? (withSlash as RoutePath) : '/';
}

function getCurrentRoute(): RoutePath {
  if (window.location.hash) {
    return normalizePath(window.location.hash);
  }
  return normalizePath(window.location.pathname);
}

export function useHashRouter() {
  const [route, setRoute] = useState<RoutePath>(() => getCurrentRoute());

  useEffect(() => {
    const onHashChange = () => {
      const next = getCurrentRoute();
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const navigate = useCallback((path: RoutePath) => {
    const targetHash = path === '/' ? '#/' : `#${path}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(path);
  }, []);

  return { route, navigate };
}
