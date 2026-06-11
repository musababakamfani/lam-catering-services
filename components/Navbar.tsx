import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, MessageCircle, ArrowRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Menu', href: '#menu' },
    { label: 'Promo', href: '#special-promo' },
    { label: 'Showcases', href: '#showcase' },
    { label: 'Process', href: '#process' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md py-3 shadow-lg border-b border-pink-100/60' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-22">
          
          {/* Logo element in top-left */}
          <div className="flex items-center">
            <a 
              href="#hero" 
              className="flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02] group"
              id="nav-logo-link"
            >
              {/* Animated responsive Logo wrapper */}
              <div className="w-28 sm:w-36 h-28 sm:h-36 flex items-center justify-center relative select-none animate-fade-in">
                <Logo variant="full" className="w-full h-full transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-500" />
                
                {/* Subtle soft pink glow pulse on hover */}
                <span className="absolute inset-x-0 bottom-4 w-full h-1 bg-[#D81B60]/0 group-hover:bg-[#D81B60]/20 rounded-full blur-[6px] transition-all duration-500" />
              </div>
              
              <div className="hidden lg:flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-gray-800 leading-none font-serif tracking-tight uppercase">
                  LAM <span className="text-[#D81B60]">Catering</span>
                </span>
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#D81B60] font-extrabold mt-1">
                  Deliciously Made
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navLinks.map(link => (
              <a 
                key={link.label}
                href={link.href} 
                className="text-gray-600 hover:text-[#D81B60] transition-colors font-bold uppercase text-xs tracking-[0.15em] relative py-2 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D81B60] transition-all group-hover:w-full" />
              </a>
            ))}
            
            {/* Quick action button to scroll above fold estimators / builders */}
            <a 
              href="#booking" 
              className="bg-[#D81B60] hover:bg-[#AD1457] text-white px-6 lg:px-8 py-3.5 rounded-full transition-all font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-pink-200 hover:shadow-xl hover:shadow-pink-300 transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Get Instant Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-[#D81B60] p-2 hover:bg-pink-50 rounded-xl transition-colors focus:outline-none"
              id="mobile-nav-toggle"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? (
                <X className="h-7 w-7 stroke-[2.5]" />
              ) : (
                <Menu className="h-7 w-7 stroke-[2.5]" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-pink-100 shadow-xl max-h-[85vh] overflow-y-auto animate-fade-in">
          <div className="px-6 py-8 space-y-5 text-center">
            {navLinks.map(link => (
              <a 
                key={link.label}
                href={link.href} 
                className="block text-md font-bold text-gray-700 tracking-widest uppercase hover:text-[#D81B60] transition-colors py-2 border-b border-pink-50/50" 
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a 
                href="#booking" 
                className="block bg-[#D81B60] text-white py-4 rounded-2xl font-bold uppercase text-xs tracking-wider shadow-lg shadow-pink-200" 
                onClick={() => setIsOpen(false)}
              >
                Get Custom Quote
              </a>
              <a 
                href="https://wa.me/2347068658862" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 text-white py-4 rounded-2xl font-bold uppercase text-xs tracking-wider hover:bg-green-600 shadow-md"
                onClick={() => setIsOpen(false)}
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>WhatsApp Express Chat</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
