import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, ExternalLink, Heart } from 'lucide-react';

interface FooterProps {
  lang: 'ar' | 'en';
  setActiveTab: (tab: 'home' | 'catalog' | 'lessor' | 'dashboard' | 'faq') => void;
  logoUrl?: string;
  platformName?: string;
}

export const Footer: React.FC<FooterProps> = ({ lang, setActiveTab, logoUrl = '/digt-mind-logo.svg', platformName = 'Digital mind hub' }) => {
  const t = {
    desc: { ar: 'Digital Mind Hub هي منصة رقمية متكاملة تجمع الخدمات، التقنية، الاستثمار، التعليم، ومتجرها الرسمي Tajeer Dz تحت نظام واحد ذكي.', en: 'Digital Mind Hub is an integrated digital platform combining services, tech, investment, learning, and its official store Tajeer Dz under one intelligent system.' },
    quick: { ar: 'روابط سريعة', en: 'Quick Links' },
    home: { ar: 'الرئيسية', en: 'Home' },
    catalog: { ar: 'تصفح المتجر', en: 'Catalog' },
    lessor: { ar: 'كن مؤجراً', en: 'Become a Lessor' },
    faq: { ar: 'الأسئلة الشائعة', en: 'FAQ & Help' },
    contact: { ar: 'معلومات التواصل', en: 'Contact Info' },
    address: { ar: 'الجزائر العاصمة، حيدرة، شارع الاستقلال', en: 'Algiers, Hydra, Independence Street' },
    newsletter: { ar: 'النشرة البريدية', en: 'Newsletter' },
    newsletterDesc: { ar: 'اشترك ليصلك جديد العروض والتخفيضات الأسبوعية.', en: 'Subscribe for weekly deals and discounts.' },
    placeholder: { ar: 'بريدك الإلكتروني...', en: 'Your email address...' },
    subscribe: { ar: 'اشتراك', en: 'Subscribe' },
    rights: { ar: 'جميع الحقوق محفوظة لمنصة Digital Mind Hub © 2026. متجر Tajeer Dz تابع للمنصة.', en: 'All Rights Reserved to Digital Mind Hub © 2026. Tajeer Dz is the official platform store.' }
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand & Desc */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="w-11 h-11 rounded-xl overflow-hidden border border-emerald-400/30 shadow-md">
                <img src={logoUrl} alt="Digital Mind Hub logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
                {platformName}
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-medium">
              {t.desc[lang]}
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-slate-800 p-2.5 rounded-xl w-fit border border-slate-700">
              <ShieldCheck className="w-4 h-4" /> ضمان مالي وحماية للمستهلك
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-base text-white border-b border-slate-800 pb-2 inline-block">
              {t.quick[lang]}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-slate-400">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-amber-400 transition-colors flex items-center gap-1.5"><ExternalLink className="w-3.5 h-3.5" /> {t.home[lang]}</button></li>
              <li><button onClick={() => setActiveTab('catalog')} className="hover:text-amber-400 transition-colors flex items-center gap-1.5"><ExternalLink className="w-3.5 h-3.5" /> {t.catalog[lang]}</button></li>
              <li><button onClick={() => setActiveTab('lessor')} className="hover:text-amber-400 transition-colors flex items-center gap-1.5"><ExternalLink className="w-3.5 h-3.5" /> {t.lessor[lang]}</button></li>
              <li><button onClick={() => setActiveTab('faq')} className="hover:text-amber-400 transition-colors flex items-center gap-1.5"><ExternalLink className="w-3.5 h-3.5" /> {t.faq[lang]}</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-base text-white border-b border-slate-800 pb-2 inline-block">
              {t.contact[lang]}
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-400 font-medium">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" /> {t.address[lang]}</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" /> +213 555 12 34 56</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-blue-500 flex-shrink-0" /> contact@tajeerdz.com</p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-base text-white border-b border-slate-800 pb-2 inline-block">
              {t.newsletter[lang]}
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              {t.newsletterDesc[lang]}
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('تم الاشتراك بنجاح!'); }} className="flex gap-2">
              <input
                type="email"
                required
                placeholder={t.placeholder[lang]}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all"
              >
                {t.subscribe[lang]}
              </button>
            </form>
          </div>

        </div>

        {/* Payment Providers & Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-slate-500 text-xs font-semibold">
          <p className="flex items-center gap-1">
            {t.rights[lang]} صنع بكل <Heart className="w-4 h-4 text-red-500 fill-current inline" /> في الجزائر.
          </p>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-white font-bold text-xs">البطاقة الذهبية</span>
            <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-white font-bold text-xs">CIB Card</span>
            <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-white font-bold text-xs">BaridiMob</span>
            <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-white font-bold text-xs">الدفع عند الاستلام (COD)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
