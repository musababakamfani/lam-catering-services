
import React, { useState, useMemo } from 'react';
import { MENU_ITEMS, PRICING_MAP } from '../constants';
import { BookingState, QuoteSummary } from '../types';

const BookingForm: React.FC = () => {
  const [form, setForm] = useState<BookingState>({
    baseMealId: 'rice-jollof',
    proteinId: 'protein-chicken',
    extras: [],
    guestCount: 50
  });

  const baseMeals = MENU_ITEMS.filter(i => i.category === 'rice' || i.category === 'soups');
  const proteins = MENU_ITEMS.filter(i => i.category === 'proteins');
  const extrasList = MENU_ITEMS.filter(i => i.category === 'small-chops' || i.category === 'bakery');

  const quote = useMemo<QuoteSummary>(() => {
    const basePrice = PRICING_MAP[form.baseMealId] || 0;
    const proteinPrice = PRICING_MAP[form.proteinId] || 0;
    const extrasPrice = form.extras.reduce((acc, id) => acc + (PRICING_MAP[id] || 0), 0);
    
    const totalPerGuest = basePrice + proteinPrice + extrasPrice;
    return {
      basePrice,
      proteinPrice,
      extrasPrice,
      totalPerGuest,
      totalEstimate: totalPerGuest * form.guestCount
    };
  }, [form]);

  const toggleExtra = (id: string) => {
    setForm(prev => ({
      ...prev,
      extras: prev.extras.includes(id) 
        ? prev.extras.filter(e => e !== id) 
        : [...prev.extras, id]
    }));
  };

  const CheckIcon = () => (
    <svg className="h-5 w-5 ml-auto" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );

  return (
    <section id="booking" className="py-24 bg-[#D81B60]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-white/20">
          
          {/* Form Side */}
          <div className="lg:w-2/3 p-8 lg:p-14 border-b lg:border-b-0 lg:border-r border-pink-50">
            <h2 className="text-4xl font-bold text-[#2D2D2D] font-serif tracking-tight mb-4">Build Your Event</h2>
            <p className="text-gray-400 mb-12 text-lg">Curate the perfect menu for your special occasion.</p>
            
            <div className="space-y-12">
              {/* Step 1: Base Meal */}
              <div>
                <label className="block text-xs font-bold text-[#D81B60] uppercase tracking-[0.2em] mb-6">01. Selection of Main Base</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {baseMeals.map(item => (
                    <button
                      key={item.id}
                      onClick={() => setForm({ ...form, baseMealId: item.id })}
                      className={`relative p-5 rounded-2xl border-2 transition-all duration-300 text-center flex flex-col items-center justify-center min-h-[110px] ${
                        form.baseMealId === item.id 
                        ? 'border-[#D81B60] bg-[#D81B60] text-white shadow-xl scale-[1.03] z-10' 
                        : 'border-pink-50 bg-white text-gray-500 hover:border-[#D81B60]/30 hover:bg-pink-50/30'
                      }`}
                    >
                      <span className="block font-bold leading-tight">{item.name}</span>
                      {form.baseMealId === item.id && (
                        <div className="mt-2 bg-white/20 rounded-full p-1">
                          <CheckIcon />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Protein */}
              <div>
                <label className="block text-xs font-bold text-[#D81B60] uppercase tracking-[0.2em] mb-6">02. Protein Selection</label>
                <div className="flex flex-wrap gap-4">
                  {proteins.map(item => (
                    <button
                      key={item.id}
                      onClick={() => setForm({ ...form, proteinId: item.id })}
                      className={`px-6 py-4 rounded-2xl border-2 transition-all duration-300 flex items-center space-x-3 ${
                        form.proteinId === item.id 
                        ? 'border-[#D81B60] bg-[#D81B60] text-white shadow-lg scale-[1.05] z-10' 
                        : 'border-pink-50 bg-white text-gray-500 hover:border-[#D81B60]/30'
                      }`}
                    >
                      <span className="font-bold">{item.name}</span>
                      {form.proteinId === item.id && <CheckIcon />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Extras */}
              <div>
                <label className="block text-xs font-bold text-[#D81B60] uppercase tracking-[0.2em] mb-6">03. Small Chops & Bakery Sides</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {extrasList.map(item => (
                    <button
                      key={item.id}
                      onClick={() => toggleExtra(item.id)}
                      className={`px-6 py-5 rounded-2xl border-2 transition-all duration-300 text-left flex items-center justify-between ${
                        form.extras.includes(item.id) 
                        ? 'border-[#E91E63] bg-[#E91E63] text-white shadow-md scale-[1.02]' 
                        : 'border-pink-50 bg-white text-gray-500 hover:border-[#E91E63]/40'
                      }`}
                    >
                      <span className="font-bold">{item.name}</span>
                      {form.extras.includes(item.id) ? (
                        <div className="bg-white text-[#E91E63] rounded-full p-1">
                          <CheckIcon />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full border-2 border-pink-50"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Guests */}
              <div>
                <label className="block text-xs font-bold text-[#D81B60] uppercase tracking-[0.2em] mb-6">04. Attendance Estimate</label>
                <div className="flex items-center space-x-8">
                  <input 
                    type="range" 
                    min="20" 
                    max="1000" 
                    step="10"
                    value={form.guestCount}
                    onChange={(e) => setForm({ ...form, guestCount: parseInt(e.target.value) })}
                    className="flex-grow h-3 bg-pink-50 rounded-full appearance-none cursor-pointer accent-[#D81B60]"
                  />
                  <div className="flex-shrink-0 min-w-[140px] text-center px-6 py-3 bg-[#D81B60] text-white rounded-2xl shadow-xl font-bold text-xl shadow-pink-200">
                    {form.guestCount} <span className="text-xs uppercase ml-1 opacity-70">Guests</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quote Side */}
          <div className="lg:w-1/3 bg-[#FFF0F3]/50 backdrop-blur-sm p-8 lg:p-14 flex flex-col justify-between border-l border-pink-50">
            <div>
              <h3 className="text-2xl font-bold text-[#2D2D2D] mb-8 font-serif">Invoice Estimate</h3>
              
              <div className="space-y-6 mb-12">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Base Meal Selection</span>
                  <span className="font-bold text-[#2D2D2D]">₦{quote.basePrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Protein Choice</span>
                  <span className="font-bold text-[#2D2D2D]">₦{quote.proteinPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Gourmet Extras</span>
                  <span className="font-bold text-[#2D2D2D]">₦{quote.extrasPrice.toLocaleString()}</span>
                </div>
                <div className="pt-8 border-t border-pink-100 flex justify-between items-end">
                  <span className="font-bold text-gray-500 uppercase tracking-widest text-[11px]">Subtotal / Guest</span>
                  <span className="font-bold text-2xl text-[#D81B60]">₦{quote.totalPerGuest.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[30px] shadow-2xl border border-pink-50 mb-12">
                <p className="text-[10px] uppercase text-gray-400 font-bold tracking-widest mb-2">Grand Total Estimate</p>
                <p className="text-5xl font-bold text-[#D81B60] tracking-tighter">₦{quote.totalEstimate.toLocaleString()}</p>
                <div className="mt-4 flex items-center space-x-2">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                   <p className="text-[10px] text-gray-400 italic">Live calculation based on current menu rates.</p>
                </div>
              </div>
            </div>

            <button className="w-full py-6 bg-[#2D2D2D] text-white rounded-2xl font-bold hover:bg-black transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center space-x-3 group">
              <span className="uppercase tracking-[0.2em] text-xs">Request Official Quote</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
