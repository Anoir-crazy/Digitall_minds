import React from 'react';
import { X, Printer, CheckCircle, ShieldCheck, Scale, Calendar, User, DollarSign } from 'lucide-react';
import { Product } from '../data/mockData';

interface ContractModalProps {
  lang: 'ar' | 'en';
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  days: number;
  totalCost: number;
  customerName: string;
  customerWilaya: string;
}

export const ContractModal: React.FC<ContractModalProps> = ({
  lang,
  isOpen,
  onClose,
  product,
  days,
  totalCost,
  customerName,
  customerWilaya
}) => {
  if (!isOpen || !product) return null;

  const contractId = `CON-DZ-${Math.floor(100000 + Math.random() * 900000)}`;
  const dateToday = new Date().toLocaleDateString('ar-DZ');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500 text-white rounded-2xl shadow-md">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100">
                {lang === 'ar' ? 'عقد إيجار إلكتروني موثق (Contrat de Location)' : 'Certified Digital Rental Contract'}
              </h2>
              <p className="text-xs text-slate-500 font-bold">وفقاً لأحكام القانون المدني والتجاري للجمهورية الجزائرية الديمقراطية الشعبية</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-red-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Contract Document Body (Printable Area) */}
        <div className="p-8 overflow-y-auto flex-1 space-y-8 custom-scrollbar text-slate-800 dark:text-slate-200 font-medium select-all" id="contract-document">
          
          <div className="flex justify-between items-start border-b-2 border-slate-800 dark:border-slate-200 pb-6">
            <div className="text-right">
              <h1 className="font-black text-2xl tracking-tight text-slate-900 dark:text-white">Digital Mind Hub</h1>
              <p className="text-xs text-slate-500">العقد صادر عبر متجر Tajeer Dz التابع للمنصة</p>
              <p className="text-xs text-slate-500 mt-1 font-mono font-bold">الرقم المرجعي: {contractId}</p>
            </div>
            <div className="text-left rtl:text-right">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">تاريخ إبرام العقد: {dateToday}</p>
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">مكان الإبرام: الجزائر، ولاية {customerWilaya}</p>
              <span className="inline-block mt-2 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs px-3 py-1 rounded-full font-bold border border-emerald-300 dark:border-emerald-800">
                عقد رقمي معتمد ومؤمّن
              </span>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-loose">
            <p className="text-justify font-semibold">
              تم الاتفاق والتراضي في هذا اليوم المذكور أعلاه، عبر متجر **Tajeer Dz** التابع لمنصة **Digital Mind Hub**، بين كل من:
            </p>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <User className="w-5 h-5 text-amber-500" /> الطرف الأول (المؤجر / صاحب الملكية) :
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                <p>• الاسم / الكيان التجاري: <span className="font-extrabold text-amber-600 dark:text-amber-400">{product.seller.name}</span></p>
                <p>• رقم الهاتف المعتمد: <span className="font-extrabold">{product.seller.phone}</span></p>
                <p>• الولاية والمقر: <span className="font-extrabold">{product.wilaya} - {product.wilayaName[lang]}</span></p>
                <p>• الصفة: <span className="font-extrabold">{product.seller.badge[lang]}</span></p>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-500" /> الطرف الثاني (المستأجر / المستفيد) :
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                <p>• الاسم الكامل: <span className="font-extrabold text-emerald-600 dark:text-emerald-400">{customerName || 'محمد أمين (مثال)'}</span></p>
                <p>• ولاية التسليم والتواجد: <span className="font-extrabold">{customerWilaya}</span></p>
                <p>• رقم التحقق الرقمي: <span className="font-mono font-bold">DZ-ID-99281902</span></p>
                <p>• حالة الحساب: <span className="font-extrabold text-emerald-500">عميل موثق الهوية</span></p>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <h4 className="font-black text-base text-slate-900 dark:text-white border-b pb-2">البند الأول: موضوع العقد ووصف العين المؤجرة</h4>
              <p className="text-justify">
                بموجب هذا العقد، أجر الطرف الأول للطرف الثاني الذي قبل واستلم السلعة/المعدات/العقار الموصوف أدناه بحالة جيدة وصالحة للاستخدام المباشر:
              </p>
              <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-xl border border-amber-200 dark:border-amber-800 text-xs sm:text-sm space-y-1.5 font-bold">
                <p>• اسم المنتج المؤجر: <span className="text-amber-700 dark:text-amber-300 font-black">{product.title[lang]}</span></p>
                <p>• التصنيف: <span className="text-amber-700 dark:text-amber-300">{product.category.toUpperCase()}</span></p>
                <p>• الوصف والمواصفات: <span className="font-normal">{product.description[lang]}</span></p>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <h4 className="font-black text-base text-slate-900 dark:text-white border-b pb-2">البند الثاني: المدة والقيمة المالية والضمان</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-slate-500 block font-bold flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-blue-500" /> مدة الإيجار المتفق عليها</span>
                  <span className="text-lg font-black text-slate-900 dark:text-white">{days} أيام كاملة</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-slate-500 block font-bold flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-emerald-500" /> إجمالي تكلفة الإيجار</span>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">{totalCost.toLocaleString()} د.ج</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-slate-500 block font-bold flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-amber-500" /> مبلغ الضمان المسترد</span>
                  <span className="text-lg font-black text-amber-600 dark:text-amber-400">{product.securityDeposit.toLocaleString()} د.ج</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <h4 className="font-black text-base text-slate-900 dark:text-white border-b pb-2">البند الثالث: الشروط والأحكام العامة للتعاقد</h4>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li>يلتزم المستأجر بالمحافظة على العين المؤجرة واستخدامها في الغرض المخصص لها دون إحداث أي ضرر أو تعديل.</li>
                <li>يتم استرجاع مبلغ الضمان كاملاً فور إعادة السلعة إلى المؤجر بعد المعاينة والتأكد من سلامتها.</li>
                <li>في حال التأخر في الإرجاع عن الموعد المحدد، يحق للمؤجر اقتطاع غرامة تأخير يومية تعادل قيمة يوم إيجار.</li>
                <li>أي نزاع ينشأ عن تنفيذ هذا العقد يخضع لاختصاص المحاكم الجزائرية المختصة إقليمياً.</li>
              </ul>
            </div>

          </div>

          {/* Signatures Area */}
          <div className="pt-12 border-t-2 border-slate-800 dark:border-slate-200 grid grid-cols-2 gap-8 text-center">
            <div>
              <p className="font-bold text-xs text-slate-500 mb-8">توقيع الطرف الأول (المؤجر)</p>
              <div className="inline-block border-b border-dashed border-slate-400 pb-2 px-6 font-script font-bold text-lg text-amber-600 dark:text-amber-400">
                {product.seller.name}
              </div>
            </div>

            <div>
              <p className="font-bold text-xs text-slate-500 mb-8">توقيع الطرف الثاني (المستأجر)</p>
              <div className="inline-block border-b border-dashed border-slate-400 pb-2 px-6 font-script font-bold text-lg text-emerald-600 dark:text-emerald-400">
                {customerName || 'المستأجر المعتمد'}
              </div>
            </div>
          </div>

          <div className="text-center pt-8 text-xs text-slate-400 font-bold flex items-center justify-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-500" /> تم التوثيق الرقمي عبر خوادم Digital Mind Hub المشفرة بنجاح
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-bold text-center sm:text-left rtl:sm:text-right">
            هذه الوثيقة تمثل عقداً رسمياً ويمكن إرفاقها في تقرير مشروع التخرج (Mémoire).
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => window.print()}
              className="flex-1 sm:flex-none bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all"
            >
              <Printer className="w-5 h-5" />
              <span>طباعة العقد / Imprimer</span>
            </button>
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-2xl font-black text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
            >
              <CheckCircle className="w-5 h-5" />
              <span>اعتماد وإغلاق</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
