import React, { useState } from 'react';
import { PostOffice, BookmarkItem } from '../types';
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
} from 'lucide-react';

interface PostOfficeCardProps {
  office: PostOffice;
  lang: 'en' | 'hi';
  isBookmarked: boolean;
  onToggleBookmark: (office: PostOffice) => void;
  onSelectPincode?: (pincode: string) => void;
}

export const PostOfficeCard: React.FC<PostOfficeCardProps> = ({
  office,
  lang,
  isBookmarked,
  onToggleBookmark,
  onSelectPincode,
}) => {
  const [copiedPin, setCopiedPin] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [shared, setShared] = useState(false);

  const isDelivery = office.DeliveryStatus.toLowerCase() === 'delivery';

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
    <div className="bg-white rounded-2xl border border-slate-200 hover:border-red-300 shadow-xs hover:shadow-md transition-all duration-200 p-5 flex flex-col justify-between group relative">
      {/* Top Header */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                {office.BranchType}
              </span>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 ${
                  isDelivery
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                {isDelivery ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {lang === 'hi' ? 'वितरण उपलब्ध (Delivery)' : 'Delivery Post Office'}
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3 h-3 text-amber-600" />
                    {lang === 'hi' ? 'गैर-वितरण (Non-Delivery)' : 'Non-Delivery Office'}
                  </>
                )}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-red-700 transition-colors tracking-tight">
              {office.Name}
            </h4>
          </div>

          {/* Bookmark Button */}
          <button
            id={`bookmark-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            type="button"
            onClick={() => onToggleBookmark(office)}
            className={`p-2 rounded-xl border transition-all ${
              isBookmarked
                ? 'bg-red-50 border-red-200 text-red-600'
                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-100'
            }`}
            title={isBookmarked ? 'Remove from saved' : 'Save PIN code'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-red-600' : ''}`} />
          </button>
        </div>

        {/* PIN Code Highlight Banner */}
        <div className="my-3.5 p-3.5 bg-gradient-to-r from-red-50 to-slate-50 rounded-xl border border-red-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {lang === 'hi' ? 'पिन कोड' : 'PIN Code'}
            </span>
            <div
              id={`pincode-badge-${office.Pincode}`}
              onClick={() => onSelectPincode && onSelectPincode(office.Pincode)}
              className="text-2xl sm:text-3xl font-black text-red-700 tracking-wider cursor-pointer hover:underline"
              title="Click to decode this PIN"
            >
              {office.Pincode}
            </div>
          </div>

          <button
            id={`copy-pin-btn-${office.Pincode}`}
            type="button"
            onClick={handleCopyPin}
            className="inline-flex items-center px-3 py-2 text-xs font-semibold rounded-lg bg-white border border-red-200 text-red-700 hover:bg-red-600 hover:text-white transition-all shadow-2xs"
          >
            {copiedPin ? (
              <>
                <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                <span>{lang === 'hi' ? 'कॉपी हुआ!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 mr-1" />
                <span>{lang === 'hi' ? 'पिन कॉपी' : 'Copy PIN'}</span>
              </>
            )}
          </button>
        </div>

        {/* Postal Details Grid */}
        <div className="grid grid-cols-2 gap-2.5 text-xs py-2 text-slate-600">
          <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {lang === 'hi' ? 'जिला (District)' : 'District'}
            </span>
            <span className="font-semibold text-slate-800 text-xs sm:text-sm">
              {office.District}
            </span>
          </div>

          <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {lang === 'hi' ? 'राज्य (State)' : 'State'}
            </span>
            <span className="font-semibold text-slate-800 text-xs sm:text-sm">
              {office.State}
            </span>
          </div>

          <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {lang === 'hi' ? 'डाक मंडल (Division)' : 'Postal Division'}
            </span>
            <span className="font-semibold text-slate-700 truncate block" title={office.Division}>
              {office.Division || office.District}
            </span>
          </div>

          <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {lang === 'hi' ? 'डाक परिमंडल (Circle)' : 'Postal Circle'}
            </span>
            <span className="font-semibold text-slate-700 truncate block" title={office.Circle}>
              {office.Circle} Circle
            </span>
          </div>
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center space-x-1.5">
          {/* Map Link */}
          <a
            id={`map-link-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            href={mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors"
            title="Locate on Google Maps"
          >
            <MapPin className="w-3.5 h-3.5 mr-1 text-slate-600" />
            <span>{lang === 'hi' ? 'मैप देखें' : 'Map'}</span>
            <ExternalLink className="w-3 h-3 ml-1 text-slate-400" />
          </a>

          {/* Copy Full Address */}
          <button
            id={`copy-addr-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors"
            title="Copy standard postal address template"
          >
            {copiedAddress ? (
              <>
                <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                <span className="text-emerald-700">{lang === 'hi' ? 'पता कॉपी!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Building2 className="w-3.5 h-3.5 mr-1 text-slate-600" />
                <span>{lang === 'hi' ? 'पता कॉपी' : 'Full Address'}</span>
              </>
            )}
          </button>
        </div>

        {/* Share Button */}
        <button
          id={`share-btn-${office.Pincode}-${office.Name.replace(/\s+/g, '-').toLowerCase()}`}
          type="button"
          onClick={handleShare}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          title="Share PIN code details"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
