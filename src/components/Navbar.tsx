import React from 'react';
import { 
  ShoppingBag, 
  Globe, 
  Moon, 
  Sun, 
  User, 
  Home, 
  Search, 
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  Layers,
  Settings
} from 'lucide-react';

interface NavbarProps {
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  activeTab: 'home' | 'hubs' | 'catalog' | 'mystery' | 'dashboard' | 'admin' | 'faq';
  setActiveTab: (tab: 'home' | 'hubs' | 'catalog' | 'mystery' | 'dashboard' | 'admin' | 'faq') => void;
  cartCount: number;
  openCart: () => void;
  isAdmin?: boolean;
  logoUrl?: string;
  platformName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  darkMode,
  setDarkMode,
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  isAdmin = false,
  logoUrl = '/digt-mind-logo.svg',
  platformName = 'Digital Mind Hub'
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const t = {
    home: { ar: 'الرئيسية', en: 'Home' },
    hubs: { ar: 'الأنظمة الأربعة (Hubs)', en: 'The 4 Hubs' },
    catalog: { ar: 'المتجر (Marketplace)', en: 'Marketplace' },
    mystery: { ar: 'القسم الغامض 🎁', en: 'Mystery Box 🎁' },
    dashboard: { ar: 'حسابي', en: 'Dashboard' },
    admin: { ar: 'الإدارة العليا', en: 'Admin' },
    faq: { ar: 'الأسئلة الشائعة', en: 'FAQ' },
    cart: { ar: 'السلة', en: 'Cart' },
    subtitle: { ar: 'Digital Mind Hub - المنصة الأم، و Tajeer Dz هو متجرها الرسمي', en: 'Digital Mind Hub - the parent platform, with Tajeer Dz as its official store' }
  };

  const navItems = [
    { id: 'home', label: t.home[lang], icon: Home },
    { id: 'hubs', label: t.hubs[lang], icon: Layers },
    { id: 'catalog', label: t.catalog[lang], icon: Search },
    { id: 'mystery', label: t.mystery[lang], icon: Sparkles },
    { id: 'dashboard', label: t.dashboard[lang], icon: User },
    ...(isAdmin ? [{ id: 'admin', label: t.admin[lang], icon: Settings }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 glass border-b border-slate-200/80 dark:border-slate-800/80 shadow-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('home')}>
            <div className="relative w-13 h-13 rounded-2xl shadow-xl flex items-center justify-center transform group-hover:rotate-6 transition-all duration-300 overflow-hidden border border-purple-400/30">
              <img src={logoUrl} alt="Digital Mind Hub logo" className="w-13 h-13 object-cover" />
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 animate-pulse"></div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-2xl tracking-tight bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 bg-clip-text text-transparent">
                  {platformName}
                </span>
                <span className="bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-950 dark:to-indigo-950 text-purple-800 dark:text-purple-300 text-[10px] px-2.5 py-0.5 rounded-full font-black border border-purple-300 dark:border-purple-800 shadow-sm flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-500 inline" /> PLATFORM
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-bold hidden sm:block">
                {t.subtitle[lang]}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const isMystery = item.id === 'mystery';
              const isAdmin = item.id === 'admin';

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs xl:text-sm transition-all duration-300 relative group ${
                    isActive 
                      ? isMystery 
                        ? 'bg-gradient-to-r from-amber-500 to-purple-600 text-white shadow-lg shadow-amber-500/30'
                        : isAdmin
                        ? 'bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-100 dark:to-slate-200 text-white dark:text-slate-900 shadow-lg'
                        : 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' 
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-purple-600 dark:hover:text-purple-400'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isMystery && !isActive ? 'text-amber-500 animate-bounce' : ''}`} />
                  <span>{item.label}</span>
                  {isMystery && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions: Lang, Dark Mode, Cart, Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 font-black text-xs shadow-sm transition-all"
              title="تغيير اللغة / Change Language"
            >
              <Globe className="w-4 h-4 text-purple-600" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm transition-all"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400 animate-spin" /> : <Moon className="w-4 h-4 text-purple-600" />}
            </button>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm shadow-lg shadow-purple-600/30 hover:scale-105 transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline">{t.cart[lang]}</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-black shadow-sm animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-2 shadow-2xl animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-black text-sm transition-all ${
                  isActive 
                    ? 'bg-purple-600 text-white shadow-md' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
