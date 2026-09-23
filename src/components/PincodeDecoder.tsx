import React from 'react';
import { decodePincode } from '../data/postalZones';
import { Info, Layers } from 'lucide-react';

interface PincodeDecoderProps {
  pincode: string;
  lang: 'en' | 'hi';
}

export const PincodeDecoder: React.FC<PincodeDecoderProps> = ({ pincode, lang }) => {
  const breakdown = decodePincode(pincode);

  if (!breakdown) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-red-50/70 via-slate-50 to-amber-50/50 rounded-2xl border border-red-100 p-4 sm:p-5 shadow-xs">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Layers className="w-4 h-4 text-red-600" />
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">
            {lang === 'hi' ? `पिन कोड ${pincode} की संरचना (Structure)` : `PIN Code ${pincode} Breakdown`}
          </h3>
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-800">
          6 Digits
        </span>
      </div>

      {/* Grid of digits */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {/* Digit 1 */}
        <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-400">
              {lang === 'hi' ? 'अंक 1' : 'Digit 1'}
            </span>
            <span className="text-base font-extrabold text-red-600 bg-red-50 px-2 py-0.5 rounded-md">
              {breakdown.digit1.value}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-800">{breakdown.digit1.label}</p>
          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2" title={breakdown.digit1.description}>
            {breakdown.digit1.description}
          </p>
        </div>

        {/* Digit 2 */}
        <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-400">
              {lang === 'hi' ? 'अंक 2' : 'Digit 2'}
            </span>
            <span className="text-base font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
              {breakdown.digit2.value}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-800">{breakdown.digit2.label}</p>
          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2" title={breakdown.digit2.description}>
            {breakdown.digit2.description}
          </p>
        </div>

        {/* Digit 3 */}
        <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-400">
              {lang === 'hi' ? 'अंक 3' : 'Digit 3'}
            </span>
            <span className="text-base font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
              {breakdown.digit3.value}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-800">{breakdown.digit3.label}</p>
          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2" title={breakdown.digit3.description}>
            {breakdown.digit3.description}
          </p>
        </div>

        {/* Digits 4-6 */}
        <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-400">
              {lang === 'hi' ? 'अंक 4 - 6' : 'Digits 4–6'}
            </span>
            <span className="text-base font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
              {breakdown.digits4to6.value}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-800">{breakdown.digits4to6.label}</p>
          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2" title={breakdown.digits4to6.description}>
            {breakdown.digits4to6.description}
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex items-center text-[11px] text-slate-500">
        <Info className="w-3.5 h-3.5 mr-1 text-slate-400 shrink-0" />
        <span>
          {lang === 'hi'
            ? 'पिन कोड (Postal Index Number) की शुरुआत 15 अगस्त 1972 को भारत में डाक वितरण को व्यवस्थित करने हेतु हुई थी।'
            : 'PIN (Postal Index Number) was introduced on 15 Aug 1972 to streamline letter & parcel routing.'}
        </span>
      </div>
    </div>
  );
};
