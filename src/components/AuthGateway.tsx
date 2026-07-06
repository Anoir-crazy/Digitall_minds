import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  Landmark,
  Lock,
  Mail,
  Network,
  ShieldCheck,
  Store,
  User,
  Wand2
} from 'lucide-react';
import { authService } from '../services/authService';
import { isSupabaseConfigured } from '../lib/supabase';
import { resolveUserRole } from '../utils/accessControl';

interface AuthGatewayProps {
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
  onAuthenticated: (user: { name: string; email: string; role: string }) => void;
  logoUrl?: string;
  platformName?: string;
  storeName?: string;
}

export const AuthGateway: React.FC<AuthGatewayProps> = ({ lang, setLang, onAuthenticated, logoUrl = '/digt-mind-logo.svg', platformName = 'Digital Mind Hub', storeName = 'Tajeer Dz' }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'client' });

  const t = {
    badge: { ar: 'بوابة دخول مؤسسية آمنة', en: 'Secure Enterprise Access' },
    title: { ar: 'ادخل إلى عقل منصتك الرقمية', en: 'Enter Your Digital Operating Mind' },
    subtitle: {
      ar: 'Digital Mind Hub تجمع الخدمات، التقنية، الاستثمار، التعليم ومتجر Tajeer Dz في تجربة موحدة وآمنة.',
      en: 'Digital Mind Hub unifies services, technology, investment, learning, and Tajeer Dz in one secure experience.'
    },
    login: { ar: 'تسجيل الدخول', en: 'Sign In' },
    register: { ar: 'إنشاء حساب', en: 'Create Account' },
    name: { ar: 'الاسم الكامل', en: 'Full Name' },
    email: { ar: 'البريد الإلكتروني', en: 'Email Address' },
    password: { ar: 'كلمة المرور', en: 'Password' },
    role: { ar: 'نوع الحساب', en: 'Account Type' },
    client: { ar: 'عميل / صاحب مشروع', en: 'Client / Founder' },
    provider: { ar: 'مزود خدمة', en: 'Service Provider' },
    investor: { ar: 'مستثمر', en: 'Investor' },
    instructor: { ar: 'مدرب / خبير', en: 'Instructor / Expert' },
    submitLogin: { ar: 'الدخول إلى المنصة', en: 'Enter Platform' },
    submitRegister: { ar: 'إنشاء الحساب والدخول', en: 'Create Account & Enter' },
    demo: { ar: 'تجربة المنصة كزائر', en: 'Explore as Demo User' },
    adminDemo: { ar: 'تجربة لوحة الأدمن', en: 'Explore Admin Panel' },
    supabaseOn: { ar: 'قاعدة البيانات الحقيقية متصلة', en: 'Production Database Connected' },
    supabaseOff: { ar: 'وضع تجريبي آمن - جاهز للربط بقاعدة بيانات حقيقية', en: 'Safe Demo Mode - ready for real database connection' },
    switchToRegister: { ar: 'ليس لديك حساب؟ أنشئ حساباً الآن', en: 'No account? Create one now' },
    switchToLogin: { ar: 'لديك حساب؟ سجل الدخول', en: 'Already have an account? Sign in' },
    modules: {
      creative: { ar: 'الإبداع والإعلام', en: 'Creative Media' },
      tech: { ar: 'التطوير التقني', en: 'Tech Systems' },
      business: { ar: 'الأعمال والاستثمار', en: 'Business Growth' },
      store: { ar: 'متجر Tajeer Dz', en: 'Tajeer Dz Store' }
    },
    proof1: { ar: 'توجيه ذكي', en: 'AI Routing' },
    proof2: { ar: 'عقود وضمان', en: 'Contracts & Escrow' },
    proof3: { ar: 'تحكم كامل', en: 'Full Control' }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'register') {
        await authService.signUp(form.email, form.password, form.name || 'Digital Mind User');
      } else {
        await authService.signIn(form.email, form.password);
      }
      onAuthenticated({ name: form.name || 'Digital Mind User', email: form.email, role: resolveUserRole(form.email, form.role) });
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  const floatingModules = [
    { label: t.modules.creative[lang], icon: Wand2, className: 'top-[9%] left-[8%]', color: 'text-violet-200 border-violet-300/25 bg-violet-400/10' },
    { label: t.modules.tech[lang], icon: Network, className: 'top-[24%] right-[4%]', color: 'text-sky-200 border-sky-300/25 bg-sky-400/10' },
    { label: t.modules.business[lang], icon: Landmark, className: 'bottom-[25%] left-[2%]', color: 'text-emerald-200 border-emerald-300/25 bg-emerald-400/10' },
    { label: t.modules.store[lang], icon: Store, className: 'bottom-[9%] right-[10%]', color: 'text-amber-100 border-amber-300/30 bg-amber-400/10' }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 }
  };

  const formSpring = {
    type: 'spring' as const,
    stiffness: 180,
    damping: 18
  };

  return (
    <div className="min-h-screen overflow-hidden relative bg-[#07111f] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(12,25,43,0.96),rgba(10,18,32,0.94)),radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.16),transparent_32rem),radial-gradient(circle_at_80%_15%,rgba(139,92,246,0.15),transparent_30rem),radial-gradient(circle_at_70%_80%,rgba(20,184,166,0.14),transparent_28rem)]" />
      <div className="absolute inset-0 opacity-[0.16] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:56px_56px] auth-grid-pan" />
      <motion.div
        className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-300/10 blur-3xl"
        animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-10 h-72 w-72 rounded-full bg-teal-300/10 blur-3xl"
        animate={{ x: [0, 28, 0], y: [0, -18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <motion.div
            className="relative w-12 h-12 rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-sky-500/20 overflow-hidden border border-sky-300/20"
            whileHover={{ rotate: 6, scale: 1.08 }}
            transition={formSpring}
          >
            <img src={logoUrl} alt="Digital Mind Hub logo" className="w-12 h-12 object-cover" />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#07111f] animate-pulse" />
          </motion.div>
          <div>
            <h1 className="font-black text-xl leading-tight tracking-tight">{platformName}</h1>
            <p className="text-xs text-slate-400 font-bold">{storeName} official platform store</p>
          </div>
        </div>
        <motion.button
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          className="flex items-center gap-2 bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] px-4 py-2 rounded-2xl font-black text-sm backdrop-blur-xl transition-all"
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Globe className="w-4 h-4 text-sky-200" /> {lang === 'ar' ? 'English' : 'العربية'}
        </motion.button>
      </motion.header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 pt-4 lg:pt-10 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-center">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative min-h-[560px] hidden lg:flex items-center justify-center"
        >
          <div className="absolute inset-0 rounded-[48px] bg-white/[0.035] border border-white/10 backdrop-blur-sm shadow-2xl" />
          <div className="absolute w-[470px] h-[470px] rounded-full border border-sky-300/15 auth-spin-slow" />
          <div className="absolute w-[350px] h-[350px] rounded-full border border-teal-300/15 auth-spin-slow-reverse" />
          <div className="absolute w-[235px] h-[235px] rounded-full bg-gradient-to-br from-sky-500/12 via-indigo-500/10 to-teal-400/10 border border-white/10 blur-[0.2px]" />

          <motion.div
            className="relative z-10 w-56 h-56 rounded-[44px] bg-[#0a1728]/90 border border-white/10 shadow-2xl shadow-cyan-500/10 flex flex-col items-center justify-center text-center auth-float"
            whileHover={{ scale: 1.04, boxShadow: '0 26px 90px rgba(56,189,248,0.2)' }}
            transition={formSpring}
          >
            <div className="w-20 h-20 rounded-[28px] bg-gradient-to-br from-sky-400 via-indigo-500 to-teal-400 flex items-center justify-center mb-5 shadow-xl shadow-sky-500/20">
              <img src={logoUrl} alt="Digital Mind Hub logo" className="w-20 h-20 rounded-[28px] object-cover" />
            </div>
            <h2 className="font-black text-2xl">{platformName.split(' ').slice(0, 2).join(' ')}</h2>
            <p className="text-xs text-slate-400 font-bold mt-1">Operating Hub</p>
          </motion.div>

          {floatingModules.map((module, index) => {
            const Icon = module.icon;
            return (
              <motion.div
                key={module.label}
                className={`absolute ${module.className} auth-float-soft`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.35 + index * 0.12 }}
                whileHover={{ y: -6, scale: 1.04 }}
              >
                <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-xl shadow-xl ${module.color}`}>
                  <Icon className="w-5 h-5" />
                  <span className="font-black text-sm whitespace-nowrap">{module.label}</span>
                </div>
              </motion.div>
            );
          })}

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
            {[t.proof1[lang], t.proof2[lang], t.proof3[lang]].map((item) => (
              <div key={item} className="px-4 py-2 rounded-full bg-white/[0.055] border border-white/10 text-xs font-black text-slate-200 backdrop-blur-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> {item}
              </div>
            ))}
          </div>
        </motion.section>

        <section className="grid grid-cols-1 gap-6">
          <motion.div
            className="space-y-5"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-400/10 border border-sky-300/20 text-sky-100 text-xs font-black">
              <ShieldCheck className="w-4 h-4 text-emerald-300" /> {t.badge[lang]}
            </div>
            <div>
              <h2 className="text-4xl sm:text-6xl font-black leading-[1.05] tracking-tight mb-5">
                {t.title[lang]}
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-semibold">
                {t.subtitle[lang]}
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative bg-white/[0.075] backdrop-blur-2xl border border-white/10 rounded-[34px] p-5 sm:p-7 shadow-2xl shadow-black/30 overflow-hidden"
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.25, ease: 'easeOut' }}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent" />
            <div className="absolute -top-24 -right-20 w-64 h-64 rounded-full bg-sky-400/10 blur-3xl" />

            <div className="flex items-center gap-2 bg-[#07111f]/80 p-1.5 rounded-2xl mb-5 border border-white/10">
              <motion.button whileTap={{ scale: 0.97 }} onClick={() => setMode('login')} className={`flex-1 py-3 rounded-xl font-black text-sm transition-all ${mode === 'login' ? 'bg-sky-500 text-[#06101d] shadow-lg shadow-sky-500/20' : 'text-slate-400 hover:text-white'}`}>{t.login[lang]}</motion.button>
              <motion.button whileTap={{ scale: 0.97 }} onClick={() => setMode('register')} className={`flex-1 py-3 rounded-xl font-black text-sm transition-all ${mode === 'register' ? 'bg-sky-500 text-[#06101d] shadow-lg shadow-sky-500/20' : 'text-slate-400 hover:text-white'}`}>{t.register[lang]}</motion.button>
            </div>

            <div className={`mb-5 p-3 rounded-2xl border text-xs font-bold ${isSupabaseConfigured ? 'bg-emerald-400/10 border-emerald-300/25 text-emerald-100' : 'bg-amber-300/10 border-amber-300/25 text-amber-100'}`}>
              {isSupabaseConfigured ? t.supabaseOn[lang] : t.supabaseOff[lang]}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              <AnimatePresence mode="wait">
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <label className="block text-xs font-bold text-slate-300 mb-2">{t.name[lang]}</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-4 w-5 h-5 text-sky-200 group-focus-within:text-amber-200 transition-colors" />
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-[#07111f]/90 border border-white/10 rounded-2xl py-4 pl-12 pr-4 font-bold focus:outline-none focus:border-sky-300/70 transition-colors" />
                  </div>
                </motion.div>
              )}
              </AnimatePresence>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">{t.email[lang]}</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-4 w-5 h-5 text-sky-200 group-focus-within:text-amber-200 transition-colors" />
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@digitalmindhub.com" className="w-full bg-[#07111f]/90 border border-white/10 rounded-2xl py-4 pl-12 pr-4 font-bold focus:outline-none focus:border-sky-300/70 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">{t.password[lang]}</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-4 w-5 h-5 text-sky-200 group-focus-within:text-amber-200 transition-colors" />
                  <input type={showPassword ? 'text' : 'password'} required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" className="w-full bg-[#07111f]/90 border border-white/10 rounded-2xl py-4 pl-12 pr-12 font-bold focus:outline-none focus:border-sky-300/70 transition-colors" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-4 text-slate-400 hover:text-white">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <label className="block text-xs font-bold text-slate-300 mb-2">{t.role[lang]}</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full bg-[#07111f]/90 border border-white/10 rounded-2xl p-4 font-bold focus:outline-none focus:border-sky-300/70">
                    <option value="client">{t.client[lang]}</option>
                    <option value="provider">{t.provider[lang]}</option>
                    <option value="investor">{t.investor[lang]}</option>
                    <option value="instructor">{t.instructor[lang]}</option>
                  </select>
                </motion.div>
              )}
              </AnimatePresence>

              <motion.button disabled={loading} whileHover={{ y: -2, scale: 1.015 }} whileTap={{ scale: 0.98 }} className="w-full bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-300 hover:brightness-110 transition-all text-[#06101d] py-4 rounded-2xl font-black shadow-xl shadow-sky-500/20 flex items-center justify-center gap-2 disabled:opacity-60">
                {loading ? '...' : mode === 'login' ? t.submitLogin[lang] : t.submitRegister[lang]}
                <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </motion.button>
            </form>

            <motion.button
              onClick={() => onAuthenticated({ name: 'Demo User', email: 'demo@digitalmindhub.com', role: 'demo' })}
              className="w-full mt-4 bg-[#07111f]/80 hover:bg-[#0a1728] border border-white/10 text-slate-200 py-4 rounded-2xl font-black transition-all"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {t.demo[lang]}
            </motion.button>

            <motion.button
              onClick={() => onAuthenticated({ name: 'Digital Mind Admin', email: 'admin@digitalmindhub.com', role: 'super_admin' })}
              className="w-full mt-3 bg-emerald-400/10 hover:bg-emerald-400/15 border border-emerald-300/25 text-emerald-100 py-4 rounded-2xl font-black transition-all"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {t.adminDemo[lang]}
            </motion.button>

            <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="w-full mt-5 text-sm text-sky-100 hover:text-amber-200 font-black transition-colors">
              {mode === 'login' ? t.switchToRegister[lang] : t.switchToLogin[lang]}
            </button>
          </motion.div>
        </section>
      </main>
    </div>
  );
};