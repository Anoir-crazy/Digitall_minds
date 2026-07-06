import React, { useState } from 'react';
import { 
  DollarSign, 
  Users, 
  Briefcase, 
  Bot, 
  TrendingUp, 
  CheckCircle, 
  XCircle, 
  Layers, 
  FileText,
  Activity,
  ShieldCheck,
  Image as ImageIcon,
  Edit3,
  Trash2,
  Plus,
  Save,
  Database,
  Power,
  Lock,
  KeyRound,
  Cloud,
  Copy,
  Truck
} from 'lucide-react';
import { ADMIN_STATS, INVESTMENT_PROJECTS, CREATIVE_SERVICES, TECH_SERVICES } from '../data/mockData';
import { DB_TABLES, PRODUCTION_SQL } from '../data/databaseSchema';
import { ADMIN_ROLES, PAYMENT_METHODS, AI_MODULES, STORAGE_BUCKETS, AUDIT_LOGS, COMPLIANCE_CHECKLIST, DELIVERY_PARTNERS } from '../data/productionData';
import { isSupabaseConfigured } from '../lib/supabase';
import { platformRepository } from '../services/platformRepository';
import { ProductionSuite } from './ProductionSuite';
import { PlatformSettings, savePlatformSettings } from '../services/platformSettings';

interface MasterAdminDashboardProps {
  lang: 'ar' | 'en';
  addToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  platformSettings?: PlatformSettings;
  onPlatformSettingsChange?: (settings: PlatformSettings) => void;
}

