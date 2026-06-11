import React, { useState, useEffect, useMemo } from 'react';
import Logo from './Logo';
import { Sparkles, Calendar, ArrowRight, Calculator, Check, ShieldCheck, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  // Live above-the-fold Instant Quote states
  const [quickGuests, setQuickGuests] = useState<number>(100);
  const [quickPackage, setQuickPackage] = useState<'budget' | 'standard' | 'luxury'>('standard');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute live estimated above-the-fold pricing invoice
  const quickEstimate = useMemo(() => {
    // Pricing multiplier per guest depending on luxuriousness level
    let pricePerGuest = 600; // budget (puff puff, chin chin, simple bakery)
    if (quickPackage === 'standard') pricePerGuest = 1200; // standard (samosas, spring rolls, pies, donuts)
    if (quickPackage === 'luxury') pricePerGuest = 2500; // luxury (full spread including premium traditional tsatsafa, cakes, and gourmet platters)

    const baseCost = quickGuests * pricePerGuest;
    const staffFee = Math.round(baseCost * 0.05); // 5% staff catering setup
    
    return baseCost + staffFee;
  }, [quickGuests, quickPackage]);

  const handleApplyQuickEstimate = () => {
    // Dispatch custom events to pre-fill the BookingForm automatically
    const event = new CustomEvent('prefill-booking', {
      detail: {
        guests: quickGuests,
        package: quickPackage
      }
    });
    window.dispatchEvent(event);

    // Scroll smoothly to detail booking form
    const bookingSec = document.getElementById('booking');
    if (bookingSec) {
      bookingSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-32 overflow-hidden bg-gradient-to-b from-[#FFF0F3]/80 to-white">
      
      {/* Absolute faint repeated logo watermarks for brand luxury */}
      <div 
        className="absolute top-1/4 left-10 opacity-[0.03] text-[#D81B60] pointer-events-none hidden lg:block animate-pulse-slow"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      >
        <Logo variant="watermark" className="w-[300px] h-[300px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 flex flex-col lg:flex-row items-center relative z-10 gap-12 lg:gap-16">
        
        {/* Left Side: Brand Pitch & Cinematic Titles */}
        <div 
          className="lg:w-1/2 text-center lg:text-left"
          style={{ transform: `translateY(${scrollY * 0.05}px)` }}
        >
          <div className="inline-flex items-center space-x-2 bg-pink-100/60 border border-pink-200/50 px-4 py-2 rounded-full mb-8 shadow-sm">
            <span className="text-[10px] font-bold text-[#D81B60] uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D81B60]" /> Authentic Nigerian Luxury Catering
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-[5.5rem] font-bold text-[#2D2D2D] leading-[0.95] mb-8 font-serif tracking-tight">
            Traditional <br />
            <span className="text-[#D81B60]">Craft</span> Meets <br />
            Modern <span className="text-[#E91E63]">Flavor</span>
          </h1>

          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Elevating wedding receptions, Sunas, and banquets near Emir Palace, Minna with signature <span className="text-[#D81B60] font-semibold font-serif">Small Chops</span>, gourmet <span className="text-[#D81B60] font-semibold">Alakaki</span>, and fresh daily <span className="text-[#D81B60] font-semibold">Meat Pies</span>.
            <span className="block mt-4 text-[#D81B60] italic font-serif text-2xl animate-pulse">
              "Deliciously made. Beautifully served."
            </span>
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center lg:justify-start">
            <a 
              href="#menu" 
              className="px-10 py-5 bg-[#2D2D2D] text-white rounded-2xl font-bold hover:bg-black transform hover:-translate-y-0.5 transition-all text-xs tracking-widest uppercase flex items-center justify-center gap-2"
            >
              <span>Explore Artisan Menu</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            
            <a 
              href="#showcase" 
              className="px-10 py-5 border-2 border-pink-100 text-gray-600 rounded-2xl font-bold hover:border-[#D81B60] hover:text-[#D81B60] transition-all text-xs tracking-widest uppercase flex items-center justify-center bg-white/50"
            >
              <span>Live Event Galleries</span>
            </a>
          </div>

          {/* Location / Trust indicators */}
          <div className="flex items-center gap-6 mt-12 justify-center lg:justify-start pt-6 border-t border-pink-50 text-xs text-gray-400">
            <span>📍 Near Emir Palace, Minna</span>
            <span>📞 07068658862</span>
            <span>⚠️ Payment validates order</span>
          </div>
        </div>

        {/* Right Side: "Get Instant Quote" Above The Fold Dynamic Widget */}
        <div className="lg:w-1/2 w-full">
          <div className="bg-white rounded-[40px] shadow-[0_32px_80px_-20px_rgba(216,27,96,0.18)] p-8 sm:p-10 border border-pink-100/60 relative overflow-hidden animate-fade-in group">
            
            {/* Absolute accent curves */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFF0F3] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="p-3 bg-[#D81B60]/10 rounded-2xl text-[#D81B60]">
                <Calculator className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-gray-400 block">Instant Pricing Estimator</span>
                <h3 className="text-2xl font-bold text-[#2D2D2D] font-serif">Get Above-The-Fold Quote</h3>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed mb-6">Select event scale to generate immediate calculated cost parameters for your board meeting or wedding reception.</p>

            {/* Input 1: Guest count slider */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-[#D81B60] uppercase tracking-widest">Expected Guests</label>
                <span className="px-3 py-1 bg-[#FFF0F3] text-[#D81B60] font-bold font-mono text-xs rounded-xl border border-pink-100">
                  {quickGuests} Guests
                </span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="1000" 
                step="10"
                value={quickGuests}
                onChange={(e) => setQuickGuests(parseInt(e.target.value))}
                className="w-full h-2.5 bg-pink-100 rounded-full appearance-none cursor-pointer accent-[#D81B60]"
              />
            </div>

            {/* Input 2: Food Quality Tier / Selection package */}
            <div className="space-y-3 mb-8">
              <label className="text-xs font-bold text-[#D81B60] uppercase tracking-widest block">Menu Platter Range</label>
              
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'budget', label: 'Sweet Treats', desc: '₦600/guest' },
                  { id: 'standard', label: 'Classic Combo', desc: '₦1,200/guest' },
                  { id: 'luxury', label: 'Royal Feast', desc: '₦2,500/guest' }
                ].map(pkg => (
                  <button
                    key={pkg.id}
                    onClick={() => setQuickPackage(pkg.id as any)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all ${
                      quickPackage === pkg.id 
                        ? 'border-[#D81B60] bg-[#FFF0F3]/40 shadow-sm' 
                        : 'border-pink-50 hover:border-pink-200 bg-white'
                    }`}
                  >
                    <span className="block font-bold text-gray-800 text-[11px] leading-tight mb-1">{pkg.label}</span>
                    <span className="block text-[9px] text-[#D81B60] font-extrabold">{pkg.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Output Display Box */}
            <div className="p-6 bg-pink-50/45 rounded-3xl border border-pink-100 mb-8 flex items-center justify-between">
              <div>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Estimated Total Cost</span>
                <span className="text-3xl font-extrabold text-[#D81B60] tracking-tight">₦{quickEstimate.toLocaleString()}</span>
              </div>
              <div className="text-right text-[10px] text-gray-400 font-medium">
                <span className="block text-[#D81B60] font-bold">5% staff fee included</span>
                <span>*Subject to selections</span>
              </div>
            </div>

            {/* Button action */}
            <button
              onClick={handleApplyQuickEstimate}
              className="w-full py-4 bg-[#D81B60] hover:bg-[#AD1457] text-white rounded-2xl font-bold uppercase text-[10px] tracking-widest flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-pink-200 active:scale-[0.98] cursor-pointer"
            >
              <span>Build Detailed Menu Proposal</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Security Indicator */}
            <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>Instantly syncs with detailed planner below</span>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;
