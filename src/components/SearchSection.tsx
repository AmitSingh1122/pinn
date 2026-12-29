import React, { useState, useEffect } from 'react';
import {
  Search,
  Hash,
  MapPin,
  Building,
  RotateCcw,
  Sparkles,
  Filter,
  Check,
  Layers,
  History,
  LocateFixed,
} from 'lucide-react';
import { POPULAR_SEARCH_PRESETS } from '../data/curatedPincodes';
import { STATES_AND_PREFIXES } from '../data/postalZones';
import { SearchHistoryItem, PostOffice } from '../types';
import { CascadingSearch } from './CascadingSearch';
import { SearchableDropdown } from './SearchableDropdown';

interface SearchSectionProps {
  lang: 'en' | 'hi';
  onSearchPincode: (pin: string) => void;
  onSearchOffice: (name: string) => void;
  onSelectState: (state: string, pin: string) => void;
  onSelectOfficeItem?: (office: PostOffice) => void;
  onSelectMultipleOffices?: (offices: PostOffice[], queryTitle: string) => void;
  onDetectLocation?: () => void;
  isDetectingLocation?: boolean;
  recentSearches: SearchHistoryItem[];
  onSelectRecent: (item: SearchHistoryItem) => void;
  onClearRecent: () => void;
  onOpenHistory?: () => void;
  isLoading: boolean;
  activeFilter: 'all' | 'delivery' | 'nondelivery';
  onChangeFilter: (f: 'all' | 'delivery' | 'nondelivery') => void;
  externalQuery?: string;
}

