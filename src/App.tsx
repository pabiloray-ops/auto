import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CARS_DATA } from './data/cars';
import { BLOG_POSTS } from './data/blogs';
import {
  Car,
  BlogPost,
  VehicleSegment,
  RegionOfOrigin,
  EngineType,
  ReservationTransaction,
} from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedInventorySection } from './components/FeaturedInventorySection';
import { FilterBar } from './components/FilterBar';
import { CarCard } from './components/CarCard';
import { PerformanceStockCard } from './components/PerformanceStockCard';
import {
  PERFORMANCE_CATEGORY_TABS,
  PERFORMANCE_STOCK_ITEMS,
  matchesPerformanceCategory,
  buildStockItemListJsonLd,
  type PerformanceCategoryTab,
} from './data/performanceStock';
import {
  PERFORMANCE_STOCK_CARS,
  performanceItemToCar,
} from './data/performanceStockAsCars';
import { StockCollectionPage } from './components/StockCollectionPage';
import { getStockCollectionBySlug } from './data/stockCollections';
import { EuExportSection } from './components/EuExportSection';
import {
  EuExportLandingPage,
  EU_EXPORT_META,
  EU_EXPORT_SERVICE_SCHEMA,
  EU_EXPORT_FAQ_SCHEMA,
} from './components/EuExportLandingPage';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CarDetailModal } from './components/CarDetailModal';
import { InquiryModal } from './components/InquiryModal';
import { CheckoutModal } from './components/CheckoutModal';
import { ExportQuoteModal } from './components/ExportQuoteModal';
import { LegalModal } from './components/LegalModal';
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
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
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
  extractLocaleFromPath,
  hasLocalePrefix,
  stripLocalePath,
  withLocalePrefix,
} from './utils/router';
import {
  SITE_CONFIG,
  buildVehicleJsonLd,
  type SupportedLocale,
} from './config/site';
import { TRANSLATIONS } from './i18n/translations';
import {
  ChevronRight,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';

const FEATURED_CAR_IDS = [
  'audi-rs6-avant-performance-2024',
  'porsche-macan-gts-2024',
  'ford-mustang-dark-horse-2024',
  'honda-civic-type-r-fl5-2024',
  'toyota-rav4-prime-2024',
  'tesla-model-y-performance-2024',
];

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return { page: 'home' };
  return parseRoute(window.location.pathname, window.location.search);
}

function getInitialLocale(): SupportedLocale {
  if (typeof window === 'undefined') return 'en';
  return extractLocaleFromPath(window.location.pathname);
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
    engine:
      engine &&
      ['Electric', 'Plug-in Hybrid', 'Hybrid', 'Petrol Turbo', 'Clean Diesel', 'Performance V8'].includes(engine)
        ? engine
        : ('ALL' as const),
    query: q || '',
    maxPriceEur: maxPrice && Number.isFinite(Number(maxPrice)) ? Number(maxPrice) : 150000,
  };
}

const ALL_CARS_DATA: Car[] = [...CARS_DATA, ...PERFORMANCE_STOCK_CARS];

