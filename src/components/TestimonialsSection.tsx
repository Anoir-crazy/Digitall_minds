import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, Quote, Award } from 'lucide-react';

interface TestimonialsSectionProps {
  lang: 'ar' | 'en';
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  const t = {
    title: { ar: 'آراء وتجارب عملائنا في الجزائر', en: 'Client Testimonials & Experiences' },
    subtitle: { ar: 'اكتشف كيف ساعدت Digital Mind Hub الأفراد والشركات في بناء مشاريعهم، بينما يدعم متجر Tajeer Dz عمليات التأجير والشراء.', en: 'Discover how Digital Mind Hub helps individuals and businesses build projects, while Tajeer Dz supports renting and buying.' }
  };

  return (
    <div className="bg-slate-100 dark:bg-slate-900/60 py-16 border-t border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 text-xs font-bold mb-4">
            <Award className="w-4 h-4" /> 100% تقييمات حقيقية
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 dark:text-slate-100 mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium leading-relaxed">
            {t.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div 
              key={test.id} 
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="absolute top-6 left-6 w-12 h-12 text-slate-100 dark:text-slate-700/50 group-hover:text-amber-100 dark:group-hover:text-amber-950/30 transition-colors pointer-events-none" />
              
              <div className="relative z-10 mb-6">
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                
                <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed font-semibold italic">
                  "{test.text[lang]}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-700/80 relative z-10">
                <img 
                  src={test.avatar} 
                  alt={test.name[lang]} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-500 shadow-sm" 
                />
                <div>
                  <h4 className="font-extrabold text-base text-slate-800 dark:text-slate-100 mb-0.5">
                    {test.name[lang]}
                  </h4>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-bold">
                    {test.role[lang]}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
