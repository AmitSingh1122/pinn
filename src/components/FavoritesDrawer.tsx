import React from 'react';
import { X, Bookmark, Trash2, Copy, MapPin, ExternalLink, Download } from 'lucide-react';
import { BookmarkItem } from '../types';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarks: BookmarkItem[];
  onRemoveBookmark: (pincode: string) => void;
  onClearAll: () => void;
  lang: 'en' | 'hi';
  onSelectPincode: (pin: string) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  bookmarks,
  onRemoveBookmark,
  onClearAll,
  lang,
  onSelectPincode,
}) => {
  if (!isOpen) return null;

  const handleExportText = () => {
    const content = bookmarks
      .map(
        (b) =>
          `PIN: ${b.pincode} | Office: ${b.officeName} (${b.branchType}) | District: ${b.district}, ${b.state}`
      )
      .join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `saved_pincodes_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-slate-900 p-5 sm:p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/10 rounded-xl">
              <Bookmark className="w-5 h-5 text-red-500 fill-red-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold">
                {lang === 'hi' ? 'सहेजे गए पिन कोड' : 'Saved PIN Codes'} ({bookmarks.length})
              </h3>
              <p className="text-xs text-slate-400">
                {lang === 'hi' ? 'त्वरित उपयोग के लिए बुकमार्क किए गए डाकघर' : 'Fast reference for frequent post offices'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-3">
          {bookmarks.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <Bookmark className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="font-semibold text-slate-600 text-sm">
                {lang === 'hi' ? 'कोई पिन कोड सहेजा नहीं गया है' : 'No saved PIN codes yet'}
              </p>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                {lang === 'hi'
                  ? 'किसी भी डाकघर कार्ड पर बुकमार्क आइकन पर क्लिक करके उसे यहाँ सुरक्षित करें।'
                  : 'Click the bookmark icon on any post office card to save it for quick lookup.'}
              </p>
            </div>
          ) : (
            bookmarks.map((item) => (
              <div
                key={item.pincode}
                className="bg-slate-50 hover:bg-red-50/30 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 transition-colors"
              >
                <div
                  className="min-w-0 flex-1 cursor-pointer"
                  onClick={() => {
                    onSelectPincode(item.pincode);
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black text-red-600 tracking-wider">
                      {item.pincode}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700">
                      {item.branchType}
                    </span>
                  </div>
                  <h5 className="font-bold text-slate-900 text-sm truncate mt-0.5">
                    {item.officeName}
                  </h5>
                  <p className="text-xs text-slate-500">
                    {item.district}, {item.state}
                  </p>
                </div>

                <div className="flex items-center space-x-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigator.clipboard.writeText(item.pincode)}
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white transition-colors"
                    title="Copy PIN"
                  >
                    <Copy className="w-4 h-4" />
                  </button>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${item.officeName} Post Office ${item.district} ${item.pincode}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white transition-colors"
                    title="Open in Maps"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(item.pincode)}
                    className="p-2 rounded-lg text-red-400 hover:text-red-700 hover:bg-white transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {bookmarks.length > 0 && (
          <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={handleExportText}
              className="inline-flex items-center text-xs font-semibold text-slate-700 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
            >
              <Download className="w-3.5 h-3.5 mr-1 text-slate-500" />
              {lang === 'hi' ? 'सूची डाउनलोड करें' : 'Export Text'}
            </button>

            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-semibold text-red-600 hover:text-red-800"
            >
              {lang === 'hi' ? 'सभी मिटाएं' : 'Clear All'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
