import React, { useState } from 'react';
import { STATES_AND_PREFIXES } from '../data/postalZones';
import { Map, ChevronRight, Search } from 'lucide-react';

interface DirectoryExplorerProps {
  lang: 'en' | 'hi';
  onSelectStatePin: (pincode: string, stateName: string) => void;
}

export const DirectoryExplorer: React.FC<DirectoryExplorerProps> = ({
  lang,
  onSelectStatePin,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStates = STATES_AND_PREFIXES.filter((item) =>
    item.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.prefixRange.includes(searchTerm) ||
    item.capital.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-red-100 text-red-700 rounded-lg">
              <Map className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              {lang === 'hi' ? 'भारतीय राज्य एवं पिन कोड निर्देशिका' : 'All India States & PIN Prefix Directory'}
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {lang === 'hi'
              ? 'किसी भी राज्य पर क्लिक करके वहां के मुख्य डाकघर और पिन कोड देखें।'
              : 'Click any State or Union Territory to view its primary postal hub & PIN range.'}
          </p>
        </div>

        {/* Filter input */}
        <div className="relative w-full sm:w-64">
          <input
            id="directory-filter-input"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={lang === 'hi' ? 'राज्य या पिन खोजें...' : 'Filter state or prefix...'}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 max-h-96 overflow-y-auto pr-1">
        {filteredStates.map((item) => (
          <button
            id={`state-card-${item.state.replace(/\s+/g, '-').toLowerCase()}`}
            key={item.state}
            type="button"
            onClick={() => onSelectStatePin(item.defaultPin, item.state)}
            className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-red-300 hover:bg-red-50/40 text-left transition-all group shadow-2xs"
          >
            <div className="min-w-0 pr-2">
              <span className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-red-700 block truncate">
                {item.state}
              </span>
              <span className="text-[11px] font-semibold text-red-600 block mt-0.5">
                {item.prefixRange}
              </span>
              <span className="text-[10px] text-slate-400 block truncate">
                {item.capital}
              </span>
            </div>
            <div className="p-1 rounded-md bg-slate-100 group-hover:bg-red-600 group-hover:text-white text-slate-400 transition-colors shrink-0">
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
