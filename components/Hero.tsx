
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative pt-32 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col lg:flex-row items-center relative z-10">
        <div 
          className="lg:w-1/2 text-center lg:text-left mb-16 lg:mb-0"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-pink-100 px-4 py-2 rounded-full mb-8 shadow-sm">
            <span className="text-[10px] font-bold text-[#D81B60] uppercase tracking-widest">Authentic Nigerian Catering</span>
          </div>
          <h1 className="text-6xl lg:text-8xl font-bold text-[#2D2D2D] leading-[0.9] mb-8 font-serif">
            Traditional <br />
            <span className="text-[#D81B60]">Craft</span> Meets <br />
            Modern <span className="text-[#E91E63]">Flavor</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Elevating your events with our signature <span className="text-[#D81B60] font-semibold">Small Chops</span>, artisanal <span className="text-[#D81B60] font-semibold">Bakery</span>, and authentic <span className="text-[#D81B60] font-semibold">Native Soups</span>.
            <span className="block mt-4 text-[#D81B60] italic font-serif text-2xl">"Delicious Made Simple."</span>
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center lg:justify-start">
            <a href="#booking" className="px-10 py-5 bg-[#D81B60] text-white rounded-2xl font-bold hover:bg-[#AD1457] transform hover:-translate-y-1 transition-all shadow-xl shadow-pink-200">
              Start Your Booking
            </a>
            <a href="#menu" className="px-10 py-5 border-2 border-[#2D2D2D] text-[#2D2D2D] rounded-2xl font-bold hover:bg-[#2D2D2D] hover:text-white transition-all">
              Explore Menu
            </a>
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div 
            className="relative w-80 h-80 sm:w-[500px] sm:h-[500px] mx-auto"
            style={{ transform: `translateY(${scrollY * -0.05}px)` }}
          >
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#D81B60] rounded-full mix-blend-multiply filter blur-[80px] opacity-10"></div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#E91E63] rounded-full mix-blend-multiply filter blur-[80px] opacity-10"></div>
             
             <img 
               src="https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&q=80&w=1000" 
               alt="Gourmet Jollof Presentation" 
               className="rounded-[40px] shadow-2xl relative z-10 object-cover w-full h-full border-[12px] border-white"
             />
             
             <div className="absolute -bottom-12 -right-12 bg-white p-6 rounded-[30px] shadow-2xl z-20 border border-pink-50 flex items-center space-x-4 transform rotate-3">
                <div className="w-12 h-12 bg-[#D81B60] rounded-lg flex items-center justify-center text-white font-bold">L</div>
                <div>
                  <p className="text-[#D81B60] font-serif text-3xl font-bold leading-none">#1</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Minna's Choice</p>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      <div 
        className="absolute top-1/2 right-0 opacity-10 pointer-events-none text-[#D81B60]"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      >
        <svg width="600" height="600" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