function MainAppContent() {
  const { isAuthenticated } = useAuth();
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [locale, setLocale] = useState<SupportedLocale>(getInitialLocale);
  const initialFilters = useMemo(() => getInitialFilters(getInitialRoute()), []);
  const hasNavigatedInternallyRef = useRef(false);

  const t = TRANSLATIONS[locale];

  const featuredCars = useMemo(() => {
    const ordered = FEATURED_CAR_IDS.map((id) => CARS_DATA.find((c) => c.id === id)).filter(
      (c): c is Car => Boolean(c)
    );
    return ordered.length >= 4 ? ordered : CARS_DATA.slice(0, 6);
  }, []);

  // Comparison state (initialized from ?cars= URL param if provided)
  const [comparisonCarIds, setComparisonCarIds] = useState<string[]>(() => {
    const initial = getInitialRoute();
    if (initial.page === 'compare' && initial.carIds.length > 0) {
      return initial.carIds.filter((id) => ALL_CARS_DATA.some((c) => c.id === id));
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
  const [sortBy, setSortBy] = useState<
    'featured' | 'price-asc' | 'price-desc' | 'power-desc' | 'accel-asc' | 'mileage-asc'
  >('featured');

  // Category Filter Tabs inside "Products in Stock"
  const [activeCategoryTab, setActiveCategoryTab] = useState<PerformanceCategoryTab>('All');

  // Standalone Export Quote modal state
  const [exportQuoteOpen, setExportQuoteOpen] = useState(false);
  const [quoteVehicleInterest, setQuoteVehicleInterest] = useState('');

  const openExportQuoteModal = useCallback((vehicleName = '') => {
    setQuoteVehicleInterest(vehicleName);
    setExportQuoteOpen(true);
  }, []);

  // Flash toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  }, []);

  const formatAppPath = useCallback(
    (path: string) => {
      if (typeof window !== 'undefined' && hasLocalePrefix(window.location.pathname)) {
        return withLocalePrefix(path, locale);
      }
      return path;
    },
    [locale]
  );

  const pushRoute = useCallback(
    (path: string, options?: { replace?: boolean }) => {
      hasNavigatedInternallyRef.current = true;
      navigateTo(formatAppPath(path), options);
    },
    [formatAppPath]
  );

  const handleSelectLocale = useCallback((nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    hasNavigatedInternallyRef.current = true;
    const basePath = stripLocalePath(window.location.pathname);
    const search = window.location.search;
    navigateTo(`${withLocalePrefix(basePath, nextLocale)}${search}`);
  }, []);

  const closeOverlayRoute = useCallback(
    (fallbackPath: string) => {
      if (hasNavigatedInternallyRef.current && window.history.length > 1) {
        window.history.back();
      } else {
        pushRoute(fallbackPath, { replace: true });
      }
    },
    [pushRoute]
  );

  // Listen for browser Back/Forward and programmatic route changes
  useEffect(() => {
    const handlePopState = () => {
      const next = parseRoute(window.location.pathname, window.location.search);
      setRoute(next);
      setLocale(extractLocaleFromPath(window.location.pathname));

      if (next.page === 'compare' && next.carIds.length > 0) {
        setComparisonCarIds(next.carIds.filter((id) => ALL_CARS_DATA.some((c) => c.id === id)));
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
      return ALL_CARS_DATA.find((c) => c.id === route.carId) || null;
    }
    return null;
  }, [route]);

  const selectedCarForOrder = useMemo(() => {
    if (route.page === 'car-order') {
      return ALL_CARS_DATA.find((c) => c.id === route.carId) || null;
    }
    return null;
  }, [route]);

  const selectedCarForInquiry = useMemo(() => {
    if (route.page === 'car-inquire') {
      return ALL_CARS_DATA.find((c) => c.id === route.carId) || null;
    }
    return null;
  }, [route]);

  const selectedBlogPost = useMemo(() => {
    if (route.page === 'review-detail') {
      return BLOG_POSTS.find((p) => p.slug === route.slug || p.id === route.slug) || null;
    }
    return null;
  }, [route]);

  const activeStockCollection = useMemo(() => {
    if (route.page === 'stock-collection') {
      return getStockCollectionBySlug(route.slug) || null;
    }
    return null;
  }, [route]);

  const comparisonModalOpen = route.page === 'compare';
  const seoInspectorOpen = route.page === 'seo';
  const legalModalMode: 'vat-terms' | 'privacy' | null =
    route.page === 'vat-terms' ? 'vat-terms' : route.page === 'privacy' ? 'privacy' : null;
  const dashboardModalOpen = route.page === 'account' && isAuthenticated;
  const authModalOpen = route.page === 'account' && !isAuthenticated;
  const dashboardInitialTab: DashboardTab = route.page === 'account' ? route.tab : 'saved';

  // Scroll to matching section on section routes
  useEffect(() => {
    const sectionMap: Partial<Record<AppRoute['page'], string>> = {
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
    } else if (
      route.page === 'home' ||
      route.page === 'export' ||
      route.page === 'inventory' ||
      route.page === 'stock-collection'
    ) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [route.page, route.page === 'stock-collection' ? route.slug : '']);

  // Dynamic SEO title, description, canonical, hreflang & Vehicle JSON-LD per route
  useEffect(() => {
    if (selectedCarForDetail) {
      updateDocumentMeta({
        title: `${selectedCarForDetail.year} ${selectedCarForDetail.make} ${selectedCarForDetail.model} | ${SITE_CONFIG.brandName}`,
        description: `${selectedCarForDetail.year} ${selectedCarForDetail.name} — €${selectedCarForDetail.priceEur.toLocaleString('en-US')}, ${selectedCarForDetail.mileageKm.toLocaleString('en-US')} km. ${selectedCarForDetail.vatDeductible ? 'VAT deductible' : 'Margin scheme'} with EU export & delivery.`,
        path: getCarPath(selectedCarForDetail.id),
        image: selectedCarForDetail.images.exteriorFront,
        locale,
        vehicleJsonLd: buildVehicleJsonLd(
          selectedCarForDetail,
          `${SITE_CONFIG.siteUrl}${getCarPath(selectedCarForDetail.id)}`
        ),
      });
      return;
    }

    if (selectedCarForOrder) {
      updateDocumentMeta({
        title: `Reserve ${selectedCarForOrder.name} | ${SITE_CONFIG.brandName}`,
        description: `Request reservation or EU export delivery for the ${selectedCarForOrder.year} ${selectedCarForOrder.name} at RS4 Cars.`,
        path: getCarPath(selectedCarForOrder.id),
        image: selectedCarForOrder.images.exteriorFront,
        locale,
        vehicleJsonLd: buildVehicleJsonLd(
          selectedCarForOrder,
          `${SITE_CONFIG.siteUrl}${getCarPath(selectedCarForOrder.id)}`
        ),
      });
      return;
    }

    if (selectedCarForInquiry) {
      updateDocumentMeta({
        title: `Inquire: ${selectedCarForInquiry.name} | ${SITE_CONFIG.brandName}`,
        description: `Request an export quote, inspection report, or video walkaround for the ${selectedCarForInquiry.year} ${selectedCarForInquiry.name}.`,
        path: getCarPath(selectedCarForInquiry.id),
        image: selectedCarForInquiry.images.exteriorFront,
        locale,
        vehicleJsonLd: buildVehicleJsonLd(
          selectedCarForInquiry,
          `${SITE_CONFIG.siteUrl}${getCarPath(selectedCarForInquiry.id)}`
        ),
      });
      return;
    }

    if (selectedBlogPost) {
      updateDocumentMeta({
        title: `${selectedBlogPost.title} | ${SITE_CONFIG.brandName}`,
        description: selectedBlogPost.excerpt,
        path: getReviewPath(selectedBlogPost.slug),
        image: selectedBlogPost.coverImage,
        locale,
      });
      return;
    }

    if (activeStockCollection) {
      updateDocumentMeta({
        title: activeStockCollection.title,
        description: activeStockCollection.description,
        path: activeStockCollection.path,
        locale,
      });
      return;
    }

    switch (route.page) {
      case 'inventory':
        updateDocumentMeta({
          title: `Used Sports Cars for Sale Europe | ${SITE_CONFIG.brandName}`,
          description:
            'Explore used sports cars for sale across Europe, including inspected Audi RS4, RS6, Porsche, and performance vehicles with transparent EUR pricing and EU export.',
          path: '/inventory/',
          locale,
        });
        break;
      case 'export':
        updateDocumentMeta({
          title: EU_EXPORT_META.title,
          description: EU_EXPORT_META.description,
          path: EU_EXPORT_META.path,
          locale,
          extraJsonLd: [EU_EXPORT_SERVICE_SCHEMA, EU_EXPORT_FAQ_SCHEMA],
        });
        break;
      case 'origins':
        updateDocumentMeta({
          title: `International Sourcing & Origins | ${SITE_CONFIG.brandName}`,
          description:
            'Explore performance and hybrid vehicles sourced from Europe, Japan, North America, and South Korea via our Netherlands hub.',
          path: '/',
          locale,
        });
        break;
      case 'reviews':
        updateDocumentMeta({
          title: `Expert Reviews & Import Guides | ${SITE_CONFIG.brandName}`,
          description:
            'European road tests, COC registration guides, and cross-border buying advice from RS4 Cars.',
          path: '/',
          locale,
        });
        break;
      case 'about':
        updateDocumentMeta({
          title: `Amsterdam Hub & EU Export Desk | ${SITE_CONFIG.brandName}`,
          description: `Visit ${SITE_CONFIG.brandName} at ${SITE_CONFIG.address.formatted}. Pan-European delivery, COC export paperwork, and direct support.`,
          path: '/',
          locale,
        });
        break;
      case 'vat-terms':
        updateDocumentMeta({
          title: `VAT & Export Terms | ${SITE_CONFIG.brandName}`,
          description: 'Transparent EUR pricing, VAT deductible and margin scheme terms, COC paperwork, and EU export conditions.',
          path: '/',
          locale,
        });
        break;
      case 'privacy':
        updateDocumentMeta({
          title: `Privacy Policy | ${SITE_CONFIG.brandName}`,
          description: 'GDPR privacy policy for RS4 Cars Europe B.V. in the Netherlands.',
          path: '/',
          locale,
        });
        break;
      case 'compare':
        updateDocumentMeta({
          title: `Compare Vehicles Side by Side | ${SITE_CONFIG.brandName}`,
          description: 'Compare EUR prices, mileage, power, and specifications for up to three vehicles.',
          path: '/compare/',
          robots: 'noindex, follow',
          locale,
        });
        break;
      case 'account':
        updateDocumentMeta({
          title: `My Account | ${SITE_CONFIG.brandName}`,
          description: 'Manage your saved vehicles, inquiries, and orders with RS4 Cars.',
          path: `/account/${route.tab}/`,
          robots: 'noindex, follow',
          locale,
        });
        break;
      case 'seo':
        updateDocumentMeta({
          title: `SEO Schema & Metadata | ${SITE_CONFIG.brandName}`,
          description: 'Inspect AutoDealer and Vehicle Schema.org JSON-LD, OpenGraph, and canonical tags for rs4cars.com.',
          path: '/seo/',
          robots: 'noindex, follow',
          locale,
        });
        break;
      default:
        updateDocumentMeta({
          title: SITE_CONFIG.defaultTitle,
          description: SITE_CONFIG.defaultDescription,
          path: '/',
          locale,
        });
    }
  }, [
    route,
    locale,
    selectedCarForDetail,
    selectedCarForOrder,
    selectedCarForInquiry,
    selectedBlogPost,
    activeStockCollection,
    comparisonCarIds,
  ]);

  // Comparison helpers
  const comparisonCars = useMemo(() => {
    return ALL_CARS_DATA.filter((car) => comparisonCarIds.includes(car.id));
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
  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'hero') {
        pushRoute('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (sectionId === 'testimonials') {
        const el = document.getElementById('testimonials');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const path = getSectionPath(sectionId);
      pushRoute(path);
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [pushRoute]
  );

  const handleSelectCarDetail = useCallback(
    (car: Car) => {
      pushRoute(getCarPath(car.id));
    },
    [pushRoute]
  );

  const handleSelectCarOrder = useCallback(
    (car: Car) => {
      pushRoute(getCarOrderPath(car.id));
    },
    [pushRoute]
  );

  const handleSelectCarInquiry = useCallback(
    (car: Car) => {
      pushRoute(getCarInquirePath(car.id));
    },
    [pushRoute]
  );

  const handleSelectBlogPost = useCallback(
    (post: BlogPost) => {
      pushRoute(getReviewPath(post.slug));
    },
    [pushRoute]
  );

  const handleOpenComparison = useCallback(() => {
    pushRoute(getComparePath(comparisonCarIds));
  }, [pushRoute, comparisonCarIds]);

  const handleOpenDashboard = useCallback(
    (tab: DashboardTab = 'saved') => {
      pushRoute(`/account/${tab}`);
    },
    [pushRoute]
  );

  // Available Makes (existing showroom cars + new enthusiast performance stock)
  const availableMakes = useMemo(() => {
    const set = new Set<string>();
    CARS_DATA.forEach((c) => set.add(c.make));
    PERFORMANCE_STOCK_ITEMS.forEach((item) => set.add(item.make));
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
        if (
          !matchesName &&
          !matchesMake &&
          !matchesModel &&
          !matchesTrim &&
          !matchesVin &&
          !matchesKeywords &&
          !matchesEngine
        ) {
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

  // Filtered 15 new in-stock enthusiast vehicles matching active category tab + search/make filters
  const filteredPerformanceStock = useMemo(() => {
    return PERFORMANCE_STOCK_ITEMS.filter((item) => {
      if (activeCategoryTab !== 'All' && item.category !== activeCategoryTab) return false;
      if (selectedMake !== 'ALL' && item.make !== selectedMake) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          item.fullName.toLowerCase().includes(q) ||
          item.make.toLowerCase().includes(q) ||
          item.model.toLowerCase().includes(q) ||
          item.variant.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [activeCategoryTab, selectedMake, searchQuery]);

  // Existing detailed cars also filtered by the active Category Tab
  const categoryFilteredCars = useMemo(() => {
    return filteredCars.filter((car) => matchesPerformanceCategory(car, activeCategoryTab));
  }, [filteredCars, activeCategoryTab]);

  const totalVisibleStockCount = filteredPerformanceStock.length + categoryFilteredCars.length;

  const stockItemListJsonLd = useMemo(
    () => buildStockItemListJsonLd(filteredPerformanceStock, categoryFilteredCars),
    [filteredPerformanceStock, categoryFilteredCars]
  );

  // Available Makes (combined from existing cars + 15 new performance models)
  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategoryTab('All');
    setSelectedSegment('ALL');
    setSelectedRegion('ALL');
    setSelectedMake('ALL');
    setSelectedEngineType('ALL');
    setMaxPriceEur(150000);
    setOnlyRecentListings(false);
    setOnlyVatDeductible(false);
    setSortBy('featured');
    if (route.page === 'inventory') {
      pushRoute('/inventory/', { replace: true });
    }
  };

  const handleContinentSelect = (region: RegionOfOrigin, segment?: VehicleSegment) => {
    setSelectedRegion(region);
    if (segment) setSelectedSegment(segment);
    const params = new URLSearchParams();
    params.set('region', region);
    if (segment) params.set('segment', segment);
    pushRoute(`/inventory/?${params.toString()}`);
    const el = document.getElementById('inventory');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquirySuccess = (inquiryId: string) => {
    showToast(`Inquiry sent! Reference: ${inquiryId}`);
  };

  const handleReservationSuccess = (res: ReservationTransaction) => {
    showToast(`Order registered! Reference: ${res.id}`);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans">
      {/* Toast feedback */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 p-3.5 sm:p-4 rounded-xl bg-neutral-900 border border-amber-500 shadow-2xl flex items-center gap-3 text-white text-xs max-w-md sm:max-w-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-medium leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* Header with Phone, Language Switcher & Export Quote CTA */}
      <Navbar
        locale={locale}
        onSelectLocale={handleSelectLocale}
        t={t}
        onOpenAuth={() => pushRoute('/account')}
        onOpenDashboard={(tab) => handleOpenDashboard(tab || 'saved')}
        onOpenExportQuote={() => openExportQuoteModal('')}
        onScrollToSection={scrollToSection}
        onNavigatePath={(path) => pushRoute(path)}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.length === 1) {
            document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        comparisonCount={comparisonCarIds.length}
        onOpenComparison={handleOpenComparison}
      />

      <main className="flex-1">
        {route.page === 'export' ? (
          <EuExportLandingPage
            locale={locale}
            onBrowseInventory={() => pushRoute('/inventory/')}
            onBackHome={() => scrollToSection('hero')}
            onSuccess={(msg) => showToast(msg)}
          />
        ) : route.page === 'stock-collection' && activeStockCollection ? (
          <StockCollectionPage
            collection={activeStockCollection}
            allCars={CARS_DATA}
            locale={locale}
            comparisonCarIds={comparisonCarIds}
            onToggleCompare={handleToggleCarComparison}
            onSelectCar={handleSelectCarDetail}
            onQuickInquire={handleSelectCarInquiry}
            onQuickReserve={handleSelectCarOrder}
            onRequestQuoteForPerformanceItem={(item) => handleSelectCarDetail(performanceItemToCar(item))}
            onNavigate={(path) => pushRoute(path)}
          />
        ) : route.page === 'inventory' ? (
          <section id="inventory" className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 mb-6">
              <a
                href={withLocalePrefix('/', locale)}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('hero');
                }}
                className="text-neutral-300 font-medium hover:text-amber-400 transition-colors"
              >
                Used and performance cars Europe
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
              <span className="text-amber-400 font-semibold">Used Sports Cars for Sale Europe</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
              <div className="max-w-3xl">
                <h1 className="text-3xl sm:text-4xl font-bold text-white font-display tracking-tight">
                  Used Sports Cars for Sale Across Europe
                </h1>
                <p className="text-sm sm:text-base text-neutral-300 mt-3 leading-relaxed">
                  Browse inspected used sports cars and high-demand European performance models live in stock—including Audi RS6 Avant, BMW M3 Touring, Mercedes-AMG C63 S &amp; G63, Audi RS3, Porsche 911, and Audi R8 V10.{' '}
                  <a
                    href={withLocalePrefix('/eu-export-delivery/', locale)}
                    onClick={(e) => {
                      e.preventDefault();
                      pushRoute('/eu-export-delivery/');
                    }}
                    className="text-amber-400 hover:text-amber-300 underline underline-offset-4 font-semibold"
                  >
                    Need EU export &amp; enclosed delivery? View our export process
                  </a>{' '}
                  ({totalVisibleStockCount} vehicles in stock).
                </p>
              </div>

              {(activeCategoryTab !== 'All' || selectedSegment !== 'ALL' || selectedRegion !== 'ALL' || selectedMake !== 'ALL' || onlyVatDeductible) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs text-amber-400 hover:text-amber-300 self-start lg:self-end font-semibold underline whitespace-nowrap"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* Category Filter Tabs (Inside "Products in Stock") */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Filter in-stock vehicles by category"
                className="flex items-center gap-1.5 p-1 bg-neutral-900 border border-neutral-800 rounded-xl overflow-x-auto max-w-full"
              >
                {PERFORMANCE_CATEGORY_TABS.map((tab) => {
                  const isActive = activeCategoryTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategoryTab(tab)}
                      className={`px-3.5 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-amber-500 text-neutral-950'
                          : 'text-neutral-300 hover:text-white hover:bg-neutral-800/80'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-neutral-400 tabular-nums whitespace-nowrap shrink-0">
                {totalVisibleStockCount} In Stock
              </span>
            </div>

            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(stockItemListJsonLd) }}
            />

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
              resultsCount={totalVisibleStockCount}
            />

            {totalVisibleStockCount === 0 ? (
              <div className="p-12 text-center bg-neutral-900/60 border border-neutral-800 rounded-2xl">
                <SlidersHorizontal className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
                <h2 className="text-base font-bold text-white">No vehicles match your current filters</h2>
                <p className="text-sm text-neutral-400 mt-1 max-w-md mx-auto">
                  Reset filters to view all inspected used sports cars available for export across Europe.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPerformanceStock.map((item) => (
                  <PerformanceStockCard
                    key={item.id}
                    item={item}
                    onViewDetailsOrBuy={(selected) => handleSelectCarDetail(performanceItemToCar(selected))}
                  />
                ))}
                {categoryFilteredCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    onSelectCar={handleSelectCarDetail}
                    onQuickInquire={handleSelectCarInquiry}
                    onQuickReserve={handleSelectCarOrder}
                    selectedCurrency="EUR"
                    isComparing={comparisonCarIds.includes(car.id)}
                    onToggleCompare={handleToggleCarComparison}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Hero with Single H1, 3 Primary CTAs & Trust Badges */}
            <HeroSection
              t={t}
              onBrowseStock={() => pushRoute('/inventory/')}
              onRequestExportQuote={() => openExportQuoteModal('')}
            />

            {/* 6 Featured Vehicles in Plain Crawlable HTML with Vehicle JSON-LD */}
            <FeaturedInventorySection
              cars={featuredCars}
              locale={locale}
              t={t}
              onSelectCar={handleSelectCarDetail}
              onViewAllStock={() => pushRoute('/inventory/')}
            />

            {/* Dedicated EU Export & Door-to-Door Delivery Section */}
            <EuExportSection
              locale={locale}
              t={t}
              onRequestExportQuote={() => openExportQuoteModal('')}
              onOpenExportPage={() => pushRoute('/eu-export-delivery/')}
            />

        {/* Verified International Buyer Testimonials & Google Rating */}
        <TestimonialsSection t={t} />

        {/* Full Searchable & Filterable Inventory Section */}
        <section id="inventory" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 border-t border-neutral-800/80">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 mb-6">
            <a
              href={withLocalePrefix('/', locale)}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="text-white font-semibold hover:text-amber-400 transition-colors"
            >
              {SITE_CONFIG.brandName}
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <a
              href={withLocalePrefix('/inventory/', locale)}
              onClick={(e) => {
                e.preventDefault();
                pushRoute('/inventory/');
              }}
              className="text-amber-400 font-medium hover:underline"
            >
              Used sports cars for sale
            </a>
            {selectedRegion !== 'ALL' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                <span className="text-neutral-200">{selectedRegion}</span>
              </>
            )}
            {selectedSegment !== 'ALL' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                <span className="text-neutral-200">{selectedSegment}s</span>
              </>
            )}
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight">
                Products in Stock ({totalVisibleStockCount})
              </h2>
              <p className="text-sm text-neutral-400 mt-1">
                Filter high-demand European performance cars by category, make, engine type, or EUR price.{' '}
                <a
                  href={withLocalePrefix('/eu-export-delivery/', locale)}
                  onClick={(e) => {
                    e.preventDefault();
                    pushRoute('/eu-export-delivery/');
                  }}
                  className="text-amber-400 hover:underline font-medium"
                >
                  Need EU export &amp; enclosed delivery? View our export process
                </a>
                .
              </p>
            </div>

            {(activeCategoryTab !== 'All' || selectedSegment !== 'ALL' || selectedRegion !== 'ALL' || selectedMake !== 'ALL' || onlyVatDeductible) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-amber-400 hover:text-amber-300 self-start sm:self-end font-semibold underline"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter in-stock vehicles by category"
              className="flex items-center gap-1.5 p-1 bg-neutral-900 border border-neutral-800 rounded-xl overflow-x-auto max-w-full"
            >
              {PERFORMANCE_CATEGORY_TABS.map((tab) => {
                const isActive = activeCategoryTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategoryTab(tab)}
                    className={`px-3.5 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-neutral-950'
                        : 'text-neutral-300 hover:text-white hover:bg-neutral-800/80'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-neutral-400 tabular-nums whitespace-nowrap shrink-0">
              {totalVisibleStockCount} In Stock
            </span>
          </div>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(stockItemListJsonLd) }}
          />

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
            resultsCount={totalVisibleStockCount}
          />

          {totalVisibleStockCount === 0 ? (
            <div className="p-12 text-center bg-neutral-900/60 border border-neutral-800 rounded-2xl">
              <SlidersHorizontal className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">No vehicles match your current filters</h3>
              <p className="text-sm text-neutral-400 mt-1 max-w-md mx-auto">
                Reset filters to view all inspected vehicles available for export across Europe.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPerformanceStock.map((item) => (
                <PerformanceStockCard
                  key={item.id}
                  item={item}
                  onViewDetailsOrBuy={(selected) => handleSelectCarDetail(performanceItemToCar(selected))}
                />
              ))}
              {categoryFilteredCars.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  onSelectCar={handleSelectCarDetail}
                  onQuickInquire={handleSelectCarInquiry}
                  onQuickReserve={handleSelectCarOrder}
                  selectedCurrency="EUR"
                  isComparing={comparisonCarIds.includes(car.id)}
                  onToggleCompare={handleToggleCarComparison}
                />
              ))}
            </div>
          )}
        </section>

        {/* Regional Sourcing Highlights */}
        <ContinentShowcase onSelectContinent={handleContinentSelect} />

        {/* Expert Reviews & Import Guides */}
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

            {/* Physical Netherlands Hub & Delivery Desk */}
            <LocationHubSection />
          </>
        )}
      </main>

      {/* Floating Comparison Dock */}
      <ComparisonDock
        comparisonCars={comparisonCars}
        onRemoveCar={handleRemoveCarFromComparison}
        onClearAll={handleClearComparison}
        onOpenModal={handleOpenComparison}
        onScrollToInventory={() => scrollToSection('inventory')}
        selectedCurrency="EUR"
      />

      {/* Transparent Footer */}
      <Footer
        locale={locale}
        t={t}
        onScrollToSection={scrollToSection}
        onOpenSeoInspector={() => pushRoute('/seo')}
        onOpenLegal={(mode) => {
          pushRoute(mode === 'vat-terms' ? '/vat-export-terms' : '/privacy-policy');
        }}
      />

      {/* Sticky Mobile Call & WhatsApp Bar */}
      <MobileBottomNav t={t} />

      {/* Floating Desktop/Tablet WhatsApp Button */}
      <FloatingWhatsAppButton />

      {/* URL-Synced Modals */}
      <CarDetailModal
        car={selectedCarForDetail}
        onClose={() => closeOverlayRoute('/inventory/')}
        onOpenInquiry={(c) => handleSelectCarInquiry(c)}
        onOpenCheckout={(c) => handleSelectCarOrder(c)}
        selectedCurrency="EUR"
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
        onClose={() => closeOverlayRoute('/inventory/')}
        comparisonCars={comparisonCars}
        allCars={ALL_CARS_DATA}
        onAddCar={handleAddCarToComparison}
        onRemoveCar={handleRemoveCarFromComparison}
        onClearAll={handleClearComparison}
        onSelectCarForDetail={handleSelectCarDetail}
        onOpenInquiry={handleSelectCarInquiry}
        onOpenCheckout={handleSelectCarOrder}
        selectedCurrency="EUR"
      />

      <InquiryModal
        car={selectedCarForInquiry}
        onClose={() =>
          closeOverlayRoute(selectedCarForInquiry ? getCarPath(selectedCarForInquiry.id) : '/inventory/')
        }
        onSuccess={handleInquirySuccess}
      />

      <CheckoutModal
        car={selectedCarForOrder}
        onClose={() =>
          closeOverlayRoute(selectedCarForOrder ? getCarPath(selectedCarForOrder.id) : '/inventory/')
        }
        onSuccess={handleReservationSuccess}
        selectedCurrency="EUR"
      />

      <ExportQuoteModal
        isOpen={exportQuoteOpen}
        onClose={() => setExportQuoteOpen(false)}
        onSuccess={(msg) => showToast(msg)}
        initialVehicleInterest={quoteVehicleInterest}
      />

      <LegalModal
        mode={legalModalMode}
        onClose={() => closeOverlayRoute('/')}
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
        currentFilterText={`${selectedRegion !== 'ALL' ? selectedRegion : 'Europe'} ${selectedSegment !== 'ALL' ? selectedSegment : 'Cars'}`}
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
