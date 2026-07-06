import React, { useState } from 'react';
import { Product, CATEGORIES, WILAYAS } from '../data/mockData';
import { PlusCircle, DollarSign, TrendingUp, CheckCircle, Upload, Sparkles, Package } from 'lucide-react';

interface BecomeLessorProps {
  lang: 'ar' | 'en';
  onAddProduct: (product: Product) => void;
}

export const BecomeLessor: React.FC<BecomeLessorProps> = ({ lang, onAddProduct }) => {
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    titleAr: '',
    titleEn: '',
    category: 'vehicles',
    type: 'both' as 'rent' | 'buy' | 'both',
    pricePerDay: '',
    buyPrice: '',
    securityDeposit: '',
    wilaya: '16',
    descAr: '',
    descEn: '',
    spec1Ar: '',
    spec1En: '',
    spec2Ar: '',
    spec2En: '',
    imageUrl: ''
  });

  const t = {
    headerTitle: { ar: 'كن مؤجراً وابدأ في جني الأرباح', en: 'Become a Lessor & Start Earning' },
    headerSubtitle: { ar: 'اعرض سيارتك، شقتك، أو معداتك أمام آلاف العملاء يومياً في جميع ولايات الجزائر', en: 'List your car, apartment, or tools to thousands of daily customers across Algeria' },
    formTitle: { ar: 'إضافة إعلان / منتج جديد', en: 'Add New Listing / Product' },
    titleAr: { ar: 'عنوان الإعلان (بالعربية)', en: 'Title (Arabic)' },
    titleEn: { ar: 'عنوان الإعلان (بالإنجليزية)', en: 'Title (English)' },
    category: { ar: 'التصنيف', en: 'Category' },
    type: { ar: 'نوع المعاملة', en: 'Transaction Type' },
    priceDay: { ar: 'سعر التأجير اليومي (د.ج)', en: 'Daily Rent Price (DZD)' },
    buyPrice: { ar: 'سعر البيع (د.ج)', en: 'Buy Price (DZD)' },
    deposit: { ar: 'مبلغ الضمان المسترد (د.ج)', en: 'Security Deposit (DZD)' },
    wilaya: { ar: 'الولاية', en: 'Wilaya' },
    descAr: { ar: 'الوصف (بالعربية)', en: 'Description (Arabic)' },
    descEn: { ar: 'الوصف (بالإنجليزية)', en: 'Description (English)' },
    specsTitle: { ar: 'المواصفات الرئيسية', en: 'Key Specifications' },
    spec1Ar: { ar: 'المواصفة 1 (بالعربية)', en: 'Spec 1 (Arabic)' },
    spec1En: { ar: 'المواصفة 1 (بالإنجليزية)', en: 'Spec 1 (English)' },
    spec2Ar: { ar: 'المواصفة 2 (بالعربية)', en: 'Spec 2 (Arabic)' },
    spec2En: { ar: 'المواصفة 2 (بالإنجليزية)', en: 'Spec 2 (English)' },
    image: { ar: 'رابط صورة المنتج (URL)', en: 'Product Image URL' },
    submit: { ar: 'نشر الإعلان فوراً', en: 'Publish Listing Immediately' },
    successMsg: { ar: 'تم نشر إعلانك بنجاح! يمكنك رؤيته الآن في تصفح المتجر.', en: 'Listing published successfully! View it now in the catalog.' },
    stat1: { ar: '450,000 د.ج', en: '450,000 DZD' },
    stat1Label: { ar: 'أرباحك التقديرية هذا الشهر', en: 'Estimated Earnings This Month' },
    stat2: { ar: '4 إعلانات', en: '4 Listings' },
    stat2Label: { ar: 'إعلاناتك النشطة', en: 'Active Listings' },
    stat3: { ar: '12 طلب', en: '12 Bookings' },
    stat3Label: { ar: 'طلبات التأجير المكتملة', en: 'Completed Bookings' }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.titleAr || !formData.titleEn) {
      alert(lang === 'ar' ? 'يرجى إدخال عنوان الإعلان' : 'Please enter listing title');
      return;
    }

    const wilayaObj = WILAYAS.find(w => w.code === formData.wilaya) || WILAYAS[0];

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      title: { ar: formData.titleAr, en: formData.titleEn },
      category: formData.category,
      description: { 
        ar: formData.descAr || formData.titleAr, 
        en: formData.descEn || formData.titleEn 
      },
      specs: [
        { ar: formData.spec1Ar || 'مواصفات ممتازة', en: formData.spec1En || 'Excellent condition' },
        { ar: formData.spec2Ar || 'جاهز للتسليم', en: formData.spec2En || 'Ready for delivery' }
      ],
      pricePerDay: formData.pricePerDay ? parseFloat(formData.pricePerDay) : undefined,
      buyPrice: formData.buyPrice ? parseFloat(formData.buyPrice) : undefined,
      type: formData.type,
      wilaya: formData.wilaya,
      wilayaName: wilayaObj.name,
      images: [
        formData.imageUrl || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
      ],
      rating: 5.0,
      reviewsCount: 1,
      featured: true,
      instantBooking: true,
      securityDeposit: formData.securityDeposit ? parseFloat(formData.securityDeposit) : 20000,
      seller: {
        name: 'أنت (مؤجر جديد)',
        phone: '+213 555 99 88 77',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        badge: { ar: 'مؤجر معتمد حديثاً', en: 'Newly Certified Lessor' },
        memberSince: '2026',
        verified: true
      },
      reviews: [
        {
          id: 'rev-auto',
          author: 'إدارة متجر Tajeer Dz',
          rating: 5,
          date: '2026-02-15',
          text: { ar: 'إعلان موثق ومطابق لمعايير الجودة في المنصة.', en: 'Verified listing meeting platform quality standards.' }
        }
      ]
    };

    onAddProduct(newProduct);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);

    // Reset
    setFormData({
      titleAr: '', titleEn: '', category: 'vehicles', type: 'both',
      pricePerDay: '', buyPrice: '', securityDeposit: '', wilaya: '16',
      descAr: '', descEn: '', spec1Ar: '', spec1En: '', spec2Ar: '', spec2En: '', imageUrl: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-500 rounded-3xl p-8 sm:p-12 text-white shadow-xl mb-12 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-slate-900/40 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold mb-6 border border-white/20">
            <Sparkles className="w-4 h-4 text-amber-300" /> 0% عمولة على أول 5 عمليات تأجير!
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 leading-tight">
            {t.headerTitle[lang]}
          </h1>
          <p className="text-base sm:text-lg text-emerald-50 font-medium max-w-2xl leading-relaxed">
            {t.headerSubtitle[lang]}
          </p>
        </div>
      </div>

      {/* Analytics / Earnings Mock Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 shadow-inner">
            <DollarSign className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-1">{t.stat1[lang]}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">{t.stat1Label[lang]}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0 shadow-inner">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-1">{t.stat2[lang]}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">{t.stat2Label[lang]}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0 shadow-inner">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-1">{t.stat3[lang]}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">{t.stat3Label[lang]}</p>
          </div>
        </div>
      </div>

      {/* Add Listing Form */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-100 dark:border-slate-700 shadow-xl max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100 dark:border-slate-700">
          <div className="p-3 bg-amber-500 text-white rounded-2xl shadow-md">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100">
              {t.formTitle[lang]}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">املأ التفاصيل أدناه لنشر إعلانك فوراً في المتجر</p>
          </div>
        </div>

        {success && (
          <div className="mb-8 p-6 bg-emerald-50 dark:bg-emerald-950/50 border-2 border-emerald-500 rounded-2xl flex items-center gap-4 animate-fadeIn shadow-sm">
            <CheckCircle className="w-8 h-8 text-emerald-500 flex-shrink-0" />
            <p className="font-extrabold text-sm sm:text-base text-emerald-800 dark:text-emerald-200">
              {t.successMsg[lang]}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.titleAr[lang]}</label>
              <input
                type="text"
                required
                value={formData.titleAr}
                onChange={(e) => setFormData({...formData, titleAr: e.target.value})}
                placeholder="مثال: سيارة رينو كليو 5 2023"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.titleEn[lang]}</label>
              <input
                type="text"
                required
                value={formData.titleEn}
                onChange={(e) => setFormData({...formData, titleEn: e.target.value})}
                placeholder="e.g. Renault Clio 5 2023"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.category[lang]}</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name[lang]}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.type[lang]}</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
              >
                <option value="both">إيجار وبيـع معاً / Both</option>
                <option value="rent">للتأجير فقط / Rent</option>
                <option value="buy">للبيع فقط / Buy</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.wilaya[lang]}</label>
              <select
                value={formData.wilaya}
                onChange={(e) => setFormData({...formData, wilaya: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
              >
                {WILAYAS.map((w) => (
                  <option key={w.code} value={w.code}>{w.code} - {w.name[lang]}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.priceDay[lang]}</label>
              <input
                type="number"
                value={formData.pricePerDay}
                onChange={(e) => setFormData({...formData, pricePerDay: e.target.value})}
                placeholder="مثال: 5000"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.buyPrice[lang]}</label>
              <input
                type="number"
                value={formData.buyPrice}
                onChange={(e) => setFormData({...formData, buyPrice: e.target.value})}
                placeholder="مثال: 2500000"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.deposit[lang]}</label>
              <input
                type="number"
                value={formData.securityDeposit}
                onChange={(e) => setFormData({...formData, securityDeposit: e.target.value})}
                placeholder="مثال: 20000"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.descAr[lang]}</label>
              <textarea
                rows={3}
                value={formData.descAr}
                onChange={(e) => setFormData({...formData, descAr: e.target.value})}
                placeholder="وصف شامل لحالة المنتج ومميزاته..."
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.descEn[lang]}</label>
              <textarea
                rows={3}
                value={formData.descEn}
                onChange={(e) => setFormData({...formData, descEn: e.target.value})}
                placeholder="Comprehensive description of the product..."
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              ></textarea>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-6">
            <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200">{t.specsTitle[lang]}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{t.spec1Ar[lang]}</label>
                <input
                  type="text"
                  value={formData.spec1Ar}
                  onChange={(e) => setFormData({...formData, spec1Ar: e.target.value})}
                  placeholder="مثال: المحرك 1.6 لتر تيربو"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{t.spec1En[lang]}</label>
                <input
                  type="text"
                  value={formData.spec1En}
                  onChange={(e) => setFormData({...formData, spec1En: e.target.value})}
                  placeholder="e.g. Engine 1.6L Turbo"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{t.spec2Ar[lang]}</label>
                <input
                  type="text"
                  value={formData.spec2Ar}
                  onChange={(e) => setFormData({...formData, spec2Ar: e.target.value})}
                  placeholder="مثال: تامين شامل معتمد"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{t.spec2En[lang]}</label>
                <input
                  type="text"
                  value={formData.spec2En}
                  onChange={(e) => setFormData({...formData, spec2En: e.target.value})}
                  placeholder="e.g. Full comprehensive insurance"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">{t.image[lang]}</label>
            <div className="flex gap-4 items-center">
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center flex-shrink-0 overflow-hidden">
                {formData.imageUrl ? <img src={formData.imageUrl} alt="preview" className="w-full h-full object-cover" /> : <Upload className="w-5 h-5 text-slate-400" />}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-black text-base shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
          >
            <PlusCircle className="w-5 h-5" />
            <span>{t.submit[lang]}</span>
          </button>

        </form>
      </div>

    </div>
  );
};
