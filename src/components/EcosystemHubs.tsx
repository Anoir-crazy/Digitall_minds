import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Briefcase, 
  GraduationCap, 
  Check, 
  Star, 
  TrendingUp, 
  Bot,
  Zap,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { 
  CREATIVE_SERVICES, 
  TECH_SERVICES, 
  INVESTMENT_PROJECTS, 
  COURSES_DATA, 
  HubItem, 
  InvestmentProject, 
  Course 
} from '../data/mockData';

interface EcosystemHubsProps {
  lang: 'ar' | 'en';
  selectedHub: 'creative' | 'tech' | 'business' | 'learning';
  setSelectedHub: (hub: 'creative' | 'tech' | 'business' | 'learning') => void;
  onSelectService: (item: HubItem | Course | InvestmentProject, type: 'service' | 'course' | 'investment') => void;
  addToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
}

export const EcosystemHubs: React.FC<EcosystemHubsProps> = ({
  lang,
  selectedHub,
  setSelectedHub,
  onSelectService,
  addToast
}) => {
  const [aiAnalysisOpen, setAiAnalysisOpen] = useState(false);
  const [userProjectInput, setUserProjectInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<{
    summary: { ar: string; en: string };
    recommendedHubs: ('creative' | 'tech' | 'business' | 'learning')[];
    recommendedItems: (HubItem | Course)[];
  } | null>(null);

  const t = {
    title: { ar: 'الأنظمة الأربعة المتكاملة (Ecosystem Hubs)', en: 'The 4 Integrated Hubs' },
    subtitle: { ar: 'اختر النظام الذي ترغب في استكشافه أو استخدم محلل الأعمال الذكي لبناء خطتك', en: 'Select a hub to explore or use AI Business Analyzer to build your plan' },
    hub1: { ar: 'الإبداع والإعلام', en: 'Creative & Media' },
    hub2: { ar: 'التطوير التقني', en: 'Tech & Dev' },
    hub3: { ar: 'الأعمال والاستثمار', en: 'Business & Growth' },
    hub4: { ar: 'التعليم والمجتمع', en: 'Learning & Community' },
    btnAI: { ar: 'محلل المشاريع بالذكاء الاصطناعي', en: 'AI Business Analyzer' },
    aiModalTitle: { ar: 'تحليل وتوجيه مشروعك بالذكاء الاصطناعي', en: 'AI Project Analysis & Matching' },
    aiInputPlace: { ar: 'صف مشروعك بالتفصيل (مثال: "أريد إطلاق تطبيق لتوصيل الطعام الصحي في وهران و أحتاج تمويل وتصميم وشعار")...', en: 'Describe your project (e.g. "I want to launch a food delivery app in Oran and need branding and funding")...' },
    analyzeBtn: { ar: 'تحليل وتوليد الخطة', en: 'Analyze & Generate Roadmap' },
    analyzing: { ar: 'جاري تحليل المعطيات وربط الأنظمة الخمسة...', en: 'Analyzing data and matching ecosystem hubs...' },
    aiRecTitle: { ar: 'الخطة الاستراتيجية المقترحة لمشروعك:', en: 'Recommended Strategic Roadmap:' },
    requestBtn: { ar: 'طلب الخدمة / الاستثمار', en: 'Request Service / Invest' },
    dzd: { ar: 'د.ج', en: 'DZD' },
    duration: { ar: 'المدة:', en: 'Duration:' },
    target: { ar: 'المستهدف:', en: 'Target:' },
    raised: { ar: 'تم جمعه:', en: 'Raised:' },
    equity: { ar: 'الحصة:', en: 'Equity:' },
    roi: { ar: 'العائد السنوي المتوقع:', en: 'Expected ROI:' },
    enroll: { ar: 'سجل في الدورة', en: 'Enroll Now' }
  };

  const handleAIAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProjectInput.trim()) return;
    setAnalyzing(true);
    setAiResult(null);

    setTimeout(() => {
      setAnalyzing(false);
      setAiResult({
        summary: {
          ar: `مشروع واعد جداً! بناءً على الوصف، نوصي بالبدء فوراً بباقة الهوية البصرية من مركز الإبداع، متبوعة بطلب تطبيق الهاتف من مركز التطوير، مع تسجيل مؤسس المشروع في الماستر كلاس.`,
          en: `Highly promising venture! Based on your description, we recommend starting with the Brand Identity package, followed by ordering the Mobile App, while enrolling in the Masterclass.`
        },
        recommendedHubs: ['creative', 'tech', 'learning'],
        recommendedItems: [CREATIVE_SERVICES[0], TECH_SERVICES[1], COURSES_DATA[1]]
      });
      addToast(lang === 'ar' ? 'تم التحليل بنجاح' : 'Analysis Complete', lang === 'ar' ? 'تم توليد خطة تطوير مشروعك' : 'Roadmap generated successfully');
    }, 1500);
  };

  return (
    <div className="py-16 bg-slate-900/40 min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & AI Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-slate-950/80 p-6 sm:p-8 rounded-[32px] border border-purple-500/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-400/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> ECOSYSTEM HUBS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">{t.title[lang]}</h2>
            <p className="text-sm sm:text-base text-slate-400 font-medium">{t.subtitle[lang]}</p>
          </div>

          <button
            onClick={() => setAiAnalysisOpen(true)}
            className="bg-gradient-to-r from-amber-500 via-purple-600 to-indigo-600 text-white px-6 py-4 rounded-2xl font-black text-sm shadow-xl shadow-amber-500/20 flex items-center gap-2 hover:scale-105 transition-all flex-shrink-0"
          >
            <Bot className="w-5 h-5 animate-bounce text-amber-300" />
            <span>{t.btnAI[lang]}</span>
          </button>
        </div>

        {/* AI Analyzer Modal */}
        {aiAnalysisOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-slate-900 rounded-[32px] max-w-3xl w-full p-6 sm:p-8 border-2 border-purple-500/50 shadow-2xl space-y-6 relative">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/40">
                    <Bot className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-white">{t.aiModalTitle[lang]}</h3>
                    <p className="text-xs text-slate-400 font-medium">خوارزميات الذكاء الاصطناعي تحلل متطلباتك وتربطها بالأنظمة الخمسة</p>
                  </div>
                </div>
                <button onClick={() => setAiAnalysisOpen(false)} className="text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800">✕</button>
              </div>

              <form onSubmit={handleAIAnalyze} className="space-y-4">
                <textarea
                  rows={4}
                  value={userProjectInput}
                  onChange={(e) => setUserProjectInput(e.target.value)}
                  placeholder={t.aiInputPlace[lang]}
                  className="w-full bg-slate-950/90 border border-purple-500/40 rounded-2xl p-4 text-sm font-semibold text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 shadow-inner"
                ></textarea>

                <button
                  type="submit"
                  disabled={analyzing}
                  className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 text-white py-4 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-105 transition-all disabled:opacity-50"
                >
                  <Zap className="w-4 h-4 text-amber-300 fill-current" />
                  <span>{analyzing ? t.analyzing[lang] : t.analyzeBtn[lang]}</span>
                </button>
              </form>

              {aiResult && (
                <div className="p-6 bg-purple-950/40 rounded-3xl border border-purple-500/30 space-y-4 animate-scaleIn">
                  <h4 className="font-black text-amber-300 text-base flex items-center gap-2">
                    <Sparkles className="w-5 h-5" /> {t.aiRecTitle[lang]}
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed font-semibold bg-slate-900/80 p-4 rounded-2xl border border-purple-500/20">
                    {aiResult.summary[lang]}
                  </p>

                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-bold text-slate-400">الخدمات والدورات المقترحة خصيصاً لك:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {aiResult.recommendedItems.map((recItem) => (
                        <div key={recItem.id} className="bg-slate-900 p-4 rounded-2xl border border-purple-500/30 flex items-center gap-3">
                          <img src={recItem.image} alt={recItem.title[lang]} className="w-12 h-12 rounded-xl object-cover border border-purple-500/20" />
                          <div className="flex-1">
                            <h5 className="font-black text-xs text-white line-clamp-1">{recItem.title[lang]}</h5>
                            <span className="text-[10px] text-amber-400 font-bold block">{recItem.price?.toLocaleString()} {t.dzd[lang]}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab Navigation for Hubs */}
        <div className="flex border-b border-slate-800 mb-10 overflow-x-auto gap-2 pb-3">
          {[
            { id: 'creative', label: t.hub1[lang], icon: Sparkles, color: 'from-purple-600 to-indigo-600' },
            { id: 'tech', label: t.hub2[lang], icon: Layers, color: 'from-blue-600 to-indigo-600' },
            { id: 'business', label: t.hub3[lang], icon: Briefcase, color: 'from-emerald-600 to-teal-600' },
            { id: 'learning', label: t.hub4[lang], icon: GraduationCap, color: 'from-amber-600 to-orange-600' },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSel = selectedHub === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedHub(tab.id as any)}
                className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-black text-sm transition-all flex-shrink-0 ${
                  isSel ? `bg-gradient-to-r ${tab.color} text-white shadow-lg` : 'bg-slate-950/60 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Hub 1: Creative & Media */}
        {selectedHub === 'creative' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {CREATIVE_SERVICES.map((item) => (
              <div key={item.id} className="bg-slate-950/80 rounded-3xl p-6 border border-purple-500/30 hover:border-amber-400 shadow-xl flex flex-col justify-between space-y-4 group transition-all">
                <div>
                  <div className="relative h-48 rounded-2xl overflow-hidden mb-4 border border-purple-500/20">
                    <img src={item.image} alt={item.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 right-3 bg-purple-600 text-white text-[10px] px-3 py-1 rounded-full font-black shadow-md">
                      {item.tags[0][lang]}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-purple-400" /> {item.duration?.[lang]}</span>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{item.rating} ({item.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="font-black text-lg text-white mb-2 line-clamp-2 leading-tight">{item.title[lang]}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium mb-4">{item.subtitle[lang]}</p>

                  <div className="space-y-1.5 mb-4 bg-slate-900/90 p-3.5 rounded-2xl border border-purple-500/20">
                    {item.features.map((feat, i) => (
                      <p key={i} className="text-xs text-purple-200 font-semibold flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span>{feat[lang]}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block font-bold">التكلفة الإجمالية</span>
                    <span className="text-xl font-black text-amber-400">{item.price?.toLocaleString()} {t.dzd[lang]}</span>
                  </div>
                  <button
                    onClick={() => {
                      onSelectService(item, 'service');
                      addToast(lang === 'ar' ? 'طلب الخدمة' : 'Service Requested', `تم تحويل طلب ${item.title[lang]} إلى قائمة الحساب`);
                    }}
                    className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-3 rounded-2xl font-black text-xs shadow-lg shadow-purple-600/30 flex items-center gap-1.5 transition-all"
                  >
                    <span>{t.requestBtn[lang]}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Hub 2: Tech & Dev */}
        {selectedHub === 'tech' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {TECH_SERVICES.map((item) => (
              <div key={item.id} className="bg-slate-950/80 rounded-3xl p-6 border border-blue-500/30 hover:border-amber-400 shadow-xl flex flex-col justify-between space-y-4 group transition-all">
                <div>
                  <div className="relative h-48 rounded-2xl overflow-hidden mb-4 border border-blue-500/20">
                    <img src={item.image} alt={item.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 right-3 bg-blue-600 text-white text-[10px] px-3 py-1 rounded-full font-black shadow-md">
                      {item.tags[0][lang]}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-blue-400" /> {item.duration?.[lang]}</span>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{item.rating} ({item.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="font-black text-lg text-white mb-2 line-clamp-2 leading-tight">{item.title[lang]}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium mb-4">{item.subtitle[lang]}</p>

                  <div className="space-y-1.5 mb-4 bg-slate-900/90 p-3.5 rounded-2xl border border-blue-500/20">
                    {item.features.map((feat, i) => (
                      <p key={i} className="text-xs text-blue-200 font-semibold flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span>{feat[lang]}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block font-bold">التكلفة الإجمالية</span>
                    <span className="text-xl font-black text-amber-400">{item.price?.toLocaleString()} {t.dzd[lang]}</span>
                  </div>
                  <button
                    onClick={() => {
                      onSelectService(item, 'service');
                      addToast(lang === 'ar' ? 'طلب التطوير' : 'Dev Requested', `تم تحويل طلب ${item.title[lang]} إلى فريق التطوير`);
                    }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-2xl font-black text-xs shadow-lg shadow-blue-600/30 flex items-center gap-1.5 transition-all"
                  >
                    <span>{t.requestBtn[lang]}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Hub 3: Business & Growth (Investments) */}
        {selectedHub === 'business' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {INVESTMENT_PROJECTS.map((proj) => (
              <div key={proj.id} className="bg-slate-950/80 rounded-3xl p-6 border border-emerald-500/30 hover:border-amber-400 shadow-xl flex flex-col justify-between space-y-4 group transition-all">
                <div>
                  <div className="relative h-48 rounded-2xl overflow-hidden mb-4 border border-emerald-500/20">
                    <img src={proj.image} alt={proj.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] px-3 py-1 rounded-full font-black shadow-md flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> استثمار ناشئ
                    </span>
                  </div>

                  <h3 className="font-black text-lg text-white mb-2 line-clamp-1">{proj.title[lang]}</h3>
                  <span className="text-xs text-emerald-400 font-bold block mb-3">{proj.category[lang]}</span>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium mb-4 line-clamp-3">{proj.description[lang]}</p>

                  <div className="grid grid-cols-2 gap-3 bg-slate-900/90 p-3.5 rounded-2xl border border-emerald-500/20 mb-4 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-500 block font-bold">{t.target[lang]}</span>
                      <span className="font-black text-white">{proj.targetAmount.toLocaleString()} {t.dzd[lang]}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block font-bold">{t.raised[lang]}</span>
                      <span className="font-black text-emerald-400">{proj.raisedAmount.toLocaleString()} {t.dzd[lang]}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block font-bold">{t.equity[lang]}</span>
                      <span className="font-black text-amber-400">{proj.equityOffered}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block font-bold">{t.roi[lang]}</span>
                      <span className="font-black text-indigo-400">{proj.roiExpected}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <img src={proj.founder.avatar} alt={proj.founder.name[lang]} className="w-10 h-10 rounded-full object-cover border border-emerald-500/30" />
                    <div>
                      <span className="font-extrabold text-xs text-white block flex items-center gap-1">
                        {proj.founder.name[lang]} {proj.founder.verified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 inline" />}
                      </span>
                      <span className="text-[10px] text-slate-500 block font-bold">{proj.founder.role[lang]}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block font-bold">الحد الأدنى للاستثمار</span>
                    <span className="text-base font-black text-emerald-400">{proj.minInvestment.toLocaleString()} {t.dzd[lang]}</span>
                  </div>
                  <button
                    onClick={() => {
                      onSelectService(proj, 'investment');
                      addToast(lang === 'ar' ? 'طلب استثمار' : 'Investment Requested', `تم تقديم طلب استثمار في ${proj.title[lang]}`);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-2xl font-black text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-1.5 transition-all"
                  >
                    <span>{lang === 'ar' ? 'استثمر الآن' : 'Invest Now'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Hub 4: Learning & Community */}
        {selectedHub === 'learning' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {COURSES_DATA.map((course) => (
              <div key={course.id} className="bg-slate-950/80 rounded-3xl p-6 border border-amber-500/30 hover:border-amber-400 shadow-xl flex flex-col justify-between space-y-4 group transition-all">
                <div>
                  <div className="relative h-48 rounded-2xl overflow-hidden mb-4 border border-amber-500/20">
                    <img src={course.image} alt={course.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 right-3 bg-amber-500 text-slate-950 text-[10px] px-3 py-1 rounded-full font-black shadow-md">
                      {course.category[lang]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-amber-400" /> {course.durationHours} ساعة تدريبية</span>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{course.rating} ({course.studentsCount} طالب)</span>
                    </div>
                  </div>

                  <h3 className="font-black text-lg text-white mb-2 line-clamp-2 leading-tight">{course.title[lang]}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium mb-4 line-clamp-2">{course.description[lang]}</p>

                  <div className="flex items-center gap-3 pt-2 border-t border-slate-800/80">
                    <img src={course.instructor.avatar} alt={course.instructor.name[lang]} className="w-10 h-10 rounded-full object-cover border border-amber-500/30" />
                    <div>
                      <span className="font-extrabold text-xs text-white block">{course.instructor.name[lang]}</span>
                      <span className="text-[10px] text-amber-400 block font-semibold">{course.instructor.bio[lang]}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block font-bold">رسوم الدورة</span>
                    <span className="text-xl font-black text-amber-400">{course.price.toLocaleString()} {t.dzd[lang]}</span>
                  </div>
                  <button
                    onClick={() => {
                      onSelectService(course, 'course');
                      addToast(lang === 'ar' ? 'تسجيل في دورة' : 'Course Enrollment', `تم تسجيلك في ${course.title[lang]}`);
                    }}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-black text-xs shadow-lg shadow-amber-500/30 flex items-center gap-1.5 transition-all"
                  >
                    <span>{t.enroll[lang]}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