export const SearchSection: React.FC<SearchSectionProps> = ({
  lang,
  onSearchPincode,
  onSearchOffice,
  onSelectState,
  onSelectOfficeItem,
  onSelectMultipleOffices,
  onDetectLocation,
  isDetectingLocation = false,
  recentSearches,
  onSelectRecent,
  onClearRecent,
  onOpenHistory,
  isLoading,
  activeFilter,
  onChangeFilter,
  externalQuery,
}) => {
  const [activeTab, setActiveTab] = useState<'dropdown' | 'pincode' | 'office' | 'state'>('dropdown');
  const [pinInput, setPinInput] = useState('');
  const [officeInput, setOfficeInput] = useState('');
  const [selectedState, setSelectedState] = useState('');

  // Sync external query if passed
  useEffect(() => {
    if (externalQuery) {
      if (/^\d{6}$/.test(externalQuery)) {
        setPinInput(externalQuery);
      } else {
        setOfficeInput(externalQuery);
      }
    }
  }, [externalQuery]);

  // Handle PIN input change (max 6 digits, auto trigger on 6)
  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPinInput(val);
    if (val.length === 6) {
      onSearchPincode(val);
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.length === 6) {
      onSearchPincode(pinInput);
    }
  };

  const handleOfficeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (officeInput.trim()) {
      onSearchOffice(officeInput.trim());
    }
  };

  const handleStateSelect = (stateName: string) => {
    setSelectedState(stateName);
    const item = STATES_AND_PREFIXES.find((s) => s.state === stateName);
    if (item) {
      onSelectState(item.state, item.defaultPin);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7 relative">
      {/* Decorative subtle background accents (clipped separately so dropdowns can overflow cleanly) */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-red-500/5 rounded-full blur-2xl" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl" />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-6 gap-2 sm:gap-4 overflow-x-auto pb-1 no-scrollbar">
        <button
          id="tab-dropdown"
          type="button"
          onClick={() => setActiveTab('dropdown')}
          className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'dropdown'
              ? 'border-red-600 text-red-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Layers className="w-4 h-4 text-red-600" />
          <span>
            {lang === 'hi'
              ? 'क्रमिक ड्रॉपडाउन (राज्य > ज़िला > तालुका > डाकघर)'
              : 'Dropdown Search (State > District > Taluka)'}
          </span>
          <span className="px-1.5 py-0.2 rounded text-[10px] font-extrabold bg-red-100 text-red-700">
            {lang === 'hi' ? 'मुख्य' : 'Featured'}
          </span>
        </button>

        <button
          id="tab-pincode"
          type="button"
          onClick={() => setActiveTab('pincode')}
          className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'pincode'
              ? 'border-red-600 text-red-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Hash className="w-4 h-4" />
          <span>{lang === 'hi' ? 'पिन कोड द्वारा' : 'By PIN Code'}</span>
        </button>

        <button
          id="tab-office"
          type="button"
          onClick={() => setActiveTab('office')}
          className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'office'
              ? 'border-red-600 text-red-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>{lang === 'hi' ? 'नाम / जगह द्वारा' : 'By Name / Area'}</span>
        </button>

        <button
          id="tab-state"
          type="button"
          onClick={() => setActiveTab('state')}
          className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'state'
              ? 'border-red-600 text-red-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>{lang === 'hi' ? 'राज्यवार सूची' : 'State Directory'}</span>
        </button>
      </div>

      {/* Tab 0: Cascading Dropdowns (State -> District -> Taluka -> Post Office) */}
      {activeTab === 'dropdown' && (
        <CascadingSearch
          lang={lang}
          variant="plain"
          isLoadingExternal={isLoading}
          onSelectOffice={(office) => {
            if (onSelectOfficeItem) {
              onSelectOfficeItem(office);
            } else {
              onSearchPincode(office.Pincode);
            }
          }}
          onSelectMultipleOffices={(offices, queryTitle) => {
            if (onSelectMultipleOffices) {
              onSelectMultipleOffices(offices, queryTitle);
            } else if (offices.length > 0) {
              onSearchPincode(offices[0].Pincode);
            }
          }}
        />
      )}

      {/* Tab 1: PIN Code Form */}
      {activeTab === 'pincode' && (
        <form onSubmit={handlePinSubmit} className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none text-slate-400">
              <Hash className="w-5 h-5 text-red-600" />
            </div>
            <input
              id="pincode-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              value={pinInput}
              onChange={handlePinChange}
              placeholder={
                lang === 'hi'
                  ? 'उदा. 110001 या 400050 दर्ज करें (6 अंक)'
                  : 'Enter 6-digit PIN code (e.g. 110001, 560034)'
              }
              className="w-full pl-12 sm:pl-14 pr-32 py-3.5 sm:py-4 bg-slate-50 hover:bg-slate-50/80 focus:bg-white border-2 border-slate-200 focus:border-red-600 rounded-2xl text-lg sm:text-xl font-bold tracking-widest text-slate-900 placeholder:text-slate-400 placeholder:text-sm placeholder:font-normal placeholder:tracking-normal focus:outline-none focus:ring-4 focus:ring-red-100 transition-all shadow-inner"
              autoFocus
            />

            <div className="absolute inset-y-0 right-2 sm:right-2.5 flex items-center gap-2">
              {pinInput.length > 0 && (
                <span className="text-xs font-bold px-2 py-1 rounded bg-slate-200 text-slate-700 hidden sm:inline-block">
                  {pinInput.length}/6
                </span>
              )}
              <button
                id="pincode-search-btn"
                type="submit"
                disabled={pinInput.length !== 6 || isLoading}
                className="px-4 sm:px-6 py-2 sm:py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:hover:bg-red-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-red-200 flex items-center gap-1.5"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                <span>{lang === 'hi' ? 'खोजें' : 'Search'}</span>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="text-xs text-slate-500">
              {lang === 'hi'
                ? '💡 संकेत: पूरे 6 अंक टाइप करते ही तुरंत विवरण अपने-आप लोड हो जाएगा।'
                : '💡 Tip: Details load instantly when all 6 digits are typed.'}
            </p>
            {onDetectLocation && (
              <button
                type="button"
                onClick={onDetectLocation}
                disabled={isDetectingLocation}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition-colors disabled:opacity-60"
              >
                <LocateFixed className={`w-3.5 h-3.5 text-emerald-600 ${isDetectingLocation ? 'animate-spin' : ''}`} />
                <span>
                  {isDetectingLocation
                    ? lang === 'hi'
                      ? 'लोकेशन खोज रहे हैं...'
                      : 'Detecting...'
                    : lang === 'hi'
                    ? 'मेरी लोकेशन का पिन कोड'
                    : 'Use My Location'}
                </span>
              </button>
            )}
          </div>
        </form>
      )}

      {/* Tab 2: Post Office / Area Form */}
      {activeTab === 'office' && (
        <form onSubmit={handleOfficeSubmit} className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none text-slate-400">
              <Building className="w-5 h-5 text-red-600" />
            </div>
            <input
              id="office-input"
              type="text"
              value={officeInput}
              onChange={(e) => setOfficeInput(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'उदा. Connaught Place, Andheri, Koramangala, Lucknow...'
                  : 'Enter locality, post office name or city (e.g. Bandra, Hazratganj)'
              }
              className="w-full pl-12 sm:pl-14 pr-28 sm:pr-32 py-3.5 sm:py-4 bg-slate-50 hover:bg-slate-50/80 focus:bg-white border-2 border-slate-200 focus:border-red-600 rounded-2xl text-base sm:text-lg font-medium text-slate-900 placeholder:text-slate-400 placeholder:text-sm placeholder:font-normal focus:outline-none focus:ring-4 focus:ring-red-100 transition-all shadow-inner"
            />
            <div className="absolute inset-y-0 right-2 sm:right-2.5 flex items-center">
              <button
                id="office-search-btn"
                type="submit"
                disabled={!officeInput.trim() || isLoading}
                className="px-4 sm:px-6 py-2 sm:py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:hover:bg-red-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-red-200 flex items-center gap-1.5"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                <span>{lang === 'hi' ? 'खोजें' : 'Search'}</span>
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            {lang === 'hi'
              ? 'क्षेत्र, तहसील या डाकघर का नाम लिखकर खोजें।'
              : 'Search any branch, colony, sub-post office, or district name.'}
          </p>
        </form>
      )}

      {/* Tab 3: State Directory Form */}
      {activeTab === 'state' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                {lang === 'hi' ? 'राज्य / केंद्र शासित प्रदेश चुनें' : 'Select State / Union Territory'}
              </label>
              <SearchableDropdown
                id="state-select"
                value={selectedState}
                options={STATES_AND_PREFIXES.map((item) => ({
                  value: item.state,
                  label: `${item.state} (${item.prefixRange})`,
                  sublabel: item.capital,
                  searchText: `${item.state} ${item.prefixRange} ${item.capital}`,
                }))}
                placeholder={lang === 'hi' ? '-- राज्य चुनें --' : '-- Choose a State --'}
                searchPlaceholder={lang === 'hi' ? 'राज्य या राजधानी टाइप करें...' : 'Type state or capital...'}
                emptyText={lang === 'hi' ? 'कोई राज्य नहीं मिला' : 'No state found'}
                onChange={handleStateSelect}
              />
            </div>

            {selectedState && (
              <div className="bg-red-50/60 border border-red-100 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-xs text-slate-500 font-medium">
                  {lang === 'hi' ? 'पिन कोड रेंज:' : 'Postal Code Range:'}
                </span>
                <span className="text-sm font-bold text-red-700">
                  {STATES_AND_PREFIXES.find((s) => s.state === selectedState)?.prefixRange}
                </span>
                <span className="text-xs text-slate-600 mt-1">
                  {lang === 'hi' ? 'राजधानी / मुख्य केंद्र:' : 'Capital / Hub:'}{' '}
                  <strong>{STATES_AND_PREFIXES.find((s) => s.state === selectedState)?.capital}</strong>
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Popular Presets Quick Chips */}
      <div className="mt-5 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {lang === 'hi' ? 'लोकप्रिय डाकघर एवं पिन कोड' : 'Popular Postal Hubs'}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {POPULAR_SEARCH_PRESETS.map((preset) => (
            <button
              key={preset.query}
              type="button"
              onClick={() => {
                setActiveTab('pincode');
                setPinInput(preset.query);
                onSearchPincode(preset.query);
              }}
              className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-red-50 hover:text-red-700 border border-slate-200 hover:border-red-200 transition-colors text-slate-700"
            >
              <span>{preset.label}</span>
              <span className="ml-1 text-[11px] font-bold text-slate-500">
                ({preset.query})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
              <History className="w-3.5 h-3.5 text-blue-600" />
              {lang === 'hi' ? 'हाल की खोजें:' : 'Recent:'}
            </span>
            {recentSearches.slice(0, 5).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectRecent(item)}
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-red-50 hover:text-red-700 border border-slate-200/80 text-slate-700 font-medium transition-colors flex items-center gap-1"
              >
                {item.type === 'pincode' ? (
                  <Hash className="w-3 h-3 text-red-500" />
                ) : (
                  <Building className="w-3 h-3 text-blue-500" />
                )}
                <span>{item.query}</span>
              </button>
            ))}

            {onOpenHistory && recentSearches.length > 0 && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="text-xs px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold transition-colors flex items-center gap-1"
              >
                <span>{lang === 'hi' ? 'सभी इतिहास देखें' : 'View All'}</span>
                <span className="text-[10px] bg-blue-200/80 px-1.5 py-0.2 rounded-full">
                  {recentSearches.length}
                </span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClearRecent}
            className="text-xs text-slate-400 hover:text-red-600 flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{lang === 'hi' ? 'इतिहास मिटाएं' : 'Clear'}</span>
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2 text-xs">
        <span className="font-semibold text-slate-500 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          {lang === 'hi' ? 'फ़िल्टर:' : 'Filter:'}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangeFilter('all')}
            className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
              activeFilter === 'all'
                ? 'bg-slate-800 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {lang === 'hi' ? 'सभी डाकघर' : 'All Offices'}
          </button>
          <button
            type="button"
            onClick={() => onChangeFilter('delivery')}
            className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
              activeFilter === 'delivery'
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            {lang === 'hi' ? 'केवल वितरण (Delivery)' : 'Delivery Only'}
          </button>
          <button
            type="button"
            onClick={() => onChangeFilter('nondelivery')}
            className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
              activeFilter === 'nondelivery'
                ? 'bg-amber-700 text-white'
                : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            {lang === 'hi' ? 'गैर-वितरण (Non-Delivery)' : 'Non-Delivery'}
          </button>
        </div>
      </div>
    </div>
  );
};
