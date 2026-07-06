import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EcosystemHubs } from './components/EcosystemHubs';
import { MysterySection } from './components/MysterySection';
import { MasterAdminDashboard } from './components/MasterAdminDashboard';
import { CategorySlider } from './components/CategorySlider';
import { ProductGrid } from './components/ProductGrid';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { UserDashboard } from './components/UserDashboard';
import { FAQSection } from './components/FAQSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AIChatbot } from './components/AIChatbot';
import { Footer } from './components/Footer';
import { ContractModal } from './components/ContractModal';
import { ToastContainer, ToastMessage } from './components/ToastContainer';
import { PRODUCTS, Product, HubItem, Course, InvestmentProject } from './data/mockData';
import { AuthGateway } from './components/AuthGateway';
import { isAdminUser } from './utils/accessControl';
import { getPlatformSettings, PlatformSettings } from './services/platformSettings';

export const App: React.FC = () => {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [darkMode, setDarkMode] = useState<boolean>(true); // Default to gorgeous dark mode for startup vibe
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(() => getPlatformSettings());
  const [activeTab, setActiveTab] = useState<'home' | 'hubs' | 'catalog' | 'mystery' | 'dashboard' | 'admin' | 'faq'>('home');
  const [selectedHub, setSelectedHub] = useState<'creative' | 'tech' | 'business' | 'learning'>('creative');

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<'all' | 'rent' | 'buy'>('all');

  // Catalog State
  const [products] = useState<Product[]>(PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & Wishlist States
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([PRODUCTS[0], PRODUCTS[1]]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  // Startup User Dashboard Lists
  const [requestedServices, setRequestedServices] = useState<HubItem[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [investedProjects, setInvestedProjects] = useState<InvestmentProject[]>([]);

  // PFE Contract State
  const [isContractOpen, setIsContractOpen] = useState<boolean>(false);
  const [contractCustomer, setContractCustomer] = useState<{ name: string; wilaya: string }>({ name: '', wilaya: '' });
  const [contractProduct, setContractProduct] = useState<{ product: Product; days: number; totalCost: number } | null>(null);

  // Live Toasts State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const addToast = (title: string, message: string, type: 'success' | 'warning' | 'info' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  // Handle HTML dir & lang attributes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Handle Dark Mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<PlatformSettings>;
      setPlatformSettings(customEvent.detail);
    };
    window.addEventListener('platform-settings-updated', handler);
    return () => window.removeEventListener('platform-settings-updated', handler);
  }, []);

  // Search Action from Hero / AI Routing
  const handleSearch = (customQuery?: string) => {
    const q = (customQuery || searchQuery).toLowerCase();
    if (q.includes('شعار') || q.includes('تصميم') || q.includes('فيديو') || q.includes('logo') || q.includes('branding')) {
      setSelectedHub('creative');
      setActiveTab('hubs');
    } else if (q.includes('موقع') || q.includes('تطبيق') || q.includes('متجر') || q.includes('app') || q.includes('web') || q.includes('erp')) {
      setSelectedHub('tech');
      setActiveTab('hubs');
    } else if (q.includes('استثمار') || q.includes('تمويل') || q.includes('مشروع') || q.includes('invest') || q.includes('logitech')) {
      setSelectedHub('business');
      setActiveTab('hubs');
    } else if (q.includes('دورة') || q.includes('تعليم') || q.includes('ماستر') || q.includes('course') || q.includes('bootcamp')) {
      setSelectedHub('learning');
      setActiveTab('hubs');
    } else {
      setActiveTab('catalog');
    }
  };

  // Add to Cart handler for Marketplace
  const handleAddToCart = (product: Product, days: number, totalCost: number) => {
    setCartItems(prev => [...prev, { product, days, totalCost }]);
    addToast(lang === 'ar' ? 'تمت الإضافة للسلة' : 'Added to Cart', `${product.title[lang]} (${days} أيام)`);
  };

  // Instant Checkout handler
  const handleInstantCheckout = (product: Product, days: number, totalCost: number) => {
    setCartItems([{ product, days, totalCost }]);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
    addToast(lang === 'ar' ? 'حجز فوري' : 'Instant Checkout', `توجيه إلى نافذة الدفع لـ ${product.title[lang]}`, 'info');
  };

  // Cart Drawer actions
  const handleRemoveCartItem = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
    addToast(lang === 'ar' ? 'تم الحذف' : 'Removed', 'تم إزالة العنصر من السلة', 'warning');
  };

  const handleUpdateCartDays = (index: number, days: number) => {
    setCartItems(prev => prev.map((item, i) => {
      if (i === index) {
        const cost = (item.product.pricePerDay || 0) * days;
        return { ...item, days, totalCost: cost };
      }
      return item;
    }));
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Select Service / Course / Investment from Hubs
  const handleSelectEcosystemService = (item: HubItem | Course | InvestmentProject, type: 'service' | 'course' | 'investment') => {
    if (type === 'service') {
      setRequestedServices(prev => [item as HubItem, ...prev]);
    } else if (type === 'course') {
      setEnrolledCourses(prev => [item as Course, ...prev]);
    } else if (type === 'investment') {
      setInvestedProjects(prev => [item as InvestmentProject, ...prev]);
    }
    setActiveTab('dashboard');
  };

  // Filter products based on search bar
  const filteredProducts = products.filter(p => {
    const matchQuery = searchQuery === '' || 
      p.title.ar.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.ar.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.en.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchQuery;
  });

  if (!currentUser) {
    return (
      <AuthGateway
        lang={lang}
        setLang={setLang}
        onAuthenticated={setCurrentUser}
        logoUrl={platformSettings.logoUrl}
        platformName={platformSettings.platformName}
        storeName={platformSettings.storeName}
      />
    );
  }

  const isAdmin = isAdminUser(currentUser);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col transition-colors duration-300 selection:bg-amber-500 selection:text-slate-950">
      
      {/* Sticky Navbar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItems.length}
        openCart={() => setIsCartOpen(true)}
        isAdmin={isAdmin}
        logoUrl={platformSettings.logoUrl}
        platformName={platformSettings.platformName}
      />

      <div className="bg-slate-950/90 border-b border-purple-500/20 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-slate-300">
          <span>
            {lang === 'ar' ? 'متصل الآن باسم:' : 'Signed in as:'} <span className="text-amber-300 font-black">{currentUser.name}</span> - {currentUser.email}
          </span>
          <button
            onClick={() => {
              setCurrentUser(null);
              addToast(lang === 'ar' ? 'تم تسجيل الخروج' : 'Signed out', lang === 'ar' ? 'يمكنك الدخول مجدداً في أي وقت' : 'You can sign in again anytime', 'info');
            }}
            className="bg-slate-900 hover:bg-rose-600 text-white px-4 py-2 rounded-xl transition-all"
          >
            {lang === 'ar' ? 'تسجيل الخروج' : 'Sign out'}
          </button>
        </div>
      </div>

      {/* Main Body */}
      <main className="flex-1">
        
        {activeTab === 'home' && (
          <div className="animate-fadeIn">
            <Hero
              lang={lang}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearch={handleSearch}
              setActiveTab={setActiveTab}
              setSelectedHub={(hub) => {
                setSelectedHub(hub);
                setActiveTab('hubs');
              }}
            />

            <EcosystemHubs
              lang={lang}
              selectedHub={selectedHub}
              setSelectedHub={setSelectedHub}
              onSelectService={handleSelectEcosystemService}
              addToast={addToast}
            />

            <div className="py-12 bg-slate-900/60 border-t border-b border-purple-500/20">
              <div className="text-center max-w-3xl mx-auto px-4 mb-8">
                <h2 className="text-3xl font-black text-white mb-2">
                  {lang === 'ar' ? 'المتجر الرسمي للمنصة (Tajeer Dz Store)' : 'Official Platform Store (Tajeer Dz)'}
                </h2>
                <p className="text-slate-400 text-sm font-medium">
                  {lang === 'ar' ? 'Tajeer Dz هو المتجر التابع لـ Digital Mind Hub لتأجير وشراء السلع والخدمات بضمان مالي 100%' : 'Tajeer Dz is the official Digital Mind Hub store for renting and buying goods and services with 100% financial guarantee'}
                </p>
              </div>

              <CategorySlider
                lang={lang}
                selectedCategory={'all'}
                setSelectedCategory={() => setActiveTab('catalog')}
              />
            </div>

            <TestimonialsSection lang={lang} />
            <FAQSection lang={lang} />
          </div>
        )}

        {activeTab === 'hubs' && (
          <div className="animate-fadeIn">
            <EcosystemHubs
              lang={lang}
              selectedHub={selectedHub}
              setSelectedHub={setSelectedHub}
              onSelectService={handleSelectEcosystemService}
              addToast={addToast}
            />
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="animate-fadeIn pt-12 pb-16 bg-slate-900/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
              <h1 className="text-4xl font-black text-white mb-2">
                {lang === 'ar' ? 'المتجر الشامل للسلع والمنتجات' : 'Marketplace & Equipment Store'}
              </h1>
              <p className="text-slate-400 text-sm font-semibold">
                {lang === 'ar' ? `نعرض حالياً ${filteredProducts.length} منتجات وعروض حصرية` : `Showing ${filteredProducts.length} premium listings`}
              </p>
            </div>

            <ProductGrid
              lang={lang}
              products={filteredProducts}
              onSelectProduct={setSelectedProduct}
              selectedTypeFilter={selectedTypeFilter}
              setSelectedTypeFilter={setSelectedTypeFilter}
            />
          </div>
        )}

        {activeTab === 'mystery' && (
          <div className="animate-fadeIn">
            <MysterySection lang={lang} addToast={addToast} />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="animate-fadeIn">
            <UserDashboard 
              lang={lang} 
              wishlist={wishlist}
              requestedServices={requestedServices}
              enrolledCourses={enrolledCourses}
              investedProjects={investedProjects}
              onSelectProduct={setSelectedProduct}
              onRemoveWishlist={(id) => setWishlist(prev => prev.filter(p => p.id !== id))} 
            />
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="animate-fadeIn">
            {isAdmin ? (
              <MasterAdminDashboard
                lang={lang}
                addToast={addToast}
                platformSettings={platformSettings}
                onPlatformSettingsChange={setPlatformSettings}
              />
            ) : (
              <div className="min-h-[70vh] flex items-center justify-center px-4">
                <div className="max-w-xl w-full bg-slate-900 border border-rose-500/30 rounded-[32px] p-8 text-center shadow-2xl">
                  <h2 className="text-2xl font-black text-white mb-3">{lang === 'ar' ? 'غير مصرح بالدخول' : 'Access Denied'}</h2>
                  <p className="text-slate-400 font-bold text-sm leading-relaxed mb-6">
                    {lang === 'ar'
                      ? 'لوحة الإدارة متاحة فقط لحسابات الأدمن. يتم التعرف عليك كأدمن عبر البريد المصرح به في VITE_ADMIN_EMAILS أو دور super_admin في قاعدة البيانات.'
                      : 'Admin dashboard is only available to admin accounts. Admins are identified by VITE_ADMIN_EMAILS or a super_admin database role.'}
                  </p>
                  <button onClick={() => setActiveTab('home')} className="bg-rose-600 hover:bg-rose-500 text-white px-6 py-3 rounded-2xl font-black">
                    {lang === 'ar' ? 'العودة للرئيسية' : 'Back Home'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="animate-fadeIn">
            <FAQSection lang={lang} />
          </div>
        )}

      </main>

      {/* Modals & Drawers */}
      {selectedProduct && (
        <ProductModal
          lang={lang}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onInstantCheckout={handleInstantCheckout}
        />
      )}

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveCartItem}
        onUpdateDays={handleUpdateCartDays}
        onProceedCheckout={handleProceedCheckout}
      />

      <CheckoutModal
        lang={lang}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onCompleteOrder={() => {
          setCartItems([]);
          setIsCheckoutOpen(false);
          setActiveTab('dashboard');
          addToast(lang === 'ar' ? 'تم تأكيد الطلب' : 'Order Confirmed', 'تم توجيهك إلى حسابك لمتابعة حالة التوصيل');
        }}
        onGenerateContract={(name, wilaya) => {
          if (cartItems.length > 0) {
            setContractCustomer({ name, wilaya });
            setContractProduct({
              product: cartItems[0].product,
              days: cartItems[0].days,
              totalCost: cartItems[0].totalCost
            });
            setIsContractOpen(true);
            addToast(lang === 'ar' ? 'توليد العقد' : 'Contract Generated', 'تم إعداد وثيقة التعاقد الرسمية بنجاح');
          }
        }}
      />

      {/* Legal Contract Modal */}
      <ContractModal
        lang={lang}
        isOpen={isContractOpen}
        onClose={() => setIsContractOpen(false)}
        product={contractProduct?.product || null}
        days={contractProduct?.days || 3}
        totalCost={contractProduct?.totalCost || 0}
        customerName={contractCustomer.name}
        customerWilaya={contractCustomer.wilaya}
      />

      {/* Floating AI Chatbot */}
      <AIChatbot lang={lang} />

      {/* Live Notifications Container */}
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts(prev => prev.filter(t => t.id !== id))}
      />

      {/* Footer */}
      <Footer
        lang={lang}
        setActiveTab={setActiveTab as any}
        logoUrl={platformSettings.logoUrl}
        platformName={platformSettings.platformName}
      />

    </div>
  );
};

export default App;
