import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CARS_DATA } from './data/cars';
import { BLOG_POSTS } from './data/blogs';
import { Car, BlogPost, VehicleSegment, RegionOfOrigin, EngineType, ReservationTransaction } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FilterBar } from './components/FilterBar';
import { CarCard } from './components/CarCard';
import { CarDetailModal } from './components/CarDetailModal';
import { InquiryModal } from './components/InquiryModal';
import { CheckoutModal } from './components/CheckoutModal';
import { ContinentShowcase } from './components/ContinentShowcase';
import { BlogSection } from './components/BlogSection';
import { LocationHubSection } from './components/LocationHubSection';
import { SeoInspectorModal } from './components/SeoInspectorModal';
import { AuthModal } from './components/AuthModal';
import { UserDashboardModal } from './components/UserDashboardModal';
import { Footer } from './components/Footer';
import { VehicleComparisonModal } from './components/VehicleComparisonModal';
import { ComparisonDock } from './components/ComparisonDock';
import { MobileBottomNav } from './components/MobileBottomNav';
import {
  AppRoute,
  DashboardTab,
  parseRoute,
  navigateTo,
  getCarPath,
  getCarOrderPath,
  getCarInquirePath,
  getReviewPath,
  getComparePath,
  getSectionPath,
  updateDocumentMeta,
} from './utils/router';
import {
  ChevronRight,
  MapPin,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return { page: 'home' };
  return parseRoute(window.location.pathname, window.location.search);
}

function getInitialFilters(route: AppRoute) {
  const params = route.page === 'inventory' ? route.query : null;
  const seg = params?.get('segment') as VehicleSegment | null;
  const reg = params?.get('region') as RegionOfOrigin | null;
  const make = params?.get('make');
  const engine = params?.get('engine') as EngineType | null;
  const q = params?.get('q');
  const maxPrice = params?.get('maxPrice');

  return {
    segment: seg && ['SUV', 'Sedan', 'Estate', 'Coupe', 'Crossover'].includes(seg) ? seg : ('ALL' as const),
    region: reg && ['Japan', 'North America', 'Europe', 'South Korea'].includes(reg) ? reg : ('ALL' as const),
    make: make || 'ALL',
    engine: engine && ['Electric', 'Plug-in Hybrid', 'Hybrid', 'Petrol Turbo', 'Clean Diesel', 'Performance V8'].includes(engine)
      ? engine
      : ('ALL' as const),
    query: q || '',
    maxPriceEur: maxPrice && Number.isFinite(Number(maxPrice)) ? Number(maxPrice) : 150000,
  };
}

