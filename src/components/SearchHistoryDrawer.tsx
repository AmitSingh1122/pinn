import React, { useState } from 'react';
import {
  X,
  History,
  Trash2,
  Copy,
  Search,
  ExternalLink,
  Download,
  Clock,
  ArrowRight,
  Hash,
  Building,
  Check,
} from 'lucide-react';
import { SearchHistoryItem } from '../types';

interface SearchHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: SearchHistoryItem[];
  onSelectHistory: (item: SearchHistoryItem) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  lang: 'en' | 'hi';
}

export const SearchHistoryDrawer: React.FC<SearchHistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectHistory,
  onRemoveItem,
  onClearAll,
  lang,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'pincode' | 'postoffice'>('all');
  const [filterQuery, setFilterQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  if (!isOpen) return null;

  // Filter items
  const filteredItems = history.filter((item) => {
    if (filterType !== 'all' && item.type !== filterType) {
      return false;
    }
    if (filterQuery.trim()) {
      return item.query.toLowerCase().includes(filterQuery.toLowerCase());
    }
    return true;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleExport = () => {
    const lines = [
      `India Post PIN Code Search History (${new Date().toLocaleString()})`,
      '-------------------------------------------------------',
      ...history.map(
        (item, idx) =>
          `${idx + 1}. [${item.type.toUpperCase()}] ${item.query} - ${
            item.resultCount
          } results (${new Date(item.timestamp).toLocaleString()})`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pincode_search_history_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (lang === 'hi') {
      if (mins < 1) return 'अभी-अभी';
      if (mins < 60) return `${mins} मिनट पहले`;
      if (hours < 24) return `${hours} घंटे पहले`;
      if (days === 1) return 'कल';
      return `${days} दिन पहले`;
    } else {
      if (mins < 1) return 'Just now';
      if (mins < 60) return `${mins}m ago`;
      if (hours < 24) return `${hours}h ago`;
      if (days === 1) return 'Yesterday';
      return `${days}d ago`;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 p-5 sm:p-6 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-red-600/30 border border-red-500/40 rounded-xl text-red-400">
              <History className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">
                  {lang === 'hi' ? 'खोज इतिहास' : 'Search History'}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white">
                  {history.length}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {lang === 'hi'
                  ? 'आपके द्वारा खोजे गए पिन कोड और डाकघरों का विवरण'
                  : 'Your past PIN code and post office lookups'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/70 shrink-0 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'इतिहास में खोजें (उदा. 110001, दिल्ली, आदि)...'
                  : 'Filter history by query or PIN...'
              }
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
            {filterQuery && (
              <button
                type="button"
                onClick={() => setFilterQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
            {/* Filter tags */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                  filterType === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {lang === 'hi' ? 'सभी' : 'All'} ({history.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterType('pincode')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-colors flex items-center gap-1 ${
                  filterType === 'pincode'
                    ? 'bg-red-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Hash className="w-3 h-3" />
                <span>PIN Code</span>
              </button>
              <button
                type="button"
                onClick={() => setFilterType('postoffice')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-colors flex items-center gap-1 ${
                  filterType === 'postoffice'
                    ? 'bg-red-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Building className="w-3 h-3" />
                <span>{lang === 'hi' ? 'डाकघर' : 'Office'}</span>
              </button>
            </div>

            {/* Quick Export */}
            {history.length > 0 && (
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-medium px-2 py-1 rounded-lg hover:bg-white transition-colors"
                title={lang === 'hi' ? 'इतिहास डाउनलोड करें' : 'Export history'}
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>{lang === 'hi' ? 'डाउनलोड' : 'Export'}</span>
              </button>
            )}
          </div>
        </div>

        {/* List of Searches */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1 min-h-[220px]">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <History className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="font-semibold text-slate-700 text-sm">
                {lang === 'hi'
                  ? 'कोई खोज इतिहास नहीं मिला'
                  : 'No search history found'}
              </p>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                {lang === 'hi'
                  ? 'जब आप पिन कोड या डाकघर खोजेंगे, वे यहाँ स्वतः जुड़ जाएंगे।'
                  : 'Searches you perform will be saved here for quick one-click lookup.'}
              </p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-slate-50/80 hover:bg-red-50/40 p-3.5 rounded-2xl border border-slate-200/90 hover:border-red-200 flex items-center justify-between gap-3 transition-all"
              >
                {/* Clickable search query area */}
                <div
                  className="min-w-0 flex-1 cursor-pointer flex items-start gap-3"
                  onClick={() => {
                    onSelectHistory(item);
                    onClose();
                  }}
                >
                  <div
                    className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                      item.type === 'pincode'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {item.type === 'pincode' ? (
                      <Hash className="w-4 h-4" />
                    ) : (
                      <Building className="w-4 h-4" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-900 text-sm truncate group-hover:text-red-700 transition-colors">
                        {item.query}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                          item.type === 'pincode'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {item.type === 'pincode' ? 'PIN' : 'Office'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-3 h-3" />
                        {formatTime(item.timestamp)}
                      </span>
                      <span>•</span>
                      <span className="text-slate-600 font-medium">
                        {item.resultCount}{' '}
                        {lang === 'hi' ? 'डाकघर मिले' : 'results found'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center space-x-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.query)}
                    className="p-2 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-white transition-colors"
                    title={lang === 'hi' ? 'कॉपी करें' : 'Copy Query'}
                  >
                    {copiedId === item.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectHistory(item);
                      onClose();
                    }}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-white transition-colors"
                    title={lang === 'hi' ? 'दोबारा खोजें' : 'Search again'}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-white transition-colors"
                    title={lang === 'hi' ? 'हटाएं' : 'Delete'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
          {confirmClear ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-red-600 font-bold">
                {lang === 'hi' ? 'क्या पूरा इतिहास हटाएं?' : 'Clear all history?'}
              </span>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                }}
                className="px-2.5 py-1 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                {lang === 'hi' ? 'हाँ, हटाएं' : 'Yes, Clear'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
              >
                {lang === 'hi' ? 'रद्द' : 'Cancel'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={history.length === 0}
              onClick={() => setConfirmClear(true)}
              className="text-xs text-slate-500 hover:text-red-600 disabled:opacity-30 disabled:hover:text-slate-500 flex items-center gap-1.5 transition-colors font-medium py-1 px-2 rounded-lg hover:bg-white"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'सभी इतिहास मिटाएं' : 'Clear All History'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors"
          >
            {lang === 'hi' ? 'बंद करें' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