export const MasterAdminDashboard: React.FC<MasterAdminDashboardProps> = ({ lang, addToast, platformSettings, onPlatformSettingsChange }) => {
  const [activeAdminTab, setActiveAdminTab] = useState<'stats' | 'projects' | 'cms' | 'control' | 'database' | 'finance' | 'delivery' | 'security' | 'production' | 'users' | 'ai'>('stats');
  const [projectsList, setProjectsList] = useState(INVESTMENT_PROJECTS);
  
  // CMS Editable States
  const [cmsItems, setCmsItems] = useState<any[]>([...CREATIVE_SERVICES, ...TECH_SERVICES]);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // New Item Creator State
  const [isCreating, setIsCreating] = useState(false);
  const [newItem, setNewItem] = useState({
    titleAr: '', titleEn: '', subtitleAr: '', subtitleEn: '', price: '', image: '', hub: 'creative'
  });

  const [platformControl, setPlatformControl] = useState({
    platformName: platformSettings?.platformName || 'Digital Mind Hub',
    storeName: platformSettings?.storeName || 'Tajeer Dz',
    heroImage: platformSettings?.heroImage || 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
    logoUrl: platformSettings?.logoUrl || '/digt-mind-logo.svg',
    creativeActive: true,
    techActive: true,
    businessActive: true,
    learningActive: true,
    marketplaceActive: true,
    mysteryActive: true,
    maintenanceMode: false,
    aiAssistantActive: true,
    paymentsActive: true
  });

  const t = {
    title: { ar: 'لوحة الإدارة العليا والتحكم (Startup CEO Control Center)', en: 'Master Admin Control Center' },
    subtitle: { ar: 'مراقبة الإيرادات، إدارة الأقسام وتعديل الصور، والموافقة على المشاريع الاستثمارية', en: 'Track revenue, manage content & images, and approve investment projects' },
    
    statRev: { ar: 'الإيرادات وحجم التعاملات', en: 'Total Revenue & Volume' },
    statUsers: { ar: 'العملاء والمستثمرون', en: 'Verified Clients & Investors' },
    statProj: { ar: 'المشاريع الاستثمارية النشطة', en: 'Active Investment Projects' },
    statAI: { ar: 'استعلامات الذكاء الاصطناعي', en: 'Total AI Queries' },

    tab1: { ar: 'الإحصائيات والنمو', en: 'Analytics' },
    tab2: { ar: 'المشاريع والطلبات', en: 'Projects' },
    tab3: { ar: 'إدارة المحتوى والصور (CMS)', en: 'CMS & Images' },
    tab4: { ar: 'التحكم الكامل', en: 'Full Control' },
    tab5: { ar: 'قاعدة البيانات', en: 'Database' },
    tab6: { ar: 'المدفوعات والعمولات', en: 'Payments & Fees' },
    tab7: { ar: 'التوصيل الجزائري', en: 'Algerian Delivery' },
    tab8: { ar: 'الأمان والامتثال', en: 'Security & Compliance' },
    tab9: { ar: 'حزمة التشغيل العالمية', en: 'Production Suite' },
    tab10: { ar: 'المستخدمون والصلاحيات', en: 'Users & Roles' },
    tab11: { ar: 'محرك الذكاء الاصطناعي', en: 'AI Engine' },

    approve: { ar: 'موافقة ونشر', en: 'Approve & Publish' },
    reject: { ar: 'رفض وتجميد', en: 'Reject & Freeze' },
    dzd: { ar: 'د.ج', en: 'DZD' }
  };

  const handleApproveProject = (id: string) => {
    setProjectsList(prev => prev.map(p => p.id === id ? { ...p, targetAmount: p.targetAmount + 1 } : p));
    addToast(lang === 'ar' ? 'تمت الموافقة' : 'Approved', lang === 'ar' ? 'تم نشر المشروع الاستثماري في المنصة' : 'Investment project is now published');
  };

  const handleDeleteCmsItem = (id: string) => {
    setCmsItems(prev => prev.filter(item => item.id !== id));
    addToast(lang === 'ar' ? 'حذف العنصر' : 'Item Deleted', lang === 'ar' ? 'تم حذف الخدمة من المنصة' : 'Service successfully deleted from platform', 'warning');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setCmsItems(prev => prev.map(item => item.id === editingItem.id ? editingItem : item));
    setEditingItem(null);
    addToast(lang === 'ar' ? 'تم التعديل' : 'Saved', lang === 'ar' ? 'تم تحديث بيانات وصور الخدمة بنجاح' : 'Service media and details updated');
  };

  const handleCreateNewItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.titleAr || !newItem.image) {
      addToast(lang === 'ar' ? 'حقل مطلوب' : 'Missing Field', 'يرجى إدخال العنوان ورابط الصورة', 'warning');
      return;
    }

    const created = {
      id: `custom-${Date.now()}`,
      hub: newItem.hub,
      title: { ar: newItem.titleAr, en: newItem.titleEn || newItem.titleAr },
      subtitle: { ar: newItem.subtitleAr, en: newItem.subtitleEn || newItem.subtitleAr },
      icon: 'Sparkles',
      image: newItem.image,
      features: [{ ar: 'ميزة احترافية مخصصة', en: 'Premium Custom Feature' }],
      price: parseFloat(newItem.price) || 25000,
      rating: 5.0,
      reviewsCount: 1,
      tags: [{ ar: 'خدمة جديدة', en: 'New Service' }]
    };

    await platformRepository.createService({
      titleAr: newItem.titleAr,
      titleEn: newItem.titleEn || newItem.titleAr,
      descriptionAr: newItem.subtitleAr,
      descriptionEn: newItem.subtitleEn || newItem.subtitleAr,
      imageUrl: newItem.image,
      priceDzd: parseFloat(newItem.price) || 25000
    });

    setCmsItems([created, ...cmsItems]);
    setIsCreating(false);
    setNewItem({ titleAr: '', titleEn: '', subtitleAr: '', subtitleEn: '', price: '', image: '', hub: 'creative' });
    addToast(lang === 'ar' ? 'إضافة خدمة' : 'Created', 'تمت إضافة الخدمة الجديدة بنجاح إلى النظام');
  };

  return (
    <div className="py-16 bg-slate-950 min-h-screen text-slate-100 border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12 bg-slate-900/80 p-8 rounded-[32px] border border-purple-500/40 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-black border border-red-500/40 shadow-md">
              <ShieldCheck className="w-4 h-4 text-red-400" /> MASTER ADMIN ACCESS
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white">{t.title[lang]}</h2>
            <p className="text-sm sm:text-base text-slate-400 font-bold">{t.subtitle[lang]}</p>
          </div>

          <button
            onClick={() => addToast(lang === 'ar' ? 'تصدير التقرير' : 'Report Exported', 'تم تصدير التقرير المالي والإداري الشامل (PDF/Excel)', 'info')}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 py-4 rounded-2xl font-black text-sm shadow-xl flex items-center gap-2 transition-all flex-shrink-0"
          >
            <FileText className="w-5 h-5" />
            <span>{lang === 'ar' ? 'تصدير التقرير الشامل' : 'Export Full Report'}</span>
          </button>
        </div>

        <div className={`mb-8 p-4 rounded-2xl border flex items-center justify-between gap-4 ${isSupabaseConfigured ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-amber-500/10 border-amber-500/30 text-amber-200'}`}>
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5" />
            <div>
              <h4 className="font-black text-sm">{isSupabaseConfigured ? 'Supabase Connected' : 'Local Prototype Mode'}</h4>
              <p className="text-xs font-bold opacity-80">
                {isSupabaseConfigured
                  ? 'قاعدة البيانات الحقيقية متصلة وجاهزة للتعامل مع الجداول.'
                  : 'لم يتم إدخال مفاتيح Supabase بعد. المنصة تعمل محلياً مؤقتاً، ويمكن ربطها فور وضع .env.'}
              </p>
            </div>
          </div>
          <span className="text-xs font-black px-3 py-1 rounded-full bg-slate-950/60">
            {isSupabaseConfigured ? 'PRODUCTION DB' : 'SAFE FALLBACK'}
          </span>
        </div>

        {/* 4 Key Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-900/90 p-6 rounded-3xl border border-purple-500/30 flex items-center gap-5 shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0 border border-amber-500/40">
              <DollarSign className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 block mb-1">{t.statRev[lang]}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">{ADMIN_STATS.totalRevenue.toLocaleString()} {t.dzd[lang]}</h3>
            </div>
          </div>

          <div className="bg-slate-900/90 p-6 rounded-3xl border border-blue-500/30 flex items-center gap-5 shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 border border-blue-500/40">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 block mb-1">{t.statUsers[lang]}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">{ADMIN_STATS.totalUsers.toLocaleString()}</h3>
            </div>
          </div>

          <div className="bg-slate-900/90 p-6 rounded-3xl border border-emerald-500/30 flex items-center gap-5 shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 border border-emerald-500/40">
              <Briefcase className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 block mb-1">{t.statProj[lang]}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">{ADMIN_STATS.activeProjects}</h3>
            </div>
          </div>

          <div className="bg-slate-900/90 p-6 rounded-3xl border border-purple-500/30 flex items-center gap-5 shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center flex-shrink-0 border border-purple-500/40">
              <Bot className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 block mb-1">{t.statAI[lang]}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">{ADMIN_STATS.aiQueries.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 mb-8 overflow-x-auto gap-2 pb-3">
          {[
            { id: 'stats', label: t.tab1[lang], icon: Activity },
            { id: 'projects', label: t.tab2[lang], icon: Layers },
            { id: 'cms', label: t.tab3[lang], icon: ImageIcon },
            { id: 'control', label: t.tab4[lang], icon: Power },
            { id: 'database', label: t.tab5[lang], icon: Database },
            { id: 'finance', label: t.tab6[lang], icon: DollarSign },
            { id: 'delivery', label: t.tab7[lang], icon: Truck },
            { id: 'security', label: t.tab8[lang], icon: Lock },
            { id: 'production', label: t.tab9[lang], icon: CheckCircle },
            { id: 'users', label: t.tab10[lang], icon: Users },
            { id: 'ai', label: t.tab11[lang], icon: Bot },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSel = activeAdminTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveAdminTab(tab.id as any)}
                className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-black text-sm transition-all flex-shrink-0 ${
                  isSel ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Analytics & Hub Distribution */}
        {activeAdminTab === 'stats' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-slate-900/90 p-8 rounded-3xl border border-purple-500/30 space-y-6 shadow-xl">
              <h3 className="font-black text-xl text-white flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-amber-400" /> توزيع تعاملات وإيرادات الأنظمة الأربعة (Hubs Distribution)
              </h3>

              <div className="space-y-4">
                {ADMIN_STATS.hubDistribution.map((dist, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-white">{dist.name}</span>
                      <span className="text-amber-300 font-mono">{dist.value}%</span>
                    </div>
                    <div className="w-full h-4 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div 
                        className="h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${dist.value}%`, backgroundColor: dist.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Projects & Investment Management */}
        {activeAdminTab === 'projects' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="font-black text-xl text-white flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-emerald-400" /> مراجعة واعتماد المشاريع الاستثمارية والخدمات
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {projectsList.map((proj) => (
                <div key={proj.id} className="bg-slate-900/90 p-6 rounded-3xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <img src={proj.image} alt={proj.title[lang]} className="w-16 h-16 rounded-2xl object-cover border border-purple-500/30 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-emerald-400 block mb-1">{proj.category[lang]}</span>
                      <h4 className="font-black text-lg text-white mb-1">{proj.title[lang]}</h4>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-xl line-clamp-2">{proj.description[lang]}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                    <button
                      onClick={() => handleApproveProject(proj.id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-2xl font-black text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-1.5 transition-all"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>{t.approve[lang]}</span>
                    </button>
                    <button
                      onClick={() => addToast(lang === 'ar' ? 'تم الرفض' : 'Rejected', 'تم إيقاف المشروع وتجميد الحساب', 'warning')}
                      className="bg-rose-600 hover:bg-rose-500 text-white px-5 py-3 rounded-2xl font-black text-xs shadow-lg shadow-rose-600/30 flex items-center gap-1.5 transition-all"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>{t.reject[lang]}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: CMS & Media Management (Full Control) */}
        {activeAdminTab === 'cms' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/90 p-6 rounded-3xl border border-purple-500/30">
              <div>
                <h3 className="font-black text-xl text-white flex items-center gap-2">
                  <ImageIcon className="w-6 h-6 text-purple-400" /> إدارة المحتوى والصور (CMS Manager)
                </h3>
                <p className="text-xs text-slate-400 font-semibold mt-1">تعديل الصور، العناوين، الأسعار أو إضافة خدمات جديدة للمنصة فوراً</p>
              </div>

              <button
                onClick={() => setIsCreating(!isCreating)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-3 rounded-2xl font-black text-sm shadow-xl flex items-center gap-2 transition-all flex-shrink-0"
              >
                <Plus className="w-5 h-5" />
                <span>{lang === 'ar' ? 'إضافة خدمة جديدة' : 'Add New Service'}</span>
              </button>
            </div>

            {/* Create New Item Form */}
            {isCreating && (
              <form onSubmit={handleCreateNewItem} className="bg-slate-900 p-8 rounded-3xl border-2 border-amber-500/40 space-y-6 animate-scaleIn shadow-2xl">
                <h4 className="font-black text-lg text-white mb-4">إنشاء خدمة أو منتج جديد</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">العنوان (بالعربية)</label>
                    <input
                      type="text" required
                      value={newItem.titleAr} onChange={(e) => setNewItem({...newItem, titleAr: e.target.value})}
                      placeholder="اسم الخدمة أو المنتج..."
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">رابط الصورة (URL)</label>
                    <input
                      type="url" required
                      value={newItem.image} onChange={(e) => setNewItem({...newItem, image: e.target.value})}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">القسم (Hub)</label>
                    <select
                      value={newItem.hub} onChange={(e) => setNewItem({...newItem, hub: e.target.value as any})}
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:border-amber-400 focus:outline-none"
                    >
                      <option value="creative">الإبداع والإعلام (Creative Hub)</option>
                      <option value="tech">التطوير التقني (Tech Hub)</option>
                      <option value="business">الأعمال والاستثمار (Business Hub)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">السعر (د.ج)</label>
                    <input
                      type="number"
                      value={newItem.price} onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                      placeholder="مثال: 45000"
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">الوصف السريع</label>
                    <input
                      type="text"
                      value={newItem.subtitleAr} onChange={(e) => setNewItem({...newItem, subtitleAr: e.target.value})}
                      placeholder="وصف للخدمة..."
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                  <button type="button" onClick={() => setIsCreating(false)} className="bg-slate-800 text-slate-400 px-6 py-3 rounded-2xl font-bold">إلغاء</button>
                  <button type="submit" className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-3 rounded-2xl font-black shadow-lg">حفظ ونشر</button>
                </div>
              </form>
            )}

            {/* Edit Item Modal */}
            {editingItem && (
              <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4">
                <form onSubmit={handleSaveEdit} className="bg-slate-900 rounded-3xl p-8 max-w-2xl w-full border border-purple-500/40 space-y-6 shadow-2xl">
                  <h4 className="font-black text-xl text-white">تعديل الخدمة والصورة</h4>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">تعديل العنوان</label>
                    <input
                      type="text"
                      value={editingItem.title.ar}
                      onChange={(e) => setEditingItem({...editingItem, title: { ...editingItem.title, ar: e.target.value }})}
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">تغيير رابط الصورة (Image URL)</label>
                    <input
                      type="url"
                      value={editingItem.image}
                      onChange={(e) => setEditingItem({...editingItem, image: e.target.value})}
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold"
                    />
                  </div>

                  <div className="flex gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-2">السعر</label>
                      <input
                        type="number"
                        value={editingItem.price || 0}
                        onChange={(e) => setEditingItem({...editingItem, price: parseFloat(e.target.value)})}
                        className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                    <button type="button" onClick={() => setEditingItem(null)} className="bg-slate-800 text-slate-400 px-6 py-3 rounded-2xl font-bold">إلغاء</button>
                    <button type="submit" className="bg-purple-600 text-white px-8 py-3 rounded-2xl font-black flex items-center gap-2 shadow-lg"><Save className="w-4 h-4" /> حفظ</button>
                  </div>
                </form>
              </div>
            )}

            {/* List of CMS Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cmsItems.map((item) => (
                <div key={item.id} className="bg-slate-900/90 p-6 rounded-3xl border border-slate-800 flex items-center justify-between gap-4 shadow-xl group">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.title[lang]} className="w-16 h-16 rounded-2xl object-cover border border-purple-500/30 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-purple-400 block mb-1">القسم: {item.hub.toUpperCase()}</span>
                      <h4 className="font-black text-base text-white mb-1 line-clamp-1">{item.title[lang]}</h4>
                      <p className="text-xs font-bold text-amber-400">{item.price?.toLocaleString()} {t.dzd[lang]}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setEditingItem(item)}
                      className="bg-slate-800 hover:bg-purple-600 text-slate-300 hover:text-white p-3 rounded-2xl transition-all shadow-md"
                      title="تعديل"
                    >
                      <Edit3 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteCmsItem(item.id)}
                      className="bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white p-3 rounded-2xl transition-all shadow-md"
                      title="حذف"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Full Platform Control */}
        {activeAdminTab === 'control' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 p-8 rounded-3xl border border-purple-500/30 shadow-xl">
              <h3 className="font-black text-xl text-white flex items-center gap-2 mb-6">
                <Power className="w-6 h-6 text-emerald-400" /> مركز التحكم الكامل في Digital Mind Hub
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">اسم المنصة الأم</label>
                    <input
                      value={platformControl.platformName}
                      onChange={(e) => setPlatformControl({ ...platformControl, platformName: e.target.value })}
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">اسم المتجر التابع</label>
                    <input
                      value={platformControl.storeName}
                      onChange={(e) => setPlatformControl({ ...platformControl, storeName: e.target.value })}
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">صورة الواجهة الرئيسية (Hero Image URL)</label>
                    <input
                      value={platformControl.heroImage}
                      onChange={(e) => setPlatformControl({ ...platformControl, heroImage: e.target.value })}
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">رابط شعار المنصة الرسمي (Logo URL)</label>
                    <input
                      value={platformControl.logoUrl}
                      onChange={(e) => setPlatformControl({ ...platformControl, logoUrl: e.target.value })}
                      placeholder="/digt-mind-logo.svg أو رابط صورة خارجي"
                      className="w-full bg-slate-950 border border-purple-500/30 rounded-2xl p-4 text-sm text-white font-bold focus:outline-none focus:border-amber-400"
                    />
                    <p className="text-[11px] text-slate-500 font-bold mt-2">يمكنك وضع رابط صورة SVG/PNG/JPG أو استعمال الشعار الحالي.</p>
                  </div>
                </div>

                <div className="bg-slate-950 rounded-3xl border border-purple-500/30 overflow-hidden shadow-inner">
                  <img src={platformControl.heroImage} alt="Hero preview" className="w-full h-64 object-cover" />
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden border border-purple-500/30 bg-slate-900">
                        <img src={platformControl.logoUrl} alt="Logo preview" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-black text-white text-lg">{platformControl.platformName}</h4>
                        <p className="text-xs text-slate-400 font-bold mt-1">المتجر التابع: {platformControl.storeName}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  ['creativeActive', 'Creative & Media Hub'],
                  ['techActive', 'Tech & Development Hub'],
                  ['businessActive', 'Business & Growth Hub'],
                  ['learningActive', 'Learning & Community Hub'],
                  ['marketplaceActive', 'Tajeer Dz Marketplace'],
                  ['mysteryActive', 'Mystery Section'],
                  ['aiAssistantActive', 'AI Assistant'],
                  ['paymentsActive', 'Payments Gateway'],
                  ['maintenanceMode', 'Maintenance Mode']
                ].map(([key, label]) => {
                  const enabled = platformControl[key as keyof typeof platformControl] as boolean;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setPlatformControl({ ...platformControl, [key]: !enabled });
                        addToast('تم تحديث التحكم', `تم ${enabled ? 'إيقاف' : 'تفعيل'} ${label}`, enabled ? 'warning' : 'success');
                      }}
                      className={`p-4 rounded-2xl border text-left rtl:text-right transition-all ${enabled ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}
                    >
                      <span className="font-black text-sm block">{label}</span>
                      <span className="text-xs font-bold mt-1 block">{enabled ? 'Active / مفعل' : 'Inactive / متوقف'}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-6 mt-6 border-t border-slate-800">
                <button
                  onClick={() => {
                    const settings = {
                      platformName: platformControl.platformName,
                      storeName: platformControl.storeName,
                      logoUrl: platformControl.logoUrl,
                      heroImage: platformControl.heroImage
                    };
                    savePlatformSettings(settings);
                    onPlatformSettingsChange?.(settings);
                    addToast('تم الحفظ', 'تم حفظ الشعار وصورة المنصة والإعدادات بنجاح');
                  }}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-3 rounded-2xl font-black flex items-center gap-2 shadow-lg"
                >
                  <Save className="w-4 h-4" /> حفظ إعدادات المنصة
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Database Blueprint */}
        {activeAdminTab === 'database' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 p-8 rounded-3xl border border-blue-500/30 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="font-black text-xl text-white flex items-center gap-2">
                    <Database className="w-6 h-6 text-blue-400" /> قاعدة بيانات إنتاجية للمنصة
                  </h3>
                  <p className="text-xs text-slate-400 font-bold mt-1">PostgreSQL / Supabase ready schema with roles, marketplace, investments, AI logs, and contracts.</p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(PRODUCTION_SQL);
                    addToast('تم نسخ SQL', 'تم نسخ مخطط قاعدة البيانات الكامل إلى الحافظة', 'info');
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg"
                >
                  <Copy className="w-4 h-4" /> نسخ SQL الكامل
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="p-5 bg-slate-950 rounded-2xl border border-emerald-500/30">
                  <Lock className="w-6 h-6 text-emerald-400 mb-3" />
                  <h4 className="font-black text-white text-sm">Security & RLS</h4>
                  <p className="text-xs text-slate-400 mt-1">أدوار Admin, Provider, Client, Investor مع حماية الصفوف.</p>
                </div>
                <div className="p-5 bg-slate-950 rounded-2xl border border-amber-500/30">
                  <KeyRound className="w-6 h-6 text-amber-400 mb-3" />
                  <h4 className="font-black text-white text-sm">KYC & Contracts</h4>
                  <p className="text-xs text-slate-400 mt-1">توثيق الهوية، عقود رقمية، فواتير، وضمان مالي.</p>
                </div>
                <div className="p-5 bg-slate-950 rounded-2xl border border-blue-500/30">
                  <Cloud className="w-6 h-6 text-blue-400 mb-3" />
                  <h4 className="font-black text-white text-sm">Backups & Storage</h4>
                  <p className="text-xs text-slate-400 mt-1">نسخ احتياطي يومي، تخزين صور، وملفات PDF للعقود.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {DB_TABLES.map((table) => (
                  <div key={table.name} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all">
                    <h4 className="font-black text-blue-300 text-base mb-2">{table.name}</h4>
                    <p className="text-xs text-slate-400 font-semibold leading-relaxed mb-3">{table.purpose[lang]}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {table.columns.slice(0, 7).map((col) => (
                        <span key={col} className="text-[10px] bg-blue-500/10 text-blue-200 border border-blue-500/20 px-2 py-1 rounded-lg font-bold">{col}</span>
                      ))}
                    </div>
                    <p className="text-[11px] text-emerald-300 font-bold">Relations: {table.relations.join(' | ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Payments & Commissions */}
        {activeAdminTab === 'finance' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 p-8 rounded-3xl border border-amber-500/30 shadow-xl">
              <h3 className="font-black text-xl text-white flex items-center gap-2 mb-6">
                <DollarSign className="w-6 h-6 text-amber-400" /> {lang === 'ar' ? 'إدارة المدفوعات والعمولات والضمان المالي' : 'Payments, Fees & Escrow Management'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {PAYMENT_METHODS.map((method) => (
                  <div key={method.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-black text-white text-base">{method.name}</h4>
                      <p className="text-xs text-slate-400 font-bold mt-1">Status: {method.status} | Fee: {method.fee} | Settlement: {method.settlement}</p>
                    </div>
                    <button
                      onClick={() => addToast('Payment Gateway', `${method.name} ${method.enabled ? 'disabled' : 'enabled'}`, method.enabled ? 'warning' : 'success')}
                      className={`px-4 py-2 rounded-xl text-xs font-black border ${method.enabled ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
                    >
                      {method.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 bg-amber-500/10 border border-amber-500/30 rounded-2xl">
                  <h4 className="font-black text-amber-300">Marketplace Commission</h4>
                  <p className="text-3xl font-black text-white mt-2">8%</p>
                  <p className="text-xs text-slate-400 font-bold">عمولة متجر Tajeer Dz الافتراضية</p>
                </div>
                <div className="p-5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl">
                  <h4 className="font-black text-emerald-300">Escrow Hold</h4>
                  <p className="text-3xl font-black text-white mt-2">3-7 Days</p>
                  <p className="text-xs text-slate-400 font-bold">مدة حجز مبلغ الضمان قبل الاسترجاع</p>
                </div>
                <div className="p-5 bg-blue-500/10 border border-blue-500/30 rounded-2xl">
                  <h4 className="font-black text-blue-300">Refund SLA</h4>
                  <p className="text-3xl font-black text-white mt-2">24h</p>
                  <p className="text-xs text-slate-400 font-bold">اتفاقية مستوى الخدمة للاسترجاع</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delivery Partners */}
        {activeAdminTab === 'delivery' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 p-8 rounded-3xl border border-cyan-500/30 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="font-black text-xl text-white flex items-center gap-2">
                    <Truck className="w-6 h-6 text-cyan-300" /> {lang === 'ar' ? 'إدارة مكاتب وشركات التوصيل الجزائرية' : 'Algerian Delivery Partners Management'}
                  </h3>
                  <p className="text-xs text-slate-400 font-bold mt-1">
                    {lang === 'ar' ? 'ربط متجر Tajeer Dz مع شركات التوصيل الوطنية والمكاتب المحلية، مع دعم الدفع عند الاستلام والتتبع.' : 'Connect Tajeer Dz with national couriers and local offices, including COD and tracking.'}
                  </p>
                </div>
                <button
                  onClick={() => addToast(lang === 'ar' ? 'إضافة مكتب توصيل' : 'Delivery Office', lang === 'ar' ? 'يمكنك لاحقاً ربط API الشركة أو إضافة مكتب يدوياً' : 'You can later connect courier API or add a local office manually', 'info')}
                  className="bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-6 py-3 rounded-2xl font-black text-sm shadow-lg flex items-center gap-2"
                >
                  <Truck className="w-4 h-4" /> {lang === 'ar' ? 'إضافة مكتب توصيل' : 'Add Delivery Office'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {DELIVERY_PARTNERS.map((partner) => (
                  <div key={partner.id} className="bg-slate-950 p-5 rounded-3xl border border-slate-800 hover:border-cyan-400/50 transition-all shadow-xl">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <h4 className="font-black text-white text-lg">{partner.name}</h4>
                        <p className="text-xs text-cyan-200 font-bold mt-1">{partner.type[lang]}</p>
                      </div>
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full ${partner.status === 'active' ? 'bg-emerald-500/20 text-emerald-300' : partner.status === 'sandbox' ? 'bg-amber-500/20 text-amber-300' : 'bg-purple-500/20 text-purple-300'}`}>
                        {partner.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="space-y-2 text-xs font-bold text-slate-300">
                      <p>{lang === 'ar' ? 'التغطية:' : 'Coverage:'} <span className="text-white">{partner.coverage[lang]}</span></p>
                      <p>{lang === 'ar' ? 'السعر الابتدائي:' : 'Base fee:'} <span className="text-amber-300">{partner.baseFee.toLocaleString()} د.ج</span></p>
                      <p>{lang === 'ar' ? 'الدفع عند الاستلام:' : 'COD:'} <span className={partner.cod ? 'text-emerald-300' : 'text-rose-300'}>{partner.cod ? 'YES' : 'NO'}</span></p>
                      <p>{lang === 'ar' ? 'التتبع:' : 'Tracking:'} <span className={partner.tracking ? 'text-emerald-300' : 'text-amber-300'}>{partner.tracking ? 'Available' : 'Manual'}</span></p>
                    </div>
                    <button
                      onClick={() => addToast('Delivery Partner', `${partner.name} ${partner.status === 'active' ? 'ready' : 'configured in demo mode'}`, partner.status === 'active' ? 'success' : 'info')}
                      className="w-full mt-5 bg-slate-900 hover:bg-cyan-600 text-white py-3 rounded-2xl font-black text-xs transition-all"
                    >
                      {lang === 'ar' ? 'إعداد الربط / API' : 'Configure API'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 7: Security & Compliance */}
        {activeAdminTab === 'security' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900/90 p-8 rounded-3xl border border-emerald-500/30 shadow-xl">
                <h3 className="font-black text-xl text-white flex items-center gap-2 mb-6"><Lock className="w-6 h-6 text-emerald-400" /> {lang === 'ar' ? 'قائمة الجاهزية الأمنية العالمية' : 'Global Security Readiness'}</h3>
                <div className="space-y-3">
                  {COMPLIANCE_CHECKLIST.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800">
                      <span className="text-sm font-bold text-white">{item.label[lang]}</span>
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-slate-900/90 p-8 rounded-3xl border border-blue-500/30 shadow-xl">
                <h3 className="font-black text-xl text-white flex items-center gap-2 mb-6"><Cloud className="w-6 h-6 text-blue-400" /> {lang === 'ar' ? 'التخزين والملفات' : 'Storage Buckets'}</h3>
                <div className="space-y-3">
                  {STORAGE_BUCKETS.map((bucket) => (
                    <div key={bucket.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                      <h4 className="font-black text-blue-300 text-sm">{bucket.name}</h4>
                      <p className="text-xs text-slate-400 font-bold mt-1">Privacy: {bucket.privacy} | Max: {bucket.maxSize} | Retention: {bucket.retention}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-slate-900/90 p-8 rounded-3xl border border-purple-500/30 shadow-xl">
              <h3 className="font-black text-xl text-white mb-6">Audit Logs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {AUDIT_LOGS.map((log) => (
                  <div key={log.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between gap-3">
                    <div>
                      <h4 className="font-black text-white text-sm">{log.action}</h4>
                      <p className="text-xs text-slate-400 font-bold">{log.actor} → {log.target}</p>
                    </div>
                    <span className={`text-xs font-black px-3 py-1 rounded-full ${log.risk === 'high' ? 'bg-rose-500/20 text-rose-300' : log.risk === 'medium' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>{log.risk}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeAdminTab === 'production' && (
          <ProductionSuite lang={lang} addToast={addToast} />
        )}

        {/* Tab 9: Users & Roles */}
        {activeAdminTab === 'users' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 p-8 rounded-3xl border border-purple-500/30 shadow-xl">
              <h3 className="font-black text-xl text-white flex items-center gap-2 mb-6"><Users className="w-6 h-6 text-purple-400" /> {lang === 'ar' ? 'الأدوار والصلاحيات' : 'Roles & Permissions'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {ADMIN_ROLES.map((role) => (
                  <div key={role.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all">
                    <h4 className="font-black text-white text-base mb-2">{role.name[lang]}</h4>
                    <p className="text-xs text-slate-400 font-semibold leading-relaxed mb-3">{role.description[lang]}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {role.permissions.map((perm) => <span key={perm} className="text-[10px] font-bold bg-purple-500/10 text-purple-200 border border-purple-500/20 px-2 py-1 rounded-lg">{perm}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 9: AI Engine */}
        {activeAdminTab === 'ai' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 p-8 rounded-3xl border border-purple-500/30 shadow-xl">
              <h3 className="font-black text-xl text-white flex items-center gap-2 mb-6"><Bot className="w-6 h-6 text-purple-400" /> {lang === 'ar' ? 'إدارة وحدات الذكاء الاصطناعي' : 'AI Modules Management'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {AI_MODULES.map((module) => (
                  <div key={module.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h4 className="font-black text-white text-base">{module.name[lang]}</h4>
                        <p className="text-xs text-slate-400 font-semibold leading-relaxed mt-1">{module.purpose[lang]}</p>
                      </div>
                      <span className="text-xs font-black bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full">{module.status}</span>
                    </div>
                    <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-amber-400" style={{ width: module.accuracy }}></div>
                    </div>
                    <p className="text-xs text-amber-300 font-black mt-2">Accuracy: {module.accuracy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
