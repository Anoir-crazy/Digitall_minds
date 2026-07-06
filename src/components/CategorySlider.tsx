import React from 'react';
import { CATEGORIES } from '../data/mockData';
import { Car, Home as HomeIcon, Wrench, Camera, Sparkles, Tent } from 'lucide-react';

interface CategorySliderProps {
  lang: 'ar' | 'en';
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export const CategorySlider: React.FC<CategorySliderProps> = ({
  lang,
  selectedCategory,
  setSelectedCategory
}) => {
  const t = {
    title: { ar: 'تصفح حسب التصنيفات الرئيسية', en: 'Browse by Major Categories' },
    subtitle: { ar: 'اختر القسم الذي تبحث عنه للوصول السريع إلى أفضل العروض', en: 'Select a category for quick access to top deals' }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Car': return Car;
      case 'Home': return HomeIcon;
      case 'Wrench': return Wrench;
      case 'Camera': return Camera;
      case 'Sparkles': return Sparkles;
      case 'Tent': return Tent;
      default: return Car;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 mb-2">
          {t.title[lang]}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium">
          {t.subtitle[lang]}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
        {CATEGORIES.map((cat) => {
          const Icon = getIcon(cat.icon);
          const isSelected = selectedCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(isSelected ? 'all' : cat.id)}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 h-48 sm:h-56 ${
                isSelected ? 'ring-4 ring-amber-500 shadow-amber-500/30' : ''
              }`}
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.name[lang]}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent group-hover:from-slate-900/90 transition-colors duration-300"></div>

              {/* Content */}
              <div className="absolute inset-0 p-4 flex flex-col justify-end text-white z-10">
                <div className={`p-3 rounded-2xl w-fit mb-3 backdrop-blur-md transition-colors ${
                  isSelected ? 'bg-amber-500 text-white' : 'bg-white/20 text-white group-hover:bg-amber-500'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-extrabold text-base sm:text-lg mb-1 leading-tight drop-shadow-md">
                  {cat.name[lang]}
                </h3>

                <p className="text-xs text-slate-300 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {cat.description[lang]}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
