import React, { useState, useEffect, useRef } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  index: number;
  scrollProgress: number;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, index, scrollProgress }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div 
      className="group bg-white rounded-[32px] overflow-hidden hover:shadow-[0_32px_64px_-16px_rgba(216,27,96,0.15)] transition-all duration-500 border border-pink-50 flex flex-col relative"
      style={{
        transform: `translateY(${(scrollProgress * (index % 3 + 1)) * 15}px)`,
        transition: 'transform 0.1s ease-out, box-shadow 0.5s ease'
      }}
    >
      {/* Skeleton Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-20 flex flex-col bg-white rounded-[32px] overflow-hidden transition-opacity duration-700">
          <div className="w-full h-72 animate-shimmer flex items-center justify-center">
            {/* Distinctive Placeholder Icon */}
            <svg className="w-16 h-16 text-[#D81B60]/10 opacity-50" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11 9H13V11H11V9M11 13H13V17H11V13M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20Z" />
              <path d="M7 10h2v2H7zm0 4h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm0-4h2v2h-2z" opacity=".3"/>
            </svg>
          </div>
          <div className="p-8 space-y-4 flex-grow bg-white">
            <div className="h-8 w-3/4 animate-shimmer rounded-lg" />
            <div className="space-y-2">
              <div className="h-4 w-full animate-shimmer rounded" />
              <div className="h-4 w-5/6 animate-shimmer rounded" />
            </div>
            <div className="pt-6 mt-auto border-t border-pink-50 flex justify-between items-center">
              <div className="h-4 w-1/3 animate-shimmer rounded" />
              <div className="h-10 w-10 animate-shimmer rounded-full" />
            </div>
          </div>
        </div>
      )}

      {/* Actual Content */}
      <div className={`flex flex-col flex-grow transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="relative h-72 overflow-hidden bg-pink-50">
          <img 
            src={item.image} 
            alt={item.name} 
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-bold text-[#D81B60] shadow-xl uppercase tracking-[0.2em] z-10">
            {item.priceRange}
          </div>
        </div>
        <div className="p-8 flex-grow">
          <h3 className="text-2xl font-bold text-[#2D2D2D] mb-3 group-hover:text-[#D81B60] transition-colors font-serif">{item.name}</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            {item.description}
          </p>
          <div className="pt-6 border-t border-pink-50 flex justify-between items-center">
            <span className="text-[10px] font-bold text-[#E91E63] uppercase tracking-widest">Available Daily</span>
            <div className="w-10 h-10 rounded-full bg-[#D81B60]/10 flex items-center justify-center text-[#D81B60] group-hover:bg-[#D81B60] group-hover:text-white transition-all duration-300 cursor-pointer text-xl font-bold shadow-sm hover:shadow-md">
              +
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = 1 - (rect.bottom / (windowHeight + rect.height));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { id: 'all', label: 'All Dishes' },
    { id: 'small-chops', label: 'Small Chops' },
    { id: 'rice', label: 'Rice Dishes' },
    { id: 'soups', label: 'Native Soups' },
    { id: 'bakery', label: 'The Bakery' },
    { id: 'proteins', label: 'Proteins' }
  ];

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" ref={sectionRef} className="py-32 bg-white/40 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-[#2D2D2D] mb-6 font-serif">A Palette of Flavors</h2>
          <div className="w-24 h-1.5 bg-[#D81B60] mx-auto mb-8 rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            From the spicy depths of our <span className="text-[#D81B60] font-semibold">Native Soups</span> to the crisp joy of 
            <span className="text-[#D81B60] font-semibold"> Small Chops</span>, every dish is an artisan creation.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 relative z-10">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-3 rounded-full font-bold transition-all border-2 text-sm tracking-widest uppercase ${
                activeCategory === cat.id 
                  ? 'bg-[#D81B60] border-[#D81B60] text-white shadow-xl scale-105 shadow-pink-200' 
                  : 'border-pink-50 text-gray-400 bg-white/50 hover:border-[#D81B60]/30 hover:text-[#D81B60]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item, index) => (
            <MenuItemCard 
              key={item.id} 
              item={item} 
              index={index} 
              scrollProgress={scrollProgress} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;