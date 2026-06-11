import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppFloatingButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show tooltip after 4 seconds of initial page load
    const tourTimer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);

    // Show button only after scrolling past the fold
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearTimeout(tourTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end pointer-events-none">
      
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="bg-white text-gray-800 shadow-2xl rounded-2xl p-4 mb-4 max-w-xs border border-pink-100 relative pointer-events-auto animate-fade-in animate-bounce">
          <button 
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-gray-400 hover:text-[#D81B60] transition-colors"
            title="Dismiss tooltip"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-2.5 mb-1.5/5">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D81B60]">
              LAM Platinum Concierge
            </span>
          </div>
          
          <p className="text-xs text-gray-600 leading-relaxed font-medium">
            Plan your wedding setup or naming feast instantly with our Head Chef! Tap below:
          </p>
          <p className="text-[10px] text-gray-400 italic mt-2">✨ Payment validates booking.</p>
        </div>
      )}

      {/* Floating Buttons & Ripples */}
      <a
        href="https://wa.me/2347068658862?text=Hello%20LAM%20Catering!%20I'd%20love%20to%20get%20information%20about%20your%20menus%20and%20luxury%20event%20setup."
        target="_blank"
        rel="noreferrer"
        className="pointer-events-auto h-16 w-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-[0_12px_40px_-5px_rgba(34,197,94,0.4)] hover:shadow-[0_16px_50px_0_rgba(34,197,94,0.6)] hover:bg-green-600 hover:scale-110 active:scale-95 transition-all duration-300 relative group cursor-pointer"
        aria-label="Book via WhatsApp"
        id="whatsapp-floating-trigger"
      >
        {/* Radar wave pulses */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25 group-hover:opacity-40" />
        <span className="absolute -inset-1 rounded-full border border-green-500/30 animate-pulse" />

        <MessageCircle className="w-8 h-8 fill-current stroke-[1.5]" />

        {/* hover quick label */}
        <span className="absolute right-20 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-2 rounded-xl opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl">
          Chat With Culinary Planners
        </span>
      </a>
      
    </div>
  );
};

export default WhatsAppFloatingButton;
