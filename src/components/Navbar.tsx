import React, { useState } from 'react';
import {
  Car as CarIcon,
  MapPin,
  Heart,
  MessageSquare,
  User,
  Search,
  ShieldCheck,
  Globe2,
  Menu,
  X,
  Code2,
  ArrowLeftRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getSectionPath, isModifiedClick } from '../utils/router';

interface NavbarProps {
  onOpenAuth: () => void;
  onOpenDashboard: (initialTab?: 'saved' | 'inquiries' | 'reservations') => void;
  onOpenSeoInspector: () => void;
  onScrollToSection: (sectionId: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCurrency: 'EUR' | 'USD';
  onCurrencyToggle: () => void;
  comparisonCount?: number;
  onOpenComparison?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuth,
  onOpenDashboard,
  onOpenSeoInspector,
  onScrollToSection,
  searchQuery,
  onSearchChange,
  selectedCurrency,
  onCurrencyToggle,
  comparisonCount = 0,
  onOpenComparison,
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const savedCount = user?.savedCarIds?.length || 0;
  const inquiriesCount = user?.inquiries?.length || 0;

  return (
    <header className="sticky top-0 z-40 bg-neutral-950/92 backdrop-blur-md border-b border-neutral-800 transition-colors">
      {/* Top Bar: Shown on tablet/laptop (md+) to keep mobile sticky bar sleek & compact */}
      <div className="hidden md:block bg-neutral-900 border-b border-neutral-800 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-neutral-300 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-950/80 border border-blue-800/60 text-blue-300 font-medium whitespace-nowrap shrink-0">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              EU Direct Import Hub
            </span>
            <span className="text-neutral-500">•</span>
            <div className="flex items-center gap-1 text-neutral-300 truncate">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="truncate">Amsterdam, Netherlands (Arena Boulevard 220) • EU-Wide Delivery</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-neutral-400 shrink-0">
            <div className="flex items-center gap-1.5 text-neutral-300 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono text-[11px]">RDW & EU CoC Certified</span>
            </div>

            <button
              type="button"
              onClick={onOpenSeoInspector}
              className="flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors font-mono text-[11px] underline underline-offset-2 whitespace-nowrap"
              title="Inspect live SEO Schema.org JSON-LD and OpenGraph tags"
            >
              <Code2 className="w-3 h-3" />
              SEO Schema
            </button>

            <button
              type="button"
              onClick={onCurrencyToggle}
              className="px-2 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-mono text-[11px] transition-colors whitespace-nowrap"
              title="Toggle Price Display Currency"
            >
              {selectedCurrency === 'EUR' ? '€ EUR' : '$ USD'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 md:py-3">
        <div className="flex items-center justify-between gap-2 lg:gap-4">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onScrollToSection('hero');
            }}
            className="cursor-pointer flex items-center gap-2.5 sm:gap-3 group shrink-0 text-left"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-neutral-950 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
              <CarIcon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-xl font-bold tracking-tight text-white font-mono whitespace-nowrap">
                  Global<span className="text-amber-500">AutoDrive</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700 whitespace-nowrap">
                  Europe
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-neutral-400 tracking-wide whitespace-nowrap">
                Pan-European Transatlantic & Japanese Vehicle Hub
              </p>
            </div>
          </a>

          {/* Search Bar (Tablet & Laptop) */}
          <div className="hidden md:flex flex-1 max-w-[260px] lg:max-w-[280px] xl:max-w-md mx-2">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search RAV4, Mustang, Model Y, VIN..."
                className="w-full pl-9 pr-12 py-2 bg-neutral-900/80 border border-neutral-800 rounded-lg text-xs xl:text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-200 text-xs"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Laptop/Desktop Nav Links - Single line enforcement */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium text-neutral-300 shrink-0">
            <a
              href={getSectionPath('inventory')}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onScrollToSection('inventory');
              }}
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Inventory
            </a>
            <a
              href={getSectionPath('continents')}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onScrollToSection('continents');
              }}
              className="hover:text-amber-400 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Globe2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>Japan & Americas</span>
            </a>
            <a
              href={getSectionPath('blog')}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onScrollToSection('blog');
              }}
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              Expert Reviews
            </a>
            <a
              href={getSectionPath('location-hub')}
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onScrollToSection('location-hub');
              }}
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              NL & EU Hub
            </a>
          </nav>

          {/* Right Action Icons & User Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Mobile Quick Search Toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className={`md:hidden p-2.5 rounded-lg border transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center ${
                mobileSearchOpen || searchQuery
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-400'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300'
              }`}
              aria-label="Toggle vehicle search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Mobile Quick Currency Toggle */}
            <button
              type="button"
              onClick={onCurrencyToggle}
              className="md:hidden px-2.5 min-h-[40px] rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 font-mono text-[11px] font-semibold whitespace-nowrap"
              title="Toggle Currency"
            >
              {selectedCurrency === 'EUR' ? '€ EUR' : '$ USD'}
            </button>

            {/* Compare Button (Desktop/Tablet - Mobile uses Bottom Nav + Drawer) */}
            {onOpenComparison && (
              <button
                type="button"
                onClick={onOpenComparison}
                className={`hidden sm:flex relative p-2 rounded-lg border transition-all items-center justify-center ${
                  comparisonCount > 0
                    ? 'bg-amber-500/15 border-amber-500/60 text-amber-400 hover:bg-amber-500/25'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
                }`}
                title="Compare Vehicle Specifications (Up to 3 Cars)"
                aria-label="Vehicle Specification Comparison"
              >
                <ArrowLeftRight className={`w-4 h-4 ${comparisonCount > 0 ? 'text-amber-400' : ''}`} />
                {comparisonCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-500 text-[10px] font-bold text-neutral-950 flex items-center justify-center">
                    {comparisonCount}
                  </span>
                )}
              </button>
            )}

            {/* Wishlist Button (Desktop/Tablet) */}
            <button
              type="button"
              onClick={() => onOpenDashboard('saved')}
              className="hidden sm:flex relative p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-all items-center justify-center"
              title="Saved Vehicles Wishlist"
            >
              <Heart className={`w-4 h-4 ${savedCount > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {savedCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-600 text-[10px] font-bold text-white flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Inquiries Tracker (Desktop/Tablet) */}
            <button
              type="button"
              onClick={() => onOpenDashboard('inquiries')}
              className="hidden sm:flex relative p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-all items-center justify-center"
              title="Dealer Inquiries & Test Drives"
            >
              <MessageSquare className="w-4 h-4 text-blue-400" />
              {inquiriesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-blue-600 text-[10px] font-bold text-white flex items-center justify-center">
                  {inquiriesCount}
                </span>
              )}
            </button>

            {/* User Account / Auth (Desktop/Tablet - Mobile accesses via bottom nav / drawer) */}
            {isAuthenticated && user ? (
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 text-sm transition-all whitespace-nowrap"
                >
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden xl:inline font-medium text-neutral-200 text-xs max-w-[100px] truncate">
                    {user.name}
                  </span>
                </button>

                {/* Dropdown */}
                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-64 rounded-xl bg-neutral-900 border border-neutral-800 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-3 py-2 border-b border-neutral-800">
                      <p className="text-xs font-semibold text-white">{user.name}</p>
                      <p className="text-[11px] text-neutral-400 truncate">{user.email}</p>
                      <p className="text-[10px] text-amber-500 font-mono mt-0.5">{user.city}, {user.country}</p>
                    </div>

                    <div className="py-1">
                      <button
                        type="button"
                        onClick={() => {
                          onOpenDashboard('saved');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 rounded-lg text-left"
                      >
                        <span className="flex items-center gap-2">
                          <Heart className="w-3.5 h-3.5 text-rose-500" />
                          Saved Wishlist
                        </span>
                        <span className="text-[11px] bg-neutral-800 px-1.5 py-0.5 rounded font-mono">
                          {savedCount}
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
                          Dealer Inquiries
                        </span>
                        <span className="text-[11px] bg-neutral-800 px-1.5 py-0.5 rounded font-mono">
                          {inquiriesCount}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onOpenDashboard('reservations');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 rounded-lg text-left"
                      >
                        <span className="flex items-center gap-2">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          Reservations & Invoices
                        </span>
                        <span className="text-[11px] bg-neutral-800 px-1.5 py-0.5 rounded font-mono">
                          {user.reservations?.length || 0}
                        </span>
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
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-semibold shadow-md shadow-amber-500/10 transition-all whitespace-nowrap shrink-0"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile & Tablet Menu Toggle */}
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

        {/* Collapsible Mobile Search Bar */}
        {(mobileSearchOpen || searchQuery.length > 0) && (
          <div className="mt-2.5 md:hidden animate-in slide-in-from-top-1 duration-150">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Toyota, Mustang, Lexus, Model Y..."
                className="w-full pl-10 pr-14 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-amber-400 font-medium px-1.5 py-1"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile / Tablet Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-neutral-800 flex flex-col gap-1.5 pb-2">
            {/* Amsterdam Hub Badge Strip inside Drawer for mobile */}
            <div className="md:hidden mb-2 p-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5 text-neutral-300">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Amsterdam Hub • EU-Wide Delivery</span>
              </div>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                RDW / EU CoC
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onScrollToSection('inventory');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl"
            >
              Browse Inventory
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollToSection('continents');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl"
            >
              High-Demand Japanese & US Imports
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollToSection('blog');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl"
            >
              Expert Reviews & Import Guides
            </button>
            <button
              type="button"
              onClick={() => {
                onScrollToSection('location-hub');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl"
            >
              Netherlands Showroom & EU Delivery
            </button>
            {onOpenComparison && (
              <button
                type="button"
                onClick={() => {
                  onOpenComparison();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-amber-400 hover:bg-neutral-900 rounded-xl flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <ArrowLeftRight className="w-4 h-4" />
                  Vehicle Comparison
                </span>
                {comparisonCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500 text-neutral-950 text-xs font-bold font-mono">
                    {comparisonCount} / 3
                  </span>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onOpenDashboard('inquiries');
                setMobileMenuOpen(false);
              }}
              className="sm:hidden px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-xl flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-400" />
                Dealer Inquiries & Test Drives
              </span>
              {inquiriesCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-xs font-bold font-mono">
                  {inquiriesCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenSeoInspector();
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2.5 min-h-[44px] text-left text-sm font-medium text-amber-400 hover:bg-neutral-900 rounded-xl flex items-center gap-2"
            >
              <Code2 className="w-4 h-4" />
              SEO Schema.org JSON-LD Inspector
            </button>
            {isAuthenticated && user ? (
              <button
                type="button"
                onClick={() => {
                  onOpenDashboard('saved');
                  setMobileMenuOpen(false);
                }}
                className="sm:hidden px-3 py-2.5 min-h-[44px] text-left text-sm font-semibold text-white bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-between"
              >
                <span>Account: {user.name}</span>
                <span className="text-xs text-amber-400 font-mono">Dashboard</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="sm:hidden px-3 py-2.5 min-h-[44px] text-center text-sm font-bold text-neutral-950 bg-amber-500 hover:bg-amber-400 rounded-xl flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4" />
                <span>Sign In / Register</span>
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
