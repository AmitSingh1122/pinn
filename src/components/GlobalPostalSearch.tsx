import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Globe2,
  Search,
  Hash,
  Building,
  MapPin,
  Copy,
  Check,
  ExternalLink,
  Share2,
  AlertCircle,
  Sparkles,
  Layers,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import {
  WORLD_COUNTRIES,
  POPULAR_WORLD_COUNTRY_CODES,
  WorldCountry,
  getCountryByCode,
} from '../data/worldCountries';
import { StateOptionItem } from '../data/worldStatesFallback';
import {
  GlobalPostalPlace,
  searchGlobalByPostalCode,
  searchGlobalByPlace,
  fetchStatesByCountry,
  fetchCitiesByState,
  searchGlobalByStateCity,
} from '../services/globalPostalApi';
import { SearchableDropdown, SearchableOption } from './SearchableDropdown';

interface GlobalPostalSearchProps {
  lang: 'en' | 'hi';
  initialCountryCode?: string;
  onCountryChange?: (countryCode: string) => void;
  onSwitchToIndia?: () => void;
}

const NO_POSTAL_COUNTRY_CODES = new Set(['AE', 'QA', 'HK', 'GH', 'FJ']);

const GlobalPostalCard: React.FC<{
  place: GlobalPostalPlace;
  lang: 'en' | 'hi';
  postalLabel: string;
}> = ({ place, lang, postalLabel }) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedAddr, setCopiedAddr] = useState(false);

  const handleCopyCode = async () => {
    if (!place.postalCode) return;
    try {
      await navigator.clipboard.writeText(place.postalCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Ignore
    }
  };

  const handleCopyAddress = async () => {
    const line1 = place.placeName;
    const line2 = [place.city && place.city !== place.placeName ? place.city : '', place.state]
      .filter(Boolean)
      .join(', ');
    const full = `${line1}${line2 ? `\n${line2}` : ''}${place.postalCode ? ` - ${place.postalCode}` : ''}\n${place.country}`;
    try {
      await navigator.clipboard.writeText(full);
      setCopiedAddr(true);
      setTimeout(() => setCopiedAddr(false), 2000);
    } catch {
      // Ignore
    }
  };

  const mapUrl =
    place.latitude != null && place.longitude != null
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${place.latitude},${place.longitude}`
        )}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${place.placeName}, ${place.postalCode || ''}, ${place.state || ''}, ${place.country}`
        )}`;

  const handleShare = async () => {
    const text = `${place.flag} ${place.placeName}\n${postalLabel}: ${place.postalCode || 'N/A'}\n${[
      place.state,
      place.country,
    ]
      .filter(Boolean)
      .join(', ')}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${place.placeName} ${place.postalCode}`, text });
        return;
      } catch {
        // Fallback
      }
    }
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <article className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 hover:border-blue-400 shadow-xs hover:shadow-md transition-all duration-200 p-3 sm:p-3.5 flex flex-col justify-between group">
      <div>
        <div className="flex items-center justify-between gap-1.5 mb-2 flex-wrap">
          <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
            <span>{place.flag}</span>
            <span>{place.country}</span>
          </span>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">
            {place.source === 'zippopotam' ? 'Zippopotam' : 'OSM Live'}
          </span>
        </div>

        <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug truncate" title={place.placeName}>
          {place.placeName}
        </h3>

        {/* Compact Postal / ZIP Banner */}
        <div className="my-2.5 px-3 py-2 bg-gradient-to-r from-blue-50 via-indigo-50/40 to-slate-50 rounded-xl border border-blue-100 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block leading-none mb-0.5">
              {postalLabel}
            </span>
            <div className="text-xl sm:text-2xl font-black text-blue-700 tracking-wider leading-tight break-all">
              {place.postalCode || (lang === 'hi' ? 'उपलब्ध नहीं' : 'N/A')}
            </div>
          </div>

          {place.postalCode && (
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center px-2.5 py-1.5 text-[11px] sm:text-xs font-bold rounded-lg bg-white border border-blue-200 hover:border-blue-600 text-blue-700 hover:bg-blue-600 hover:text-white transition-all shrink-0"
            >
              {copiedCode ? (
                <>
                  <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  <span>{lang === 'hi' ? 'कॉपी!' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 mr-1" />
                  <span>{lang === 'hi' ? 'कॉपी' : 'Copy'}</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Compact Details Grid */}
        <div className="grid grid-cols-2 gap-1.5 text-slate-700">
          <div className="bg-slate-50/90 px-2.5 py-1.5 rounded-lg border border-slate-200/70">
            <span className="text-[10px] uppercase font-bold text-slate-400 block leading-tight">
              {lang === 'hi' ? 'राज्य / प्रांत' : 'State'}
            </span>
            <span className="font-semibold text-slate-900 text-xs block truncate" title={place.state || undefined}>
              {place.state || '—'}
            </span>
          </div>

          <div className="bg-slate-50/90 px-2.5 py-1.5 rounded-lg border border-slate-200/70">
            <span className="text-[10px] uppercase font-bold text-slate-400 block leading-tight">
              {lang === 'hi' ? 'देश कोड' : 'Code'}
            </span>
            <span className="font-semibold text-slate-900 text-xs block">
              {place.flag} {place.countryCode}
            </span>
          </div>

          {(place.city || place.district) && (
            <div className="col-span-2 bg-slate-50/90 px-2.5 py-1.5 rounded-lg border border-slate-200/70 flex items-center justify-between gap-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0">
                {lang === 'hi' ? 'शहर:' : 'City:'}
              </span>
              <span className="font-medium text-slate-800 text-xs truncate">
                {[place.city, place.district]
                  .filter((v, idx, arr) => v && arr.indexOf(v) === idx)
                  .join(' • ')}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors"
          >
            <MapPin className="w-3 h-3 mr-1 text-blue-600" />
            <span>{lang === 'hi' ? 'मैप' : 'Map'}</span>
            <ExternalLink className="w-2.5 h-2.5 ml-1 text-slate-400" />
          </a>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors"
          >
            {copiedAddr ? (
              <>
                <Check className="w-3 h-3 mr-1 text-emerald-600" />
                <span className="text-emerald-700 font-bold">
                  {lang === 'hi' ? 'कॉपी!' : 'Copied'}
                </span>
              </>
            ) : (
              <>
                <Building className="w-3 h-3 mr-1 text-slate-500" />
                <span>{lang === 'hi' ? 'पता कॉपी' : 'Address'}</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          title={lang === 'hi' ? 'शेयर करें' : 'Share'}
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
};

export const GlobalPostalSearch: React.FC<GlobalPostalSearchProps> = ({
  lang,
  initialCountryCode = 'US',
  onCountryChange,
  onSwitchToIndia,
}) => {
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(
    initialCountryCode && initialCountryCode !== 'IN' ? initialCountryCode : 'US'
  );
  const [searchMode, setSearchMode] = useState<'cascade' | 'postal' | 'place'>('cascade');
  const [postalInput, setPostalInput] = useState<string>('');
  const [placeInput, setPlaceInput] = useState<string>('');
  const [results, setResults] = useState<GlobalPostalPlace[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastQuery, setLastQuery] = useState<string>('');

  // Cascading Country -> State -> City state
  const [statesList, setStatesList] = useState<StateOptionItem[]>([]);
  const [isLoadingStates, setIsLoadingStates] = useState<boolean>(false);
  const [statesSource, setStatesSource] = useState<'api' | 'fallback' | 'cache'>('api');
  const [selectedStateName, setSelectedStateName] = useState<string>('');

  const [citiesList, setCitiesList] = useState<string[]>([]);
  const [isLoadingCities, setIsLoadingCities] = useState<boolean>(false);
  const [selectedCityName, setSelectedCityName] = useState<string>('');

  const searchReqIdRef = useRef(0);
  const autoSelectCityRef = useRef(false);

  // Sync if parent passes a new initial country (e.g. from auto-location outside India)
  useEffect(() => {
    if (initialCountryCode && initialCountryCode !== 'IN') {
      const exists = getCountryByCode(initialCountryCode);
      if (exists) {
        setSelectedCountryCode(exists.code);
      }
    }
  }, [initialCountryCode]);

  const selectedCountry: WorldCountry = useMemo(() => {
    return getCountryByCode(selectedCountryCode) || WORLD_COUNTRIES[1];
  }, [selectedCountryCode]);

  const selectedStateObj = useMemo(() => {
    return statesList.find((s) => s.name === selectedStateName);
  }, [statesList, selectedStateName]);

  const countryOptions: SearchableOption[] = useMemo(
    () =>
      WORLD_COUNTRIES.map((c) => ({
        value: c.code,
        label: `${c.flag} ${lang === 'hi' ? `${c.hindiName} (${c.name})` : c.name}`,
        sublabel: `${c.postalLabel} • ${c.region} • Ex: ${c.examplePostal}`,
        searchText: `${c.name} ${c.hindiName} ${c.code} ${c.region} ${c.exampleCity} ${c.postalLabel}`,
      })),
    [lang]
  );

  const stateOptions: SearchableOption[] = useMemo(
    () =>
      statesList.map((s) => ({
        value: s.name,
        label: s.name,
        sublabel: s.stateCode ? `${lang === 'hi' ? 'कोड' : 'Code'}: ${s.stateCode}` : undefined,
        searchText: `${s.name} ${s.stateCode || ''}`,
      })),
    [statesList, lang]
  );

  const cityOptions: SearchableOption[] = useMemo(
    () =>
      citiesList.map((city) => ({
        value: city,
        label: city,
        searchText: city,
      })),
    [citiesList]
  );

  const runPostalSearch = useCallback(async (country: WorldCountry, code: string) => {
    if (!code.trim()) return;
    const reqId = ++searchReqIdRef.current;
    setIsLoading(true);
    setErrorMsg(null);
    setLastQuery(code.trim());
    const res = await searchGlobalByPostalCode(country, code);
    if (reqId !== searchReqIdRef.current) return;
    setResults(res.places);
    setErrorMsg(res.places.length === 0 ? res.message || 'No results found.' : null);
    setIsLoading(false);
  }, []);

  const runPlaceSearch = useCallback(async (country: WorldCountry, place: string) => {
    if (!place.trim()) return;
    const reqId = ++searchReqIdRef.current;
    setIsLoading(true);
    setErrorMsg(null);
    setLastQuery(place.trim());
    const res = await searchGlobalByPlace(country, place);
    if (reqId !== searchReqIdRef.current) return;
    setResults(res.places);
    setErrorMsg(res.places.length === 0 ? res.message || 'No results found.' : null);
    setIsLoading(false);
  }, []);

  const runStateCitySearch = useCallback(
    async (country: WorldCountry, stateName: string, cityName: string, stateCode?: string) => {
      if (!stateName.trim() || !cityName.trim()) return;
      const reqId = ++searchReqIdRef.current;
      setIsLoading(true);
      setErrorMsg(null);
      setLastQuery(`${cityName.trim()}, ${stateName.trim()}`);
      const res = await searchGlobalByStateCity(country, stateName, cityName, stateCode);
      if (reqId !== searchReqIdRef.current) return;
      setResults(res.places);
      setErrorMsg(res.places.length === 0 ? res.message || 'No results found.' : null);
      setIsLoading(false);
    },
    []
  );

  // Load states whenever selected country changes
  useEffect(() => {
    let cancelled = false;

    setPostalInput(selectedCountry.examplePostal);
    setPlaceInput(selectedCountry.exampleCity);
    setStatesList([]);
    setSelectedStateName('');
    setCitiesList([]);
    setSelectedCityName('');
    setResults([]);
    setErrorMsg(null);
    setLastQuery('');
    autoSelectCityRef.current = true;

    setIsLoadingStates(true);
    fetchStatesByCountry(selectedCountry).then((res) => {
      if (cancelled) return;
      setStatesList(res.states);
      setStatesSource(res.source);
      setIsLoadingStates(false);

      if (res.states.length > 0) {
        // Prefer a state whose curated fallback cities include exampleCity, or common big state, else first
        const preferred =
          res.states.find((s) =>
            s.cities?.some(
              (c) => c.toLowerCase() === selectedCountry.exampleCity.toLowerCase()
            )
          ) || res.states[0];
        setSelectedStateName(preferred.name);
      } else {
        autoSelectCityRef.current = false;
        // No states available for this country: run fallback example search so user sees live results
        if (NO_POSTAL_COUNTRY_CODES.has(selectedCountry.code)) {
          runPlaceSearch(selectedCountry, selectedCountry.exampleCity);
        } else {
          runPostalSearch(selectedCountry, selectedCountry.examplePostal);
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selectedCountry, runPlaceSearch, runPostalSearch]);

  // Load cities whenever selected state changes
  useEffect(() => {
    if (!selectedStateName) {
      setCitiesList([]);
      setSelectedCityName('');
      return;
    }

    let cancelled = false;
    setIsLoadingCities(true);
    setCitiesList([]);
    setSelectedCityName('');

    fetchCitiesByState(selectedCountry, selectedStateName).then((res) => {
      if (cancelled) return;
      setCitiesList(res.cities);
      setIsLoadingCities(false);

      if (autoSelectCityRef.current && res.cities.length > 0) {
        autoSelectCityRef.current = false;
        const preferredCity =
          res.cities.find(
            (c) => c.toLowerCase() === selectedCountry.exampleCity.toLowerCase()
          ) || res.cities[0];
        setSelectedCityName(preferredCity);
        const stateMeta = statesList.find((s) => s.name === selectedStateName);
        runStateCitySearch(
          selectedCountry,
          selectedStateName,
          preferredCity,
          stateMeta?.stateCode
        );
      } else {
        autoSelectCityRef.current = false;
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selectedCountry, selectedStateName, statesList, runStateCitySearch]);

  const handleCountryChange = (newCode: string) => {
    if (newCode === 'IN' && onSwitchToIndia) {
      onSwitchToIndia();
      return;
    }
    setSelectedCountryCode(newCode);
    onCountryChange?.(newCode);
  };

  const handleStateChange = (newState: string) => {
    autoSelectCityRef.current = false;
    setSelectedStateName(newState);
    setSelectedCityName('');
    setErrorMsg(null);
  };

  const handleCityChange = (newCity: string) => {
    setSelectedCityName(newCity);
    if (newCity) {
      runStateCitySearch(
        selectedCountry,
        selectedStateName,
        newCity,
        selectedStateObj?.stateCode
      );
    }
  };

  const handleCascadeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStateName && selectedCityName) {
      runStateCitySearch(
        selectedCountry,
        selectedStateName,
        selectedCityName,
        selectedStateObj?.stateCode
      );
    } else if (selectedStateName) {
      runPlaceSearch(selectedCountry, selectedStateName);
    }
  };

  const handleCascadeReset = () => {
    autoSelectCityRef.current = false;
    setSelectedStateName('');
    setSelectedCityName('');
    setCitiesList([]);
    setResults([]);
    setErrorMsg(null);
    setLastQuery('');
  };

  const handlePostalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runPostalSearch(selectedCountry, postalInput);
  };

  const handlePlaceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runPlaceSearch(selectedCountry, placeInput);
  };

  return (
    <div className="space-y-6">
      {/* Main Worldwide Search Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7 relative">
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-2xl" />
        </div>

        <div className="relative space-y-5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 mb-1">
                <Globe2 className="w-3.5 h-3.5 text-blue-600" />
                <span>
                  {lang === 'hi'
                    ? 'वर्ल्डवाइड पोस्टल / ज़िप कोड खोज'
                    : 'Worldwide Postal / ZIP Code Search'}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                {lang === 'hi'
                  ? `भारत की तरह देश ➔ राज्य ➔ शहर चुनकर ${selectedCountry.postalLabelHi} खोजें`
                  : `Search ${selectedCountry.postalLabel}s by State & City Worldwide`}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'hi'
                  ? `${WORLD_COUNTRIES.length}+ देशों के लिए राज्य और शहर के टाइप-टू-सर्च ड्रॉपडाउन, पोस्टल कोड और क्षेत्र खोज।`
                  : `Covers ${WORLD_COUNTRIES.length}+ countries with India-style State → City dropdowns, postal code, and city lookup.`}
              </p>
            </div>
          </div>

          {/* Country Selector + Mode Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-5 space-y-1.5">
              <label
                htmlFor="world-country-select"
                className="block text-xs font-bold uppercase tracking-wide text-slate-700"
              >
                {lang === 'hi'
                  ? '1. देश चुनें (टाइप करके खोजें)'
                  : '1. Select Country (Type to search)'}
              </label>
              <SearchableDropdown
                id="world-country-select"
                value={selectedCountryCode}
                options={countryOptions}
                placeholder={lang === 'hi' ? 'देश चुनें...' : 'Choose a country...'}
                searchPlaceholder={
                  lang === 'hi'
                    ? 'देश का नाम टाइप करें (उदा. USA, Japan)...'
                    : 'Type country name (e.g. USA, Japan, UK)...'
                }
                emptyText={lang === 'hi' ? 'कोई देश नहीं मिला' : 'No country found'}
                onChange={handleCountryChange}
              />
            </div>

            {/* 3-Tab Search Mode Toggle */}
            <div className="lg:col-span-7 grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-2xl">
              <button
                id="world-mode-cascade-btn"
                type="button"
                onClick={() => setSearchMode('cascade')}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-sm font-bold transition-all ${
                  searchMode === 'cascade'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">
                  {lang === 'hi' ? 'राज्य ➔ शहर' : 'State → City'}
                </span>
              </button>

              <button
                id="world-mode-postal-btn"
                type="button"
                onClick={() => setSearchMode('postal')}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-sm font-bold transition-all ${
                  searchMode === 'postal'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Hash className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">
                  {lang === 'hi'
                    ? selectedCountry.postalLabelHi
                    : selectedCountry.postalLabel}
                </span>
              </button>

              <button
                id="world-mode-place-btn"
                type="button"
                onClick={() => setSearchMode('place')}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-sm font-bold transition-all ${
                  searchMode === 'place'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">
                  {lang === 'hi' ? 'शहर / क्षेत्र' : 'City / Area'}
                </span>
              </button>
            </div>
          </div>

          {/* Active Search Form */}
          {searchMode === 'cascade' ? (
            <form onSubmit={handleCascadeSubmit} className="space-y-4">
              {!isLoadingStates && statesList.length === 0 ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-amber-900">
                      <p className="font-bold">
                        {lang === 'hi'
                          ? `${selectedCountry.hindiName} के लिए राज्य/प्रांत सूची उपलब्ध नहीं है`
                          : `State/province directory is unavailable for ${selectedCountry.name}`}
                      </p>
                      <p className="text-amber-800/80 mt-0.5">
                        {lang === 'hi'
                          ? 'आप सीधे शहर / क्षेत्र का नाम टाइप करके पोस्टल कोड खोज सकते हैं।'
                          : 'You can search directly by typing a city, area, or postal code.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSearchMode('place')}
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
                  >
                    {lang === 'hi' ? 'शहर / क्षेत्र से खोजें' : 'Use City / Area'}
                  </button>
                </div>
              ) : (
                <>
                  {/* Step 2: State/Province & Step 3: City/Town */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="world-state-select"
                          className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                        >
                          {lang === 'hi'
                            ? '2. राज्य / प्रांत चुनें'
                            : '2. State / Province / Region'}
                        </label>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {isLoadingStates
                            ? lang === 'hi'
                              ? 'लोड हो रहा है...'
                              : 'Loading states...'
                            : `${statesList.length} ${lang === 'hi' ? 'राज्य' : 'states'}${
                                statesSource === 'fallback'
                                  ? lang === 'hi'
                                    ? ' (प्रमुख)'
                                    : ' (popular)'
                                  : ''
                              }`}
                        </span>
                      </div>
                      <SearchableDropdown
                        id="world-state-select"
                        value={selectedStateName}
                        options={stateOptions}
                        disabled={isLoadingStates || statesList.length === 0}
                        placeholder={
                          isLoadingStates
                            ? lang === 'hi'
                              ? 'राज्य लोड हो रहे हैं...'
                              : 'Loading states...'
                            : lang === 'hi'
                              ? 'राज्य / प्रांत चुनें...'
                              : 'Select state / province...'
                        }
                        searchPlaceholder={
                          lang === 'hi'
                            ? 'राज्य का नाम टाइप करें...'
                            : 'Type state / province name...'
                        }
                        emptyText={lang === 'hi' ? 'कोई राज्य नहीं मिला' : 'No state found'}
                        onChange={handleStateChange}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="world-city-select"
                          className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                        >
                          {lang === 'hi' ? '3. शहर चुनें' : '3. City / Town'}
                        </label>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {!selectedStateName
                            ? lang === 'hi'
                              ? 'पहले राज्य चुनें'
                              : 'Pick state first'
                            : isLoadingCities
                              ? lang === 'hi'
                                ? 'लोड हो रहा है...'
                                : 'Loading cities...'
                              : `${citiesList.length} ${lang === 'hi' ? 'शहर' : 'cities'}`}
                        </span>
                      </div>
                      <SearchableDropdown
                        id="world-city-select"
                        value={selectedCityName}
                        options={cityOptions}
                        disabled={!selectedStateName || isLoadingCities || citiesList.length === 0}
                        placeholder={
                          !selectedStateName
                            ? lang === 'hi'
                              ? 'पहले राज्य चुनें...'
                              : 'Select a state first...'
                            : isLoadingCities
                              ? lang === 'hi'
                                ? 'शहर लोड हो रहे हैं...'
                                : 'Loading cities...'
                              : citiesList.length === 0
                                ? lang === 'hi'
                                  ? 'शहर सूची उपलब्ध नहीं'
                                  : 'No cities listed'
                                : lang === 'hi'
                                  ? 'शहर चुनें...'
                                  : 'Select city / town...'
                        }
                        searchPlaceholder={
                          lang === 'hi'
                            ? 'शहर का नाम टाइप करें...'
                            : 'Type city name...'
                        }
                        emptyText={lang === 'hi' ? 'कोई शहर नहीं मिला' : 'No city found'}
                        onChange={handleCityChange}
                      />
                    </div>
                  </div>

                  {/* Breadcrumb + Action Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    <div className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 min-w-0">
                      <span className="text-slate-900 font-bold whitespace-nowrap">
                        {selectedCountry.flag}{' '}
                        {lang === 'hi'
                          ? selectedCountry.hindiName.split(' (')[0]
                          : selectedCountry.name}
                      </span>
                      {selectedStateName && (
                        <>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="text-blue-700 font-bold truncate max-w-[160px] sm:max-w-[220px]">
                            {selectedStateName}
                          </span>
                        </>
                      )}
                      {selectedCityName && (
                        <>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="text-indigo-700 font-bold truncate max-w-[160px] sm:max-w-[220px]">
                            {selectedCityName}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {(selectedStateName || selectedCityName) && (
                        <button
                          type="button"
                          onClick={handleCascadeReset}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-colors"
                          title={lang === 'hi' ? 'रीसेट करें' : 'Reset selection'}
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
                        </button>
                      )}
                      <button
                        id="world-cascade-search-btn"
                        type="submit"
                        disabled={!selectedStateName || isLoading || isLoadingCities}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs sm:text-sm font-bold transition-all shadow-md"
                      >
                        {isLoading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Search className="w-4 h-4" />
                        )}
                        <span>
                          {lang === 'hi' ? 'पोस्टल कोड देखें' : 'Show Postal Codes'}
                        </span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </form>
          ) : searchMode === 'postal' ? (
            <form onSubmit={handlePostalSubmit} className="space-y-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Hash className="w-5 h-5 text-blue-600" />
                </div>
                <input
                  id="global-postal-input"
                  type="text"
                  value={postalInput}
                  onChange={(e) => setPostalInput(e.target.value)}
                  placeholder={`${selectedCountry.flag} ${selectedCountry.name} — ${selectedCountry.formatHint}`}
                  className="w-full pl-12 pr-28 sm:pr-32 py-3.5 sm:py-4 bg-slate-50 focus:bg-white border-2 border-slate-200 focus:border-blue-600 rounded-2xl text-base sm:text-xl font-bold tracking-wide text-slate-900 placeholder:text-slate-400 placeholder:text-sm placeholder:font-normal focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                />
                <button
                  id="global-postal-search-btn"
                  type="submit"
                  disabled={!postalInput.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-4 sm:px-6 py-2 sm:py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center gap-1.5"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                  <span>{lang === 'hi' ? 'खोजें' : 'Search'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-500">
                {lang === 'hi' ? 'प्रारूप (Format):' : 'Format:'}{' '}
                <strong className="text-slate-700">{selectedCountry.formatHint}</strong>
              </p>
            </form>
          ) : (
            <form onSubmit={handlePlaceSubmit} className="space-y-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Building className="w-5 h-5 text-blue-600" />
                </div>
                <input
                  id="global-place-input"
                  type="text"
                  value={placeInput}
                  onChange={(e) => setPlaceInput(e.target.value)}
                  placeholder={`${selectedCountry.flag} ${
                    lang === 'hi'
                      ? `${selectedCountry.hindiName} का शहर या क्षेत्र लिखें (उदा. ${selectedCountry.exampleCity})`
                      : `Enter city, suburb, or landmark in ${selectedCountry.name} (e.g. ${selectedCountry.exampleCity})`
                  }`}
                  className="w-full pl-12 pr-28 sm:pr-32 py-3.5 sm:py-4 bg-slate-50 focus:bg-white border-2 border-slate-200 focus:border-blue-600 rounded-2xl text-base sm:text-lg font-semibold text-slate-900 placeholder:text-slate-400 placeholder:text-sm placeholder:font-normal focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                />
                <button
                  id="global-place-search-btn"
                  type="submit"
                  disabled={!placeInput.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-4 sm:px-6 py-2 sm:py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center gap-1.5"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                  <span>{lang === 'hi' ? 'खोजें' : 'Search'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-500">
                {lang === 'hi'
                  ? `उदाहरण: "${selectedCountry.exampleCity}" या किसी भी इलाके का नाम लिखें।`
                  : `Example: type "${selectedCountry.exampleCity}" or any district/area name in ${selectedCountry.name}.`}
              </p>
            </form>
          )}

          {/* Quick Popular Country Chips */}
          <div className="pt-3 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-600 inline-flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {lang === 'hi' ? 'लोकप्रिय देश (एक क्लिक में चुनें)' : 'Popular Countries'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_WORLD_COUNTRY_CODES.map((code) => {
                const c = getCountryByCode(code);
                if (!c) return null;
                const active = c.code === selectedCountry.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => handleCountryChange(c.code)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                        : 'bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span>{c.flag}</span>
                    <span>{lang === 'hi' ? c.hindiName.split(' (')[0] : c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-slate-200">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {selectedCountry.flag}{' '}
              {lang === 'hi' ? selectedCountry.hindiName : selectedCountry.name}
            </h3>
            <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
              {results.length} {lang === 'hi' ? 'परिणाम मिले' : 'Locations Found'}
            </span>
          </div>
          {lastQuery && (
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'hi' ? 'सर्च:' : 'Query:'}{' '}
              <strong className="text-slate-900">{lastQuery}</strong> •{' '}
              {lang === 'hi' ? selectedCountry.postalLabelHi : selectedCountry.postalLabel}
            </p>
          )}
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="py-16 text-center">
          <div className="inline-block p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="font-bold text-slate-800 text-sm">
              {lang === 'hi'
                ? `${selectedCountry.hindiName} के पोस्टल कोड खोजे जा रहे हैं...`
                : `Searching postal codes in ${selectedCountry.name}...`}
            </p>
          </div>
        </div>
      )}

      {/* Error / Empty */}
      {!isLoading && errorMsg && results.length === 0 && (
        <div className="bg-white rounded-3xl border border-blue-200 p-8 text-center max-w-2xl mx-auto shadow-xs">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-slate-900 text-base mb-1">
            {lang === 'hi' ? 'कोई परिणाम नहीं मिला' : 'No Results Found'}
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-5">{errorMsg}</p>
          <button
            type="button"
            onClick={() => {
              setSearchMode('place');
              setPlaceInput(selectedCountry.exampleCity);
              runPlaceSearch(selectedCountry, selectedCountry.exampleCity);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors"
          >
            {lang === 'hi'
              ? `${selectedCountry.exampleCity} से खोजें`
              : `Try searching "${selectedCountry.exampleCity}"`}
          </button>
        </div>
      )}

      {/* Results Grid (Compact cards) */}
      {!isLoading && results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {results.map((place, idx) => (
            <GlobalPostalCard
              key={`${place.countryCode}-${place.postalCode}-${place.placeName}-${idx}`}
              place={place}
              lang={lang}
              postalLabel={
                lang === 'hi' ? selectedCountry.postalLabelHi : selectedCountry.postalLabel
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};
