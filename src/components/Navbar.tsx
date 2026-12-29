import React, { useState } from 'react';
import {
  Car as CarIcon,
  Heart,
  MessageSquare,
  User,
  Search,
  Phone,
  Menu,
  X,
  ArrowLeftRight,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  getSectionPath,
  isModifiedClick,
  stripLocalePath,
  withLocalePrefix,
} from '../utils/router';
import {
  SITE_CONFIG,
  SUPPORTED_LOCALES,
  getWhatsAppLink,
  type SupportedLocale,
} from '../config/site';
import { trackLeadEvent } from '../utils/tracking';
import type { SiteTranslations } from '../i18n/translations';

import {
  STOCK_CATEGORY_LINKS,
  STOCK_BRAND_LINKS,
} from '../data/stockCollections';

interface NavbarProps {
  locale: SupportedLocale;
  onSelectLocale: (locale: SupportedLocale) => void;
  t: SiteTranslations;
  onOpenAuth: () => void;
  onOpenDashboard: (initialTab?: 'saved' | 'inquiries' | 'reservations') => void;
  onOpenExportQuote: () => void;
  onScrollToSection: (sectionId: string) => void;
  onNavigatePath?: (path: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  comparisonCount?: number;
  onOpenComparison?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  locale,
  onSelectLocale,
  t,
  onOpenAuth,
  onOpenDashboard,
  onOpenExportQuote,
  onScrollToSection,
  onNavigatePath,
  searchQuery,
  onSearchChange,
  comparisonCount = 0,
  onOpenComparison,
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileStockOpen, setMobileStockOpen] = useState(false);
  const [desktopStockOpen, setDesktopStockOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const stockDropdownRef = React.useRef<HTMLDivElement>(null);
  const stockHoverTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        stockDropdownRef.current &&
        !stockDropdownRef.current.contains(e.target as Node)
      ) {
        setDesktopStockOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDesktopStockOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
      if (stockHoverTimerRef.current) clearTimeout(stockHoverTimerRef.current);
    };
  }, []);

  const handleStockLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    setDesktopStockOpen(false);
    setMobileMenuOpen(false);
    setMobileStockOpen(false);
    if (onNavigatePath) {
      onNavigatePath(path);
    } else if (path === '/inventory/') {
      onScrollToSection('inventory');
    }
  };

  const savedCount = user?.savedCarIds?.length || 0;
  const inquiriesCount = user?.inquiries?.length || 0;
  const currentBasePath =
    typeof window !== 'undefined' ? stripLocalePath(window.location.pathname) : '/';

  return (
    <header className="sticky top-0 z-40 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800/90">
      {/* Slim Utility Row (Desktop & Tablet): Direct Phone + Response Time + Language Switcher */}
      <div className="hidden md:block bg-neutral-900/90 border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3 text-neutral-300 min-w-0">
            <a
              href={SITE_CONFIG.phoneHref}
              data-ga-event="call_click"
              data-ga-location="navbar_utility"
              onClick={() =>
                trackLeadEvent('call_click', {
                  location: 'navbar_utility',
                  label: SITE_CONFIG.phoneDisplay,
                })
              }
              className="inline-flex items-center gap-1.5 text-white hover:text-amber-400 font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <span className="text-neutral-600" aria-hidden="true">·</span>
            <span className="text-neutral-400 whitespace-nowrap truncate">
              {t.nav.callNote}
            </span>
            <span className="hidden lg:inline text-neutral-600" aria-hidden="true">·</span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hidden lg:inline text-neutral-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          {/* Subfolder Language Switcher (EN / NL / DE / FR) — no IP redirects */}
          <nav aria-label="Language switcher" className="flex items-center gap-1 shrink-0">
            {SUPPORTED_LOCALES.map((lang, idx) => {
              const isActive = locale === lang.code;
              const href = withLocalePrefix(currentBasePath, lang.code);
              return (
                <React.Fragment key={lang.code}>
                  {idx > 0 && (
                    <span className="text-neutral-700 text-[11px]" aria-hidden="true">/</span>
                  )}
                  <a
                    href={href}
                    hrefLang={lang.hreflang}
                    onClick={(e) => {
                      if (isModifiedClick(e)) return;
                      e.preventDefault();
                      onSelectLocale(lang.code);
                    }}
                    className={`px-1.5 py-0.5 text-[11px] font-semibold tracking-wide rounded transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-amber-400'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                    title={lang.label}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {lang.shortLabel}
                  </a>
                </React.Fragment>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href={withLocalePrefix('/', locale)}
          onClick={(e) => {
            if (isModifiedClick(e)) return;
            e.preventDefault();
            onScrollToSection('hero');
          }}
          className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap"
        >
          <span className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-neutral-950 shrink-0 transition-transform duration-150 group-hover:scale-105">
            <CarIcon className="w-5 h-5 stroke-[2.2]" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white font-display whitespace-nowrap">
            RS4 <span className="text-amber-400">Cars</span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-300 shrink-0">
          <a
            href={withLocalePrefix('/', locale)}
            aria-current={currentBasePath === '/' ? 'page' : undefined}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onScrollToSection('hero');
            }}
            className={`hover:text-white hover:underline underline-offset-4 decoration-amber-500/70 transition-colors whitespace-nowrap shrink-0 ${
              currentBasePath === '/' ? 'text-white' : ''
            }`}
          >
            {t.nav.home}
          </a>
          {/* Two-Column Desktop Stock Mega-Menu (Hover & Click) */}
          <div
            ref={stockDropdownRef}
            className="relative"
            onMouseEnter={() => {
              if (stockHoverTimerRef.current) clearTimeout(stockHoverTimerRef.current);
              setDesktopStockOpen(true);
            }}
            onMouseLeave={() => {
              stockHoverTimerRef.current = setTimeout(() => {
                setDesktopStockOpen(false);
              }, 140);
            }}
          >
            <div className="inline-flex items-center gap-1">
              <a
                href={withLocalePrefix(getSectionPath('inventory'), locale)}
                onClick={(e) => handleStockLinkClick(e, '/inventory/')}
                className="hover:text-white hover:underline underline-offset-4 decoration-amber-500/70 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.inventory}
              </a>
              <button
                type="button"
                aria-expanded={desktopStockOpen}
                aria-haspopup="true"
                aria-label="Toggle Stock categories and brands menu"
                onClick={() => setDesktopStockOpen((prev) => !prev)}
                className="p-0.5 text-neutral-400 hover:text-amber-400 transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    desktopStockOpen ? 'rotate-180 text-amber-400' : ''
                  }`}
                />
              </button>
            </div>

            {desktopStockOpen && (
              <div className="absolute left-0 top-full pt-3 z-50 w-[440px]">
                <div className="rounded-2xl bg-neutral-950/98 backdrop-blur-xl border border-neutral-800 shadow-2xl shadow-black/60 p-5 grid grid-cols-2 gap-6">
                  {/* Column A: By Category / Body Style */}
                  <div>
                    <p className="text-[11px] font-semibold text-amber-400 tracking-wide mb-2.5 pb-1.5 border-b border-neutral-800/90">
                      By Category
                    </p>
                    <ul className="space-y-1">
                      {STOCK_CATEGORY_LINKS.map((link) => (
                        <li key={link.path}>
                          <a
                            href={withLocalePrefix(link.path, locale)}
                            onClick={(e) => handleStockLinkClick(e, link.path)}
                            className="block px-2.5 py-1.5 rounded-lg text-xs font-medium text-neutral-200 hover:text-amber-400 hover:bg-neutral-900 transition-colors whitespace-nowrap"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Column B: By Brand */}
                  <div>
                    <p className="text-[11px] font-semibold text-amber-400 tracking-wide mb-2.5 pb-1.5 border-b border-neutral-800/90">
                      By Brand
                    </p>
                    <ul className="space-y-1">
                      {STOCK_BRAND_LINKS.map((link) => (
                        <li key={link.path}>
                          <a
                            href={withLocalePrefix(link.path, locale)}
                            onClick={(e) => handleStockLinkClick(e, link.path)}
                            className="block px-2.5 py-1.5 rounded-lg text-xs font-medium text-neutral-200 hover:text-amber-400 hover:bg-neutral-900 transition-colors whitespace-nowrap"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
          <a
            href={withLocalePrefix(getSectionPath('export-delivery'), locale)}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onScrollToSection('export-delivery');
            }}
            className="hover:text-white hover:underline underline-offset-4 decoration-amber-500/70 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.exportDelivery}
          </a>
          <a
            href={withLocalePrefix(getSectionPath('reviews'), locale)}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onScrollToSection('testimonials');
            }}
            className="hover:text-white hover:underline underline-offset-4 decoration-amber-500/70 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.reviews}
          </a>
          <a
            href={withLocalePrefix(getSectionPath('location-hub'), locale)}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onScrollToSection('location-hub');
            }}
            className="hover:text-white hover:underline underline-offset-4 decoration-amber-500/70 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.hub}
          </a>
        </nav>

        {/* Zone 3: Search + Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Desktop inline search */}
          <div className="hidden md:flex relative w-44 xl:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-500 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search make or model..."
              aria-label="Search inventory"
              className="w-full pl-8 pr-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className={`md:hidden p-2 rounded-lg border transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center ${
              mobileSearchOpen || searchQuery
                ? 'bg-amber-500/15 border-amber-500/50 text-amber-400'
                : 'bg-neutral-900 border-neutral-800 text-neutral-300'
            }`}
            aria-label="Search vehicles"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Compare */}
          {onOpenComparison && (
            <button
              type="button"
              onClick={onOpenComparison}
              className={`hidden sm:flex relative p-2 rounded-lg border transition-colors items-center justify-center ${
                comparisonCount > 0
                  ? 'bg-amber-500/15 border-amber-500/60 text-amber-400'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
              title="Compare vehicles"
              aria-label="Compare vehicles"
            >
              <ArrowLeftRight className="w-4 h-4" />
              {comparisonCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-500 text-[10px] font-bold text-neutral-950 flex items-center justify-center">
                  {comparisonCount}
                </span>
              )}
            </button>
          )}

          {/* Account / Saved */}
          {isAuthenticated && user ? (
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 text-xs text-neutral-200 transition-colors whitespace-nowrap"
              >
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold text-[10px] flex items-center justify-center">
                  {user.name.charAt(0)}
                </span>
                <span className="hidden xl:inline max-w-[90px] truncate">{user.name}</span>
              </button>

              {userDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-xl bg-neutral-900 border border-neutral-800 shadow-2xl p-2 z-50"
                  onMouseLeave={() => setUserDropdownOpen(false)}
                >
                  <div className="px-3 py-2 border-b border-neutral-800">
                    <p className="text-xs font-semibold text-white">{user.name}</p>
                    <p className="text-[11px] text-neutral-400 truncate">{user.email}</p>
                  </div>
                  <div className="py-1 space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        onOpenDashboard('saved');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 rounded-lg text-left"
                    >
                      <span className="flex items-center gap-2">
                        <Heart className="w-3.5 h-3.5 text-rose-400" />
                        Saved ({savedCount})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenDashboard('inquiries');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 rounded-lg text-left"
                    >
                      <span className="flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
                        Inquiries ({inquiriesCount})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenDashboard('reservations');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 rounded-lg text-left"
                    >
                      Orders & Invoices ({user.reservations?.length || 0})
                    </button>
                  </div>
                  <div className="pt-1 border-t border-neutral-800">
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full px-3 py-1.5 text-xs text-neutral-400 hover:text-rose-400 hover:bg-rose-950/20 rounded-lg text-left"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:flex p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white transition-colors"
              title="Sign in"
              aria-label="Sign in"
            >
              <User className="w-4 h-4" />
            </button>
          )}

          {/* Primary Quote CTA (Desktop) */}
          <button
            type="button"
            data-ga-event="export_quote_open"
            data-ga-location="navbar_primary"
            onClick={() => {
              trackLeadEvent('export_quote_open', {
                location: 'navbar_primary',
                label: 'Export Quote',
              });
              onOpenExportQuote();
            }}
            className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            Export Quote
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Search */}
      {(mobileSearchOpen || searchQuery.length > 0) && (
        <div className="md:hidden px-4 pb-3 bg-neutral-950 border-t border-neutral-800/80">
          <div className="relative pt-2.5">
            <Search className="absolute left-3.5 top-1/2 mt-1 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Audi, Porsche, RAV4, Mustang..."
              className="w-full pl-10 pr-14 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-xs text-amber-400 font-semibold px-1.5 py-1"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-3 pb-4 border-t border-neutral-800 bg-neutral-950 space-y-3">
          {/* Direct Phone & Response Note */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-neutral-800 text-xs">
            <a
              href={SITE_CONFIG.phoneHref}
              data-ga-event="call_click"
              data-ga-location="mobile_menu"
              onClick={() =>
                trackLeadEvent('call_click', {
                  location: 'mobile_menu',
                  label: SITE_CONFIG.phoneDisplay,
                })
              }
              className="inline-flex items-center gap-1.5 text-white font-semibold tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <span className="text-neutral-400">{t.nav.callNote}</span>
          </div>

          {/* Language Switcher on Mobile */}
          <div className="flex items-center gap-1.5 pb-3 border-b border-neutral-800">
            {SUPPORTED_LOCALES.map((lang) => {
              const isActive = locale === lang.code;
              return (
                <a
                  key={lang.code}
                  href={withLocalePrefix(currentBasePath, lang.code)}
                  hrefLang={lang.hreflang}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onSelectLocale(lang.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-2 text-center rounded-lg text-xs font-semibold border transition-colors ${
                    isActive
                      ? 'bg-amber-500/15 border-amber-500 text-amber-400'
                      : 'bg-neutral-900 border-neutral-800 text-neutral-300'
                  }`}
                >
                  {lang.shortLabel}
                </a>
              );
            })}
          </div>

          <div className="flex flex-col gap-1">
            <a
              href={withLocalePrefix('/', locale)}
              aria-current={currentBasePath === '/' ? 'page' : undefined}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onScrollToSection('hero');
                setMobileMenuOpen(false);
              }}
              className={`px-3 py-2.5 min-h-[44px] flex items-center text-left text-sm font-medium hover:bg-neutral-900 rounded-xl ${
                currentBasePath === '/' ? 'text-amber-400' : 'text-neutral-200'
              }`}
            >
              {t.nav.home}
            </a>
            {/* Expandable Stock Accordion (Mobile) */}
            <div className="rounded-xl bg-neutral-900/50 border border-neutral-800/80 overflow-hidden">
              <button
                type="button"
                aria-expanded={mobileStockOpen}
                onClick={() => setMobileStockOpen((prev) => !prev)}
                className="w-full px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 flex items-center justify-between"
              >
                <span>{t.nav.inventory}</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-400 transition-transform duration-150 ${
                    mobileStockOpen ? 'rotate-180 text-amber-400' : ''
                  }`}
                />
              </button>

              {mobileStockOpen && (
                <div className="px-3 pb-3 pt-1 border-t border-neutral-800/80 grid grid-cols-2 gap-4 bg-neutral-950/60">
                  <div>
                    <p className="text-[11px] font-semibold text-amber-400 mb-1.5">
                      By Category
                    </p>
                    <ul className="space-y-0.5">
                      {STOCK_CATEGORY_LINKS.map((link) => (
                        <li key={link.path}>
                          <a
                            href={withLocalePrefix(link.path, locale)}
                            onClick={(e) => handleStockLinkClick(e, link.path)}
                            className="block py-2 text-xs font-medium text-neutral-200 hover:text-amber-400"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-amber-400 mb-1.5">
                      By Brand
                    </p>
                    <ul className="space-y-0.5">
                      {STOCK_BRAND_LINKS.map((link) => (
                        <li key={link.path}>
                          <a
                            href={withLocalePrefix(link.path, locale)}
                            onClick={(e) => handleStockLinkClick(e, link.path)}
                            className="block py-2 text-xs font-medium text-neutral-200 hover:text-amber-400"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                onScrollToSection('export-delivery');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl"
            >
              {t.nav.exportDelivery}
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollToSection('testimonials');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl"
            >
              {t.nav.reviews}
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollToSection('location-hub');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl"
            >
              {t.nav.hub}
            </button>
            {onOpenComparison && (
              <button
                type="button"
                onClick={() => {
                  onOpenComparison();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl flex items-center justify-between"
              >
                <span>Compare Vehicles</span>
                {comparisonCount > 0 && (
                  <span className="text-xs text-amber-400 font-semibold">{comparisonCount}/3</span>
                )}
              </button>
            )}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              type="button"
              data-ga-event="export_quote_open"
              data-ga-location="mobile_menu"
              onClick={() => {
                trackLeadEvent('export_quote_open', {
                  location: 'mobile_menu',
                  label: t.hero.ctaQuote,
                });
                onOpenExportQuote();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm"
            >
              {t.hero.ctaQuote}
            </button>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-ga-event="whatsapp_click"
              data-ga-location="mobile_menu"
              onClick={() =>
                trackLeadEvent('whatsapp_click', {
                  location: 'mobile_menu',
                  label: t.hero.ctaWhatsApp,
                })
              }
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.hero.ctaWhatsApp}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
