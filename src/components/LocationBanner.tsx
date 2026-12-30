import React, { useState } from 'react';
import {
  LocateFixed,
  MapPin,
  Copy,
  Check,
  RefreshCw,
  AlertCircle,
  Navigation,
  Search,
  Globe2,
} from 'lucide-react';
import { DetectedLocationResult } from '../services/locationService';

interface LocationBannerProps {
  lang: 'en' | 'hi';
  status: 'idle' | 'detecting' | 'success' | 'error' | 'outside-india';
  location: DetectedLocationResult | null;
  activeQuery: string;
  onDetectGps: () => void;
  onUseDetectedPincode: (pin: string) => void;
  onSwitchToWorldCountry?: (countryCode?: string) => void;
}

export const LocationBanner: React.FC<LocationBannerProps> = ({
  lang,
  status,
  location,
  activeQuery,
  onDetectGps,
  onUseDetectedPincode,
  onSwitchToWorldCountry,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!location?.pincode) return;
    try {
      await navigator.clipboard.writeText(location.pincode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const placeText = [location?.locality, location?.city || location?.district, location?.state]
    .filter((part, idx, arr) => part && arr.indexOf(part) === idx)
    .join(', ');

  if (status === 'detecting') {
    return (
      <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-blue-200 shadow-sm p-4 sm:p-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
            <LocateFixed className="w-5 h-5 text-blue-600 animate-spin" />
          </div>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-extrabold text-slate-900">
              {lang === 'hi'
                ? 'आपकी लोकेशन से पिन कोड खोजा जा रहा है...'
                : 'Detecting your location PIN code...'}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'hi'
                ? 'मोबाइल में सटीक पिन कोड के लिए लोकेशन अनुमति (Allow) दें।'
                : 'Tap "Allow" if prompted for your exact area PIN code.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'success' && location?.pincode) {
    const isGps = location.source === 'gps';
    const isCurrentlyShown = activeQuery === location.pincode;

    return (
      <div
        className={`rounded-2xl sm:rounded-3xl border-2 shadow-sm p-4 sm:p-5 transition-all ${
          isGps
            ? 'bg-gradient-to-r from-emerald-50 via-white to-emerald-50/40 border-emerald-200'
            : 'bg-gradient-to-r from-blue-50 via-white to-slate-50 border-blue-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Left: Detected PIN info */}
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                isGps
                  ? 'bg-emerald-100 border-emerald-200 text-emerald-700'
                  : 'bg-blue-100 border-blue-200 text-blue-700'
              }`}
            >
              <Navigation className="w-6 h-6" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {lang === 'hi' ? 'आपकी लोकेशन का पिन कोड' : 'Your Location PIN Code'}
                </span>
                <span
                  className={`text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${
                    isGps
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isGps ? 'bg-emerald-600' : 'bg-amber-500'
                    }`}
                  />
                  {isGps
                    ? lang === 'hi'
                      ? 'सटीक GPS'
                      : 'Exact GPS'
                    : lang === 'hi'
                    ? 'अनुमानित (नेटवर्क)'
                    : 'Approx (IP)'}
                </span>
              </div>

              <div className="flex items-baseline gap-2.5 flex-wrap mt-0.5">
                <span className="text-2xl sm:text-3xl font-black tracking-wider text-slate-900">
                  {location.pincode}
                </span>
                {placeText && (
                  <span className="text-xs sm:text-sm font-semibold text-slate-600 flex items-center gap-1 truncate max-w-full">
                    <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span className="truncate">{placeText}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap sm:shrink-0">
            <button
              id="copy-detected-pin-btn"
              type="button"
              onClick={handleCopy}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-800 text-xs sm:text-sm font-bold transition-all shadow-2xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700">
                    {lang === 'hi' ? 'कॉपी हुआ' : 'Copied!'}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-500" />
                  <span>{lang === 'hi' ? 'कॉपी करें' : 'Copy'}</span>
                </>
              )}
            </button>

            {!isCurrentlyShown && (
              <button
                id="show-detected-pin-btn"
                type="button"
                onClick={() => onUseDetectedPincode(location.pincode!)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold transition-all shadow-sm"
              >
                <Search className="w-4 h-4" />
                <span>{lang === 'hi' ? 'डाकघर देखें' : 'Show Offices'}</span>
              </button>
            )}

            <button
              id="refresh-gps-btn"
              type="button"
              onClick={onDetectGps}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                isGps
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
              }`}
              title={
                lang === 'hi'
                  ? 'मोबाइल GPS से सटीक लोकेशन दोबारा जांचें'
                  : 'Refresh exact GPS location'
              }
            >
              <RefreshCw className="w-4 h-4" />
              <span>
                {isGps
                  ? lang === 'hi'
                    ? 'अपडेट'
                    : 'Refresh'
                  : lang === 'hi'
                  ? 'सटीक GPS'
                  : 'Exact GPS'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Error / Outside India / Idle CTA
  const isOutsideIndia = status === 'outside-india';
  const denied = location?.permissionDenied;

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-slate-200 hover:border-red-200 shadow-sm p-4 sm:p-5 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
              isOutsideIndia || denied
                ? 'bg-amber-50 border-amber-200 text-amber-600'
                : 'bg-red-50 border-red-200 text-red-600'
            }`}
          >
            {isOutsideIndia || denied ? (
              <AlertCircle className="w-5 h-5" />
            ) : (
              <LocateFixed className="w-5 h-5" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-extrabold text-slate-900">
              {isOutsideIndia
                ? lang === 'hi'
                  ? `आपकी लोकेशन भारत के बाहर (${location?.country || 'Unknown'}) मिली`
                  : `Detected location is outside India (${location?.country || 'Unknown'})`
                : denied
                ? lang === 'hi'
                  ? 'लोकेशन अनुमति बंद है'
                  : 'Location permission is blocked'
                : lang === 'hi'
                ? 'अपने मोबाइल की लोकेशन से पिन कोड तुरंत जानें'
                : 'Auto-detect PIN code from your mobile location'}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {isOutsideIndia
                ? lang === 'hi'
                  ? 'कृपया मोबाइल GPS चालू करके जांचें या ऊपर किसी भारतीय पिन कोड से खोजें।'
                  : 'Try exact GPS or search any 6-digit Indian PIN code below.'
                : denied
                ? lang === 'hi'
                  ? 'ब्राउज़र सेटिंग में Location की अनुमति (Allow) दें और दोबारा बटन दबाएं।'
                  : 'Allow Location access in your browser settings, then tap detect again.'
                : lang === 'hi'
                ? 'एक क्लिक में आपके वर्तमान क्षेत्र का सही 6-अंकीय पिन कोड और डाकघर दिखेंगे।'
                : 'One tap to automatically show your current 6-digit PIN code & nearest post offices.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto shrink-0">
          {isOutsideIndia && onSwitchToWorldCountry && (
            <button
              type="button"
              onClick={() => onSwitchToWorldCountry(location?.countryCode)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-200/60 transition-all shrink-0"
            >
              <Globe2 className="w-4 h-4" />
              <span>
                {lang === 'hi'
                  ? `${location?.country || 'देश'} के कोड देखें`
                  : `Search ${location?.country || 'World'}`}
              </span>
            </button>
          )}
          <button
            id="detect-location-btn"
            type="button"
            onClick={onDetectGps}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-red-200/60 transition-all shrink-0"
          >
            <LocateFixed className="w-4 h-4" />
            <span>
              {lang === 'hi' ? 'मेरी लोकेशन का पिन देखें' : 'Use My Location'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
