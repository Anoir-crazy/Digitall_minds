import React, { useState } from 'react';
import { Bell, MessageSquare, Star, Search, Newspaper, BadgePercent, Share2, Code2, ShieldAlert, Smartphone, Upload, UserCheck, Workflow, FileText, CheckCircle, Camera, Send } from 'lucide-react';
import { SERVICE_PIPELINE, NOTIFICATION_TEMPLATES, SEO_PAGES, BLOG_POSTS, COUPONS, AFFILIATE_STATS, API_ENDPOINTS, FRAUD_RULES, MOBILE_APP_MODULES } from '../data/productionData';

interface ProductionSuiteProps {
  lang: 'ar' | 'en';
  addToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
}

export const ProductionSuite: React.FC<ProductionSuiteProps> = ({ lang, addToast }) => {
  const [active, setActive] = useState<'kyc' | 'workflow' | 'chat' | 'reviews' | 'seo' | 'growth' | 'api' | 'fraud' | 'mobile'>('kyc');
  const [uploadedFile, setUploadedFile] = useState('لا يوجد ملف مرفوع بعد');

  const tabs = [
    { id: 'kyc', label: { ar: 'الدخول وKYC', en: 'Auth & KYC' }, icon: UserCheck },
    { id: 'workflow', label: { ar: 'مسار الطلبات', en: 'Workflow' }, icon: Workflow },
    { id: 'chat', label: { ar: 'الدردشة والإشعارات', en: 'Chat & Notifications' }, icon: Bell },
    { id: 'reviews', label: { ar: 'التقييمات والعقود', en: 'Reviews & Contracts' }, icon: Star },
    { id: 'seo', label: { ar: 'SEO والمدونة', en: 'SEO & Blog' }, icon: Search },
    { id: 'growth', label: { ar: 'النمو والعمولات', en: 'Growth' }, icon: BadgePercent },
    { id: 'api', label: { ar: 'API والتكاملات', en: 'API' }, icon: Code2 },
    { id: 'fraud', label: { ar: 'مكافحة الاحتيال', en: 'Fraud' }, icon: ShieldAlert },
    { id: 'mobile', label: { ar: 'تطبيق الهاتف', en: 'Mobile App' }, icon: Smartphone }
  ] as const;

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-slate-900/90 p-8 rounded-3xl border border-indigo-500/30 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="font-black text-2xl text-white flex items-center gap-2">
              <CheckCircle className="w-7 h-7 text-emerald-400" /> {lang === 'ar' ? 'حزمة التشغيل العالمية الكاملة' : 'Complete Global Production Suite'}
            </h3>
            <p className="text-xs text-slate-400 font-bold mt-2">
              {lang === 'ar' ? 'كل ما يلزم لتحويل Digital Mind Hub إلى منصة تشغيل حقيقية: تسجيل، KYC، طلبات، دردشة، SEO، API، حماية وتطبيق.' : 'Everything needed to operate Digital Mind Hub: auth, KYC, workflows, chat, SEO, API, security, and mobile readiness.'}
            </p>
          </div>
          <button
            onClick={() => addToast('Production Checklist', 'تم تفعيل جميع وحدات التشغيل الاحترافية', 'success')}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-3 rounded-2xl font-black text-sm shadow-lg"
          >
            {lang === 'ar' ? 'تفعيل كل الوحدات' : 'Activate All Modules'}
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 border-b border-slate-800">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs flex-shrink-0 border transition-all ${selected ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'}`}
              >
                <Icon className="w-4 h-4" /> {tab.label[lang]}
              </button>
            );
          })}
        </div>

        {active === 'kyc' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-950 rounded-3xl border border-slate-800">
              <h4 className="font-black text-white text-lg mb-4">{lang === 'ar' ? 'بوابة تسجيل الدخول والتوثيق' : 'Login & Verification Gateway'}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                {['Email', 'Phone OTP', 'Google'].map((x) => <div key={x} className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 font-black text-sm text-center">{x}</div>)}
              </div>
              <div className="space-y-3">
                {['بطاقة الهوية', 'السجل التجاري', 'رخصة السياقة', 'إثبات العنوان'].map((doc) => <div key={doc} className="flex items-center justify-between p-3 bg-slate-900 rounded-xl"><span className="text-sm text-white font-bold">{doc}</span><CheckCircle className="w-5 h-5 text-emerald-400" /></div>)}
              </div>
            </div>
            <div className="p-6 bg-slate-950 rounded-3xl border border-slate-800">
              <h4 className="font-black text-white text-lg mb-4">{lang === 'ar' ? 'رفع الملفات والصور' : 'File & Image Upload'}</h4>
              <label className="block border-2 border-dashed border-indigo-500/40 rounded-3xl p-8 text-center cursor-pointer hover:border-amber-400 transition-all">
                <Upload className="w-10 h-10 text-indigo-300 mx-auto mb-3" />
                <span className="text-sm font-black text-white block">{lang === 'ar' ? 'اختر ملفاً من جهازك' : 'Choose a file from your device'}</span>
                <span className="text-xs text-slate-500 font-bold block mt-1">{uploadedFile}</span>
                <input type="file" className="hidden" onChange={(e) => setUploadedFile(e.target.files?.[0]?.name || 'No file')} />
              </label>
              <button onClick={() => addToast('Storage', 'تمت محاكاة رفع الملف إلى Supabase Storage', 'info')} className="w-full mt-4 bg-indigo-600 text-white py-3 rounded-2xl font-black">Upload to Storage</button>
            </div>
          </div>
        )}

        {active === 'workflow' && (
          <div className="space-y-5">
            {SERVICE_PIPELINE.map((step) => (
              <div key={step.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
                <div className="flex justify-between mb-2"><span className="font-black text-white">{step.label[lang]}</span><span className="font-black text-amber-300">{step.count}</span></div>
                <div className="h-3 bg-slate-900 rounded-full overflow-hidden"><div className="h-full" style={{ width: `${Math.min(step.count, 80)}%`, backgroundColor: step.color }} /></div>
              </div>
            ))}
          </div>
        )}

        {active === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 h-96 flex flex-col">
              <h4 className="font-black text-white mb-4 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-indigo-300" /> Live Support Chat</h4>
              <div className="flex-1 space-y-3 overflow-y-auto">
                <div className="p-3 bg-slate-900 rounded-2xl text-sm font-bold text-white">مرحباً، هل يمكنني معرفة حالة طلبي؟</div>
                <div className="p-3 bg-indigo-600 rounded-2xl text-sm font-bold text-white ml-8">طلبك في مرحلة التنفيذ وسيصلك إشعار عند التسليم.</div>
              </div>
              <button onClick={() => addToast('Chat', 'تم إرسال رسالة دعم جديدة', 'success')} className="mt-4 bg-indigo-600 py-3 rounded-2xl font-black flex items-center justify-center gap-2"><Send className="w-4 h-4" /> Send</button>
            </div>
            <div className="space-y-3">
              {NOTIFICATION_TEMPLATES.map((n) => <div key={n.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex justify-between"><span className="font-black text-white">{n.title[lang]}</span><span className="text-xs text-emerald-300 font-bold">{n.channel}</span></div>)}
            </div>
          </div>
        )}

        {active === 'reviews' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[5, 4, 5].map((rating, i) => <div key={i} className="p-6 bg-slate-950 rounded-3xl border border-slate-800"><div className="flex text-amber-400 mb-3">{Array.from({ length: rating }).map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}</div><p className="text-sm text-slate-300 font-bold">خدمة ممتازة، تسليم محترف، وتجربة موثوقة.</p></div>)}
            <div className="md:col-span-3 p-5 bg-emerald-500/10 rounded-2xl border border-emerald-500/30 flex items-center justify-between"><span className="text-white font-black flex items-center gap-2"><FileText className="w-5 h-5" /> QR Contract Verification Ready</span><span className="text-emerald-300 font-black">ACTIVE</span></div>
          </div>
        )}

        {active === 'seo' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">{SEO_PAGES.map((p) => <div key={p.slug} className="p-4 bg-slate-950 rounded-2xl border border-slate-800"><h4 className="font-black text-white">{p.title}</h4><p className="text-xs text-slate-400">{p.slug} - SEO Score {p.score}</p></div>)}</div>
            <div className="space-y-3">{BLOG_POSTS.map((p) => <div key={p.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center gap-3"><Newspaper className="w-5 h-5 text-amber-300" /><div><h4 className="font-black text-white">{p.title[lang]}</h4><p className="text-xs text-slate-400">{p.category} - {p.status} - {p.views} views</p></div></div>)}</div>
          </div>
        )}

        {active === 'growth' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">{COUPONS.map((c) => <div key={c.code} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex justify-between"><span className="font-black text-white">{c.code}</span><span className="text-amber-300 font-black">{c.discount}</span></div>)}</div>
            <div className="space-y-3">{AFFILIATE_STATS.map((a) => <div key={a.code} className="p-4 bg-slate-950 rounded-2xl border border-slate-800"><h4 className="font-black text-white flex gap-2"><Share2 className="w-4 h-4" />{a.owner}</h4><p className="text-xs text-slate-400">{a.clicks} clicks / {a.conversions} conversions / {a.earned.toLocaleString()} DZD</p></div>)}</div>
          </div>
        )}

        {active === 'api' && <div className="space-y-3">{API_ENDPOINTS.map((e) => <div key={e.path} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex justify-between"><span className="font-mono text-indigo-200 font-black">{e.method} {e.path}</span><span className="text-xs text-emerald-300 font-black">{e.scope}</span></div>)}</div>}

        {active === 'fraud' && <div className="space-y-3">{FRAUD_RULES.map((r) => <div key={r.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800"><div className="flex justify-between"><span className="font-black text-white">{r.name[lang]}</span><span className="text-rose-300 font-black">Risk {r.risk}</span></div><div className="h-2 bg-slate-900 rounded-full mt-3"><div className="h-full bg-rose-500 rounded-full" style={{ width: `${r.risk}%` }} /></div></div>)}</div>}

        {active === 'mobile' && <div className="space-y-4">{MOBILE_APP_MODULES.map((m) => <div key={m.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800"><div className="flex justify-between mb-2"><span className="font-black text-white flex gap-2"><Camera className="w-4 h-4 text-indigo-300" />{m.label[lang]}</span><span className="text-amber-300 font-black">{m.progress}%</span></div><div className="h-3 bg-slate-900 rounded-full"><div className="h-full bg-gradient-to-r from-indigo-500 to-amber-400 rounded-full" style={{ width: `${m.progress}%` }} /></div></div>)}</div>}
      </div>
    </div>
  );
};