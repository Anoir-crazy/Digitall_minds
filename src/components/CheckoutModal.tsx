import React, { useState } from 'react';
import { CartItem } from './CartDrawer';
import { WILAYAS } from '../data/mockData';
import { DELIVERY_PARTNERS } from '../data/productionData';
import { X, CheckCircle, CreditCard, DollarSign, Smartphone, Landmark, ShieldCheck, MapPin, User, Phone, ArrowRight, Printer, Truck } from 'lucide-react';

import { Scale } from 'lucide-react';

interface CheckoutModalProps {
  lang: 'ar' | 'en';
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onCompleteOrder: () => void;
  onGenerateContract: (name: string, wilaya: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  lang,
  isOpen,
  onClose,
  cartItems,
  onCompleteOrder,
  onGenerateContract
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    wilaya: '16',
    address: '',
    deliveryPartner: 'yalidine',
    paymentMethod: 'edahabia' as 'edahabia' | 'cod' | 'baridimob' | 'bank',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    baridimobRip: ''
  });

  if (!isOpen) return null;

  const t = {
    step1: { ar: 'بيانات الشحن والتوصيل', en: 'Shipping & Delivery' },
    step2: { ar: 'طريقة الدفع', en: 'Payment Method' },
    step3: { ar: 'تأكيد الطلب والفاتورة', en: 'Order Confirmation & Invoice' },
    name: { ar: 'الاسم الكامل', en: 'Full Name' },
    phone: { ar: 'رقم الهاتف', en: 'Phone Number' },
    wilaya: { ar: 'ولاية التوصيل', en: 'Delivery Wilaya' },
    address: { ar: 'العنوان بالتفصيل', en: 'Detailed Address' },
    delivery: { ar: 'شركة / مكتب التوصيل', en: 'Delivery Partner' },
    next: { ar: 'التالي: اختيار الدفع', en: 'Next: Payment Method' },
    back: { ar: 'رجوع', en: 'Back' },
    confirm: { ar: 'تأكيد الطلب والدفع', en: 'Confirm & Pay' },
    edahabia: { ar: 'البطاقة الذهبية / CIB', en: 'Edahabia / CIB Card' },
    cod: { ar: 'الدفع عند الاستلام (COD)', en: 'Cash on Delivery (COD)' },
    baridimob: { ar: 'تطبيق بريدي موب (BaridiMob)', en: 'BaridiMob App' },
    bank: { ar: 'تحويل بنكي مباشر', en: 'Direct Bank Transfer' },
    successTitle: { ar: 'تم تأكيد طلبك بنجاح!', en: 'Order Confirmed Successfully!' },
    successDesc: { ar: 'سيتواصل معك فريق Digital Mind Hub أو فريق متجر Tajeer Dz في غضون 30 دقيقة لتأكيد موعد التسليم.', en: 'Digital Mind Hub or Tajeer Dz store team will contact you within 30 min to confirm delivery.' },
    tracking: { ar: 'رقم التتبع / الطلب:', en: 'Order / Tracking Number:' },
    print: { ar: 'تحميل وطباعة الفاتورة', en: 'Download & Print Invoice' },
    dzd: { ar: 'د.ج', en: 'DZD' }
  };

  const grandTotal = cartItems.reduce((sum, item) => sum + item.totalCost, 0);
  const totalDeposit = cartItems.reduce((sum, item) => sum + (item.product.pricePerDay ? item.product.securityDeposit : 0), 0);
  const orderNumber = `DZ-${Math.floor(100000 + Math.random() * 900000)}`;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.fullName || !formData.phone || !formData.address) {
        alert(lang === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
        
        {/* Header & Steps Indicator */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-500" /> 
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100 line-clamp-1">
              {step === 1 && t.step1[lang]}
              {step === 2 && t.step2[lang]}
              {step === 3 && t.step3[lang]}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((s) => (
                <div 
                  key={s} 
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-sm transition-all ${
                    s === step ? 'bg-amber-500 text-white ring-4 ring-amber-500/20' : s < step ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                  }`}
                >
                  {s < step ? '✓' : s}
                </div>
              ))}
            </div>
            <button onClick={onClose} className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-red-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
          
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1">
                    <User className="w-4 h-4 text-amber-500" /> {t.name[lang]}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    placeholder="مثال: محمد أمين"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1">
                    <Phone className="w-4 h-4 text-emerald-500" /> {t.phone[lang]}
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+213 555 00 00 00"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-blue-500" /> {t.wilaya[lang]}
                </label>
                <select
                  value={formData.wilaya}
                  onChange={(e) => setFormData({...formData, wilaya: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer transition-all"
                >
                  {WILAYAS.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.code} - {w.name[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                  {t.address[lang]}
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="اسم الحي، الشارع، أو المعالم القريبة..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1">
                  <Truck className="w-4 h-4 text-cyan-500" /> {t.delivery[lang]}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DELIVERY_PARTNERS.map((partner) => (
                    <label
                      key={partner.id}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${formData.deliveryPartner === partner.id ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-950/20 shadow-md' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800'}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2">
                          <input
                            type="radio"
                            name="deliveryPartner"
                            checked={formData.deliveryPartner === partner.id}
                            onChange={() => setFormData({ ...formData, deliveryPartner: partner.id })}
                            className="accent-cyan-500 mt-1"
                          />
                          <div>
                            <span className="font-black text-sm text-slate-800 dark:text-slate-100 block">{partner.name}</span>
                            <span className="text-xs text-slate-500 dark:text-slate-400 font-bold block mt-1">{partner.coverage[lang]} - من {partner.baseFee.toLocaleString()} د.ج</span>
                          </div>
                        </div>
                        <Truck className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all"
                >
                  <span>{t.next[lang]}</span>
                  <ArrowRight className="w-5 h-5 rtl:rotate-180" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNext} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Edahabia / CIB */}
                <label className={`p-5 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                  formData.paymentMethod === 'edahabia' ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 shadow-md' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={formData.paymentMethod === 'edahabia'} 
                        onChange={() => setFormData({...formData, paymentMethod: 'edahabia'})}
                        className="accent-amber-500" 
                      />
                      <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{t.edahabia[lang]}</span>
                    </div>
                    <CreditCard className="w-6 h-6 text-amber-500" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">دفع إلكتروني فوري وآمن بالبطاقة الذهبية أو البنكية CIB.</p>
                </label>

                {/* COD */}
                <label className={`p-5 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                  formData.paymentMethod === 'cod' ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 shadow-md' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={formData.paymentMethod === 'cod'} 
                        onChange={() => setFormData({...formData, paymentMethod: 'cod'})}
                        className="accent-amber-500" 
                      />
                      <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{t.cod[lang]}</span>
                    </div>
                    <DollarSign className="w-6 h-6 text-emerald-500" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">ادفع نقداً عند استلام ومعاينة المنتج في عنوانك.</p>
                </label>

                {/* BaridiMob */}
                <label className={`p-5 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                  formData.paymentMethod === 'baridimob' ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 shadow-md' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={formData.paymentMethod === 'baridimob'} 
                        onChange={() => setFormData({...formData, paymentMethod: 'baridimob'})}
                        className="accent-amber-500" 
                      />
                      <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{t.baridimob[lang]}</span>
                    </div>
                    <Smartphone className="w-6 h-6 text-blue-500" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">التحويل السريع عبر تطبيق بريدي موب باستخدام رقم RIP.</p>
                </label>

                {/* Bank Transfer */}
                <label className={`p-5 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                  formData.paymentMethod === 'bank' ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 shadow-md' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={formData.paymentMethod === 'bank'} 
                        onChange={() => setFormData({...formData, paymentMethod: 'bank'})}
                        className="accent-amber-500" 
                      />
                      <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{t.bank[lang]}</span>
                    </div>
                    <Landmark className="w-6 h-6 text-purple-500" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">تحويل بنكي مباشر لحساب الشركة البنكي المعتمد.</p>
                </label>

              </div>

              {/* Dynamic Inputs based on Payment Method */}
              {formData.paymentMethod === 'edahabia' && (
                <div className="bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4 animate-fadeIn">
                  <h4 className="font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">بيانات البطاقة الذهبية / CIB</h4>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">رقم البطاقة / Card Number</label>
                    <input type="text" placeholder="6280 0000 0000 0000" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">تاريخ الانتهاء / Expiry</label>
                      <input type="text" placeholder="MM/YY" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">الرمز السري / CVV</label>
                      <input type="password" placeholder="123" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500" />
                    </div>
                  </div>
                </div>
              )}

              {formData.paymentMethod === 'baridimob' && (
                <div className="bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 animate-fadeIn">
                  <h4 className="font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">تعليمات الدفع عبر بريدي موب</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">يرجى تحويل المبلغ الإجمالي إلى حسابنا عبر رقم RIP التالي:</p>
                  <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 font-mono font-black text-center text-amber-600 dark:text-amber-400 text-sm tracking-widest select-all">
                    00799999000012345678
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 text-center">سيتم التحقق من الحوالة وتأكيد الطلب فوراً.</p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-6 py-4 rounded-2xl font-bold text-sm transition-all"
                >
                  {t.back[lang]}
                </button>
                <button
                  type="submit"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all"
                >
                  <span>{t.confirm[lang]}</span>
                  <CheckCircle className="w-5 h-5" />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-scaleIn">
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">
                  {t.successTitle[lang]}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mb-4 font-medium leading-relaxed">
                  {t.successDesc[lang]}
                </p>
                <div className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-slate-400 font-bold">{t.tracking[lang]}</span>
                  <span className="font-mono font-black text-amber-500 text-base">{orderNumber}</span>
                </div>
              </div>

              {/* Printable Simulated Invoice */}
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-4 shadow-inner">
                <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-700 pb-4">
                  <div>
                    <h4 className="font-black text-lg text-slate-800 dark:text-slate-100 bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent uppercase tracking-wider">
                      Tajeer Dz
                    </h4>
                    <p className="text-xs text-slate-400 font-bold">فاتورة رسمية / Official Invoice</p>
                  </div>
                  <div className="text-left rtl:text-right">
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{formData.fullName}</p>
                    <p className="text-xs text-slate-500">{formData.phone}</p>
                    <p className="text-xs text-slate-500">الولاية {formData.wilaya}</p>
                  </div>
                </div>

                <div className="space-y-3 py-2">
                  <h5 className="font-bold text-xs text-slate-400 uppercase tracking-wider">عناصر الطلب / Items</h5>
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-xs sm:text-sm font-semibold">
                      <span className="text-slate-700 dark:text-slate-200 line-clamp-1 flex-1">
                        {item.product.title[lang]} {item.product.pricePerDay ? `(${item.days} أيام)` : ''}
                      </span>
                      <span className="font-bold text-slate-800 dark:text-slate-100 flex-shrink-0 ml-4 rtl:mr-4 rtl:ml-0">
                        {item.totalCost.toLocaleString()} {t.dzd[lang]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
                  {totalDeposit > 0 && (
                    <div className="flex justify-between items-center text-xs font-bold text-slate-500 dark:text-slate-400">
                      <span>مبلغ الضمان المسترد / Refundable Deposit:</span>
                      <span>{totalDeposit.toLocaleString()} {t.dzd[lang]}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-base font-black text-slate-800 dark:text-slate-100 pt-2 border-t border-slate-200 dark:border-slate-700">
                    <span>الإجمالي النهائي / Grand Total:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 text-xl">
                      {grandTotal.toLocaleString()} {t.dzd[lang]}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                <button
                  onClick={() => window.print()}
                  className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 py-4 rounded-2xl font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t.print[lang]}</span>
                </button>
                <button
                  onClick={() => {
                    const wilayaName = WILAYAS.find(w => w.code === formData.wilaya)?.name[lang] || formData.wilaya;
                    onGenerateContract(formData.fullName || 'عميل موثق', wilayaName);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl font-black text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <Scale className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'توليد عقد الإيجار (PDF)' : 'Generate Rental Contract'}</span>
                </button>
                <button
                  onClick={onCompleteOrder}
                  className="bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-black text-xs sm:text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  <span>العودة للمتجر</span>
                  <CheckCircle className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
