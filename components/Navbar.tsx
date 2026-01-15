
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          <div className="flex items-center">
            <a href="#hero" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-[#D81B60] rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-lg transform group-hover:rotate-12 transition-transform">
                L
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#2D2D2D] font-serif leading-none tracking-tight">
                  LAM <span className="text-[#D81B60]">CATERING</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D81B60]/60 font-bold">Services</span>
              </div>
            </a>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#hero" className="text-[#2D2D2D] hover:text-[#D81B60] transition-colors font-semibold uppercase text-xs tracking-widest">Home</a>
            <a href="#menu" className="text-[#2D2D2D] hover:text-[#D81B60] transition-colors font-semibold uppercase text-xs tracking-widest">Our Menu</a>
            <a href="#process" className="text-[#2D2D2D] hover:text-[#D81B60] transition-colors font-semibold uppercase text-xs tracking-widest">Our Process</a>
            <a href="#booking" className="bg-[#D81B60] text-white px-8 py-3 rounded-full hover:bg-[#AD1457] transition-all font-bold uppercase text-xs tracking-widest shadow-lg shadow-pink-200">
              Book Event
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#D81B60] p-2">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-pink-100 animate-slide-down">
          <div className="px-4 pt-4 pb-6 space-y-4 text-center">
            <a href="#hero" className="block text-lg text-[#2D2D2D] font-bold" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#menu" className="block text-lg text-[#2D2D2D] font-bold" onClick={() => setIsOpen(false)}>Menu</a>
            <a href="#process" className="block text-lg text-[#2D2D2D] font-bold" onClick={() => setIsOpen(false)}>Process</a>
            <a href="#booking" className="block bg-[#D81B60] text-white py-3 rounded-xl font-bold" onClick={() => setIsOpen(false)}>Book Now</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
