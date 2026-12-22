import type React from 'react';

export type DashboardTab = 'saved' | 'inquiries' | 'reservations';

export type AppRoute =
  | { page: 'home' }
  | { page: 'inventory'; query: URLSearchParams }
  | { page: 'origins' }
  | { page: 'reviews' }
  | { page: 'review-detail'; slug: string }
  | { page: 'about' }
  | { page: 'car-detail'; carId: string }
  | { page: 'car-order'; carId: string }
  | { page: 'car-inquire'; carId: string }
  | { page: 'compare'; carIds: string[] }
  | { page: 'account'; tab: DashboardTab }
  | { page: 'seo' };

export const BASE_SITE_URL = 'https://www.rs4cars.com';

const DEFAULT_TITLE = 'GlobalAutoDrive | European Car Import Hub';
const DEFAULT_DESCRIPTION =
  'Explore high-demand SUVs, sedans, and performance cars from Japan, America, and Europe. RDW & EU CoC homologated in Amsterdam, delivered across Europe.';

function normalizePathname(rawPath: string): string {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned || '/';
}

export function parseRoute(pathname: string, search = ''): AppRoute {
  const normalized = normalizePathname(pathname);
  const params = new URLSearchParams(search);

  if (normalized === '/') {
    return { page: 'home' };
  }

  if (normalized === '/inventory' || normalized === '/cars' || normalized === '/products') {
    return { page: 'inventory', query: params };
  }

  if (normalized === '/origins' || normalized === '/japan-americas' || normalized === '/regions') {
    return { page: 'origins' };
  }

  if (normalized === '/reviews' || normalized === '/blog') {
    return { page: 'reviews' };
  }

  const reviewMatch = normalized.match(/^\/(?:reviews|blog)\/([^/]+)$/);
  if (reviewMatch) {
    return { page: 'review-detail', slug: decodeURIComponent(reviewMatch[1]) };
  }

  if (normalized === '/about' || normalized === '/hub' || normalized === '/location-hub') {
    return { page: 'about' };
  }

  const carOrderMatch = normalized.match(/^\/(?:cars|products)\/([^/]+)\/(?:order|reserve|checkout)$/);
  if (carOrderMatch) {
    return { page: 'car-order', carId: decodeURIComponent(carOrderMatch[1]) };
  }

  const carInquireMatch = normalized.match(/^\/(?:cars|products)\/([^/]+)\/(?:inquire|test-drive)$/);
  if (carInquireMatch) {
    return { page: 'car-inquire', carId: decodeURIComponent(carInquireMatch[1]) };
  }

  const carDetailMatch = normalized.match(/^\/(?:cars|products)\/([^/]+)$/);
  if (carDetailMatch) {
    return { page: 'car-detail', carId: decodeURIComponent(carDetailMatch[1]) };
  }

  if (normalized === '/compare') {
    const rawCars = params.get('cars') || '';
    const carIds = rawCars
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3);
    return { page: 'compare', carIds };
  }

  if (normalized === '/account' || normalized === '/account/saved' || normalized === '/saved') {
    return { page: 'account', tab: 'saved' };
  }

  if (normalized === '/account/inquiries' || normalized === '/inquiries') {
    return { page: 'account', tab: 'inquiries' };
  }

  if (normalized === '/account/reservations' || normalized === '/orders') {
    return { page: 'account', tab: 'reservations' };
  }

  if (normalized === '/seo') {
    return { page: 'seo' };
  }

  return { page: 'home' };
}

export function getCarPath(carId: string): string {
  return `/cars/${encodeURIComponent(carId)}`;
}

export function getCarOrderPath(carId: string): string {
  return `/cars/${encodeURIComponent(carId)}/order`;
}

export function getCarInquirePath(carId: string): string {
  return `/cars/${encodeURIComponent(carId)}/inquire`;
}

export function getReviewPath(slug: string): string {
  return `/reviews/${encodeURIComponent(slug)}`;
}

export function getComparePath(carIds: string[]): string {
  if (carIds.length === 0) return '/compare';
  return `/compare?cars=${carIds.map((id) => encodeURIComponent(id)).join(',')}`;
}

export function getSectionPath(sectionId: string): string {
  switch (sectionId) {
    case 'inventory':
      return '/inventory';
    case 'continents':
    case 'origins':
      return '/origins';
    case 'blog':
    case 'reviews':
      return '/reviews';
    case 'location-hub':
    case 'about':
      return '/about';
    default:
      return '/';
  }
}

export function navigateTo(path: string, options?: { replace?: boolean }): void {
  if (typeof window === 'undefined') return;
  const current = `${window.location.pathname}${window.location.search}`;
  if (current === path) {
    window.dispatchEvent(new PopStateEvent('popstate'));
    return;
  }

  if (options?.replace) {
    window.history.replaceState({}, '', path);
  } else {
    window.history.pushState({}, '', path);
  }

  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function isModifiedClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}

export function updateDocumentMeta(meta: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}): void {
  if (typeof document === 'undefined') return;

  const title = meta.title || DEFAULT_TITLE;
  const description = meta.description || DEFAULT_DESCRIPTION;
  const canonicalUrl = `${BASE_SITE_URL}${meta.path || window.location.pathname}`;

  document.title = title;

  const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attribute, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  if (meta.image) {
    setMeta('meta[property="og:image"]', 'property', 'og:image', meta.image);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', meta.image);
  }

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}
