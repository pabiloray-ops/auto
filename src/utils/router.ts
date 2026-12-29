import type React from 'react';
import { SITE_CONFIG, SUPPORTED_LOCALES, type SupportedLocale } from '../config/site';

export type DashboardTab = 'saved' | 'inquiries' | 'reservations';

export type AppRoute =
  | { page: 'home' }
  | { page: 'inventory'; query: URLSearchParams }
  | { page: 'stock-collection'; slug: string }
  | { page: 'origins' }
  | { page: 'export' }
  | { page: 'reviews' }
  | { page: 'review-detail'; slug: string }
  | { page: 'about' }
  | { page: 'car-detail'; carId: string }
  | { page: 'car-order'; carId: string }
  | { page: 'car-inquire'; carId: string }
  | { page: 'compare'; carIds: string[] }
  | { page: 'account'; tab: DashboardTab }
  | { page: 'seo' }
  | { page: 'vat-terms' }
  | { page: 'privacy' };

export const BASE_SITE_URL = SITE_CONFIG.siteUrl;

function splitLocalePrefix(rawPath: string): { locale: SupportedLocale | null; path: string } {
  const cleaned = rawPath.split('?')[0].split('#')[0];
  const match = cleaned.match(/^\/(en|nl|de|fr)(?:\/(.*))?$/i);
  if (match) {
    const locale = match[1].toLowerCase() as SupportedLocale;
    const rest = match[2] ? `/${match[2]}` : '/';
    return { locale, path: rest.replace(/\/+$/, '') || '/' };
  }
  return { locale: null, path: cleaned.replace(/\/+$/, '') || '/' };
}

export function extractLocaleFromPath(rawPath: string): SupportedLocale {
  return splitLocalePrefix(rawPath).locale || 'en';
}

export function hasLocalePrefix(rawPath: string): boolean {
  return splitLocalePrefix(rawPath).locale !== null;
}

export function withLocalePrefix(path: string, locale: SupportedLocale): string {
  const queryIdx = path.indexOf('?');
  const search = queryIdx >= 0 ? path.slice(queryIdx) : '';
  const pathOnly = queryIdx >= 0 ? path.slice(0, queryIdx) : path;
  const keepTrailingSlash = pathOnly.length > 1 && pathOnly.endsWith('/');
  const normalizedPath = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;

  if (normalizedPath === '/') {
    return `/${locale}/${search}`;
  }

  const { path: stripped } = splitLocalePrefix(normalizedPath);
  if (stripped === '/') {
    return `/${locale}/${search}`;
  }

  return `/${locale}${stripped}${keepTrailingSlash ? '/' : ''}${search}`;
}

export function stripLocalePath(rawPath: string): string {
  return splitLocalePrefix(rawPath).path;
}

export function parseRoute(pathname: string, search = ''): AppRoute {
  const { path: normalized } = splitLocalePrefix(pathname);
  const params = new URLSearchParams(search);

  if (normalized === '/') {
    return { page: 'home' };
  }

  if (
    normalized === '/inventory' ||
    normalized === '/stock' ||
    normalized === '/cars' ||
    normalized === '/products'
  ) {
    return { page: 'inventory', query: params };
  }

  const stockCollectionMatch = normalized.match(/^\/stock\/([^/]+)$/);
  if (stockCollectionMatch) {
    return { page: 'stock-collection', slug: decodeURIComponent(stockCollectionMatch[1]).toLowerCase() };
  }

  if (normalized === '/origins' || normalized === '/japan-americas' || normalized === '/regions') {
    return { page: 'origins' };
  }

  if (
    normalized === '/eu-export-delivery' ||
    normalized === '/export' ||
    normalized === '/export-delivery' ||
    normalized === '/delivery'
  ) {
    return { page: 'export' };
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

  if (normalized === '/vat-export-terms' || normalized === '/export-terms') {
    return { page: 'vat-terms' };
  }

  if (normalized === '/privacy-policy' || normalized === '/privacy') {
    return { page: 'privacy' };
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
  return `/cars/${encodeURIComponent(carId)}/`;
}

export function getCarOrderPath(carId: string): string {
  return `/cars/${encodeURIComponent(carId)}/order`;
}

export function getCarInquirePath(carId: string): string {
  return `/cars/${encodeURIComponent(carId)}/inquire`;
}

export function getReviewPath(slug: string): string {
  return `/reviews/${encodeURIComponent(slug)}/`;
}

export function getComparePath(carIds: string[]): string {
  if (carIds.length === 0) return '/compare';
  return `/compare?cars=${carIds.map((id) => encodeURIComponent(id)).join(',')}`;
}

export function getSectionPath(sectionId: string): string {
  switch (sectionId) {
    case 'featured-inventory':
    case 'inventory':
    case 'stock':
      return '/inventory/';
    case 'export-delivery':
    case 'eu-export-delivery':
      return '/eu-export-delivery/';
    case 'continents':
    case 'origins':
      return '/origins';
    case 'blog':
    case 'reviews':
    case 'testimonials':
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
  locale?: SupportedLocale;
  robots?: 'index, follow' | 'noindex, follow';
  vehicleJsonLd?: Record<string, unknown> | null;
  extraJsonLd?: Record<string, unknown>[] | null;
}): void {
  if (typeof document === 'undefined') return;

  const title = meta.title || SITE_CONFIG.defaultTitle;
  const description = meta.description || SITE_CONFIG.defaultDescription;
  const rawPath = (meta.path || window.location.pathname).split('?')[0].split('#')[0];
  const { path: strippedPath } = splitLocalePrefix(rawPath);
  // Standardize all canonical URLs with a single trailing slash and no locale prefix
  // so untranslated /en/, /nl/, /de/, /fr/ views consolidate cleanly to one canonical URL.
  const canonicalPath =
    strippedPath === '/' ? '/' : strippedPath.endsWith('/') ? strippedPath : `${strippedPath}/`;
  const canonicalUrl = `${BASE_SITE_URL}${canonicalPath}`;
  const activeLocale = meta.locale || extractLocaleFromPath(window.location.pathname);

  document.title = title;
  document.documentElement.lang = activeLocale;

  const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attribute, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  const localeObj = SUPPORTED_LOCALES.find((l) => l.code === activeLocale);

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[name="robots"]', 'name', 'robots', meta.robots || 'index, follow');
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  if (localeObj) {
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', localeObj.ogLocale);
  }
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

  // Remove any alternate hreflang links pointing to untranslated duplicate English pages
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());

  // Dynamic Vehicle Schema.org JSON-LD for active car detail pages
  const existingVehicleScript = document.getElementById('ld-json-active-vehicle');
  if (meta.vehicleJsonLd) {
    const scriptEl =
      (existingVehicleScript as HTMLScriptElement | null) || document.createElement('script');
    scriptEl.id = 'ld-json-active-vehicle';
    scriptEl.type = 'application/ld+json';
    scriptEl.textContent = JSON.stringify(meta.vehicleJsonLd);
    if (!existingVehicleScript) {
      document.head.appendChild(scriptEl);
    }
  } else if (existingVehicleScript) {
    existingVehicleScript.remove();
  }

  // Dynamic page-level extra JSON-LD (e.g., Service + FAQPage on /eu-export-delivery/)
  document.querySelectorAll('script[data-dynamic-ld="page"]').forEach((node) => node.remove());
  if (meta.extraJsonLd && meta.extraJsonLd.length > 0) {
    for (const schema of meta.extraJsonLd) {
      const scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-dynamic-ld', 'page');
      scriptEl.textContent = JSON.stringify(schema);
      document.head.appendChild(scriptEl);
    }
  }
}