function MainAppContent() {
  const { isAuthenticated } = useAuth();
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const initialFilters = useMemo(() => getInitialFilters(getInitialRoute()), []);
  const hasNavigatedInternallyRef = useRef(false);

  // Comparison state (initialized from ?cars= URL param if provided)
  const [comparisonCarIds, setComparisonCarIds] = useState<string[]>(() => {
    const initial = getInitialRoute();
    if (initial.page === 'compare' && initial.carIds.length > 0) {
      return initial.carIds.filter((id) => CARS_DATA.some((c) => c.id === id));
    }
    return [];
  });

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState(initialFilters.query);
  const [selectedSegment, setSelectedSegment] = useState<VehicleSegment | 'ALL'>(initialFilters.segment);
  const [selectedRegion, setSelectedRegion] = useState<RegionOfOrigin | 'ALL'>(initialFilters.region);
  const [selectedMake, setSelectedMake] = useState<string>(initialFilters.make);
  const [selectedEngineType, setSelectedEngineType] = useState<EngineType | 'ALL'>(initialFilters.engine);
  const [maxPriceEur, setMaxPriceEur] = useState<number>(initialFilters.maxPriceEur);
  const [onlyRecentListings, setOnlyRecentListings] = useState<boolean>(false);
  const [onlyVatDeductible, setOnlyVatDeductible] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'power-desc' | 'accel-asc' | 'mileage-asc'>('featured');
  const [selectedCurrency, setSelectedCurrency] = useState<'EUR' | 'USD'>('EUR');

  // Flash toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  }, []);

  const pushRoute = useCallback((path: string, options?: { replace?: boolean }) => {
    hasNavigatedInternallyRef.current = true;
    navigateTo(path, options);
  }, []);

  const closeOverlayRoute = useCallback((fallbackPath: string) => {
    if (hasNavigatedInternallyRef.current && window.history.length > 1) {
      window.history.back();
    } else {
      pushRoute(fallbackPath, { replace: true });
    }
  }, [pushRoute]);

  // Listen for browser Back/Forward and programmatic route changes
  useEffect(() => {
    const handlePopState = () => {
      const next = parseRoute(window.location.pathname, window.location.search);
      setRoute(next);

      if (next.page === 'compare' && next.carIds.length > 0) {
        setComparisonCarIds(next.carIds.filter((id) => CARS_DATA.some((c) => c.id === id)));
      }

      if (next.page === 'inventory') {
        const filters = getInitialFilters(next);
        if (next.query.has('region')) setSelectedRegion(filters.region);
        if (next.query.has('segment')) setSelectedSegment(filters.segment);
        if (next.query.has('make')) setSelectedMake(filters.make);
        if (next.query.has('engine')) setSelectedEngineType(filters.engine);
        if (next.query.has('q')) setSearchQuery(filters.query);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Derived active entities from the current URL route
  const selectedCarForDetail = useMemo(() => {
    if (route.page === 'car-detail') {
      return CARS_DATA.find((c) => c.id === route.carId) || null;
    }
    return null;
  }, [route]);

  const selectedCarForOrder = useMemo(() => {
    if (route.page === 'car-order') {
      return CARS_DATA.find((c) => c.id === route.carId) || null;
    }
    return null;
  }, [route]);

  const selectedCarForInquiry = useMemo(() => {
    if (route.page === 'car-inquire') {
      return CARS_DATA.find((c) => c.id === route.carId) || null;
    }
    return null;
  }, [route]);

  const selectedBlogPost = useMemo(() => {
    if (route.page === 'review-detail') {
      return BLOG_POSTS.find((p) => p.slug === route.slug || p.id === route.slug) || null;
    }
    return null;
  }, [route]);

  const comparisonModalOpen = route.page === 'compare';
  const seoInspectorOpen = route.page === 'seo';
  const dashboardModalOpen = route.page === 'account' && isAuthenticated;
  const authModalOpen = route.page === 'account' && !isAuthenticated;
  const dashboardInitialTab: DashboardTab = route.page === 'account' ? route.tab : 'saved';

  // Scroll to matching section on section routes (supports direct links & refreshes)
  useEffect(() => {
    const sectionMap: Partial<Record<AppRoute['page'], string>> = {
      inventory: 'inventory',
      origins: 'continents',
      reviews: 'blog',
      about: 'location-hub',
    };

    const targetId = sectionMap[route.page];
    if (targetId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    } else if (route.page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [route.page]);

  // Dynamic SEO title, description, OpenGraph & canonical URL per route
  useEffect(() => {
    if (selectedCarForDetail) {
      updateDocumentMeta({
        title: `${selectedCarForDetail.name} (${selectedCarForDetail.year}) | GlobalAutoDrive`,
        description: `${selectedCarForDetail.name} — €${selectedCarForDetail.priceEur.toLocaleString('nl-NL')}, ${selectedCarForDetail.powerHp} PS, ${selectedCarForDetail.engineType}. RDW & EU CoC homologated for delivery across Europe.`,
        path: getCarPath(selectedCarForDetail.id),
        image: selectedCarForDetail.images.exteriorFront,
      });
      return;
    }

    if (selectedCarForOrder) {
      updateDocumentMeta({
        title: `Order ${selectedCarForOrder.name} | GlobalAutoDrive`,
        description: `Place an express order or €500 refundable reservation hold for the ${selectedCarForOrder.name} with pan-European delivery.`,
        path: getCarOrderPath(selectedCarForOrder.id),
        image: selectedCarForOrder.images.exteriorFront,
      });
      return;
    }

    if (selectedCarForInquiry) {
      updateDocumentMeta({
        title: `Inquire: ${selectedCarForInquiry.name} | GlobalAutoDrive`,
        description: `Schedule a European highway test drive or request RDW & EU CoC documentation for the ${selectedCarForInquiry.name}.`,
        path: getCarInquirePath(selectedCarForInquiry.id),
        image: selectedCarForInquiry.images.exteriorFront,
      });
      return;
    }

    if (selectedBlogPost) {
      updateDocumentMeta({
        title: `${selectedBlogPost.title} | GlobalAutoDrive Reviews`,
        description: selectedBlogPost.excerpt,
        path: getReviewPath(selectedBlogPost.slug),
        image: selectedBlogPost.coverImage,
      });
      return;
    }

    switch (route.page) {
      case 'inventory':
        updateDocumentMeta({
          title: 'Vehicle Inventory | GlobalAutoDrive',
          description: 'Browse curated Japanese hybrid SUVs, American V8s & EVs, and European icons ready for registration across all of Europe.',
          path: '/inventory',
        });
        break;
      case 'origins':
        updateDocumentMeta({
          title: 'Japan, North America & Europe Origins | GlobalAutoDrive',
          description: 'Explore high-demand vehicle imports sourced from Japan, North America, South Korea, and Europe via Port of Rotterdam.',
          path: '/origins',
        });
        break;
      case 'reviews':
        updateDocumentMeta({
          title: 'Expert Reviews & Import Guides | GlobalAutoDrive',
          description: 'European road tests, Port of Rotterdam customs guides, and RDW / EU CoC homologation analysis.',
          path: '/reviews',
        });
        break;
      case 'about':
        updateDocumentMeta({
          title: 'Amsterdam & Rotterdam Hub | About GlobalAutoDrive',
          description: 'Visit GlobalAutoDrive Europe B.V. at Arena Boulevard 220, Amsterdam. Direct Port of Rotterdam logistics and delivery across Europe.',
          path: '/about',
        });
        break;
      case 'compare':
        updateDocumentMeta({
          title: 'Compare Vehicles Side by Side | GlobalAutoDrive',
          description: 'Compare specifications, horsepower, WLTP efficiency, and EU VAT-deductible pricing for up to three vehicles.',
          path: getComparePath(comparisonCarIds),
        });
        break;
      case 'account':
        updateDocumentMeta({
          title: 'My Account & Orders | GlobalAutoDrive',
          description: 'Manage your saved wishlist, dealer inquiries, and vehicle reservations with GlobalAutoDrive.',
          path: `/account/${route.tab}`,
        });
        break;
      case 'seo':
        updateDocumentMeta({
          title: 'SEO Schema & Architecture | GlobalAutoDrive',
          description: 'Inspect structured Schema.org AutoDealer JSON-LD, OpenGraph metadata, and European search signals.',
          path: '/seo',
        });
        break;
      default:
        updateDocumentMeta({ path: '/' });
    }
  }, [route, selectedCarForDetail, selectedCarForOrder, selectedCarForInquiry, selectedBlogPost, comparisonCarIds]);

  // Comparison helpers
  const comparisonCars = useMemo(() => {
    return CARS_DATA.filter((car) => comparisonCarIds.includes(car.id));
  }, [comparisonCarIds]);

  const handleToggleCarComparison = (car: Car) => {
    setComparisonCarIds((prev) => {
      if (prev.includes(car.id)) {
        showToast(`Removed ${car.name} from comparison.`);
        return prev.filter((id) => id !== car.id);
      }
      if (prev.length >= 3) {
        showToast('Maximum 3 vehicles can be compared. Remove one to add this vehicle.');
        return prev;
      }
      showToast(`Added ${car.name} to comparison (${prev.length + 1}/3).`);
      return [...prev, car.id];
    });
  };

  const handleAddCarToComparison = (car: Car) => {
    setComparisonCarIds((prev) => {
      if (prev.includes(car.id)) return prev;
      if (prev.length >= 3) {
        showToast('Maximum 3 vehicles can be compared. Remove one to add this vehicle.');
        return prev;
      }
      showToast(`Added ${car.name} to comparison (${prev.length + 1}/3).`);
      return [...prev, car.id];
    });
  };

  const handleRemoveCarFromComparison = (carId: string) => {
    setComparisonCarIds((prev) => {
      const next = prev.filter((id) => id !== carId);
      if (route.page === 'compare') {
        pushRoute(getComparePath(next), { replace: true });
      }
      return next;
    });
  };

  const handleClearComparison = () => {
    setComparisonCarIds([]);
    if (route.page === 'compare') {
      pushRoute('/compare', { replace: true });
    }
    showToast('Vehicle comparison cleared.');
  };

  // URL-synced section navigation helper
  const scrollToSection = useCallback((sectionId: string) => {
    const path = getSectionPath(sectionId);
    pushRoute(path);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [pushRoute]);

  const handleSelectCarDetail = useCallback((car: Car) => {
    pushRoute(getCarPath(car.id));
  }, [pushRoute]);

  const handleSelectCarOrder = useCallback((car: Car) => {
    pushRoute(getCarOrderPath(car.id));
  }, [pushRoute]);

  const handleSelectCarInquiry = useCallback((car: Car) => {
    pushRoute(getCarInquirePath(car.id));
  }, [pushRoute]);

  const handleSelectBlogPost = useCallback((post: BlogPost) => {
    pushRoute(getReviewPath(post.slug));
  }, [pushRoute]);

  const handleOpenComparison = useCallback(() => {
    pushRoute(getComparePath(comparisonCarIds));
  }, [pushRoute, comparisonCarIds]);

  const handleOpenDashboard = useCallback((tab: DashboardTab = 'saved') => {
    pushRoute(`/account/${tab}`);
  }, [pushRoute]);

  // Available Makes
  const availableMakes = useMemo(() => {
    const set = new Set<string>();
    CARS_DATA.forEach((c) => set.add(c.make));
    return Array.from(set).sort();
  }, []);

  // Filtered and Sorted Cars
  const filteredCars = useMemo(() => {
    return CARS_DATA.filter((car) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = car.name.toLowerCase().includes(q);
        const matchesMake = car.make.toLowerCase().includes(q);
        const matchesModel = car.model.toLowerCase().includes(q);
        const matchesTrim = car.trim.toLowerCase().includes(q);
        const matchesVin = car.vin.toLowerCase().includes(q);
        const matchesKeywords = car.seoKeywords.some((k) => k.toLowerCase().includes(q));
        const matchesEngine = car.engineType.toLowerCase().includes(q);
        if (!matchesName && !matchesMake && !matchesModel && !matchesTrim && !matchesVin && !matchesKeywords && !matchesEngine) {
          return false;
        }
      }

      if (selectedSegment !== 'ALL' && car.segment !== selectedSegment) return false;
      if (selectedRegion !== 'ALL' && car.region !== selectedRegion) return false;
      if (selectedMake !== 'ALL' && car.make !== selectedMake) return false;
      if (selectedEngineType !== 'ALL' && car.engineType !== selectedEngineType) return false;
      if (car.priceEur > maxPriceEur) return false;
      if (onlyRecentListings && !car.isRecentListing) return false;
      if (onlyVatDeductible && !car.vatDeductible) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceEur - b.priceEur;
      if (sortBy === 'price-desc') return b.priceEur - a.priceEur;
      if (sortBy === 'power-desc') return b.powerHp - a.powerHp;
      if (sortBy === 'accel-asc') return a.acceleration0100 - b.acceleration0100;
      if (sortBy === 'mileage-asc') return a.mileageKm - b.mileageKm;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [
    searchQuery,
    selectedSegment,
    selectedRegion,
    selectedMake,
    selectedEngineType,
    maxPriceEur,
    onlyRecentListings,
    onlyVatDeductible,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSegment('ALL');
    setSelectedRegion('ALL');
    setSelectedMake('ALL');
    setSelectedEngineType('ALL');
    setMaxPriceEur(150000);
    setOnlyRecentListings(false);
    setOnlyVatDeductible(false);
    setSortBy('featured');
    if (route.page === 'inventory') {
      pushRoute('/inventory', { replace: true });
    }
  };

  const handleContinentSelect = (region: RegionOfOrigin, segment?: VehicleSegment) => {
    setSelectedRegion(region);
    if (segment) setSelectedSegment(segment);
    const params = new URLSearchParams();
    params.set('region', region);
    if (segment) params.set('segment', segment);
    pushRoute(`/inventory?${params.toString()}`);
    const el = document.getElementById('inventory');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquirySuccess = (inquiryId: string) => {
    showToast(`Inquiry registered successfully! Reference: ${inquiryId}`);
  };

  const handleReservationSuccess = (res: ReservationTransaction) => {
    showToast(`Order registered! Reference: ${res.id} stored in your dashboard.`);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans">
      {/* Toast message banner */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 p-3.5 sm:p-4 rounded-xl bg-neutral-900 border border-amber-500 shadow-2xl flex items-center gap-3 text-white text-xs animate-in slide-in-from-bottom-3 duration-200 max-w-md sm:max-w-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-medium leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        onOpenAuth={() => pushRoute('/account')}
        onOpenDashboard={(tab) => handleOpenDashboard(tab || 'saved')}
        onOpenSeoInspector={() => pushRoute('/seo')}
        onScrollToSection={scrollToSection}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCurrency={selectedCurrency}
        onCurrencyToggle={() => setSelectedCurrency((prev) => (prev === 'EUR' ? 'USD' : 'EUR'))}
        comparisonCount={comparisonCarIds.length}
        onOpenComparison={handleOpenComparison}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          selectedSegment={selectedSegment}
          onSelectSegment={setSelectedSegment}
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegion}
          onExploreClick={() => scrollToSection('inventory')}
          totalVehiclesCount={CARS_DATA.length}
        />

        {/* Inventory Section */}
        <section id="inventory" className="py-12 max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb Bar with SEO Semantics */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 mb-6 font-mono">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="text-white font-bold hover:text-amber-400 transition-colors"
            >
              GlobalAutoDrive
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('location-hub');
              }}
              className="flex items-center gap-1 text-neutral-300 hover:text-amber-400 transition-colors"
            >
              <MapPin className="w-3 h-3 text-amber-500" />
              <span>Amsterdam Hub • All of Europe</span>
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-amber-400 font-semibold">
              {selectedRegion === 'ALL' ? 'All Continents' : `${selectedRegion}`}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-neutral-200">
              {selectedSegment === 'ALL' ? 'All Segments' : `${selectedSegment}s`}
            </span>
            {searchQuery && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                <span className="text-amber-300">Query: "{searchQuery}"</span>
              </>
            )}
          </nav>

          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-white font-mono tracking-tight flex flex-wrap items-center gap-2">
                <span>Vehicle Marketplace & Available Inventory</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-normal whitespace-nowrap">
                  {filteredCars.length} in stock
                </span>
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                RDW & EU CoC homologation completed • 0% Intra-EU B2B VAT export available • Pan-European delivery
              </p>
            </div>

            {(selectedSegment !== 'ALL' || selectedRegion !== 'ALL' || selectedMake !== 'ALL') && (
              <button
                onClick={resetFilters}
                className="text-xs text-amber-400 hover:text-amber-300 self-start sm:self-end font-medium underline"
              >
                Clear Active Filters
              </button>
            )}
          </div>

          {/* Comprehensive Filter Bar */}
          <FilterBar
            selectedMake={selectedMake}
            onSelectMake={setSelectedMake}
            availableMakes={availableMakes}
            selectedEngineType={selectedEngineType}
            onSelectEngineType={setSelectedEngineType}
            maxPriceEur={maxPriceEur}
            onMaxPriceChange={setMaxPriceEur}
            onlyRecentListings={onlyRecentListings}
            onToggleRecentListings={() => setOnlyRecentListings(!onlyRecentListings)}
            onlyVatDeductible={onlyVatDeductible}
            onToggleVatDeductible={() => setOnlyVatDeductible(!onlyVatDeductible)}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onResetFilters={resetFilters}
            resultsCount={filteredCars.length}
          />

          {/* Vehicle Grid */}
          {filteredCars.length === 0 ? (
            <div className="p-12 text-center bg-neutral-900/60 border border-neutral-800 rounded-2xl">
              <SlidersHorizontal className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">No vehicles match your specific filter criteria</h3>
              <p className="text-xs text-neutral-400 mt-1 max-w-md mx-auto">
                Try widening your price range or clearing the manufacturer/engine filters to see incoming Japanese and American shipments.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCars.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  onSelectCar={handleSelectCarDetail}
                  onQuickInquire={handleSelectCarInquiry}
                  onQuickReserve={handleSelectCarOrder}
                  selectedCurrency={selectedCurrency}
                  isComparing={comparisonCarIds.includes(car.id)}
                  onToggleCompare={handleToggleCarComparison}
                />
              ))}
            </div>
          )}
        </section>

        {/* High-Demand Continent Highlights */}
        <ContinentShowcase onSelectContinent={handleContinentSelect} />

        {/* Expert Reviews & Blog Section */}
        <BlogSection
          selectedPost={selectedBlogPost}
          onSelectPost={handleSelectBlogPost}
          onClosePost={() => closeOverlayRoute('/reviews')}
          onSelectCar={handleSelectCarDetail}
          onCopyShareLink={(url) => {
            navigator.clipboard?.writeText(url).catch(() => {});
            showToast('Article link copied to clipboard.');
          }}
        />

        {/* Dealership Location & Hub Showcase */}
        <LocationHubSection />
      </main>

      {/* Floating Comparison Dock */}
      <ComparisonDock
        comparisonCars={comparisonCars}
        onRemoveCar={handleRemoveCarFromComparison}
        onClearAll={handleClearComparison}
        onOpenModal={handleOpenComparison}
        onScrollToInventory={() => scrollToSection('inventory')}
        selectedCurrency={selectedCurrency}
      />

      {/* Footer */}
      <Footer
        onScrollToSection={scrollToSection}
        onOpenSeoInspector={() => pushRoute('/seo')}
      />

      {/* Mobile Thumb-Zone Bottom Navigation */}
      <MobileBottomNav
        onScrollToSection={scrollToSection}
        onOpenComparison={handleOpenComparison}
        onOpenAccountOrSaved={() => {
          if (isAuthenticated) {
            handleOpenDashboard('saved');
          } else {
            pushRoute('/account');
          }
        }}
        comparisonCount={comparisonCarIds.length}
      />

      {/* URL-Synced Modals */}
      <CarDetailModal
        car={selectedCarForDetail}
        onClose={() => closeOverlayRoute('/inventory')}
        onOpenInquiry={(c) => handleSelectCarInquiry(c)}
        onOpenCheckout={(c) => handleSelectCarOrder(c)}
        selectedCurrency={selectedCurrency}
        isComparing={Boolean(selectedCarForDetail && comparisonCarIds.includes(selectedCarForDetail.id))}
        onToggleCompare={handleToggleCarComparison}
        onOpenComparison={handleOpenComparison}
        onCopyShareLink={(url) => {
          navigator.clipboard?.writeText(url).catch(() => {});
          showToast('Vehicle share link copied to clipboard.');
        }}
      />

      <VehicleComparisonModal
        isOpen={comparisonModalOpen}
        onClose={() => closeOverlayRoute('/inventory')}
        comparisonCars={comparisonCars}
        allCars={CARS_DATA}
        onAddCar={handleAddCarToComparison}
        onRemoveCar={handleRemoveCarFromComparison}
        onClearAll={handleClearComparison}
        onSelectCarForDetail={handleSelectCarDetail}
        onOpenInquiry={handleSelectCarInquiry}
        onOpenCheckout={handleSelectCarOrder}
        selectedCurrency={selectedCurrency}
      />

      <InquiryModal
        car={selectedCarForInquiry}
        onClose={() => closeOverlayRoute(selectedCarForInquiry ? getCarPath(selectedCarForInquiry.id) : '/inventory')}
        onSuccess={handleInquirySuccess}
      />

      <CheckoutModal
        car={selectedCarForOrder}
        onClose={() => closeOverlayRoute(selectedCarForOrder ? getCarPath(selectedCarForOrder.id) : '/inventory')}
        onSuccess={handleReservationSuccess}
        selectedCurrency={selectedCurrency}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => closeOverlayRoute('/')}
      />

      <UserDashboardModal
        isOpen={dashboardModalOpen}
        onClose={() => closeOverlayRoute('/')}
        initialTab={dashboardInitialTab}
        onSelectCar={handleSelectCarDetail}
        onOpenCheckout={handleSelectCarOrder}
      />

      <SeoInspectorModal
        isOpen={seoInspectorOpen}
        onClose={() => closeOverlayRoute('/')}
        currentFilterText={`${selectedRegion !== 'ALL' ? selectedRegion : 'Global'} ${selectedSegment !== 'ALL' ? selectedSegment : 'Cars'}`}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainAppContent />
    </AuthProvider>
  );
}
