import React from 'react';
import { Product } from '../data/mockData';
import { X, Trash2, Calendar, ShoppingBag, ArrowRight } from 'lucide-react';

export interface CartItem {
  product: Product;
  days: number;
  totalCost: number;
}

interface CartDrawerProps {
  lang: 'ar' | 'en';
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
  onUpdateDays: (index: number, days: number) => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  lang,
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateDays,
  onProceedCheckout
}) => {
  if (!isOpen) return null;

  const t = {
    title: { ar: 'سلة المشتريات والتأجير', en: 'Rental & Shopping Cart' },
    empty: { ar: 'السلة فارغة حالياً. تصفح المتجر وأضف ما يعجبك!', en: 'Your cart is currently empty. Browse the store!' },
    day: { ar: 'أيام', en: 'Days' },
    deposit: { ar: 'تأمين مسترد:', en: 'Refundable Deposit:' },
    total: { ar: 'المبلغ الإجمالي:', en: 'Total Amount:' },
    checkout: { ar: 'متابعة الدفع والحجز', en: 'Proceed to Checkout' },
    dzd: { ar: 'د.ج', en: 'DZD' }
  };

  const grandTotal = cartItems.reduce((sum, item) => sum + item.totalCost, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 dark:border-slate-800 animate-slideLeft">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
              {t.title[lang]}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-red-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body / Items List */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4 custom-scrollbar">
          {cartItems.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4 animate-bounce" />
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                {t.empty[lang]}
              </p>
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 shadow-sm relative group">
                <img src={item.product.images[0]} alt={item.product.title[lang]} className="w-20 h-20 rounded-xl object-cover border border-slate-200 dark:border-slate-700" />
                
                <div className="flex-1">
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 line-clamp-1 mb-1">
                    {item.product.title[lang]}
                  </h4>

                  {item.product.pricePerDay ? (
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-amber-500" />
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">المدة:</span>
                      <input 
                        type="number" 
                        min="1" 
                        max="30" 
                        value={item.days} 
                        onChange={(e) => onUpdateDays(index, parseInt(e.target.value) || 1)}
                        className="w-16 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-xs font-bold text-slate-800 dark:text-slate-100 text-center focus:outline-none focus:ring-1 focus:ring-amber-500" 
                      />
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{t.day[lang]}</span>
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 block mb-2">شراء فوري</span>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-base font-black text-emerald-600 dark:text-emerald-400">
                      {item.totalCost.toLocaleString()} {t.dzd[lang]}
                    </span>
                    {item.product.pricePerDay && (
                      <span className="text-xs text-slate-400 font-medium">
                        {t.deposit[lang]} {item.product.securityDeposit.toLocaleString()} {t.dzd[lang]}
                      </span>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => onRemoveItem(index)}
                  className="absolute top-2 left-2 p-1.5 bg-white dark:bg-slate-700 rounded-lg text-slate-400 hover:text-red-500 shadow-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                  title="حذف"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-slate-600 dark:text-slate-300 text-base">{t.total[lang]}</span>
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {grandTotal.toLocaleString()} {t.dzd[lang]}
              </span>
            </div>

            <button
              onClick={onProceedCheckout}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-black text-base shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
            >
              <span>{t.checkout[lang]}</span>
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
