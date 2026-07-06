import React, { useState } from 'react';
import { Product } from '../data/mockData';
import { X, Star, Calendar, ShieldCheck, Phone, MessageSquare, Check, AlertCircle, ShoppingBag, Zap } from 'lucide-react';

interface ProductModalProps {
  lang: 'ar' | 'en';
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, days: number, totalCost: number) => void;
  onInstantCheckout: (product: Product, days: number, totalCost: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  lang,
  product,
  onClose,
  onAddToCart,
  onInstantCheckout
}) => {
  const [selectedImg, setSelectedImg] = useState(product.images[0]);
  const [days, setDays] = useState<number>(3);
  const [added, setAdded] = useState(false);

  const t = {
    specsTitle: { ar: 'المواصفات والتفاصيل', en: 'Specifications & Details' },
    lessorTitle: { ar: 'بيانات المؤجر / البائع', en: 'Lessor / Seller Profile' },
    calcTitle: { ar: 'حاسبة مدة التأجير', en: 'Rental Duration Calculator' },
    daysLabel: { ar: 'عدد الأيام المطلوبة:', en: 'Number of Days:' },
    day: { ar: 'أيام', en: 'Days' },
    totalRent: { ar: 'إجمالي تكلفة التأجير:', en: 'Total Rental Cost:' },
    deposit: { ar: 'مبلغ الضمان المسترد:', en: 'Refundable Security Deposit:' },
    buyPrice: { ar: 'سعر الشراء النهائي:', en: 'Final Buy Price:' },
    addToCart: { ar: 'إضافة إلى السلة', en: 'Add to Cart' },
    addedToCart: { ar: 'تمت الإضافة بنجاح!', en: 'Added to Cart!' },
    rentNow: { ar: 'حجز فوري الآن', en: 'Instant Rent Now' },
    buyNow: { ar: 'شراء فوري الآن', en: 'Instant Buy Now' },
    contact: { ar: 'تواصل مع البائع', en: 'Contact Seller' },
    reviewsTitle: { ar: 'تقييمات وآراء العملاء', en: 'Customer Reviews & Ratings' },
    noReviews: { ar: 'لا توجد تقييمات بعد. كن أول من يقيم!', en: 'No reviews yet. Be the first to rate!' },
    dzd: { ar: 'د.ج', en: 'DZD' }
  };

  const totalCost = (product.pricePerDay || 0) * days;

  const handleAdd = () => {
    onAddToCart(product, days, product.pricePerDay ? totalCost : (product.buyPrice || 0));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <span className="bg-amber-500 text-white font-bold text-xs px-3 py-1 rounded-full">
              {product.category.toUpperCase()}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100 line-clamp-1">
              {product.title[lang]}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-red-500 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1 custom-scrollbar">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Gallery Section */}
            <div className="space-y-4">
              <div className="h-64 sm:h-80 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-inner">
                <img src={selectedImg} alt="Product" className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(img)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      selectedImg === img ? 'border-amber-500 shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Description */}
              <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/60">
                <h4 className="font-bold text-sm text-slate-400 mb-2">{t.specsTitle[lang]}</h4>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed mb-4">
                  {product.description[lang]}
                </p>
                <div className="space-y-2">
                  {product.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700">
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>{spec[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Booking & Lessor Section */}
            <div className="space-y-6 flex flex-col justify-between">
              
              {/* Lessor Profile Card */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <h4 className="font-bold text-xs text-slate-400 mb-3 uppercase tracking-wider">{t.lessorTitle[lang]}</h4>
                <div className="flex items-center gap-4 mb-4">
                  <img src={product.seller.avatar} alt={product.seller.name} className="w-14 h-14 rounded-full object-cover border-2 border-amber-500 shadow-md" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100">{product.seller.name}</h3>
                      {product.seller.verified && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-bold mb-1">{product.seller.badge[lang]}</p>
                    <span className="text-xs text-slate-400">عضو منذ / Member since {product.seller.memberSince}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <a href={`tel:${product.seller.phone}`} className="flex-1 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 text-slate-700 dark:text-slate-200 transition-all shadow-sm">
                    <Phone className="w-4 h-4 text-emerald-500" /> {product.seller.phone}
                  </a>
                  <button onClick={() => alert('تم فتح محادثة مباشرة مع المؤجر عبر متجر Tajeer Dz التابع لـ Digital Mind Hub')} className="bg-emerald-500 hover:bg-emerald-600 text-white p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm">
                    <MessageSquare className="w-4 h-4" /> {t.contact[lang]}
                  </button>
                </div>
              </div>

              {/* Calculator & Price Summary */}
              {product.pricePerDay && (
                <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-amber-500" /> {t.calcTitle[lang]}
                    </h4>
                    <span className="text-xs bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-lg font-bold">
                      {product.pricePerDay.toLocaleString()} {t.dzd[lang]} / يوم
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                      {t.daysLabel[lang]} <span className="text-amber-500 font-black">{days} {t.day[lang]}</span>
                    </label>
                    <input 
                      type="range" 
                      min="1" 
                      max="30" 
                      value={days} 
                      onChange={(e) => setDays(parseInt(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-400 font-bold mt-1">
                      <span>1 يوم</span>
                      <span>15 يوم</span>
                      <span>30 يوم</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-700 space-y-2">
                    <div className="flex justify-between items-center font-bold text-sm">
                      <span className="text-slate-600 dark:text-slate-300">{t.totalRent[lang]}</span>
                      <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                        {totalCost.toLocaleString()} {t.dzd[lang]}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5 text-amber-500" /> {t.deposit[lang]}</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">{product.securityDeposit.toLocaleString()} {t.dzd[lang]}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Buy Price Box if applicable */}
              {product.buyPrice && (
                <div className="bg-amber-50 dark:bg-amber-950/40 p-5 rounded-2xl border border-amber-200 dark:border-amber-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-amber-700 dark:text-amber-300 font-bold block">{t.buyPrice[lang]}</span>
                    <span className="text-2xl font-black text-amber-600 dark:text-amber-400">
                      {product.buyPrice.toLocaleString()} {t.dzd[lang]}
                    </span>
                  </div>
                  <button 
                    onClick={() => onInstantCheckout(product, 1, product.buyPrice || 0)} 
                    className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md shadow-amber-500/20 transition-all flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4 fill-current" /> {t.buyNow[lang]}
                  </button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={handleAdd}
                  disabled={added}
                  className={`py-4 rounded-2xl font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition-all ${
                    added ? 'bg-emerald-500 text-white' : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 text-white'
                  }`}
                >
                  {added ? <Check className="w-5 h-5 animate-scaleIn" /> : <ShoppingBag className="w-5 h-5 text-amber-400" />}
                  <span>{added ? t.addedToCart[lang] : t.addToCart[lang]}</span>
                </button>

                {product.pricePerDay && (
                  <button
                    onClick={() => onInstantCheckout(product, days, totalCost)}
                    className="bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-extrabold text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
                  >
                    <Zap className="w-5 h-5 fill-current" />
                    <span>{t.rentNow[lang]}</span>
                  </button>
                )}
              </div>

            </div>

          </div>

          {/* Customer Reviews Section */}
          <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
            <h3 className="font-black text-lg text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-current" /> {t.reviewsTitle[lang]}
            </h3>

            {product.reviews.length === 0 ? (
              <p className="text-sm text-slate-500 italic bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl text-center font-medium">
                {t.noReviews[lang]}
              </p>
            ) : (
              <div className="space-y-4">
                {product.reviews.map((rev) => (
                  <div key={rev.id} className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/60 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-sm">
                      {rev.author.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{rev.author}</h4>
                        <span className="text-xs text-slate-400 font-medium">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400 mb-2">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                        {rev.text[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
