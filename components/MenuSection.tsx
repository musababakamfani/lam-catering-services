import React, { useState, useEffect, useRef, useMemo } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import { 
  X, 
  HelpCircle, 
  UtensilsCrossed, 
  ShoppingBag, 
  Sparkles, 
  ChevronRight, 
  Check, 
  Info,
  Scale
} from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
  index: number;
  scrollProgress: number;
  onOpenDetails: (item: MenuItem) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, index, scrollProgress, onOpenDetails }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToEvent = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid opening detailed modal
    const event = new CustomEvent('add-menu-item', { detail: { itemId: item.id } });
    window.dispatchEvent(event);
    
    // Smooth scroll to booking section
    const bookingSec = document.getElementById('booking');
    if (bookingSec) {
      bookingSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      onClick={() => onOpenDetails(item)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white rounded-[32px] overflow-hidden hover:shadow-[0_32px_64px_-16px_rgba(216,27,96,0.22)] hover:border-[#D81B60]/30 transition-all duration-500 border border-pink-50/80 flex flex-col relative cursor-pointer"
      style={{
        transform: `translateY(${(scrollProgress * (index % 3 + 1)) * 12 + (isHovered ? -12 : 0)}px) scale(${isHovered ? 1.025 : 1})`,
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease'
      }}
    >
      {/* Skeleton / Shimmer Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-20 flex flex-col bg-white rounded-[32px] overflow-hidden">
          <div className="w-full h-72 animate-shimmer flex items-center justify-center">
            <svg className="w-16 h-16 text-[#D81B60]/10 opacity-50 animate-pulse" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11 9H13V11H11V9M11 13H13V17H11V13M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20Z" />
            </svg>
          </div>
          <div className="p-8 space-y-4 flex-grow bg-white">
            <div className="h-8 w-3/4 animate-shimmer rounded-lg" />
            <div className="space-y-2">
              <div className="h-4 w-full animate-shimmer rounded" />
              <div className="h-4 w-5/6 animate-shimmer rounded" />
            </div>
          </div>
        </div>
      )}

      {/* Actual Content Card */}
      <div className={`flex flex-col flex-grow transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="relative h-72 overflow-hidden bg-pink-50">
          <img 
            src={item.image} 
            alt={item.name} 
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl text-[11px] font-bold text-[#D81B60] shadow-xl uppercase tracking-[0.1em] z-10 flex items-center gap-1.5 border border-pink-100">
            <span>₦{item.price.toLocaleString()}</span>
            <span className="text-gray-400 font-light">•</span>
            <span className="text-gray-500 font-medium">{item.quantity}</span>
          </div>

          {/* Quick Peek Hover Overlay */}
          <div className="absolute inset-0 bg-[#D81B60]/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-white/95 text-[#D81B60] text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full shadow-2xl scale-95 group-hover:scale-100 transition-all duration-300 flex items-center gap-2">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>Explore Ingredients & Portions</span>
            </span>
          </div>
        </div>

        <div className="p-8 flex-grow flex flex-col justify-between">
          <div>
            <div className="flex gap-2 mb-2">
              <span className="text-[10px] font-bold bg-[#D81B60]/10 text-[#D81B60] px-2.5 py-1 rounded-full uppercase tracking-wider">
                {item.category === 'traditional' ? 'Traditional' : item.category === 'bakery' ? 'Bakery' : 'Small Chop'}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-[#2D2D2D] mb-3 group-hover:text-[#D81B60] transition-colors font-serif">{item.name}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">
              {item.description}
            </p>
          </div>
          <div className="pt-6 border-t border-pink-50 flex justify-between items-center">
            <span className="text-[10px] font-bold text-[#D81B60] uppercase tracking-widest">Tap to details</span>
            <button 
              onClick={handleAddToEvent}
              className="w-10 h-10 rounded-full bg-[#D81B60]/10 flex items-center justify-center text-[#D81B60] hover:scale-110 active:scale-95 group-hover:bg-[#D81B60] group-hover:text-white transition-all duration-300 cursor-pointer text-xl font-bold shadow-sm hover:shadow-md"
              title="Add 1 pack to event estimate"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [portionGuestCount, setPortionGuestCount] = useState<number>(50); // live calculator in details card

  const sectionRef = useRef<HTMLDivElement>(null);

  // Suggested packs calculation depending on the units
  const recommendedPacks = useMemo(() => {
    if (!selectedItem) return 0;
    
    // For single item like Meat Pie ("Each") - we need 1 pie per guest, maybe 1.2 for safety
    if (selectedItem.id === 'meat-pie') {
      return Math.ceil(portionGuestCount * 1.1);
    }
    
    // For packs of 10 desserts/puff-puff, if guests eat ~2.5 on average
    if (selectedItem.quantity.includes('Pack of 10')) {
      return Math.ceil((portionGuestCount * 2.5) / 10);
    }

    // For 1 mudu Chin chin - feeding ~15 small snack portions per mudu
    if (selectedItem.quantity.includes('Mudu')) {
      return Math.ceil(portionGuestCount / 15);
    }

    return Math.ceil(portionGuestCount / 10);
  }, [selectedItem, portionGuestCount]);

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
    { id: 'all', label: 'All Delights' },
    { id: 'traditional', label: 'Traditional Treats' },
    { id: 'bakery', label: 'The Bakery' },
    { id: 'small-chops', label: 'Small Chops' }
  ];

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleApplyRecommendedPortions = () => {
    if (!selectedItem) return;
    
    // Dispatch custom event to add specifically computed recommended volume pack count
    const event = new CustomEvent('add-menu-item-custom', { 
      detail: { 
        itemId: selectedItem.id, 
        count: recommendedPacks 
      } 
    });
    window.dispatchEvent(event);
    
    setSelectedItem(null);

    // Smooth scroll to proposal planner
    const bookingSec = document.getElementById('booking');
    if (bookingSec) {
      bookingSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="menu" ref={sectionRef} className="py-32 bg-white relative overflow-hidden">
      
      {/* Dynamic Watermark Background element */}
      <div className="absolute right-12 bottom-12 opacity-[0.03] text-[#D81B60] pointer-events-none hidden lg:block">
        <svg width="250" height="250" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 20C42 20 40 26 40 30C36 30 35 34 38 38C38 41 42 43 45 43Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold text-[#D81B60] uppercase tracking-[0.25em] bg-[#D81B60]/10 px-4 py-2 rounded-full">
            Elite Culinary Selections
          </span>
          <h2 className="text-5xl lg:text-6xl font-bold text-[#2D2D2D] mt-4 mb-6 font-serif">Artisanal Catering Menu</h2>
          <div className="w-24 h-1.5 bg-[#D81B60] mx-auto mb-8 rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Beautifully prepared with traditional Nigerian warmth. Select items to calculate recommended portion volumes matching your exact guest turnout and add them instantly to your proposal estimate!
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
                  : 'border-pink-50 text-gray-500 bg-white hover:border-[#D81B60]/30 hover:text-[#D81B60] hover:bg-white'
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
              onOpenDetails={(it) => {
                setSelectedItem(it);
                setPortionGuestCount(50); // reset default
              }}
            />
          ))}
        </div>
      </div>

      {/* ================= PORTION & INGREDIENT DETAIL MODAL OVERLAY ================= */}
      {selectedItem && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
          
          <div className="bg-white rounded-[40px] shadow-2xl max-w-3xl w-full overflow-hidden border border-pink-50 relative flex flex-col md:flex-row max-h-[90vh] animate-scale-up">
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 z-30 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md text-gray-800 hover:text-[#D81B60] flex items-center justify-center shadow-lg hover:scale-105 transition-all"
              title="Close details modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Side */}
            <div className="md:w-1/2 relative bg-pink-50 min-h-[250px] md:min-h-full">
              <img 
                src={selectedItem.image} 
                alt={selectedItem.name} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                <span className="text-[10px] font-bold text-[#DAA520] uppercase tracking-widest mb-1 block">Fresh Artisan Craft</span>
                <h4 className="text-3xl font-bold font-serif leading-none">{selectedItem.name}</h4>
                <p className="text-pink-100 text-xs mt-2 italic font-light">"Deliciously made. Beautifully served."</p>
              </div>
            </div>

            {/* Modal Interactive Portion Side */}
            <div className="md:w-1/2 p-8 sm:p-10 overflow-y-auto flex flex-col justify-between">
              
              <div className="space-y-6">
                <div>
                  <span className="bg-[#D81B60]/10 text-[#D81B60] text-[9px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-full">
                    Category: {selectedItem.category}
                  </span>
                  
                  <div className="flex items-baseline gap-2 mt-3">
                    <span className="text-3xl font-extrabold text-[#D81B60]">₦{selectedItem.price.toLocaleString()}</span>
                    <span className="text-gray-400 text-xs">per {selectedItem.quantity}</span>
                  </div>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {selectedItem.description}
                </p>

                {/* Micro Portion Estimator */}
                <div className="p-5 rounded-2xl bg-[#FFF0F3]/60 border border-pink-100 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-700 uppercase tracking-widest">
                    <Scale className="text-[#D81B60] w-4 h-4" />
                    <span>Portion Yield Estimator</span>
                  </div>
                  
                  <p className="text-xs text-gray-400">Drag to match your expected guest count and we will compute the ideal bulk quantity for you:</p>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs text-gray-600 font-bold">
                      <span>Guests</span>
                      <span className="text-[#D81B60]">{portionGuestCount} Pax</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="1000" 
                      step="10"
                      value={portionGuestCount}
                      onChange={(e) => setPortionGuestCount(parseInt(e.target.value))}
                      className="w-full h-2 bg-pink-100 rounded-full appearance-none cursor-pointer accent-[#D81B60]"
                    />
                  </div>

                  <div className="pt-3 border-t border-pink-100 flex items-center justify-between text-xs font-semibold text-gray-800">
                    <span>Suggested Order:</span>
                    <span className="font-extrabold text-[#D81B60] bg-white px-3 py-1.5 rounded-full shadow-sm text-center border border-pink-50">
                      {recommendedPacks} {selectedItem.id === 'meat-pie' ? 'Pies' : selectedItem.id === 'chin-chin' ? 'Mudus' : 'Packs'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-pink-50 flex flex-col gap-3">
                <button 
                  onClick={handleApplyRecommendedPortions}
                  className="w-full py-4 bg-[#D81B60] hover:bg-[#AD1457] text-white rounded-2xl font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-pink-100 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Apply Recommended {recommendedPacks} count</span>
                </button>
                
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-xl font-bold uppercase text-[10px] tracking-widest cursor-pointer text-center"
                >
                  Back To Gallery
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

    </section>
  );
};

export default MenuSection;
