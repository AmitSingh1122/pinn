import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { SearchSection } from './components/SearchSection';
import { LocationBanner } from './components/LocationBanner';
import { PostOfficeCard } from './components/PostOfficeCard';
import { PincodeDecoder } from './components/PincodeDecoder';
import { DirectoryExplorer } from './components/DirectoryExplorer';
import { PostalGuideModal } from './components/PostalGuideModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { SearchHistoryDrawer } from './components/SearchHistoryDrawer';
import { PostalFaqSection } from './components/PostalFaqSection';
import { AdBanner } from './components/AdBanner';
import { GlobalPostalSearch } from './components/GlobalPostalSearch';
import { searchByPincode, searchByOfficeName } from './services/postalApi';
import {
  DetectedLocationResult,
  detectLocationByGps,
  detectLocationByIp,
} from './services/locationService';
import { PostOffice, BookmarkItem, SearchHistoryItem } from './types';
import { getCountryByCode } from './data/worldCountries';
import {
  MapPin,
  Search,
  AlertCircle,
  Sparkles,
  Database,
  Globe2,
  RefreshCw,
  MailCheck,
  Building,
  LayoutGrid,
  Maximize2,
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [query, setQuery] = useState<string>('110001');
  const [searchType, setSearchType] = useState<'pincode' | 'office' | 'state'>('pincode');
  const [results, setResults] = useState<PostOffice[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<'api' | 'local' | 'cache'>('api');
  const [activeFilter, setActiveFilter] = useState<'all' | 'delivery' | 'nondelivery'>('all');
  const [activeSort, setActiveSort] = useState<'name' | 'pin'>('name');
  const [viewDensity, setViewDensity] = useState<'large' | 'compact'>('compact');
  const [searchScope, setSearchScope] = useState<'india' | 'world'>('india');
  const [worldCountryCode, setWorldCountryCode] = useState<string>('US');

  // Auto Location Detection State
  const [locationStatus, setLocationStatus] = useState<
    'idle' | 'detecting' | 'success' | 'error' | 'outside-india'
  >('idle');
  const [detectedLocation, setDetectedLocation] = useState<DetectedLocationResult | null>(null);
  const userInteractedRef = useRef<boolean>(false);

  // Modals & Drawers
  const [showGuide, setShowGuide] = useState<boolean>(false);
  const [showBookmarks, setShowBookmarks] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  // Persistence
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const saved = localStorage.getItem('pin_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [recentSearches, setRecentSearches] = useState<SearchHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('pin_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save bookmarks
  useEffect(() => {
    try {
      localStorage.setItem('pin_bookmarks', JSON.stringify(bookmarks));
    } catch {
      // quota or private browsing
    }
  }, [bookmarks]);

  // Save recents
  useEffect(() => {
    try {
      localStorage.setItem('pin_recent_searches', JSON.stringify(recentSearches));
    } catch {
      // quota
    }
  }, [recentSearches]);

  // Execute PIN code search
  const handlePincodeSearch = useCallback(
    async (pin: string, options?: { isAuto?: boolean }) => {
      if (!pin || pin.length !== 6) return;
      if (!options?.isAuto) {
        userInteractedRef.current = true;
      }
      setIsLoading(true);
      setErrorMsg(null);
      setQuery(pin);
      setSearchType('pincode');

      try {
        const res = await searchByPincode(pin);
        setResults(res.data);
        setDataSource(res.source);

        if (res.data.length === 0) {
          setErrorMsg(res.message || 'No post offices found for this PIN code.');
        } else {
          // Record recent search
          setRecentSearches((prev) => {
            const filtered = prev.filter((item) => item.query !== pin);
            return [
              {
                id: `${Date.now()}_${pin}`,
                query: pin,
                type: 'pincode' as const,
                timestamp: Date.now(),
                resultCount: res.data.length,
              },
              ...filtered,
            ].slice(0, 50);
          });
        }
      } catch (err) {
        setErrorMsg('Network error occurred while fetching PIN details.');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Execute Office Name search
  const handleOfficeSearch = useCallback(
    async (name: string) => {
      if (!name.trim()) return;
      userInteractedRef.current = true;
      setIsLoading(true);
      setErrorMsg(null);
      setQuery(name);
      setSearchType('office');

      try {
        const res = await searchByOfficeName(name);
        setResults(res.data);
        setDataSource(res.source);

        if (res.data.length === 0) {
          setErrorMsg(res.message || `No post offices found for "${name}".`);
        } else {
          // Record recent search
          setRecentSearches((prev) => {
            const filtered = prev.filter((item) => item.query.toLowerCase() !== name.toLowerCase());
            return [
              {
                id: `${Date.now()}_${name}`,
                query: name,
                type: 'postoffice' as const,
                timestamp: Date.now(),
                resultCount: res.data.length,
              },
              ...filtered,
            ].slice(0, 50);
          });
        }
      } catch (err) {
        setErrorMsg('Network error occurred while fetching post office details.');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Handle single office selection from cascading dropdown
  const handleSelectOffice = useCallback((office: PostOffice) => {
    userInteractedRef.current = true;
    setResults([office]);
    setQuery(office.Pincode);
    setSearchType('pincode');
    setErrorMsg(null);
    setDataSource('api');

    // Record in recent searches
    setRecentSearches((prev) => {
      const label = `${office.Name} (${office.Pincode})`;
      const filtered = prev.filter((item) => item.query !== label);
      return [
        {
          id: `${Date.now()}_${office.Pincode}`,
          query: label,
          type: 'postoffice' as const,
          timestamp: Date.now(),
          resultCount: 1,
        },
        ...filtered,
      ].slice(0, 50);
    });
  }, []);

  // Handle multiple offices selection from cascading dropdown (Taluka / District)
  const handleSelectMultipleOffices = useCallback((offices: PostOffice[], queryTitle: string) => {
    userInteractedRef.current = true;
    setResults(offices);
    setQuery(offices.length > 0 ? offices[0].Pincode : queryTitle);
    setSearchType('office');
    setErrorMsg(null);
    setDataSource('api');

    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.query !== queryTitle);
      return [
        {
          id: `${Date.now()}_${queryTitle}`,
          query: queryTitle,
          type: 'postoffice' as const,
          timestamp: Date.now(),
          resultCount: offices.length,
        },
        ...filtered,
      ].slice(0, 50);
    });
  }, []);

  // Remove single item from search history
  const handleRemoveHistoryItem = useCallback((id: string) => {
    setRecentSearches((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Search by state selection
  const handleStateSelect = (stateName: string, defaultPin: string) => {
    handlePincodeSearch(defaultPin);
  };

  // Resolve a partial location (locality/city without postcode) to an Indian 6-digit PIN code
  const resolveLocationPincode = useCallback(
    async (loc: DetectedLocationResult): Promise<DetectedLocationResult> => {
      if (loc.isOutsideIndia || loc.pincode) return loc;
      const candidates = [loc.locality, loc.city, loc.district].filter(
        (v): v is string => Boolean(v && v.trim().length >= 3)
      );
      for (const candidate of candidates) {
        try {
          const officeRes = await searchByOfficeName(candidate);
          if (officeRes.data.length > 0) {
            const matchedState = loc.state
              ? officeRes.data.find(
                  (o) => o.State.toLowerCase() === loc.state!.toLowerCase()
                )
              : undefined;
            const best = matchedState || officeRes.data[0];
            if (best?.Pincode && /^\d{6}$/.test(best.Pincode)) {
              return { ...loc, pincode: best.Pincode };
            }
          }
        } catch {
          // Try next candidate
        }
      }
      return loc;
    },
    []
  );

  // Detect user's current PIN code using mobile GPS (with optional IP fallback on initial load)
  const handleDetectLocation = useCallback(
    async (isAutoOnLoad = false) => {
      if (!isAutoOnLoad) {
        userInteractedRef.current = false;
      }
      setLocationStatus('detecting');

      let loc = await detectLocationByGps();
      if (!loc.isOutsideIndia && !loc.pincode && loc.source === 'gps') {
        loc = await resolveLocationPincode(loc);
      }

      // If GPS succeeded with a valid Indian PIN
      if (loc.pincode && !loc.isOutsideIndia) {
        setDetectedLocation(loc);
        setLocationStatus('success');
        try {
          sessionStorage.setItem(
            'last_detected_location',
            JSON.stringify({ loc, savedAt: Date.now() })
          );
        } catch {
          // Ignore storage issues
        }
        if (!isAutoOnLoad || !userInteractedRef.current) {
          handlePincodeSearch(loc.pincode, { isAuto: isAutoOnLoad });
        }
        return;
      }

      // If GPS explicitly detected user outside India
      if (loc.isOutsideIndia) {
        setDetectedLocation(loc);
        setLocationStatus('outside-india');
        return;
      }

      // If manual click and permission was denied, show denied message immediately
      if (!isAutoOnLoad && loc.permissionDenied) {
        setDetectedLocation(loc);
        setLocationStatus('error');
        return;
      }

      // Fallback to approximate IP location (useful when GPS is unavailable or on initial load)
      let ipLoc = await detectLocationByIp();
      if (!ipLoc.isOutsideIndia && !ipLoc.pincode && ipLoc.source === 'ip') {
        ipLoc = await resolveLocationPincode(ipLoc);
      }

      if (ipLoc.pincode && !ipLoc.isOutsideIndia) {
        setDetectedLocation(ipLoc);
        setLocationStatus('success');
        try {
          sessionStorage.setItem(
            'last_detected_location',
            JSON.stringify({ loc: ipLoc, savedAt: Date.now() })
          );
        } catch {
          // Ignore storage issues
        }
        if (!isAutoOnLoad || !userInteractedRef.current) {
          handlePincodeSearch(ipLoc.pincode, { isAuto: isAutoOnLoad });
        }
        return;
      }

      if (ipLoc.isOutsideIndia) {
        setDetectedLocation(ipLoc);
        setLocationStatus('outside-india');
        return;
      }

      setDetectedLocation(loc.permissionDenied ? loc : ipLoc);
      setLocationStatus('error');
    },
    [handlePincodeSearch, resolveLocationPincode]
  );

  // Initial load: parse URL query params (?q=, ?pin=, ?pincode=) for SEO deep links,
  // otherwise auto-detect mobile/device location PIN code.
  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const queryParam = urlParams.get('q') || urlParams.get('pin') || urlParams.get('pincode');
      if (queryParam) {
        const clean = queryParam.trim();
        if (/^\d{6}$/.test(clean)) {
          handlePincodeSearch(clean);
          return;
        } else if (clean.length >= 2) {
          handleOfficeSearch(clean);
          return;
        }
      }
    } catch {
      // Fallback in case of SSR / URL parse error
    }

    // Load cached detected location immediately if fresh (< 10 mins) so UI feels instant
    let initialPin = '110001';
    let hasFreshGps = false;
    try {
      const saved = sessionStorage.getItem('last_detected_location');
      if (saved) {
        const parsed = JSON.parse(saved) as {
          loc: DetectedLocationResult;
          savedAt: number;
        };
        if (parsed?.loc?.pincode && Date.now() - parsed.savedAt < 10 * 60 * 1000) {
          initialPin = parsed.loc.pincode;
          setDetectedLocation(parsed.loc);
          setLocationStatus('success');
          hasFreshGps = parsed.loc.source === 'gps';
        }
      }
    } catch {
      // Ignore storage error
    }

    handlePincodeSearch(initialPin, { isAuto: true });
    // Automatically detect user's mobile location PIN code unless a fresh GPS pin is already cached
    if (!hasFreshGps) {
      handleDetectLocation(true);
    }
  }, [handlePincodeSearch, handleOfficeSearch, handleDetectLocation]);

  // Dynamic SEO Page Title, Meta Description, Keywords, OG/Twitter & Canonical URL
  useEffect(() => {
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    try {
      const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
      setMeta('meta[property="og:url"]', canonicalUrl);
    } catch {
      // Ignore outside browser context
    }

    const baseKeywords =
      'PIN Code Search, Worldwide Postal Code, World ZIP Code Finder, Global Postcode Lookup, Country Wise Postal Code, State City ZIP Code Search, India Post PIN Code, US ZIP Code, UK Postcode, Canada Postal Code, Australia Postcode, UAE Dubai Postal Code';

    let title = 'PIN Code Search – India & Worldwide Postal & ZIP Finder';
    let desc =
      'Search India Post PIN codes and worldwide postal & ZIP codes by country, state, city, or code. Free lookup for USA, UK, Canada, UAE & 75+ countries.';
    let keywords = baseKeywords;

    if (searchScope === 'world') {
      const country = getCountryByCode(worldCountryCode);
      if (country) {
        title = `${country.name} ${country.postalLabel}s – State & City Lookup | PIN Code Search`;
        desc = `Search ${country.name} ${country.postalLabel.toLowerCase()}s by state/province, city, or code (${country.formatHint}). Example: ${country.exampleCity} (${country.examplePostal}). Free global postal lookup.`;
        keywords = `${country.name} ${country.postalLabel}, ${country.name} postal code, ${country.name} ZIP code, ${country.exampleCity} ${country.postalLabel}, ${country.region} postal codes, ${baseKeywords}`;
      }
    } else if (query && results.length > 0) {
      if (searchType === 'pincode' && /^\d{6}$/.test(query)) {
        const firstOffice = results[0];
        const officeNames = results
          .slice(0, 3)
          .map((o) => o.Name)
          .join(', ');
        title = `${query} PIN Code – ${firstOffice?.District || 'India'}, ${firstOffice?.State || ''} | PIN Code Search`;
        desc = `${query} PIN Code details for ${officeNames} in ${firstOffice?.District}, ${firstOffice?.State}. Find delivery status, branch type, and postal division.`;
        keywords = `${query} PIN code, ${firstOffice?.District} PIN code, ${firstOffice?.State} postal code, ${officeNames}, ${baseKeywords}`;
      } else {
        title = `${query} Post Offices & PIN Codes | PIN Code Search`;
        desc = `Find ${query} post offices, 6-digit PIN codes, branch types, and delivery status. Free India & worldwide postal code directory.`;
        keywords = `${query} PIN code, ${query} post office, ${baseKeywords}`;
      }
    }

    document.title = title;
    setMeta('meta[name="description"]', desc);
    setMeta('meta[name="keywords"]', keywords);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);
  }, [searchScope, worldCountryCode, query, results, searchType]);

  // Bookmark toggle
  const handleToggleBookmark = (office: PostOffice) => {
    const isSaved = bookmarks.some((b) => b.pincode === office.Pincode && b.officeName === office.Name);
    if (isSaved) {
      setBookmarks((prev) =>
        prev.filter((b) => !(b.pincode === office.Pincode && b.officeName === office.Name))
      );
    } else {
      const newBookmark: BookmarkItem = {
        pincode: office.Pincode,
        officeName: office.Name,
        district: office.District,
        state: office.State,
        branchType: office.BranchType,
        deliveryStatus: office.DeliveryStatus,
        savedAt: Date.now(),
      };
      setBookmarks((prev) => [newBookmark, ...prev]);
    }
  };

  // Filtered & sorted results
  const displayedResults = useMemo(() => {
    let filtered = [...results];

    if (activeFilter === 'delivery') {
      filtered = filtered.filter((o) => o.DeliveryStatus.toLowerCase() === 'delivery');
    } else if (activeFilter === 'nondelivery') {
      filtered = filtered.filter((o) => o.DeliveryStatus.toLowerCase() !== 'delivery');
    }

    if (activeSort === 'name') {
      filtered.sort((a, b) => a.Name.localeCompare(b.Name));
    } else if (activeSort === 'pin') {
      filtered.sort((a, b) => a.Pincode.localeCompare(b.Pincode));
    }

    return filtered;
  }, [results, activeFilter, activeSort]);

  // Current active 6-digit PIN for the decoder
  const activePincodeForDecoder = useMemo(() => {
    if (searchType === 'pincode' && /^\d{6}$/.test(query)) {
      return query;
    }
    if (results.length > 0 && results[0].Pincode) {
      return results[0].Pincode;
    }
    return null;
  }, [query, searchType, results]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-red-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
        bookmarksCount={bookmarks.length}
        onOpenBookmarks={() => setShowBookmarks(true)}
        historyCount={recentSearches.length}
        onOpenHistory={() => setShowHistory(true)}
        onOpenGuide={() => setShowGuide(true)}
      />

      {/* Content Area with Vertical Side Banners (दोनों साइड वर्टिकल ऐड बैनर) */}
      <div className="flex-1 w-full flex justify-center items-start relative px-1 sm:px-2 lg:px-4">
        {/* Left Side Vertical Ad Banner (बायां वर्टिकल बैनर) */}
        <aside
          aria-label="Left Vertical Skyscraper Advertisement"
          className="hidden xl:flex flex-col items-center sticky top-20 w-44 lg:w-48 shrink-0 px-2 pt-4 text-center select-none"
        >
          <div className="w-full bg-white/95 p-2 rounded-2xl border-2 border-slate-200/90 shadow-md">
            <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1.5 tracking-wider">
              {lang === 'hi' ? 'विज्ञापन (बायां वर्टिकल)' : 'Ad (Left Vertical)'}
            </span>
            <AdBanner
              format="vertical"
              minHeight="600px"
              label=""
              className="my-0"
            />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 min-w-0">
          {/* Hero Banner with India Post & Worldwide Aesthetic */}
          <section className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-200">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            <span>
              {searchScope === 'world'
                ? lang === 'hi'
                  ? 'विश्वव्यापी देश-वार पोस्टल और ज़िप कोड डायरेक्टरी'
                  : 'Global Country-Wise Postal & ZIP Code Directory'
                : lang === 'hi'
                ? 'भारत का सबसे तेज डाक पिन कोड खोज इंजन'
                : 'India’s Fastest Postal PIN Code Directory'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {searchScope === 'world' ? (
              lang === 'hi' ? (
                <>
                  पूरी दुनिया के <span className="text-blue-600">पोस्टल / ज़िप कोड</span> खोजें
                </>
              ) : (
                <>
                  Search Worldwide <span className="text-blue-600">Postal & ZIP Codes</span>
                </>
              )
            ) : lang === 'hi' ? (
              <>
                किसी भी क्षेत्र का <span className="text-red-600">पिन कोड</span> तुरंत खोजें
              </>
            ) : (
              <>
                Search Indian <span className="text-red-600">PIN Codes</span> Instantly
              </>
            )}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-normal">
            {searchScope === 'world'
              ? lang === 'hi'
                ? 'अमेरिका, ब्रिटेन, कनाडा, ऑस्ट्रेलिया, दुबई, जापान, पाकिस्तान, बांग्लादेश और दुनिया के अन्य देशों के पोस्टल कोड खोजें।'
                : 'Look up ZIP codes, postcodes, and city postal codes across the US, UK, Canada, Australia, Europe, Asia, Middle East, and Africa.'
              : lang === 'hi'
              ? '6-अंकीय पिन कोड, डाकघर के नाम, जिले या राज्य से सही डाकघर, वितरण स्थिति एवं मंडल की सटीक जानकारी प्राप्त करें।'
              : 'Find accurate post office details, branch type, delivery status, district, and postal circle across 1,55,000+ Indian Post Offices.'}
          </p>

          {/* Scope Switcher: India vs World */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex items-center bg-white border-2 border-slate-200 p-1 rounded-2xl shadow-sm gap-1">
              <button
                id="scope-india-btn"
                type="button"
                onClick={() => setSearchScope('india')}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                  searchScope === 'india'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>🇮🇳</span>
                <span>{lang === 'hi' ? 'भारत (India)' : 'India PIN Codes'}</span>
              </button>
              <button
                id="scope-world-btn"
                type="button"
                onClick={() => setSearchScope('world')}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                  searchScope === 'world'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Globe2 className="w-4 h-4" />
                <span>{lang === 'hi' ? 'पूरी दुनिया (देश-वार)' : 'World (Country-Wise)'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Auto-Detected Mobile Location PIN Code Banner (India mode or when outside India detected) */}
        {(searchScope === 'india' || locationStatus === 'outside-india') && (
          <section className="max-w-4xl mx-auto">
            <LocationBanner
              lang={lang}
              status={locationStatus}
              location={detectedLocation}
              activeQuery={query}
              onDetectGps={() => handleDetectLocation(false)}
              onUseDetectedPincode={(pin) => {
                setSearchScope('india');
                handlePincodeSearch(pin);
              }}
              onSwitchToWorldCountry={(code) => {
                if (code && code !== 'IN') {
                  setWorldCountryCode(code);
                }
                setSearchScope('world');
              }}
            />
          </section>
        )}

        {/* Worldwide Country-Wise Postal Search */}
        {searchScope === 'world' ? (
          <section className="max-w-7xl mx-auto">
            <GlobalPostalSearch
              lang={lang}
              initialCountryCode={worldCountryCode}
              onCountryChange={setWorldCountryCode}
              onSwitchToIndia={() => setSearchScope('india')}
            />
          </section>
        ) : (
        <>
        {/* Search Box Card */}
        <section className="max-w-4xl mx-auto">
          <SearchSection
            lang={lang}
            onSearchPincode={handlePincodeSearch}
            onSearchOffice={handleOfficeSearch}
            onSelectState={handleStateSelect}
            onSelectOfficeItem={handleSelectOffice}
            onSelectMultipleOffices={handleSelectMultipleOffices}
            onDetectLocation={() => handleDetectLocation(false)}
            isDetectingLocation={locationStatus === 'detecting'}
            recentSearches={recentSearches}
            onSelectRecent={(item) => {
              if (item.type === 'pincode') {
                handlePincodeSearch(item.query);
              } else {
                handleOfficeSearch(item.query);
              }
            }}
            onClearRecent={() => setRecentSearches([])}
            onOpenHistory={() => setShowHistory(true)}
            isLoading={isLoading}
            activeFilter={activeFilter}
            onChangeFilter={setActiveFilter}
            externalQuery={query}
          />
        </section>

        {/* Interactive PIN Decoder (Shows breakdown when viewing a 6-digit pin) */}
        {activePincodeForDecoder && (
          <section className="max-w-4xl mx-auto">
            <PincodeDecoder pincode={activePincodeForDecoder} lang={lang} />
          </section>
        )}

        {/* Results Header & Stats */}
        <section className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-slate-200">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {lang === 'hi' ? 'खोज परिणाम' : 'Search Results'}
                </h2>
                <span className="px-3.5 py-1 rounded-full text-xs sm:text-sm font-extrabold bg-red-100 text-red-800 border border-red-200 shadow-2xs">
                  {displayedResults.length} {lang === 'hi' ? 'डाकघर मिले' : 'Post Offices Found'}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-1.5 flex items-center gap-1.5 flex-wrap">
                <span>{lang === 'hi' ? 'सर्च क्वेरी:' : 'Searched Query:'}</span>
                <span className="font-extrabold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-lg border border-slate-200 text-sm sm:text-base">
                  {query}
                </span>
                {results.length > 0 && results[0].District && (
                  <span className="text-slate-500 font-medium">
                    • {results[0].District}, {results[0].State}
                  </span>
                )}
              </p>
            </div>

            {/* Data Source Badge & Sort Controls */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Data source badge */}
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                  dataSource === 'api'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : dataSource === 'cache'
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {dataSource === 'api' ? (
                  <>
                    <Globe2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                    <span>Live India Post API</span>
                  </>
                ) : dataSource === 'cache' ? (
                  <>
                    <Database className="w-3.5 h-3.5 mr-1 text-blue-600" />
                    <span>Cached / Instant</span>
                  </>
                ) : (
                  <>
                    <Database className="w-3.5 h-3.5 mr-1 text-slate-600" />
                    <span>Verified Postal DB</span>
                  </>
                )}
              </span>

              {/* Sort Selector & Card Size Controls */}
              <div className="flex items-center gap-2 flex-wrap">
                {/* Sort Selector */}
                <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 text-xs shadow-2xs">
                  <span className="text-slate-400 px-2 font-medium">
                    {lang === 'hi' ? 'क्रम:' : 'Sort:'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSort('name')}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                      activeSort === 'name' ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang === 'hi' ? 'नाम' : 'Name'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSort('pin')}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                      activeSort === 'pin' ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    PIN
                  </button>
                </div>

                {/* View Size Toggle */}
                <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 text-xs shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setViewDensity('large')}
                    className={`px-2.5 py-1 rounded-lg font-bold inline-flex items-center gap-1.5 transition-all ${
                      viewDensity === 'large'
                        ? 'bg-red-600 text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title={lang === 'hi' ? 'बड़ा कार्ड दृश्य' : 'Large Cards View'}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{lang === 'hi' ? 'बड़ा व्यू' : 'Large'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewDensity('compact')}
                    className={`px-2.5 py-1 rounded-lg font-bold inline-flex items-center gap-1.5 transition-all ${
                      viewDensity === 'compact'
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title={lang === 'hi' ? 'ग्रिड दृश्य' : 'Compact Grid View'}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>{lang === 'hi' ? 'ग्रिड (3 Col)' : 'Compact'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Loading Indicator */}
          {isLoading && (
            <div className="py-20 text-center">
              <div className="inline-block p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="font-bold text-slate-800 text-sm">
                  {lang === 'hi' ? 'डाकघर विवरण खोजा जा रहा है...' : 'Fetching Post Office Details...'}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {lang === 'hi' ? 'कृपया प्रतीक्षा करें' : 'Querying India Post records'}
                </p>
              </div>
            </div>
          )}

          {/* Error / Empty State */}
          {!isLoading && errorMsg && displayedResults.length === 0 && (
            <div className="bg-white rounded-3xl border border-red-200 p-8 text-center my-6 max-w-2xl mx-auto shadow-xs">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-3">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">
                {lang === 'hi' ? 'कोई डाकघर नहीं मिला' : 'No Results Found'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-5">
                {errorMsg}
              </p>
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePincodeSearch('110001')}
                  className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-semibold hover:bg-red-700 transition-colors shadow-2xs"
                >
                  {lang === 'hi' ? 'नई दिल्ली (110001) देखें' : 'Try New Delhi (110001)'}
                </button>
                <button
                  type="button"
                  onClick={() => handlePincodeSearch('400001')}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-200 transition-colors"
                >
                  {lang === 'hi' ? 'मुंबई GPO (400001)' : 'Try Mumbai (400001)'}
                </button>
              </div>
            </div>
          )}

          {/* Post Office Cards Grid - Compact & easy to scan */}
          {!isLoading && displayedResults.length > 0 && (
            <div
              className={`mt-5 ${
                viewDensity === 'large'
                  ? 'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4'
              }`}
            >
              {displayedResults.map((office, idx) => (
                <PostOfficeCard
                  key={`${office.Name}_${office.Pincode}_${idx}`}
                  office={office}
                  lang={lang}
                  isCompactView={viewDensity === 'compact'}
                  isBookmarked={bookmarks.some(
                    (b) => b.pincode === office.Pincode && b.officeName === office.Name
                  )}
                  onToggleBookmark={handleToggleBookmark}
                  onSelectPincode={(pin) => handlePincodeSearch(pin)}
                />
              ))}
            </div>
          )}
        </section>

        {/* State Directory Explorer */}
        <section className="max-w-7xl mx-auto pt-4">
          <DirectoryExplorer
            lang={lang}
            onSelectStatePin={(pin, stateName) => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              handlePincodeSearch(pin);
            }}
          />
        </section>
        </>
        )}

        {/* Postal Facts / Quick Information Cards */}
        <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-red-50 text-red-600 shrink-0">
              <MailCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">
                {lang === 'hi' ? '1,55,000+ डाकघर' : '1,55,000+ Post Offices'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {lang === 'hi'
                  ? 'भारत का डाक नेटवर्क दुनिया का सबसे बड़ा वितरण नेटवर्क है।'
                  : 'India Post operates the world’s largest postal network reaching every remote corner.'}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 shrink-0">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">
                {lang === 'hi' ? '9 डाक क्षेत्र (Postal Zones)' : '9 Postal Zones'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {lang === 'hi'
                  ? '8 क्षेत्रीय ज़ोन भारत के सभी राज्यों को तथा 9वां ज़ोन सेना डाक सेवा (APS) को कवर करता है।'
                  : '8 regional civilian zones plus 1 functional military zone for the Army Postal Service.'}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">
                {lang === 'hi' ? 'सटीक कूरियर डिलीवरी' : 'Accurate Courier Routing'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {lang === 'hi'
                  ? 'सही पिन कोड स्पीड पोस्ट, अमेज़न, फ्लिपकार्ट और कूरियर पार्सल को बिना देरी पहुंचाता है।'
                  : 'Correct 6-digit PIN ensures zero parcel returns & high-speed transit for eCommerce.'}
              </p>
            </div>
          </div>
        </section>

        {/* Google AdSense Display Slot */}
        <section className="max-w-4xl mx-auto">
          <AdBanner className="max-w-4xl mx-auto" />
        </section>

        {/* SEO & Postal Knowledge FAQ Section */}
        <section id="faq-section" className="max-w-4xl mx-auto">
          <PostalFaqSection
            lang={lang}
            onOpenGuideModal={() => setShowGuide(true)}
          />
        </section>
      </main>

      {/* Right Skyscraper / Side Ad Banner (Large screens) */}
      {/* Right Side Vertical Ad Banner (दायां वर्टिकल बैनर) */}
      <aside
        aria-label="Right Vertical Skyscraper Advertisement"
        className="hidden xl:flex flex-col items-center sticky top-20 w-44 lg:w-48 shrink-0 px-2 pt-4 text-center select-none"
      >
        <div className="w-full bg-white/95 p-2 rounded-2xl border-2 border-slate-200/90 shadow-md">
          <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1.5 tracking-wider">
            {lang === 'hi' ? 'विज्ञापन (दायां वर्टिकल)' : 'Ad (Right Vertical)'}
          </span>
          <AdBanner
            format="vertical"
            minHeight="600px"
            label=""
            className="my-0"
          />
        </div>
      </aside>
    </div>

    {/* Footer */}
    <footer className="mt-16 bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-red-600 text-white flex items-center justify-center font-black text-xs">
              📮
            </div>
            <span className="font-bold text-slate-800">
              {lang === 'hi' ? 'पिन कोड खोज - भारत डाक' : 'India PIN Code Search'}
            </span>
            <span>•</span>
            <span>{lang === 'hi' ? 'अखिल भारतीय डाक सूचकांक पोर्टल' : 'All-India Postal Index Directory'}</span>
          </div>

          <p className="text-center sm:text-right">
            {lang === 'hi'
              ? 'डेटा संदर्भ: भारतीय डाक विभाग (India Post)। सार्वजनिक उपयोग हेतु निःशुल्क।'
              : 'Postal data referenced from open India Post public directories. Free for public lookup.'}
          </p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <PostalGuideModal
        isOpen={showGuide}
        onClose={() => setShowGuide(false)}
        lang={lang}
      />

      <FavoritesDrawer
        isOpen={showBookmarks}
        onClose={() => setShowBookmarks(false)}
        bookmarks={bookmarks}
        onRemoveBookmark={(pin) =>
          setBookmarks((prev) => prev.filter((b) => b.pincode !== pin))
        }
        onClearAll={() => setBookmarks([])}
        lang={lang}
        onSelectPincode={(pin) => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          handlePincodeSearch(pin);
        }}
      />

      {/* Search History Drawer */}
      <SearchHistoryDrawer
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        history={recentSearches}
        onSelectHistory={(item) => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          if (item.type === 'pincode') {
            handlePincodeSearch(item.query);
          } else {
            handleOfficeSearch(item.query);
          }
        }}
        onRemoveItem={handleRemoveHistoryItem}
        onClearAll={() => setRecentSearches([])}
        lang={lang}
      />
    </div>
  );
}
