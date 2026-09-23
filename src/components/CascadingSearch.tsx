import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin,
  Building,
  Navigation,
  MailCheck,
  ChevronRight,
  RotateCcw,
  Search,
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { INDIA_STATES_DISTRICTS } from '../data/indiaDistricts';
import { fetchOfficesByDistrict } from '../services/postalApi';
import { PostOffice } from '../types';

interface CascadingSearchProps {
  lang: 'en' | 'hi';
  onSelectOffice: (office: PostOffice) => void;
  onSelectMultipleOffices: (offices: PostOffice[], queryTitle: string) => void;
  isLoadingExternal?: boolean;
  variant?: 'card' | 'plain';
}

export const CascadingSearch: React.FC<CascadingSearchProps> = ({
  lang,
  onSelectOffice,
  onSelectMultipleOffices,
  isLoadingExternal = false,
  variant = 'plain',
}) => {
  const [selectedState, setSelectedState] = useState<string>('Maharashtra');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Pune');
  const [selectedTaluka, setSelectedTaluka] = useState<string>('');
  const [selectedOfficeName, setSelectedOfficeName] = useState<string>('');

  // Loaded offices for the selected district
  const [districtOffices, setDistrictOffices] = useState<PostOffice[]>([]);
  const [isLoadingOffices, setIsLoadingOffices] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Get current state object
  const currentStateObj = useMemo(() => {
    return INDIA_STATES_DISTRICTS.find((s) => s.state === selectedState);
  }, [selectedState]);

  // List of districts for selected state
  const availableDistricts = useMemo(() => {
    return currentStateObj ? currentStateObj.districts : [];
  }, [currentStateObj]);

  // Load district offices whenever selectedDistrict changes
  useEffect(() => {
    if (!selectedDistrict) {
      setDistrictOffices([]);
      setSelectedTaluka('');
      setSelectedOfficeName('');
      return;
    }

    let isMounted = true;
    setIsLoadingOffices(true);
    setErrorMsg(null);

    fetchOfficesByDistrict(selectedDistrict, selectedState).then((res) => {
      if (!isMounted) return;
      setIsLoadingOffices(false);

      if (res.data && res.data.length > 0) {
        setDistrictOffices(res.data);

        // Auto-select first taluka if available
        const talukas = Array.from(
          new Set(
            res.data
              .map((o) => o.Block || o.Division || '')
              .filter((b) => b && b.trim() !== '' && b.toUpperCase() !== 'NA')
          )
        ).sort();

        if (talukas.length > 0) {
          // If state has defaultTaluka and it matches, use it
          if (currentStateObj?.defaultTaluka && talukas.includes(currentStateObj.defaultTaluka)) {
            setSelectedTaluka(currentStateObj.defaultTaluka);
          } else {
            setSelectedTaluka('ALL');
          }
        } else {
          setSelectedTaluka('ALL');
        }
      } else {
        setDistrictOffices([]);
        setSelectedTaluka('');
        setSelectedOfficeName('');
        setErrorMsg(res.message || 'No post offices found for this district.');
      }
    });

    return () => {
      isMounted = false;
    };
  }, [selectedDistrict, selectedState, currentStateObj]);

  // Extract unique Talukas / Blocks for selected district
  const availableTalukas = useMemo(() => {
    if (!districtOffices.length) return [];
    const set = new Set<string>();
    districtOffices.forEach((po) => {
      const block = po.Block?.trim();
      const div = po.Division?.trim();
      if (block && block.toUpperCase() !== 'NA') {
        set.add(block);
      } else if (div && div.toUpperCase() !== 'NA') {
        set.add(div);
      }
    });
    return Array.from(set).sort();
  }, [districtOffices]);

  // Filtered offices based on chosen Taluka
  const officesInTaluka = useMemo(() => {
    if (!districtOffices.length) return [];
    if (!selectedTaluka || selectedTaluka === 'ALL') {
      return districtOffices;
    }
    return districtOffices.filter((po) => {
      const block = (po.Block || '').toLowerCase();
      const div = (po.Division || '').toLowerCase();
      const target = selectedTaluka.toLowerCase();
      return block === target || div === target;
    });
  }, [districtOffices, selectedTaluka]);

  // Quick reset
  const handleReset = () => {
    setSelectedState('Maharashtra');
    setSelectedDistrict('Pune');
    setSelectedTaluka('ALL');
    setSelectedOfficeName('');
  };

  // State change handler
  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newState = e.target.value;
    setSelectedState(newState);
    const found = INDIA_STATES_DISTRICTS.find((s) => s.state === newState);
    if (found && found.districts.length > 0) {
      setSelectedDistrict(found.districts[0]);
    } else {
      setSelectedDistrict('');
    }
    setSelectedTaluka('');
    setSelectedOfficeName('');
  };

  // District change handler
  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDistrict(e.target.value);
    setSelectedTaluka('');
    setSelectedOfficeName('');
  };

  // Taluka change handler
  const handleTalukaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTaluka(e.target.value);
    setSelectedOfficeName('');
  };

  // Office change handler
  const handleOfficeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedOfficeName(val);
    if (val && val !== 'ALL') {
      const found = officesInTaluka.find((o) => o.Name === val);
      if (found) {
        onSelectOffice(found);
      }
    }
  };

  // Submit / Show Results
  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (selectedOfficeName && selectedOfficeName !== 'ALL') {
      const match = officesInTaluka.find((o) => o.Name === selectedOfficeName);
      if (match) {
        onSelectOffice(match);
        return;
      }
    }

    if (officesInTaluka.length > 0) {
      const talukaTitle =
        selectedTaluka && selectedTaluka !== 'ALL'
          ? `${selectedTaluka}, ${selectedDistrict}`
          : `${selectedDistrict}, ${selectedState}`;
      onSelectMultipleOffices(officesInTaluka, talukaTitle);
    }
  };

  // Selected office object for preview badge
  const currentOfficeObj = useMemo(() => {
    if (!selectedOfficeName || selectedOfficeName === 'ALL') return null;
    return officesInTaluka.find((o) => o.Name === selectedOfficeName) || null;
  }, [selectedOfficeName, officesInTaluka]);

  const content = (
    <>
      {/* Header with Title and Reset */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3.5 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800 mb-1">
            <Layers className="w-3.5 h-3.5 text-red-600" />
            <span>{lang === 'hi' ? 'क्रमिक ड्रॉपडाउन खोज' : 'Step-by-Step Dropdown Search'}</span>
          </div>
          <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
            {lang === 'hi'
              ? 'राज्य ➔ ज़िला ➔ तालुका ➔ डाकघर का चयन करें'
              : 'Select State ➔ District ➔ Taluka ➔ Post Office'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {lang === 'hi'
              ? 'प्रत्येक ड्रॉपडाउन से क्रमशः विकल्प चुनें और तुरंत सही 6-अंकीय पिन कोड और डाकघर की स्थिति प्राप्त करें।'
              : 'Drill down through official postal administrative boundaries to locate any post office.'}
          </p>
        </div>

        <button
          id="cascading-reset-btn"
          type="button"
          onClick={handleReset}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{lang === 'hi' ? 'रीसेट करें' : 'Reset'}</span>
        </button>
      </div>

      {/* Step Indicators & 4 Cascading Dropdowns */}
      <form onSubmit={handleSearchSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* STEP 1: STATE */}
          <div className="space-y-1.5">
            <label
              htmlFor="dropdown-state"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 tracking-wide uppercase"
            >
              <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center">
                1
              </span>
              <span>{lang === 'hi' ? 'राज्य (State)' : 'State / UT'}</span>
            </label>
            <div className="relative">
              <select
                id="dropdown-state"
                value={selectedState}
                onChange={handleStateChange}
                className="w-full px-3.5 py-3 bg-slate-50 hover:bg-slate-100/80 focus:bg-white border-2 border-slate-200 focus:border-red-600 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-red-100 transition-all cursor-pointer shadow-sm"
              >
                <option value="">{lang === 'hi' ? '-- राज्य चुनें --' : '-- Choose State --'}</option>
                {INDIA_STATES_DISTRICTS.map((item) => (
                  <option key={item.state} value={item.state}>
                    {lang === 'hi' ? `${item.hindiName} (${item.state})` : item.state}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              {currentStateObj ? `${availableDistricts.length} ${lang === 'hi' ? 'जिले उपलब्ध' : 'Districts'}` : ''}
            </p>
          </div>

          {/* STEP 2: DISTRICT */}
          <div className="space-y-1.5">
            <label
              htmlFor="dropdown-district"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 tracking-wide uppercase"
            >
              <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center">
                2
              </span>
              <span>{lang === 'hi' ? 'ज़िला (District)' : 'District'}</span>
            </label>
            <div className="relative">
              <select
                id="dropdown-district"
                value={selectedDistrict}
                onChange={handleDistrictChange}
                disabled={!selectedState || availableDistricts.length === 0}
                className="w-full px-3.5 py-3 bg-slate-50 hover:bg-slate-100/80 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed border-2 border-slate-200 focus:border-red-600 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-red-100 transition-all cursor-pointer shadow-sm"
              >
                <option value="">{lang === 'hi' ? '-- ज़िला चुनें --' : '-- Choose District --'}</option>
                {availableDistricts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-slate-500 truncate flex items-center gap-1">
              {isLoadingOffices ? (
                <span className="text-red-600 font-medium inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                  {lang === 'hi' ? 'डाकघर लोड हो रहे हैं...' : 'Loading offices...'}
                </span>
              ) : districtOffices.length > 0 ? (
                `${districtOffices.length} ${lang === 'hi' ? 'डाकघर मिले' : 'offices found'}`
              ) : selectedDistrict ? (
                lang === 'hi' ? 'डेटा उपलब्ध' : 'Available'
              ) : (
                lang === 'hi' ? 'पहले राज्य चुनें' : 'Select state first'
              )}
            </p>
          </div>

          {/* STEP 3: TALUKA / TEHSIL / BLOCK */}
          <div className="space-y-1.5">
            <label
              htmlFor="dropdown-taluka"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 tracking-wide uppercase"
            >
              <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center">
                3
              </span>
              <span>{lang === 'hi' ? 'तालुका / ब्लॉक (Taluka)' : 'Taluka / Tehsil / Block'}</span>
            </label>
            <div className="relative">
              <select
                id="dropdown-taluka"
                value={selectedTaluka}
                onChange={handleTalukaChange}
                disabled={!selectedDistrict || isLoadingOffices}
                className="w-full px-3.5 py-3 bg-slate-50 hover:bg-slate-100/80 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed border-2 border-slate-200 focus:border-red-600 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-red-100 transition-all cursor-pointer shadow-sm"
              >
                <option value="ALL">
                  {lang === 'hi' ? '★ सभी तालुका (All Talukas)' : '★ All Talukas / Blocks'}
                </option>
                {availableTalukas.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              {availableTalukas.length > 0
                ? `${availableTalukas.length} ${lang === 'hi' ? 'तालुका / प्रभाग' : 'talukas'}`
                : selectedDistrict
                ? lang === 'hi'
                  ? 'तालुका लोड हो रहे हैं'
                  : 'All blocks active'
                : ''}
            </p>
          </div>

          {/* STEP 4: POST OFFICE */}
          <div className="space-y-1.5">
            <label
              htmlFor="dropdown-office"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 tracking-wide uppercase"
            >
              <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center">
                4
              </span>
              <span>{lang === 'hi' ? 'डाकघर (Post Office)' : 'Post Office'}</span>
            </label>
            <div className="relative">
              <select
                id="dropdown-office"
                value={selectedOfficeName}
                onChange={handleOfficeChange}
                disabled={!selectedDistrict || isLoadingOffices || officesInTaluka.length === 0}
                className="w-full px-3.5 py-3 bg-slate-50 hover:bg-slate-100/80 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed border-2 border-slate-200 focus:border-red-600 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-red-100 transition-all cursor-pointer shadow-sm truncate"
              >
                <option value="ALL">
                  {lang === 'hi'
                    ? `★ इस तालुका के सभी डाकघर (${officesInTaluka.length})`
                    : `★ All Offices in this Area (${officesInTaluka.length})`}
                </option>
                {officesInTaluka.map((o) => (
                  <option key={`${o.Name}-${o.Pincode}`} value={o.Name}>
                    {o.Name} — {o.Pincode} ({o.BranchType.replace(' Post Office', '')})
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              {currentOfficeObj ? (
                <span className="font-bold text-red-600">PIN: {currentOfficeObj.Pincode}</span>
              ) : (
                `${officesInTaluka.length} ${lang === 'hi' ? 'डाकघर उपलब्ध' : 'options available'}`
              )}
            </p>
          </div>
        </div>

        {/* Selected Hierarchy Breadcrumb & Action Button */}
        <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200/80">
          <div className="flex items-center gap-1.5 flex-wrap text-xs text-slate-600">
            <span className="font-bold text-slate-800">{lang === 'hi' ? 'मार्ग:' : 'Selected:'}</span>
            <span className="px-2 py-0.5 bg-white border border-slate-200 rounded-md font-semibold text-slate-900">
              {selectedState || '—'}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="px-2 py-0.5 bg-white border border-slate-200 rounded-md font-semibold text-slate-900">
              {selectedDistrict || '—'}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="px-2 py-0.5 bg-white border border-slate-200 rounded-md font-semibold text-slate-900">
              {selectedTaluka && selectedTaluka !== 'ALL'
                ? selectedTaluka
                : lang === 'hi'
                ? 'सभी तालुका'
                : 'All Talukas'}
            </span>
            {selectedOfficeName && selectedOfficeName !== 'ALL' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="px-2 py-0.5 bg-red-50 border border-red-200 rounded-md font-bold text-red-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-red-600" />
                  {selectedOfficeName}
                  {currentOfficeObj && ` (${currentOfficeObj.Pincode})`}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              id="cascading-submit-btn"
              type="submit"
              disabled={isLoadingOffices || isLoadingExternal || officesInTaluka.length === 0}
              className="w-full md:w-auto px-5 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:hover:bg-red-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-red-200 flex items-center justify-center gap-2"
            >
              {isLoadingOffices || isLoadingExternal ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span>
                {selectedOfficeName && selectedOfficeName !== 'ALL'
                  ? lang === 'hi'
                    ? 'पिन कोड एवं डाकघर विवरण देखें'
                    : 'View Post Office & PIN Details'
                  : lang === 'hi'
                  ? `परिणाम देखें (${officesInTaluka.length} डाकघर)`
                  : `Show Results (${officesInTaluka.length} Offices)`}
              </span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs text-red-600 font-medium bg-red-50 p-2.5 rounded-xl border border-red-200">
            {errorMsg}
          </p>
        )}
      </form>

      {/* Quick Region Presets */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap text-xs text-slate-500">
        <span className="font-semibold text-slate-700 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-500" />
          {lang === 'hi' ? 'त्वरित चयन:' : 'Quick Select:'}
        </span>
        <button
          type="button"
          onClick={() => {
            setSelectedState('Maharashtra');
            setSelectedDistrict('Pune');
            setSelectedTaluka('Haveli');
            setSelectedOfficeName('');
          }}
          className="px-2 py-0.5 bg-slate-100 hover:bg-red-50 hover:text-red-700 border border-slate-200 rounded-md transition-colors"
        >
          Pune (Haveli), MH
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedState('Delhi');
            setSelectedDistrict('New Delhi');
            setSelectedTaluka('New Delhi');
            setSelectedOfficeName('');
          }}
          className="px-2 py-0.5 bg-slate-100 hover:bg-red-50 hover:text-red-700 border border-slate-200 rounded-md transition-colors"
        >
          New Delhi (Connaught Pl)
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedState('Uttar Pradesh');
            setSelectedDistrict('Lucknow');
            setSelectedTaluka('Lucknow');
            setSelectedOfficeName('');
          }}
          className="px-2 py-0.5 bg-slate-100 hover:bg-red-50 hover:text-red-700 border border-slate-200 rounded-md transition-colors"
        >
          Lucknow (Hazratganj), UP
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedState('Karnataka');
            setSelectedDistrict('Bengaluru Urban');
            setSelectedTaluka('Bengaluru North');
            setSelectedOfficeName('');
          }}
          className="px-2 py-0.5 bg-slate-100 hover:bg-red-50 hover:text-red-700 border border-slate-200 rounded-md transition-colors"
        >
          Bengaluru Urban, KA
        </button>
      </div>
    </>
  );

  if (variant === 'card') {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
        {content}
      </div>
    );
  }

  return <div>{content}</div>;
};

