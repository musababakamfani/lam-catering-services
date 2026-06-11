import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  PhoneCall, 
  CalendarDays, 
  Heart, 
  Check, 
  ArrowRight 
} from 'lucide-react';

const MeatPiePromo: React.FC = () => {
  const [likes, setLikes] = useState(142);
  const [hasLiked, setHasLiked] = useState(false);

  const handleLike = () => {
    if (hasLiked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setHasLiked(!hasLiked);
  };

  return (
    <section id="special-promo" className="py-24 bg-[#FFF0F3] relative overflow-hidden border-t border-b border-pink-100">
      {/* Decorative backgrounds */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D81B60]/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#DAA520]/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Card Body */}
        <div className="bg-white rounded-[40px] shadow-[0_24px_70px_-15px_rgba(216,27,96,0.12)] border border-pink-50/50 overflow-hidden flex flex-col lg:flex-row items-stretch">
          
          {/* Image Sidebar / Callout */}
          <div className="lg:w-5/12 relative min-h-[400px] bg-pink-50 flex flex-col justify-end p-8 sm:p-12 overflow-hidden">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1621510456681-23a016df2424?auto=format&fit=crop&q=80&w=1000" 
                alt="LAM Golden Premium Meat Pie" 
                className="w-full h-full object-cover grayscale-[10%] hover:scale-105 transition-transform duration-[2s] ease-in-out"
              />
              {/* Soft overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
            </div>

            {/* Float Badge */}
            <div className="absolute top-6 left-6 z-10 bg-[#DAA520] text-black font-bold font-mono px-4 py-2 rounded-2xl text-xs uppercase tracking-widest shadow-lg flex items-center gap-1.5 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Weekly Sensation</span>
            </div>

            {/* Overlap content */}
            <div className="relative z-10 text-white space-y-4">
              <span className="text-[11px] font-bold text-pink-300 uppercase tracking-[0.25em] block">Flaky, Rich, Freshly Oven-Baked</span>
              <h3 className="text-4xl font-bold font-serif leading-tight">Our Legendary Friday Pies</h3>
              <p className="text-gray-300 text-sm leading-relaxed font-light">
                Critically acclaimed flaky lard-free shortcrust filled to the absolute brim with seasoned minced premium beef, organic potato blocks, and sweet local carrots.
              </p>
              
              <div className="flex items-center gap-6 pt-3 border-t border-white/10 text-xs text-gray-300">
                <button 
                  onClick={handleLike} 
                  className={`flex items-center gap-1.5 cursor-pointer transition-colors ${hasLiked ? 'text-pink-400 font-bold' : 'hover:text-pink-400'}`}
                >
                  <Heart className={`w-4 h-4 ${hasLiked ? 'fill-pink-400 text-pink-400' : ''}`} />
                  <span>{likes} Loved this</span>
                </button>
                <span>•</span>
                <span>Baked Fresh in Minna</span>
              </div>
            </div>
          </div>

          {/* Promotional Details Body */}
          <div className="lg:w-7/12 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-[#D81B60]/10 text-[#D81B60] text-[10px] font-extrabold tracking-[0.2em] uppercase px-3 py-1 rounded-full">
                  Special Campaign Promo
                </span>
                <span className="bg-[#DAA520]/10 text-[#DAA520] text-[10px] font-extrabold tracking-[0.2em] uppercase px-3 py-1 rounded-full">
                  ₦900 Hot Price
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] font-serif mb-6 leading-tight">
                Special Friday Meat Pie Promotion
              </h2>
              
              <p className="text-gray-500 text-md leading-relaxed mb-10 max-w-xl">
                Every single Friday, grab the signature golden-brown, buttery crust Meat Pies baked live by the LAM culinary masters. Prepared matching traditional recipe standards, priced phenomenally to treat your entire family and office peers.
              </p>

              {/* Promo parameters details cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                
                <div className="bg-[#FFF0F3]/60 border border-pink-100 rounded-3xl p-5 flex items-start gap-4">
                  <div className="p-3 bg-[#D81B60] rounded-2xl text-white">
                    <CalendarDays className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">When</span>
                    <strong className="text-gray-800 text-md block mt-0.5">Every Single Friday</strong>
                    <span className="text-[11px] text-gray-500 font-medium">Baking fresh from 8:00 AM until sold out</span>
                  </div>
                </div>

                <div className="bg-[#FFF0F3]/60 border border-pink-100 rounded-3xl p-5 flex items-start gap-4">
                  <div className="p-3 bg-[#D81B60] rounded-2xl text-white">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">Where in Minna</span>
                    <strong className="text-gray-800 text-md block mt-0.5">Anguwan Sarki, Minna</strong>
                    <span className="text-[11px] text-gray-500 font-medium">Niger State, Nigeria</span>
                  </div>
                </div>

              </div>

              {/* Guarantees list */}
              <div className="space-y-3 mb-10">
                <div className="flex items-center gap-2.5 text-sm text-gray-600 font-medium">
                  <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Traditional flaky shortcrust filled with spiced minced beef & potatoes</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-gray-600 font-medium">
                  <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Baked fresh on Friday mornings - never microwaved or pre-frozen</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-gray-600 font-medium">
                  <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Pre-order validation is highly recommended (cash or transfer)</span>
                </div>
              </div>

            </div>

            {/* Interaction Footer bar */}
            <div className="pt-8 border-t border-pink-50 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col text-center sm:text-left">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Hot Deal Price</span>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-3xl font-extrabold text-[#D81B60]">₦900</span>
                  <span className="text-gray-400 text-xs font-semibold">/ Per Pie</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 w-full sm:w-auto justify-center">
                <a 
                  href="tel:07068658862"
                  className="px-8 py-4.5 bg-[#D81B60] text-white rounded-2xl hover:bg-[#AD1457] transition-all font-bold text-xs tracking-wider uppercase shadow-xl shadow-pink-200 flex items-center gap-2 flex-grow sm:flex-grow-0 justify-center group"
                >
                  <PhoneCall className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>Call 07068658862</span>
                </a>
                
                <a 
                  href="#booking" 
                  className="px-8 py-4.5 bg-[#2D2D2D] text-white rounded-2xl hover:bg-black transition-all font-bold text-xs tracking-wider uppercase flex items-center gap-2 justify-center flex-grow sm:flex-grow-0"
                >
                  <span>Build Event Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default MeatPiePromo;
