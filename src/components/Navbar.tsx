import React from 'react';
import { Mail, Bookmark, HelpCircle, MapPin, Sparkles, History } from 'lucide-react';

interface NavbarProps {
  lang: 'en' | 'hi';
  onToggleLang: () => void;
  bookmarksCount: number;
  onOpenBookmarks: () => void;
  historyCount: number;
  onOpenHistory: () => void;
  onOpenGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  bookmarksCount,
  onOpenBookmarks,
  historyCount,
  onOpenHistory,
  onOpenGuide,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 text-white flex items-center justify-center shadow-md shadow-red-200">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
                  {lang === 'hi' ? 'डाक PIN कोड खोज' : 'India PIN Code'}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                  <MapPin className="w-3 h-3 mr-1 text-amber-700" />
                  India Post
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                {lang === 'hi'
                  ? 'भारत के 1,55,000+ डाकघरों का सटीक पिन कोड पोर्टल'
                  : 'Fast & accurate postal search across all Indian states & circles'}
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-1.5 sm:space-x-2.5">
            {/* Guide Button */}
            <button
              id="guide-button"
              type="button"
              onClick={onOpenGuide}
              className="inline-flex items-center px-2.5 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title={lang === 'hi' ? 'पिन कोड मार्गदर्शिका' : 'PIN Code Guide'}
            >
              <HelpCircle className="w-4 h-4 sm:mr-1.5 text-slate-500" />
              <span className="hidden lg:inline">
                {lang === 'hi' ? 'पिन गाइड' : 'How PIN Works'}
              </span>
            </button>

            {/* Search History Button */}
            <button
              id="history-button"
              type="button"
              onClick={onOpenHistory}
              className="relative inline-flex items-center px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title={lang === 'hi' ? 'खोज इतिहास' : 'Search History'}
            >
              <History className="w-4 h-4 sm:mr-1.5 text-blue-600" />
              <span className="hidden sm:inline">
                {lang === 'hi' ? 'खोज इतिहास' : 'History'}
              </span>
              {historyCount > 0 && (
                <span className="ml-1 sm:ml-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold leading-none text-blue-700 bg-blue-100 rounded-full border border-blue-200">
                  {historyCount}
                </span>
              )}
            </button>

            {/* Bookmarks / Favorites Button */}
            <button
              id="bookmarks-button"
              type="button"
              onClick={onOpenBookmarks}
              className="relative inline-flex items-center px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title={lang === 'hi' ? 'सहेजे गए पिन' : 'Saved PINs'}
            >
              <Bookmark className="w-4 h-4 sm:mr-1.5 text-red-600" />
              <span className="hidden sm:inline">
                {lang === 'hi' ? 'सहेजे गए' : 'Saved'}
              </span>
              {bookmarksCount > 0 && (
                <span className="ml-1 sm:ml-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold leading-none text-white bg-red-600 rounded-full">
                  {bookmarksCount}
                </span>
              )}
            </button>

            {/* Language Switcher */}
            <button
              id="lang-toggle-button"
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-300 text-xs sm:text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 transition-colors shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1 text-amber-500" />
              {lang === 'hi' ? 'English' : 'हिंदी'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
