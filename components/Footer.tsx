
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16 border-b border-white/5 pb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-14 h-14 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 p-1">
                <Logo variant="icon" className="w-full h-full transform hover:scale-105 hover:rotate-2 transition-all" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white font-serif leading-none">
                  LAM <span className="text-[#D81B60]">CATERING</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Services</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Premium Nigerian catering services specializing in artisan baking, party favorites, and traditional northern delicacies. We bring luxury and authentic taste to every table.
            </p>
            <p className="text-[#D81B60] italic font-serif text-base tracking-wide">
              "Deliciously made. Beautifully served."
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-[#D81B60] mb-8 uppercase tracking-[0.2em] text-[10px]">Experience</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#menu" className="hover:text-white transition-colors">Curated Menu</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">Event Builder</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Our Standard</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporate Gifting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#D81B60] mb-8 uppercase tracking-[0.2em] text-[10px]">Contact Details</h4>
            <ul className="space-y-5 text-gray-400 text-sm">
              <li className="flex items-start space-x-3">
                <span className="text-[#D81B60] mt-1">📍</span>
                <span>Near Emir Palace,<br />Minna, Niger State</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-[#D81B60]">📞</span>
                <span>07068658862</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-[#D81B60]">💬</span>
                <span>WhatsApp: 07068658862</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-[#D81B60]">✉️</span>
                <span>info@lamcatering.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#D81B60] mb-8 uppercase tracking-[0.2em] text-[10px]">The Inner Circle</h4>
            <p className="text-gray-400 text-xs mb-6">Receive exclusive recipes and seasonal menu updates.</p>
            <div className="flex group">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 px-4 py-3 rounded-l-xl w-full focus:outline-none focus:border-[#D81B60] transition-colors text-sm"
              />
              <button className="bg-[#D81B60] px-6 py-3 rounded-r-xl hover:bg-[#AD1457] transition-all font-bold text-sm">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-[11px] uppercase tracking-widest font-bold">
          <div className="flex flex-col space-y-2 mt-4 md:mt-0 text-center md:text-left">
            <p>© {new Date().getFullYear()} LAM Catering Services. Crafted with Passion.</p>
            <p className="text-[10px] text-gray-500 font-medium normal-case tracking-wider">
              Designed & Developed by{' '}
              <a 
                href="https://www.linkedin.com/in/musa-baba-kamfani-765557198?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
                target="_blank" 
                rel="noreferrer noopener"
                className="text-[#D81B60] hover:underline hover:text-[#FFA4B4] transition-colors font-bold"
              >
                Musa Baba Kamfani
              </a>{' '}
              • Kaduna State •{' '}
              <a 
                href="tel:+2347039325036" 
                className="hover:text-white transition-colors"
              >
                +234 703 932 5036
              </a>
            </p>
          </div>
          <div className="flex space-x-6 mt-6 md:mt-0">
            <a href="#" className="hover:text-[#D81B60] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#D81B60] transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-[#D81B60] transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
