import React, { useState } from 'react';
import { Product } from '../data/mockData';
import { Star, MapPin, Calendar, LayoutGrid, List as ListIcon, Zap, ShieldCheck, ArrowUpDown } from 'lucide-react';

interface ProductGridProps {
  lang: 'ar' | 'en';
  products: Product[];
  onSelectProduct: (product: Product) => void;
  selectedTypeFilter: 'all' | 'rent' | 'buy';
  setSelectedTypeFilter: (type: 'all' | 'rent' | 'buy') => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  lang,
  products,
  onSelectProduct,
  selectedTypeFilter,
  setSelectedTypeFilter
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');

  const t = {
    all: { ar: 'الكل', en: 'All' },
    rent: { ar: 'للتأجير', en: 'For Rent' },
    buy: { ar: 'للبيع', en: 'For Sale' },
    sortBy: { ar: 'ترتيب حسب:', en: 'Sort by:' },
    popular: { ar: 'الأكثر شهرة', en: 'Most Popular' },
    priceAsc: { ar: 'السعر: من الأقل للأعلى', en: 'Price: Low to High' },
    priceDesc: { ar: 'السعر: من الأعلى للأقل', en: 'Price: High to Low' },
    rating: { ar: 'الأعلى تقييماً', en: 'Highest Rating' },
    day: { ar: 'يوم', en: 'day' },
    week: { ar: 'أسبوع', en: 'week' },
    month: { ar: 'شهر', en: 'month' },
    buyPrice: { ar: 'سعر البيع:', en: 'Buy Price:' },
    instant: { ar: 'حجز فوري', en: 'Instant Book' },
    viewDetails: { ar: 'عرض التفاصيل والحجز', en: 'View Details & Book' },
    noResults: { ar: 'لم يتم العثور على نتائج مطابقة لبحثك.', en: 'No results found matching your criteria.' },
    resetFilter: { ar: 'إعادة ضبط الفلاتر', en: 'Reset Filters' },
    dzd: { ar: 'د.ج', en: 'DZD' }
  };

  // Filter by Type Tab
  const filteredProducts = products.filter(p => {
    if (selectedTypeFilter === 'all') return true;
    if (selectedTypeFilter === 'rent') return p.type === 'rent' || p.type === 'both';
    if (selectedTypeFilter === 'buy') return p.type === 'buy' || p.type === 'both';
    return true;
  });

  // Sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') {
      const priceA = a.pricePerDay || a.buyPrice || 0;
      const priceB = b.pricePerDay || b.buyPrice || 0;
      return priceA - priceB;
    }
    if (sortBy === 'price-desc') {
      const priceA = a.pricePerDay || a.buyPrice || 0;
      const priceB = b.pricePerDay || b.buyPrice || 0;
      return priceB - priceA;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return b.reviewsCount - a.reviewsCount; // popular
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Top Bar: Tabs, Sorting, View Mode */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
        
        {/* Type Filter Tabs */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl w-fit">
          {(['all', 'rent', 'buy'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setSelectedTypeFilter(type)}
              className={`px-5 py-2 rounded-lg font-bold text-sm transition-all ${
                selectedTypeFilter === type
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t[type][lang]}
            </button>
          ))}
        </div>

        {/* Sorting & View Toggle */}
        <div className="flex items-center gap-4 justify-between md:justify-end">
          
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 hidden sm:inline">
              {t.sortBy[lang]}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
            >
              <option value="popular">{t.popular[lang]}</option>
              <option value="price-asc">{t.priceAsc[lang]}</option>
              <option value="price-desc">{t.priceDesc[lang]}</option>
              <option value="rating">{t.rating[lang]}</option>
            </select>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-800 text-amber-500 shadow-sm' : 'text-slate-500'}`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-800 text-amber-500 shadow-sm' : 'text-slate-500'}`}
              title="List View"
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Product List / Grid */}
      {sortedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-950/50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            {t.noResults[lang]}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-md mx-auto">
            جرب تغيير كلمات البحث أو اختيار ولاية وتصنيف مختلف للوصول إلى العروض المتاحة.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold shadow-md shadow-amber-500/20 transition-all"
          >
            {t.resetFilter[lang]}
          </button>
        </div>
      ) : (
        <div className={
          viewMode === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
            : "space-y-4"
        }>
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className={`bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-700 transition-all duration-300 flex ${
                viewMode === 'grid' ? 'flex-col' : 'flex-col sm:flex-row'
              }`}
            >
              {/* Image Section */}
              <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-900 ${
                viewMode === 'grid' ? 'w-full h-56' : 'w-full sm:w-72 h-56 sm:h-auto'
              }`}>
                <img
                  src={product.images[0]}
                  alt={product.title[lang]}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                  {product.instantBooking && (
                    <span className="bg-amber-500 text-white text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1 shadow-md animate-pulse">
                      <Zap className="w-3 h-3 fill-current" /> {t.instant[lang]}
                    </span>
                  )}
                  {product.featured && (
                    <span className="bg-emerald-600 text-white text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1 shadow-md">
                      <ShieldCheck className="w-3 h-3" /> مميز
                    </span>
                  )}
                </div>

                {/* Wilaya Badge */}
                <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-xl font-semibold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-emerald-400" /> {product.wilaya} - {product.wilayaName[lang]}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  
                  {/* Category & Rating */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg">
                      {product.category.toUpperCase()}
                    </span>
                    <div className="flex items-center gap-1 text-amber-400 font-bold text-xs">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{product.rating}</span>
                      <span className="text-slate-400">({product.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-800 dark:text-slate-100 mb-2 line-clamp-2 hover:text-amber-500 transition-colors cursor-pointer" onClick={() => onSelectProduct(product)}>
                    {product.title[lang]}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-4 line-clamp-2 leading-relaxed">
                    {product.description[lang]}
                  </p>

                  {/* Specs Quick list */}
                  <div className="space-y-1 mb-4 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    {product.specs.slice(0, 2).map((spec, i) => (
                      <p key={i} className="text-xs text-slate-600 dark:text-slate-300 font-medium truncate">
                        • {spec[lang]}
                      </p>
                    ))}
                  </div>

                </div>

                {/* Pricing & CTA Button */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/80 flex items-center justify-between gap-2">
                  
                  <div>
                    {product.pricePerDay ? (
                      <div>
                        <span className="text-xs text-slate-400 block font-bold">سعر التأجير / Rental</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400">
                            {product.pricePerDay.toLocaleString()} {t.dzd[lang]}
                          </span>
                          <span className="text-xs text-slate-500 font-bold">/ {t.day[lang]}</span>
                        </div>
                      </div>
                    ) : product.buyPrice ? (
                      <div>
                        <span className="text-xs text-slate-400 block font-bold">{t.buyPrice[lang]}</span>
                        <span className="text-lg sm:text-xl font-black text-amber-600 dark:text-amber-500">
                          {product.buyPrice.toLocaleString()} {t.dzd[lang]}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  <button
                    onClick={() => onSelectProduct(product)}
                    className="bg-slate-900 hover:bg-amber-500 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-amber-500 text-white hover:text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all"
                  >
                    {t.viewDetails[lang]}
                  </button>

                </div>

              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
