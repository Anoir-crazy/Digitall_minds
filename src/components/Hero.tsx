import React from 'react';
import { Search, Sparkles, Rocket, Zap, Layers, Briefcase, GraduationCap, ShoppingBag } from 'lucide-react';

interface HeroProps {
  lang: 'ar' | 'en';
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearch: (customQuery?: string) => void;
  setActiveTab: (tab: 'home' | 'hubs' | 'catalog' | 'mystery' | 'dashboard' | 'admin' | 'faq') => void;
  setSelectedHub?: (hub: 'creative' | 'tech' | 'business' | 'learning') => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  searchQuery,
  setSearchQuery,
  onSearch,
  setActiveTab,
  setSelectedHub
}) => {
  const t = {
    badge: { ar: '🚀 Digital Mind Hub - المنصة الأولى من نوعها في الجزائر بمستوى Startup', en: '🚀 Digital Mind Hub - Algeria’s First Startup-Level Digital Platform' },
    title1: { ar: 'أنا لا أقدم خدمة فقط...', en: 'I don’t just provide a service...' },
    title2: { ar: 'أنا أبني لك مشروعك من الصفر', en: 'I build your project from scratch' },
    subtitle: { 
      ar: 'Digital Mind Hub هي المنصة الأم التي تجمع الخدمات الإبداعية، التطوير التقني، الاستثمار، التعليم، ومتجرها الرسمي Tajeer Dz. كل ما تحتاجه للنجاح الرقمي في مكان واحد مدعوم بالذكاء الاصطناعي.', 
      en: 'Digital Mind Hub is the parent platform uniting creative services, tech dev, investment, learning, and its official store Tajeer Dz. Everything you need for digital success powered by AI.' 
    },
    aiPrompt: { ar: 'اسأل المساعد الذكي (مثال: "أحتاج تصميم شعار وموقع لشركتي"):', en: 'Ask Smart AI (e.g. "I need a logo and an app for my brand"):' },
    searchPlaceholder: { ar: 'أخبرني ماذا تحتاج لبناء مشروعك...', en: 'Tell me what you need to build your business...' },
    btnAI: { ar: 'تحليل وتوجيه ذكي', en: 'AI Smart Routing' },
    quickPrompts: { ar: 'توجيهات سريعة:', en: 'Quick Prompts:' },
    p1: { ar: '🎨 أحتاج تصميم شعار وهوية', en: '🎨 I need brand identity' },
    p2: { ar: '🌐 أريد متجر إلكتروني', en: '🌐 I want an ecommerce store' },
    p3: { ar: '🚀 أبحث عن فرصة استثمار', en: '🚀 I am looking for investment' },
    p4: { ar: '🎓 أريد دورة برمجة متقدمة', en: '🎓 I need web dev bootcamp' },

    ctaCreative: { ar: 'الإبداع والإعلام', en: 'Creative & Media' },
    ctaTech: { ar: 'التطوير التقني', en: 'Tech & Dev Hub' },
    ctaBusiness: { ar: 'الأعمال والاستثمار', en: 'Business & Growth' },
    ctaLearning: { ar: 'التعليم والمجتمع', en: 'Learning & Community' },
    ctaMarket: { ar: 'المتجر الشامل', en: 'Marketplace' },

    s1: { ar: '48M+ د.ج', en: '48M+ DZD' },
    s1Label: { ar: 'حجم التعاملات والاستثمارات', en: 'Total Volume & Investment' },
    s2: { ar: '14,250+', en: '14,250+' },
    s2Label: { ar: 'عميل ومستثمر موثق', en: 'Verified Clients & Investors' },
    s3: { ar: '5 أنظمة', en: '5 Hubs' },
    s3Label: { ar: 'مراكز رقمية متكاملة', en: 'Integrated Digital Hubs' },
    s4: { ar: '100% آمن', en: '100% Secure' },
    s4Label: { ar: 'عقود وضمان مالي', en: 'Smart Contracts & Escrow' }
  };

  const handlePromptClick = (text: string, hubTarget?: 'creative' | 'tech' | 'business' | 'learning') => {
    setSearchQuery(text);
    if (hubTarget && setSelectedHub) {
      setSelectedHub(hubTarget);
      setActiveTab('hubs');
    } else {
      onSearch(text);
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-purple-950/80 to-slate-950 text-white pt-12 pb-24 px-4 sm:px-6 lg:px-8 border-b border-purple-500/20">
      {/* Background Glow effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Titles */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-purple-900/40 border border-purple-400/30 text-amber-300 text-xs sm:text-sm font-black mb-8 shadow-xl animate-bounce">
            <Rocket className="w-4 h-4 text-emerald-400" />
            <span>{t.badge[lang]}</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight mb-6">
            <span className="text-slate-200">{t.title1[lang]}</span> <br />
            <span className="bg-gradient-to-r from-amber-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              {t.title2[lang]}
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed mb-10">
            {t.subtitle[lang]}
          </p>

          {/* Quick Hub Navigation Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-5xl mx-auto mb-12">
            
            <button
              onClick={() => { if (setSelectedHub) setSelectedHub('creative'); setActiveTab('hubs'); }}
              className="p-4 rounded-3xl bg-gradient-to-br from-purple-900/60 to-purple-800/40 border border-purple-500/40 hover:border-amber-400 hover:scale-105 transition-all shadow-lg text-center group"
            >
              <div className="w-10 h-10 rounded-2xl bg-purple-500/30 text-purple-300 flex items-center justify-center mx-auto mb-2 border border-purple-400/40 group-hover:bg-amber-500 group-hover:text-white transition-all">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xs sm:text-sm text-slate-100 block">{t.ctaCreative[lang]}</span>
              <span className="text-[10px] text-purple-300 block mt-0.5 font-semibold">تصميم، فيديو، تسويق</span>
            </button>

            <button
              onClick={() => { if (setSelectedHub) setSelectedHub('tech'); setActiveTab('hubs'); }}
              className="p-4 rounded-3xl bg-gradient-to-br from-blue-900/60 to-indigo-800/40 border border-blue-500/40 hover:border-amber-400 hover:scale-105 transition-all shadow-lg text-center group"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-500/30 text-blue-300 flex items-center justify-center mx-auto mb-2 border border-blue-400/40 group-hover:bg-amber-500 group-hover:text-white transition-all">
                <Layers className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xs sm:text-sm text-slate-100 block">{t.ctaTech[lang]}</span>
              <span className="text-[10px] text-blue-300 block mt-0.5 font-semibold">مواقع، تطبيقات، أنظمة</span>
            </button>

            <button
              onClick={() => { if (setSelectedHub) setSelectedHub('business'); setActiveTab('hubs'); }}
              className="p-4 rounded-3xl bg-gradient-to-br from-emerald-900/60 to-teal-800/40 border border-emerald-500/40 hover:border-amber-400 hover:scale-105 transition-all shadow-lg text-center group"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center mx-auto mb-2 border border-emerald-400/40 group-hover:bg-amber-500 group-hover:text-white transition-all">
                <Briefcase className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xs sm:text-sm text-slate-100 block">{t.ctaBusiness[lang]}</span>
              <span className="text-[10px] text-emerald-300 block mt-0.5 font-semibold">مستثمرون، استشارات</span>
            </button>

            <button
              onClick={() => { if (setSelectedHub) setSelectedHub('learning'); setActiveTab('hubs'); }}
              className="p-4 rounded-3xl bg-gradient-to-br from-amber-900/60 to-yellow-800/40 border border-amber-500/40 hover:border-amber-400 hover:scale-105 transition-all shadow-lg text-center group"
            >
              <div className="w-10 h-10 rounded-2xl bg-amber-500/30 text-amber-300 flex items-center justify-center mx-auto mb-2 border border-amber-400/40 group-hover:bg-amber-500 group-hover:text-white transition-all">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xs sm:text-sm text-slate-100 block">{t.ctaLearning[lang]}</span>
              <span className="text-[10px] text-amber-300 block mt-0.5 font-semibold">دورات، ماستر كلاس</span>
            </button>

            <button
              onClick={() => setActiveTab('catalog')}
              className="col-span-2 md:col-span-1 p-4 rounded-3xl bg-gradient-to-br from-rose-900/60 to-red-800/40 border border-rose-500/40 hover:border-amber-400 hover:scale-105 transition-all shadow-lg text-center group"
            >
              <div className="w-10 h-10 rounded-2xl bg-rose-500/30 text-rose-300 flex items-center justify-center mx-auto mb-2 border border-rose-400/40 group-hover:bg-amber-500 group-hover:text-white transition-all">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xs sm:text-sm text-slate-100 block">{t.ctaMarket[lang]}</span>
              <span className="text-[10px] text-rose-300 block mt-0.5 font-semibold">تأجير، سلع، منتجات</span>
            </button>

          </div>
        </div>

        {/* AI Smart Assistant Search Bar */}
        <div className="max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-2xl p-6 sm:p-8 rounded-[32px] shadow-2xl border-2 border-purple-500/40 text-slate-100 mb-12 relative">
          <div className="absolute -top-3.5 left-8 bg-gradient-to-r from-amber-500 to-purple-600 px-4 py-1 rounded-full text-[11px] font-black text-white shadow-md flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-300 fill-current" />
            <span>{t.aiPrompt[lang].split(' (')[0]}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-center mt-2">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-4 w-5 h-5 text-purple-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') onSearch(searchQuery); }}
                placeholder={t.searchPlaceholder[lang]}
                className="w-full bg-slate-950/90 border border-purple-500/30 rounded-2xl pl-12 pr-4 py-4 text-sm font-semibold focus:outline-none focus:border-amber-400 text-white placeholder-slate-500 shadow-inner"
              />
            </div>

            <button
              onClick={() => onSearch(searchQuery)}
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-purple-600/30 flex items-center justify-center gap-2 hover:scale-105 transition-all flex-shrink-0"
            >
              <Zap className="w-4 h-4 fill-current text-amber-300" />
              <span>{t.btnAI[lang]}</span>
            </button>
          </div>

          {/* Quick AI Chips */}
          <div className="mt-5 pt-4 border-t border-slate-800 flex items-center gap-2 overflow-x-auto whitespace-nowrap text-xs font-bold text-slate-400">
            <span className="flex items-center gap-1 text-purple-400 flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5" /> {t.quickPrompts[lang]}
            </span>
            <button
              onClick={() => handlePromptClick('تصميم شعار وهوية بصرية', 'creative')}
              className="bg-purple-950/60 border border-purple-500/30 hover:border-amber-400 text-purple-200 px-3.5 py-2 rounded-xl transition-all flex-shrink-0"
            >
              {t.p1[lang]}
            </button>
            <button
              onClick={() => handlePromptClick('تطوير متجر إلكتروني متقدم', 'tech')}
              className="bg-blue-950/60 border border-blue-500/30 hover:border-amber-400 text-blue-200 px-3.5 py-2 rounded-xl transition-all flex-shrink-0"
            >
              {t.p2[lang]}
            </button>
            <button
              onClick={() => handlePromptClick('الاستثمار في مشاريع LogiTech', 'business')}
              className="bg-emerald-950/60 border border-emerald-500/30 hover:border-amber-400 text-emerald-200 px-3.5 py-2 rounded-xl transition-all flex-shrink-0"
            >
              {t.p3[lang]}
            </button>
            <button
              onClick={() => handlePromptClick('دورة برمجة Full-Stack', 'learning')}
              className="bg-amber-950/60 border border-amber-500/30 hover:border-amber-400 text-amber-200 px-3.5 py-2 rounded-xl transition-all flex-shrink-0"
            >
              {t.p4[lang]}
            </button>
          </div>
        </div>

        {/* Quick Trust Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto text-center pt-6 border-t border-purple-500/20">
          <div className="p-5 rounded-3xl bg-slate-900/60 backdrop-blur-md border border-purple-500/20 shadow-lg">
            <h3 className="text-3xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-1">{t.s1[lang]}</h3>
            <p className="text-xs text-slate-400 font-bold">{t.s1Label[lang]}</p>
          </div>
          <div className="p-5 rounded-3xl bg-slate-900/60 backdrop-blur-md border border-purple-500/20 shadow-lg">
            <h3 className="text-3xl font-black bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-1">{t.s2[lang]}</h3>
            <p className="text-xs text-slate-400 font-bold">{t.s2Label[lang]}</p>
          </div>
          <div className="p-5 rounded-3xl bg-slate-900/60 backdrop-blur-md border border-purple-500/20 shadow-lg">
            <h3 className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-1">{t.s3[lang]}</h3>
            <p className="text-xs text-slate-400 font-bold">{t.s3Label[lang]}</p>
          </div>
          <div className="p-5 rounded-3xl bg-slate-900/60 backdrop-blur-md border border-purple-500/20 shadow-lg">
            <h3 className="text-3xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-1">{t.s4[lang]}</h3>
            <p className="text-xs text-slate-400 font-bold">{t.s4Label[lang]}</p>
          </div>
        </div>

      </div>
    </div>
  );
};
