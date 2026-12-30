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
      className={`bg-white rounded-xl sm:rounded-2xl border border-slate-200 hover:border-red-400 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group relative overflow-hidden ${
        isCompactView ? 'p-3 sm:p-3.5' : 'p-3.5 sm:p-4'
      }`}
    >
      {/* Top Header */}
      <div>
        {/* Badges + Bookmark row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 inline-flex items-center gap-1">
              <Building className="w-3 h-3 text-slate-500" />
              {office.BranchType}
            </span>
            <span
              className={`text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${
                isDelivery
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}
            >
              {isDelivery ? (
                <>
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>{lang === 'hi' ? 'डिलीवरी' : 'Delivery'}</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3 h-3 text-amber-600 shrink-0" />
                  <span>{lang === 'hi' ? 'नॉन-डिलीवरी' : 'Non-Delivery'}</span>
                </>
              )}
            </span>
          </div>

          {/* Bookmark Button */}
          <button
            id={`bookmark-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            type="button"
            onClick={() => onToggleBookmark(office)}
            className={`p-1.5 rounded-lg border transition-all shrink-0 ${
              isBookmarked
                ? 'bg-red-50 border-red-300 text-red-600'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100'
            }`}
            title={isBookmarked ? 'Remove from saved' : 'Save PIN code'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-red-600 text-red-600' : ''}`} />
          </button>
        </div>

        {/* Post Office Name */}
        <h3
          className={`font-extrabold text-slate-900 group-hover:text-red-700 transition-colors tracking-tight leading-snug ${
            isCompactView ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          }`}
        >
          {office.Name}
        </h3>

        {/* Compact PIN Code Banner */}
        <div className="my-2.5 px-3 py-2 bg-gradient-to-r from-red-50 via-rose-50/50 to-slate-50 rounded-xl border border-red-100 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block leading-none mb-0.5">
              {lang === 'hi' ? 'पिन कोड' : 'PIN Code'}
            </span>
            <div
              id={`pincode-badge-${office.Pincode}`}
              onClick={() => onSelectPincode && onSelectPincode(office.Pincode)}
              className={`font-black text-red-700 tracking-wider cursor-pointer hover:underline inline-block leading-tight ${
                isCompactView ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[26px]'
              }`}
              title={lang === 'hi' ? 'इस पिन कोड का विवरण देखें' : 'Click to inspect this PIN code'}
            >
              {office.Pincode}
            </div>
          </div>

          <button
            id={`copy-pin-btn-${office.Pincode}`}
            type="button"
            onClick={handleCopyPin}
            className="inline-flex items-center px-2.5 py-1.5 text-[11px] sm:text-xs font-bold rounded-lg bg-white border border-red-200 hover:border-red-600 text-red-700 hover:bg-red-600 hover:text-white transition-all shrink-0"
          >
            {copiedPin ? (
              <>
                <Check className="w-3.5 h-3.5 mr-1 text-emerald-600 shrink-0" />
                <span>{lang === 'hi' ? 'कॉपी!' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 mr-1 shrink-0" />
                <span>{lang === 'hi' ? 'कॉपी' : 'Copy'}</span>
              </>
            )}
          </button>
        </div>

        {/* Compact Postal Details Grid */}
        <div className="grid grid-cols-2 gap-1.5 text-slate-700">
          <div className="bg-slate-50/90 px-2.5 py-1.5 rounded-lg border border-slate-200/70">
            <span className="text-[10px] uppercase font-bold text-slate-400 block leading-tight">
              {lang === 'hi' ? 'जिला' : 'District'}
            </span>
            <span className="font-semibold text-slate-900 text-xs block truncate" title={office.District}>
              {office.District}
            </span>
          </div>

          <div className="bg-slate-50/90 px-2.5 py-1.5 rounded-lg border border-slate-200/70">
            <span className="text-[10px] uppercase font-bold text-slate-400 block leading-tight">
              {lang === 'hi' ? 'राज्य' : 'State'}
            </span>
            <span className="font-semibold text-slate-900 text-xs block truncate" title={office.State}>
              {office.State}
            </span>
          </div>

          <div className="bg-slate-50/90 px-2.5 py-1.5 rounded-lg border border-slate-200/70">
            <span className="text-[10px] uppercase font-bold text-slate-400 block leading-tight">
              {lang === 'hi' ? 'मंडल' : 'Division'}
            </span>
            <span className="font-medium text-slate-800 text-xs block truncate" title={office.Division}>
              {office.Division || office.District}
            </span>
          </div>

          <div className="bg-slate-50/90 px-2.5 py-1.5 rounded-lg border border-slate-200/70">
            <span className="text-[10px] uppercase font-bold text-slate-400 block leading-tight">
              {lang === 'hi' ? 'सर्किल' : 'Circle'}
            </span>
            <span className="font-medium text-slate-800 text-xs block truncate" title={office.Circle}>
              {office.Circle}
            </span>
          </div>

          {office.Block && office.Block.toUpperCase() !== 'NA' && (
            <div className="col-span-2 bg-slate-50/90 px-2.5 py-1.5 rounded-lg border border-slate-200/70 flex items-center justify-between gap-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0">
                {lang === 'hi' ? 'तालुका:' : 'Taluka:'}
              </span>
              <span className="font-medium text-slate-800 text-xs truncate">{office.Block}</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <a
            id={`map-link-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            href={mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors"
            title="Locate on Google Maps"
          >
            <MapPin className="w-3 h-3 mr-1 text-red-600" />
            <span>{lang === 'hi' ? 'मैप' : 'Map'}</span>
            <ExternalLink className="w-2.5 h-2.5 ml-1 text-slate-400" />
          </a>

          <button
            id={`copy-addr-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors"
            title="Copy standard postal address template"
          >
            {copiedAddress ? (
              <>
                <Check className="w-3 h-3 mr-1 text-emerald-600" />
                <span className="text-emerald-700 font-bold">{lang === 'hi' ? 'कॉपी!' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Building2 className="w-3 h-3 mr-1 text-slate-500" />
                <span>{lang === 'hi' ? 'पता कॉपी' : 'Address'}</span>
              </>
            )}
          </button>
        </div>

        <button
          id={`share-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
          type="button"
          onClick={handleShare}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          title="Share PIN code details"
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
};

