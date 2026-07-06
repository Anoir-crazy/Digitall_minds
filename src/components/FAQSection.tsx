import React, { useState } from 'react';
import { FAQS } from '../data/mockData';
import { ChevronDown, HelpCircle, PhoneCall, Sparkles } from 'lucide-react';

interface FAQSectionProps {
  lang: 'ar' | 'en';
}

export const FAQSection: React.FC<FAQSectionProps> = ({ lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const t = {
    title: { ar: 'الأسئلة الشائعة والمساعدة', en: 'Frequently Asked Questions' },
    subtitle: { ar: 'كل ما تحتاج معرفته حول Digital Mind Hub ومتجرها الرسمي Tajeer Dz وشروط الخدمات والدفع والضمان', en: 'Everything you need to know about Digital Mind Hub, its official store Tajeer Dz, services, payments, and guarantees' },
    contactTitle: { ar: 'لديك استفسارات أخرى؟', en: 'Have more questions?' },
    contactDesc: { ar: 'فريق خدمة العملاء لدينا متواجد على مدار الساعة للرد على استفساراتك ومساعدتك في إتمام حجزك.', en: 'Our customer support team is available 24/7 to answer your questions and help you complete your booking.' },
    contactBtn: { ar: 'اتصل بنا الآن', en: 'Call Us Now' }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 text-xs font-bold mb-4">
          <HelpCircle className="w-4 h-4" /> الأسئلة والأجوبة
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 dark:text-slate-100 mb-4">
          {t.title[lang]}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium leading-relaxed">
          {t.subtitle[lang]}
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4 mb-16">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={`bg-white dark:bg-slate-800 rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm ${
                isOpen ? 'border-amber-500 ring-2 ring-amber-500/10' : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full p-5 text-left rtl:text-right flex items-center justify-between gap-4 focus:outline-none"
              >
                <span className="font-extrabold text-base sm:text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <span className="text-amber-500 font-black text-sm">0{index + 1}.</span> {faq.q[lang]}
                </span>
                <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'transform rotate-180 text-amber-500' : ''}`} />
              </button>

              {isOpen && (
                <div className="p-5 pt-0 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-medium border-t border-slate-100 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-900/30 animate-fadeIn">
                  {faq.a[lang]}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Support Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="space-y-3 max-w-lg z-10 text-center sm:text-left rtl:sm:text-right">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-emerald-400 text-xs font-bold border border-slate-700">
            <Sparkles className="w-3.5 h-3.5" /> خدمة عملاء 24/7
          </div>
          <h3 className="text-2xl sm:text-3xl font-black">{t.contactTitle[lang]}</h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">{t.contactDesc[lang]}</p>
        </div>

        <a 
          href="tel:+213555123456" 
          className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-2xl font-black text-sm sm:text-base shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all flex-shrink-0 z-10"
        >
          <PhoneCall className="w-5 h-5 animate-bounce" />
          <span>{t.contactBtn[lang]}</span>
        </a>
      </div>

    </div>
  );
};
