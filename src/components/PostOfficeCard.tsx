import React, { useState } from 'react';
import { PostOffice } from '../types';
import {
  Copy,
  Check,
  MapPin,
  ExternalLink,
  Bookmark,
  Share2,
  Building2,
  CheckCircle2,
  AlertCircle,
  Building,
} from 'lucide-react';

interface PostOfficeCardProps {
  office: PostOffice;
  lang: 'en' | 'hi';
  isBookmarked: boolean;
  onToggleBookmark: (office: PostOffice) => void;
  onSelectPincode?: (pincode: string) => void;
  isCompactView?: boolean;
}

export const PostOfficeCard: React.FC<PostOfficeCardProps> = ({
  office,
  lang,
  isBookmarked,
  onToggleBookmark,
  onSelectPincode,
  isCompactView = false,
}) => {
  const [copiedPin, setCopiedPin] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [shared, setShared] = useState(false);

  const isDelivery = office.DeliveryStatus?.toLowerCase() === 'delivery';

  // Copy PIN only
  const handleCopyPin = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(office.Pincode);
      setCopiedPin(true);
      setTimeout(() => setCopiedPin(false), 2000);
    } catch {
      // Fallback
    }
  };

  // Copy standard courier address template
  const handleCopyAddress = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const address = `${office.Name} (${office.BranchType})\n${office.District}, ${office.State} - ${office.Pincode}\nIndia`;
    try {
      await navigator.clipboard.writeText(address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Fallback
    }
  };

  // Maps Link
  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${office.Name} Post Office, ${office.District}, ${office.State} ${office.Pincode}`
  )}`;

  // Share
  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `📮 ${office.Name} Post Office\nPIN Code: ${office.Pincode}\nDistrict: ${office.District}, ${office.State}\nDelivery Status: ${office.DeliveryStatus}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${office.Name} PIN Code: ${office.Pincode}`,
          text: text,
        });
        return;
      } catch {
        // Fallback to whatsapp or copy
      }
    }
    // WhatsApp fallback
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <article
      aria-label={`${office.Name} Post Office PIN ${office.Pincode}`}
      className="bg-white rounded-2xl sm:rounded-3xl border-2 border-slate-200/90 hover:border-red-400 shadow-sm hover:shadow-xl transition-all duration-200 p-5 sm:p-7 flex flex-col justify-between group relative overflow-hidden"
    >
      {/* Top Header */}
      <div>
        {/* Badges + Bookmark row */}
        <div className="flex items-start justify-between gap-3 mb-3 sm:mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs sm:text-sm font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200 inline-flex items-center gap-1.5 shadow-2xs">
              <Building className="w-3.5 h-3.5 text-slate-500" />
              {office.BranchType}
            </span>
            <span
              className={`text-xs sm:text-sm font-bold px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-2xs ${
                isDelivery
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              {isDelivery ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{lang === 'hi' ? 'वितरण उपलब्ध (Delivery)' : 'Delivery Post Office'}</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{lang === 'hi' ? 'गैर-वितरण (Non-Delivery)' : 'Non-Delivery Office'}</span>
                </>
              )}
            </span>
          </div>

          {/* Bookmark Button */}
          <button
            id={`bookmark-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            type="button"
            onClick={() => onToggleBookmark(office)}
            className={`p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border transition-all ${
              isBookmarked
                ? 'bg-red-50 border-red-300 text-red-600 shadow-2xs'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100'
            }`}
            title={isBookmarked ? 'Remove from saved' : 'Save PIN code'}
          >
            <Bookmark className={`w-4 h-4 sm:w-5 sm:h-5 ${isBookmarked ? 'fill-red-600 text-red-600' : ''}`} />
          </button>
        </div>

        {/* Post Office Name - Big & bold */}
        <h3 className="text-xl sm:text-2xl lg:text-[26px] font-black text-slate-900 group-hover:text-red-700 transition-colors tracking-tight leading-snug">
          {office.Name}
        </h3>

        {/* Large Prominent PIN Code Showcase Banner */}
        <div className="my-4 sm:my-5 p-4 sm:p-5 bg-gradient-to-r from-red-50 via-rose-50/60 to-slate-50 rounded-2xl border-2 border-red-100 flex items-center justify-between gap-3 shadow-2xs">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
              {lang === 'hi' ? 'डाक पिन कोड (PIN Code)' : 'Postal PIN Code'}
            </span>
            <div
              id={`pincode-badge-${office.Pincode}`}
              onClick={() => onSelectPincode && onSelectPincode(office.Pincode)}
              className="text-3xl sm:text-4xl lg:text-[40px] font-black text-red-700 tracking-wider cursor-pointer hover:underline inline-block leading-tight"
              title={lang === 'hi' ? 'इस पिन कोड का विवरण देखें' : 'Click to inspect this PIN code'}
            >
              {office.Pincode}
            </div>
          </div>

          <button
            id={`copy-pin-btn-${office.Pincode}`}
            type="button"
            onClick={handleCopyPin}
            className="inline-flex items-center px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-bold rounded-xl bg-white border border-red-200 hover:border-red-600 text-red-700 hover:bg-red-600 hover:text-white transition-all shadow-sm shrink-0"
          >
            {copiedPin ? (
              <>
                <Check className="w-4 h-4 mr-1.5 text-emerald-600 shrink-0" />
                <span>{lang === 'hi' ? 'कॉपी हुआ!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-1.5 shrink-0" />
                <span>{lang === 'hi' ? 'पिन कॉपी' : 'Copy PIN'}</span>
              </>
            )}
          </button>
        </div>

        {/* Postal Details Grid - High Readability & Bigger text */}
        <div className="grid grid-cols-2 gap-3 sm:gap-3.5 py-1 text-slate-700">
          <div className="bg-slate-50/90 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/80">
            <span className="text-[11px] sm:text-xs uppercase font-extrabold text-slate-400 block mb-0.5 tracking-wide">
              {lang === 'hi' ? 'जिला (District)' : 'District'}
            </span>
            <span className="font-bold text-slate-900 text-sm sm:text-base block truncate" title={office.District}>
              {office.District}
            </span>
          </div>

          <div className="bg-slate-50/90 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/80">
            <span className="text-[11px] sm:text-xs uppercase font-extrabold text-slate-400 block mb-0.5 tracking-wide">
              {lang === 'hi' ? 'राज्य (State)' : 'State'}
            </span>
            <span className="font-bold text-slate-900 text-sm sm:text-base block truncate" title={office.State}>
              {office.State}
            </span>
          </div>

          <div className="bg-slate-50/90 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/80">
            <span className="text-[11px] sm:text-xs uppercase font-extrabold text-slate-400 block mb-0.5 tracking-wide">
              {lang === 'hi' ? 'डाक मंडल (Division)' : 'Postal Division'}
            </span>
            <span className="font-semibold text-slate-800 text-sm sm:text-base block truncate" title={office.Division}>
              {office.Division || office.District}
            </span>
          </div>

          <div className="bg-slate-50/90 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/80">
            <span className="text-[11px] sm:text-xs uppercase font-extrabold text-slate-400 block mb-0.5 tracking-wide">
              {lang === 'hi' ? 'डाक परिमंडल (Circle)' : 'Postal Circle'}
            </span>
            <span className="font-semibold text-slate-800 text-sm sm:text-base block truncate" title={office.Circle}>
              {office.Circle} Circle
            </span>
          </div>

          {office.Block && office.Block.toUpperCase() !== 'NA' && (
            <div className="col-span-2 bg-slate-50/90 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-slate-200/80">
              <span className="text-[11px] sm:text-xs uppercase font-extrabold text-slate-400 block mb-0.5 tracking-wide">
                {lang === 'hi' ? 'तहसील / तालुका (Taluka / Block)' : 'Taluka / Block'}
              </span>
              <span className="font-semibold text-slate-800 text-sm sm:text-base block">
                {office.Block}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Action Buttons - Bigger & clearer */}
      <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-2.5 flex-wrap">
        <div className="flex items-center space-x-2 flex-wrap">
          {/* Map Link */}
          <a
            id={`map-link-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            href={mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
            title="Locate on Google Maps"
          >
            <MapPin className="w-4 h-4 mr-1.5 text-red-600" />
            <span>{lang === 'hi' ? 'गूगल मैप' : 'Google Map'}</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1.5 text-slate-400" />
          </a>

          {/* Copy Full Address */}
          <button
            id={`copy-addr-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
            title="Copy standard postal address template"
          >
            {copiedAddress ? (
              <>
                <Check className="w-4 h-4 mr-1.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">{lang === 'hi' ? 'पता कॉपी!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Building2 className="w-4 h-4 mr-1.5 text-slate-600" />
                <span>{lang === 'hi' ? 'पूरा पता कॉपी' : 'Full Address'}</span>
              </>
            )}
          </button>
        </div>

        {/* Share Button */}
        <button
          id={`share-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
          type="button"
          onClick={handleShare}
          className="p-2 sm:p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200"
          title="Share PIN code details"
        >
          <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </article>
  );
};

