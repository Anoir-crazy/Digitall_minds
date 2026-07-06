import React, { useState } from 'react';
import { Product, HubItem, Course, InvestmentProject } from '../data/mockData';
import { Package, Heart, MessageSquare, Clock, ShieldCheck, Send, CheckCircle2, Layers, Briefcase, GraduationCap } from 'lucide-react';

interface UserDashboardProps {
  lang: 'ar' | 'en';
  wishlist: Product[];
  requestedServices?: HubItem[];
  enrolledCourses?: Course[];
  investedProjects?: InvestmentProject[];
  onSelectProduct: (product: Product) => void;
  onRemoveWishlist: (productId: string) => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  lang,
  wishlist,
  requestedServices = [],
  enrolledCourses = [],
  investedProjects = [],
  onSelectProduct,
  onRemoveWishlist
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'services' | 'courses' | 'investments' | 'wishlist' | 'chat'>('orders');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'كريم ديزيه موتورز', text: 'مرحباً بك أخي، سيارة المرسيدس جاهزة للتسليم غداً في الموعد المحدد.', time: '10:30', isUser: false },
    { id: 2, sender: 'أنت', text: 'شكراً جزيلاً أخي كريم، سأكون في الموعد المتفق عليه.', time: '10:32', isUser: true },
    { id: 3, sender: 'دعم Digital Mind Hub', text: 'تم تأكيد عملية الدفع بنجاح عبر متجر Tajeer Dz ومبلغ الضمان محجوز بأمان.', time: '11:00', isUser: false }
  ]);
  const [newMsg, setNewMsg] = useState('');

  const t = {
    title: { ar: 'لوحة تحكم العميل والمستثمر', en: 'Client & Investor Dashboard' },
    ordersTab: { ar: 'طلبات التأجير والشراء', en: 'Orders' },
    servicesTab: { ar: `الخدمات المطلوبة (${requestedServices.length})`, en: `Services (${requestedServices.length})` },
    coursesTab: { ar: `دوراتي (${enrolledCourses.length})`, en: `Courses (${enrolledCourses.length})` },
    investTab: { ar: `استثماراتي (${investedProjects.length})`, en: `Investments (${investedProjects.length})` },
    wishlistTab: { ar: `المفضلة (${wishlist.length})`, en: `Wishlist (${wishlist.length})` },
    chatTab: { ar: 'الرسائل', en: 'Messages' },

    order1Title: { ar: 'سيارة مرسيدس بنز جي كلاس 2024', en: 'Mercedes-Benz G-Class 2024' },
    order1Status: { ar: 'قيد التجهيز للتسليم', en: 'Preparing for Delivery' },
    order2Title: { ar: 'فيلا فاخرة بمسبح وإطلالة بحرية', en: 'Luxury Villa with Pool & Sea View' },
    order2Status: { ar: 'مكتمل - تم الاسترجاع', en: 'Completed - Deposit Refunded' },

    emptyWishlist: { ar: 'قائمة المفضلة فارغة حالياً.', en: 'Your wishlist is currently empty.' },
    emptyServices: { ar: 'لم تقم بطلب أي خدمات إبداعية أو تقنية بعد.', en: 'No creative or tech services requested yet.' },
    emptyCourses: { ar: 'لم تسجل في أي دورات أو ماستر كلاس.', en: 'No courses enrolled yet.' },
    emptyInvest: { ar: 'لم تقم بالاستثمار في أي مشاريع ناشئة بعد.', en: 'No investments made in startups yet.' },

    remove: { ar: 'إزالة', en: 'Remove' },
    send: { ar: 'إرسال', en: 'Send' },
    placeholder: { ar: 'اكتب رسالتك هنا...', en: 'Type your message...' },
    dzd: { ar: 'د.ج', en: 'DZD' }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    setMessages([
      ...messages,
      { id: Date.now(), sender: lang === 'ar' ? 'أنت' : 'You', text: newMsg, time: 'الآن', isUser: true }
    ]);
    setNewMsg('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100">
      
      {/* User Header Info */}
      <div className="bg-slate-900/80 rounded-[32px] p-6 sm:p-8 border border-purple-500/40 shadow-2xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-purple-600 to-amber-500 text-white font-black text-2xl flex items-center justify-center shadow-lg flex-shrink-0">
            DZ
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-2xl font-black text-white">محمد أمين</h2>
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-xs text-slate-400 font-bold">mohamed.amine@startup.dz</p>
            <span className="inline-block bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full font-black mt-2 border border-purple-500/40">
              عميل ومستثمر VIP
            </span>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex-shrink-0 ${
              activeTab === 'orders' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{t.ordersTab[lang]}</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex-shrink-0 ${
              activeTab === 'services' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{t.servicesTab[lang]}</span>
          </button>

          <button
            onClick={() => setActiveTab('courses')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex-shrink-0 ${
              activeTab === 'courses' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>{t.coursesTab[lang]}</span>
          </button>

          <button
            onClick={() => setActiveTab('investments')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex-shrink-0 ${
              activeTab === 'investments' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>{t.investTab[lang]}</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex-shrink-0 ${
              activeTab === 'wishlist' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>{t.wishlistTab[lang]}</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex-shrink-0 ${
              activeTab === 'chat' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t.chatTab[lang]}</span>
          </button>
        </div>
      </div>

      {/* Tab Contents */}
      <div className="bg-slate-900/80 rounded-[32px] p-6 sm:p-10 border border-purple-500/40 shadow-2xl min-h-[400px]">
        
        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <Package className="w-6 h-6 text-amber-400" /> {t.ordersTab[lang]}
            </h3>

            {/* Mock Order 1 */}
            <div className="bg-slate-950 p-6 rounded-3xl border border-purple-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center flex-shrink-0 font-bold text-amber-400 border border-purple-500/40 text-2xl">
                  🚗
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full mb-2 inline-block border border-amber-500/20">رقم الطلب #DZ-98213</span>
                  <h4 className="font-black text-lg text-white mb-1">{t.order1Title[lang]}</h4>
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-bold">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-blue-400" /> 3 أيام (تأجير)</span>
                    <span>المبلغ: 135,000 {t.dzd[lang]}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 border border-blue-500/40 self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5 animate-spin" /> {t.order1Status[lang]}
                </span>
                <button onClick={() => setActiveTab('chat')} className="text-xs font-bold text-amber-400 hover:underline">محادثة الدعم</button>
              </div>
            </div>

            {/* Mock Order 2 */}
            <div className="bg-slate-950 p-6 rounded-3xl border border-purple-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0 font-bold text-emerald-400 border border-emerald-500/40 text-2xl">
                  🏡
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full mb-2 inline-block border border-emerald-500/20">رقم الطلب #DZ-44120</span>
                  <h4 className="font-black text-lg text-white mb-1">{t.order2Title[lang]}</h4>
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-bold">
                    <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 7 أيام (تأجير)</span>
                    <span>المبلغ: 245,000 {t.dzd[lang]}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                <span className="bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 border border-emerald-500/40 self-start sm:self-auto">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {t.order2Status[lang]}
                </span>
                <span className="text-xs text-slate-500 font-bold">تم استرجاع مبلغ الضمان 50,000 د.ج</span>
              </div>
            </div>
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <Layers className="w-6 h-6 text-purple-400" /> {t.servicesTab[lang].split(' (')[0]}
            </h3>
            {requestedServices.length === 0 ? (
              <p className="p-8 text-center text-slate-500 font-bold bg-slate-950/60 rounded-3xl border border-slate-800">{t.emptyServices[lang]}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {requestedServices.map((srv, idx) => (
                  <div key={idx} className="bg-slate-950 p-6 rounded-3xl border border-purple-500/30 flex items-center gap-4 shadow-xl">
                    <img src={srv.image} alt={srv.title[lang]} className="w-16 h-16 rounded-2xl object-cover border border-purple-500/30 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-amber-400 block mb-1">طلب خدمة قيد التنفيذ ⚡</span>
                      <h4 className="font-black text-base text-white mb-1">{srv.title[lang]}</h4>
                      <p className="text-xs font-bold text-slate-400">{srv.price?.toLocaleString()} {t.dzd[lang]}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-amber-400" /> {t.coursesTab[lang].split(' (')[0]}
            </h3>
            {enrolledCourses.length === 0 ? (
              <p className="p-8 text-center text-slate-500 font-bold bg-slate-950/60 rounded-3xl border border-slate-800">{t.emptyCourses[lang]}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {enrolledCourses.map((crs, idx) => (
                  <div key={idx} className="bg-slate-950 p-6 rounded-3xl border border-amber-500/30 flex items-center gap-4 shadow-xl">
                    <img src={crs.image} alt={crs.title[lang]} className="w-16 h-16 rounded-2xl object-cover border border-amber-500/30 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-emerald-400 block mb-1">دورة نشطة 🎓</span>
                      <h4 className="font-black text-base text-white mb-1">{crs.title[lang]}</h4>
                      <p className="text-xs font-bold text-slate-400">{crs.durationHours} ساعة تدريبية</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Investments Tab */}
        {activeTab === 'investments' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-emerald-400" /> {t.investTab[lang].split(' (')[0]}
            </h3>
            {investedProjects.length === 0 ? (
              <p className="p-8 text-center text-slate-500 font-bold bg-slate-950/60 rounded-3xl border border-slate-800">{t.emptyInvest[lang]}</p>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {investedProjects.map((inv, idx) => (
                  <div key={idx} className="bg-slate-950 p-6 rounded-3xl border border-emerald-500/30 flex items-center justify-between gap-4 shadow-xl">
                    <div className="flex items-center gap-4">
                      <img src={inv.image} alt={inv.title[lang]} className="w-16 h-16 rounded-2xl object-cover border border-emerald-500/30 flex-shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-emerald-400 block mb-1">شريك ومستثمر 🚀</span>
                        <h4 className="font-black text-base text-white mb-1">{inv.title[lang]}</h4>
                        <p className="text-xs font-bold text-slate-400">الحصة المستهدفة: {inv.equityOffered}</p>
                      </div>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-300 font-black text-xs px-4 py-2 rounded-xl border border-emerald-500/30">
                      استثمار نشط
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Wishlist Tab */}
        {activeTab === 'wishlist' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <Heart className="w-6 h-6 text-rose-400" /> {t.wishlistTab[lang].split(' (')[0]}
            </h3>
            {wishlist.length === 0 ? (
              <p className="p-8 text-center text-slate-500 font-bold bg-slate-950/60 rounded-3xl border border-slate-800">{t.emptyWishlist[lang]}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlist.map((item) => (
                  <div key={item.id} className="bg-slate-950 rounded-3xl p-4 border border-purple-500/30 flex flex-col justify-between shadow-xl group">
                    <div>
                      <img src={item.images[0]} alt={item.title[lang]} className="w-full h-40 object-cover rounded-2xl mb-4 group-hover:scale-105 transition-transform" />
                      <h4 className="font-black text-sm text-white mb-2 line-clamp-2">{item.title[lang]}</h4>
                      <p className="text-xs font-black text-amber-400 mb-4">
                        {item.pricePerDay ? `${item.pricePerDay.toLocaleString()} ${t.dzd[lang]} / يوم` : `${item.buyPrice?.toLocaleString()} ${t.dzd[lang]}`}
                      </p>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-slate-800">
                      <button 
                        onClick={() => onSelectProduct(item)}
                        className="flex-1 bg-purple-600 hover:bg-purple-500 text-white py-2.5 rounded-2xl text-xs font-black shadow-md transition-all"
                      >
                        عرض التفاصيل
                      </button>
                      <button 
                        onClick={() => onRemoveWishlist(item.id)}
                        className="bg-slate-900 hover:bg-rose-600 hover:text-white text-slate-400 px-3 py-2.5 rounded-2xl text-xs font-bold transition-all border border-slate-800"
                      >
                        {t.remove[lang]}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Chat Tab */}
        {activeTab === 'chat' && (
          <div className="flex flex-col h-[500px] bg-slate-950 rounded-3xl border border-purple-500/30 overflow-hidden animate-fadeIn shadow-2xl">
            <div className="p-5 bg-slate-900/90 border-b border-slate-800 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-xl border border-emerald-500/40">
                💬
              </div>
              <div>
                <h4 className="font-black text-base text-white">محادثات الدعم والمؤجرين</h4>
                <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span> متصل الآن
                </span>
              </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-4 custom-scrollbar">
              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col max-w-md ${m.isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`}>
                  <span className="text-xs text-slate-400 font-bold mb-1 px-1">{m.sender}</span>
                  <div className={`p-4 rounded-2xl text-xs sm:text-sm font-bold shadow-lg ${
                    m.isUser ? 'bg-purple-600 text-white rounded-br-none' : 'bg-slate-900 text-white border border-purple-500/30 rounded-bl-none'
                  }`}>
                    {m.text}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 px-1 font-semibold">{m.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="p-4 bg-slate-900/90 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                placeholder={t.placeholder[lang]}
                className="flex-1 bg-slate-950 border border-purple-500/30 rounded-2xl px-4 py-4 text-sm font-bold text-white focus:outline-none focus:border-amber-400 shadow-inner"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl flex items-center gap-2 transition-all flex-shrink-0"
              >
                <span>{t.send[lang]}</span>
                <Send className="w-4 h-4 rtl:rotate-180" />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
