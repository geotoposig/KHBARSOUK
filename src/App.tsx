import React, { useState, useMemo } from 'react';
import { 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Info, 
  ShoppingCart, 
  Store, 
  Beef, 
  Apple, 
  Carrot,
  ArrowLeftRight,
  Calendar,
  MapPin,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MARKET_DATA, MarketPrice } from './data';
import { cn } from './utils';

type Category = 'all' | 'vegetables' | 'fruits' | 'meat';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MarketPrice | null>(null);

  const filteredData = useMemo(() => {
    return MARKET_DATA.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const categories = [
    { id: 'all', name: 'الكل', icon: ShoppingCart },
    { id: 'vegetables', name: 'خضر', icon: Carrot },
    { id: 'fruits', name: 'فواكه', icon: Apple },
    { id: 'meat', name: 'لحوم', icon: Beef },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-4 shadow-sm">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
              <ShoppingCart className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">خبار السوق</h1>
              <p className="text-xs text-slate-500 font-medium">بورصة الخضر واللحم بالمغرب</p>
            </div>
          </div>
          <button className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
            <Bell className="w-6 h-6" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mt-4 relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="قلب على مطيشة، بطاطا، لحم..."
            className="w-full bg-slate-100 border-none rounded-2xl py-3 pr-10 pl-4 text-sm focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as Category)}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border",
                activeCategory === cat.id
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-100"
                  : "bg-white text-slate-600 border-slate-200 hover:border-emerald-200 hover:bg-emerald-50"
              )}
            >
              <cat.icon className="w-4 h-4" />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Info Banner */}
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-6 flex gap-3">
          <Info className="text-amber-600 w-5 h-5 shrink-0" />
          <p className="text-xs text-amber-800 leading-relaxed">
            هاد الأثمنة تقريبية ومأخوذة من معدل الأسعار اليومي. الثمن يقدر يتبدل حسب الجودة والمنطقة.
          </p>
        </div>

        {/* Price List */}
        <div className="grid gap-4">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:border-emerald-200 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      item.category === 'vegetables' ? "bg-emerald-50 text-emerald-600" :
                      item.category === 'fruits' ? "bg-orange-50 text-orange-600" :
                      "bg-red-50 text-red-600"
                    )}>
                      {item.category === 'vegetables' ? <Carrot className="w-6 h-6" /> :
                       item.category === 'fruits' ? <Apple className="w-6 h-6" /> :
                       <Beef className="w-6 h-6" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{item.name}</h3>
                      <span className="text-xs text-slate-400">بـ {item.unit}</span>
                    </div>
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold uppercase",
                    item.trend === 'up' ? "bg-red-50 text-red-600" :
                    item.trend === 'down' ? "bg-emerald-50 text-emerald-600" :
                    "bg-slate-50 text-slate-500"
                  )}>
                    {item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> :
                     item.trend === 'down' ? <TrendingDown className="w-3 h-3" /> :
                     <Minus className="w-3 h-3" />}
                    {item.trend === 'up' ? 'طالع' : item.trend === 'down' ? 'هابط' : 'مستقر'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold mb-1">
                      <Store className="w-3 h-3" />
                      مارشي سنترال
                    </div>
                    <div className="text-lg font-black text-slate-900">
                      {item.centralPrice.toFixed(2)} <span className="text-xs font-normal">درهم</span>
                    </div>
                  </div>
                  <div className="bg-emerald-50/50 rounded-xl p-3 border border-emerald-100">
                    <div className="flex items-center gap-1.5 text-[10px] text-emerald-700 font-bold mb-1">
                      <MapPin className="w-3 h-3" />
                      السوق الأسبوعي
                    </div>
                    <div className="text-lg font-black text-emerald-700">
                      {item.soukPrice.toFixed(2)} <span className="text-xs font-normal">درهم</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    آخر تحديث: {item.lastUpdated}
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600 font-bold">
                    <ArrowLeftRight className="w-3 h-3" />
                    فرق: {(item.centralPrice - item.soukPrice).toFixed(2)} درهم
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-slate-400 w-8 h-8" />
            </div>
            <h3 className="text-slate-900 font-bold">والو ما لقينا هادشي</h3>
            <p className="text-slate-500 text-sm">جرب تقلب بسمية أخرى</p>
          </div>
        )}
      </main>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] z-50 px-6 pt-8 pb-10 shadow-2xl max-w-2xl mx-auto"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center",
                  selectedItem.category === 'vegetables' ? "bg-emerald-50 text-emerald-600" :
                  selectedItem.category === 'fruits' ? "bg-orange-50 text-orange-600" :
                  "bg-red-50 text-red-600"
                )}>
                  {selectedItem.category === 'vegetables' ? <Carrot className="w-8 h-8" /> :
                   selectedItem.category === 'fruits' ? <Apple className="w-8 h-8" /> :
                   <Beef className="w-8 h-8" />}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{selectedItem.name}</h2>
                  <p className="text-slate-500">ثمن الوحدة: {selectedItem.unit}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">تحليل الثمن</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">الفرق بين المارشي والسوق:</span>
                    <span className="font-bold text-emerald-600">{(selectedItem.centralPrice - selectedItem.soukPrice).toFixed(2)} درهم</span>
                  </div>
                  <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-emerald-500 h-full" 
                      style={{ width: `${(selectedItem.soukPrice / selectedItem.centralPrice) * 100}%` }} 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="flex-1 bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-100 active:scale-95 transition-transform">
                    تتبع الثمن
                  </button>
                  <button 
                    onClick={() => setSelectedItem(null)}
                    className="flex-1 bg-slate-100 text-slate-900 font-bold py-4 rounded-2xl active:scale-95 transition-transform"
                  >
                    رجوع
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bottom Nav (Mobile Style) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-around items-center z-30 max-w-2xl mx-auto">
        <button className="flex flex-col items-center gap-1 text-emerald-600">
          <ShoppingCart className="w-6 h-6" />
          <span className="text-[10px] font-bold">الأسعار</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-600">
          <TrendingUp className="w-6 h-6" />
          <span className="text-[10px] font-bold">التحليل</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-600">
          <MapPin className="w-6 h-6" />
          <span className="text-[10px] font-bold">الخريطة</span>
        </button>
      </nav>
    </div>
  );
}
