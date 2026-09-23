import React from 'react';
import { X, BookOpen, Layers, CheckCircle2, ShieldAlert } from 'lucide-react';
import { POSTAL_ZONES } from '../data/postalZones';

interface PostalGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'hi';
}

export const PostalGuideModal: React.FC<PostalGuideModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-rose-700 p-5 sm:p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-xs">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
                {lang === 'hi' ? 'भारतीय पिन कोड प्रणाली एवं मार्गदर्शिका' : 'Indian Postal PIN Code Guide'}
              </h3>
              <p className="text-xs text-red-100">
                {lang === 'hi'
                  ? 'पिन कोड का इतिहास, बनावट और सही पता लिखने की विधि'
                  : 'History, anatomy of 6-digit PIN & standard mailing format'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-7 max-h-[75vh] overflow-y-auto space-y-6 text-slate-700 text-sm">
          {/* Section 1: Intro */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Layers className="w-4 h-4 text-red-600" />
              {lang === 'hi' ? 'पिन कोड क्या है?' : 'What is a PIN Code?'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {lang === 'hi'
                ? 'PIN का पूरा नाम Postal Index Number (डाक सूचकांक संख्या) है। इसे भारत में 15 अगस्त 1972 को संचार मंत्रालय के तत्कालीन अपर सचिव श्री श्रीराम भीकाजी वेलणकर द्वारा पेश किया गया था। इसका मुख्य उद्देश्य डाक छंटाई और सही गंतव्य तक पत्रों/पार्सलों को शीघ्र पहुंचाना है।'
                : 'PIN stands for Postal Index Number. Introduced on August 15, 1972 by Shriram Bhikaji Velankar, it eliminated confusion caused by multiple places having similar names and different languages across India.'}
            </p>
          </div>

          {/* Section 2: 9 Zones of India */}
          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-base">
              {lang === 'hi' ? 'भारत के 9 डाक क्षेत्र (Postal Zones)' : 'The 9 Postal Zones of India'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {POSTAL_ZONES.map((zone) => (
                <div key={zone.zoneNumber} className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-900">
                      {lang === 'hi' ? zone.nameHindi : zone.name}
                    </span>
                    <span className="px-2 py-0.5 rounded text-xs font-black bg-red-50 text-red-700">
                      Zone {zone.zoneNumber}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    {zone.coverage}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Office Types */}
          <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200">
            <h4 className="font-bold text-amber-900 mb-2">
              {lang === 'hi' ? 'डाकघर के प्रकार (Types of Post Offices)' : 'Types of Post Offices in India'}
            </h4>
            <ul className="text-xs sm:text-sm space-y-2 text-amber-950">
              <li>
                <strong>1. Head Post Office (H.O. / G.P.O.):</strong> मुख्य प्रधान डाकघर जो जिले या डिवीजन के सभी डाक लेन-देन और प्रशासनिक कार्यों का केंद्र होता है।
              </li>
              <li>
                <strong>2. Sub Post Office (S.O.):</strong> शहरी व कस्बाई क्षेत्रों में स्थित उप-डाकघर जो सीधे प्रधान डाकघर से संबद्ध होता है।
              </li>
              <li>
                <strong>3. Branch Post Office (B.O.):</strong> ग्रामीण क्षेत्रों में स्थित शाखा डाकघर जो बुनियादी डाक और बचत सेवाएं प्रदान करता है।
              </li>
            </ul>
          </div>

          {/* Section 4: Address standard format */}
          <div className="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200">
            <h4 className="font-bold text-emerald-950 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {lang === 'hi' ? 'सही डाक पता लिखने का प्रारूप' : 'Recommended Postal Address Format'}
            </h4>
            <pre className="p-3 bg-white rounded-xl text-xs font-mono border border-emerald-200 text-slate-800 leading-relaxed overflow-x-auto">
{`To,
[Recipient / Business Name]
[Door / Flat No., Building Name]
[Street / Road / Landmark]
[Area / Locality / Post Office Name]
[City / District Name]
[State Name] – [6-Digit PIN CODE]
Phone: +91 [Mobile Number]`}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors"
          >
            {lang === 'hi' ? 'समझ गया / बंद करें' : 'Got it, Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
