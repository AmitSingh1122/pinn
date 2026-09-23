import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, BookOpen, ExternalLink, CheckCircle2 } from 'lucide-react';

interface PostalFaqSectionProps {
  lang: 'en' | 'hi';
  onOpenGuideModal: () => void;
}

export const PostalFaqSection: React.FC<PostalFaqSectionProps> = ({ lang, onOpenGuideModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      qEn: 'How do I find a PIN code by State, District, and Taluka?',
      qHi: 'राज्य, ज़िला और तालुका से पिन कोड कैसे खोजें?',
      aEn: 'Use our Step-by-Step Cascading Dropdown above. First select your State (e.g. Maharashtra), then select your District (e.g. Pune), choose your Taluka or select "All Talukas", and finally pick your Post Office. The exact 6-digit PIN code and full delivery details will appear instantly.',
      aHi: 'ऊपर दिए गए "क्रमिक ड्रॉपडाउन खोज" टैब का उपयोग करें। पहले अपना राज्य चुनें (उदा. महाराष्ट्र), फिर अपना ज़िला (उदा. पुणे), फिर अपना तालुका या "सभी तालुका" चुनें, और अंत में अपना डाकघर चुनें। सही 6-अंकीय पिन कोड और संपूर्ण डाकघर विवरण तुरंत दिखाई देगा।',
    },
    {
      qEn: 'What do the 6 digits in an Indian PIN code represent?',
      qHi: 'भारतीय पिन कोड के 6 अंकों का क्या अर्थ होता है?',
      aEn: 'The first digit represents the Postal Zone/Region across India. The second digit indicates the Sub-Region or postal circle. The third digit specifies the Sorting District within that circle. The last three digits (digits 4, 5, and 6) pinpoint the exact delivery Post Office.',
      aHi: 'पहला अंक भारत के 9 डाक क्षेत्रों में से एक को दर्शाता है। दूसरा अंक उप-क्षेत्र या डाक सर्कल को दर्शाता है। तीसरा अंक उस सर्कल के छँटाई ज़िले (Sorting District) को दर्शाता है। अंतिम तीन अंक (4, 5 और 6) अंतिम वितरण डाकघर को निर्दिष्ट करते हैं।',
    },
    {
      qEn: 'What is the difference between a Delivery and Non-Delivery post office?',
      qHi: 'वितरण (Delivery) और गैर-वितरण (Non-Delivery) डाकघर में क्या अंतर है?',
      aEn: 'A Delivery Post Office has assigned postmen who physically deliver letters, registered speed post, and parcel consignments to residents and businesses. A Non-Delivery office handles bookings, stamps, and postal savings accounts, but inbound mail is delivered via a parent delivery office.',
      aHi: 'वितरण (Delivery) डाकघर में डाकिया नियुक्त होते हैं जो घरों और कार्यालयों तक पत्र, स्पीड पोस्ट और पार्सल पहुंचाते हैं। गैर-वितरण (Non-Delivery) डाकघर केवल बुकिंग, डाक टिकट और बचत खाता सेवाएं प्रदान करते हैं, जबकि उनके क्षेत्र का वितरण नजदीकी डिलीवरी शाखा से होता है।',
    },
    {
      qEn: 'Is India PIN Code Search free to use?',
      qHi: 'क्या पिन कोड सर्च वेबसाइट मुफ्त है?',
      aEn: 'Yes! India PIN Code Search is completely free, runs 24x7, and requires no login or subscription. You can search across 1,55,000+ Indian Post Offices by PIN code, place name, or administrative boundaries.',
      aHi: 'हाँ! पिन कोड सर्च पूरी तरह से निःशुल्क है। इसके लिए किसी लॉगिन या शुल्क की आवश्यकता नहीं है। आप 1,55,000 से अधिक भारतीय डाकघरों को पिन कोड, जगह के नाम या राज्य-ज़िला-तालुका द्वारा खोज सकते हैं।',
    },
    {
      qEn: 'What are the main types of Post Offices in India?',
      qHi: 'भारत में डाकघर कितने प्रकार के होते हैं?',
      aEn: 'India Post operates three primary branch categories: Head Post Office (H.O.) which acts as the main accounting and administrative hub in a district; Sub Post Office (S.O.) located in urban and semi-urban localities; and Branch Post Office (B.O.) providing essential postal services in rural villages.',
      aHi: 'भारतीय डाक में मुख्य रूप से 3 श्रेणियां हैं: प्रधान डाकघर (Head Post Office - H.O.) जो ज़िले का मुख्य प्रशासनिक केंद्र होता है; उप डाकघर (Sub Post Office - S.O.) जो शहरी व कस्बाई क्षेत्रों में होते हैं; और शाखा डाकघर (Branch Post Office - B.O.) जो ग्रामीण क्षेत्रों में सेवा देते हैं।',
    },
  ];

  return (
    <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-red-600" />
            <span>{lang === 'hi' ? 'अक्सर पूछे जाने वाले सवाल (FAQ)' : 'Frequently Asked Questions (FAQ)'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {lang === 'hi' ? 'पिन कोड एवं डाक प्रणाली से जुड़े मुख्य प्रश्न' : 'India Post & PIN Code Knowledge Base'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {lang === 'hi'
              ? 'भारतीय डाक व्यवस्था, 6-अंकीय कोड संरचना और सही पता लिखने के आधिकारिक नियम'
              : 'Official guidelines on Indian Postal Index Numbers, delivery circles, and mailing standards.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenGuideModal}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
        >
          <BookOpen className="w-4 h-4 text-red-600" />
          <span>{lang === 'hi' ? 'पूरी गाइड पढ़ें' : 'Read Full Guide'}</span>
          <ExternalLink className="w-3 h-3 text-red-400" />
        </button>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`rounded-2xl border transition-all ${
                isOpen ? 'border-red-200 bg-red-50/20' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-800 focus:outline-none"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-200/80 text-slate-700 text-xs font-black flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span>{lang === 'hi' ? faq.qHi : faq.qEn}</span>
                </span>
                <span className="flex-shrink-0 text-slate-400">
                  {isOpen ? <ChevronUp className="w-5 h-5 text-red-600" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 mt-1">
                  <p>{lang === 'hi' ? faq.aHi : faq.aEn}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Postal Facts Grid */}
      <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-xl sm:text-2xl font-black text-slate-900">1,55,000+</div>
          <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
            {lang === 'hi' ? 'कुल डाकघर' : 'Post Offices'}
          </div>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-xl sm:text-2xl font-black text-slate-900">19,100+</div>
          <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
            {lang === 'hi' ? 'सक्रिय पिन कोड' : 'Active PIN Codes'}
          </div>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-xl sm:text-2xl font-black text-slate-900">23</div>
          <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
            {lang === 'hi' ? 'डाक सर्कल (Postal Circles)' : 'Postal Circles'}
          </div>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-xl sm:text-2xl font-black text-slate-900">9</div>
          <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
            {lang === 'hi' ? 'डाक क्षेत्र (Postal Zones)' : 'Postal Zones'}
          </div>
        </div>
      </div>
    </section>
  );
};
