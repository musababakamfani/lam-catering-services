import React, { useState, useEffect, useMemo } from 'react';
import { MENU_ITEMS } from '../constants';
import { BookingState, QuoteSummary } from '../types';
import { 
  Plus, 
  Minus, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Sparkles, 
  Utensils, 
  CheckCircle,
  Clock,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

const BookingForm: React.FC = () => {
  const [form, setForm] = useState<BookingState>({
    items: {
      'chin-chin': 2, // default 2 mudus
      'alakaki': 2,   // default 2 packs
      'puff-puff': 3, // default 3 packs
      'meat-pie': 10  // default 10 pie individual items
    },
    guestCount: 50,
    eventType: 'Wedding Reception',
    deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days from now
    contactName: '',
    contactEmail: '',
    contactPhone: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // Synchronize adding item from menu cards
  useEffect(() => {
    // 1. Regular increment by 1
    const handleAdd = (e: Event) => {
      const customEvent = e as CustomEvent<{ itemId: string }>;
      const itemId = customEvent.detail?.itemId;
      if (itemId) {
        setForm(prev => ({
          ...prev,
          items: {
            ...prev.items,
            [itemId]: (prev.items[itemId] || 0) + 1
          }
        }));
      }
    };

    // 2. Custom targeted volume applicator
    const handleAddCustom = (e: Event) => {
      const customEvent = e as CustomEvent<{ itemId: string; count: number }>;
      const { itemId, count } = customEvent.detail || {};
      if (itemId && count) {
        setForm(prev => ({
          ...prev,
          items: {
            ...prev.items,
            [itemId]: count
          }
        }));
      }
    };

    // 3. Above-the-fold quick prefill listener
    const handlePrefill = (e: Event) => {
      const customEvent = e as CustomEvent<{ guests: number; package: 'budget' | 'standard' | 'luxury' }>;
      const { guests, package: pkgType } = customEvent.detail || {};
      if (guests) {
        // Create matching presets based on the package selected
        let initialItems: Record<string, number> = {};
        
        if (pkgType === 'budget') {
          initialItems = {
            'puff-puff': Math.ceil((guests * 2.5) / 10), // packs
            'chin-chin': Math.ceil(guests / 15), // mudus
          };
        } else if (pkgType === 'standard') {
          initialItems = {
            'meat-pie': Math.ceil(guests * 1.1), // pies
            'puff-puff': Math.ceil((guests * 2.5) / 10), // packs
            'alakaki': Math.ceil((guests * 1.5) / 10), // packs
          };
        } else if (pkgType === 'luxury') {
          initialItems = {
            'meat-pie': Math.ceil(guests * 1.2), // pies
            'alakaki': Math.ceil((guests * 2.0) / 10), // packs
            'chin-chin': Math.ceil(guests / 10), // mudus
            'puff-puff': Math.ceil((guests * 3.0) / 10), // packs
          };
        }

        setForm(prev => ({
          ...prev,
          guestCount: guests,
          items: initialItems
        }));
      }
    };

    window.addEventListener('add-menu-item', handleAdd);
    window.addEventListener('add-menu-item-custom', handleAddCustom);
    window.addEventListener('prefill-booking', handlePrefill);

    return () => {
      window.removeEventListener('add-menu-item', handleAdd);
      window.removeEventListener('add-menu-item-custom', handleAddCustom);
      window.removeEventListener('prefill-booking', handlePrefill);
    };
  }, []);

  // Live Quote calculation
  const quote = useMemo<QuoteSummary>(() => {
    let itemsCost = 0;
    
    MENU_ITEMS.forEach(item => {
      const quantity = form.items[item.id] || 0;
      itemsCost += item.price * quantity;
    });

    const serviceCharge = itemsCost > 0 ? Math.round(itemsCost * 0.05) : 0; // 5% service & catering staff setup or flat
    
    let deliveryFee = 0;
    if (itemsCost > 0) {
      deliveryFee = itemsCost >= 40000 ? 0 : 3500; // Free delivery in Minna for over ₦40,000 orders
    }

    return {
      itemsCost,
      serviceCharge,
      deliveryFee,
      totalEstimate: itemsCost + serviceCharge + deliveryFee
    };
  }, [form.items]);

  const updateItemQuantity = (itemId: string, increment: boolean) => {
    setForm(prev => {
      const current = prev.items[itemId] || 0;
      const next = increment ? current + 1 : Math.max(0, current - 1);
      
      const updatedItems = { ...prev.items };
      if (next === 0) {
        delete updatedItems[itemId];
      } else {
        updatedItems[itemId] = next;
      }

      return {
        ...prev,
        items: updatedItems
      };
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.contactName || !form.contactPhone) {
      alert("Please enter at least your name and phone number so we can reach you!");
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      items: {
        'chin-chin': 2,
        'alakaki': 2,
        'puff-puff': 3
      },
      guestCount: 50,
      eventType: 'Wedding Reception',
      deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      contactName: '',
      contactEmail: '',
      contactPhone: ''
    });
    setSubmitted(false);
  };

  // Pre-configured event types in Minna/Nigeria
  const EVENT_TYPES = [
    'Wedding Reception',
    'Naming Ceremony (Suna)',
    'Corporate Executive Lunch',
    'Birthday Bash',
    'Graduation Feast',
    'Bridal / Baby Shower',
    'General Home Party'
  ];

  return (
    <section id="booking" className="py-28 bg-[#FFF0F3] relative overflow-hidden">
      
      {/* Decorative Brand Watermark logos inside Section */}
      <div className="absolute top-24 left-12 opacity-[0.03] text-[#D81B60] pointer-events-none hidden lg:block">
        <svg width="280" height="280" viewBox="0 0 500 500" fill="currentColor">
          <circle cx="250" cy="250" r="230" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold text-[#D81B60] uppercase tracking-[0.25em] bg-[#D81B60]/10 px-4 py-2 rounded-full">
            Luxury Feast Configurator
          </span>
          <h2 className="text-5xl lg:text-6xl font-black text-gray-800 mt-4 mb-4 font-serif">
            Bespoke Event Planner
          </h2>
          <div className="w-24 h-1.5 bg-[#D81B60] mx-auto mb-8 rounded-full"></div>
          <p className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed">
            Customize package counts, specify anticipated guest variables, and review transparent estimations before booking.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-[40px] shadow-2xl p-8 sm:p-14 text-center max-w-2xl mx-auto border border-pink-100/50 animate-fade-in">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-8 shadow-inner animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-bold text-[#2D2D2D] mb-4 font-serif">Order Proposal Dispatched!</h3>
            <p className="text-gray-500 leading-relaxed text-md mb-8 font-light">
              Thank you, <span className="font-bold text-[#D81B60]">{form.contactName}</span>. Your personalized culinary menu list has been logged in our chef database.
            </p>

            <div className="bg-[#FFF0F3] p-6 rounded-3xl text-left border border-pink-100 mb-8 space-y-3 shadow-inner">
              <div className="text-sm"><span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] block">Event Profile</span> <span className="font-semibold text-gray-800 text-base">{form.eventType} • {form.guestCount} Guests</span></div>
              <div className="text-sm"><span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] block">Estimated Costs</span> <span className="font-semibold text-[#D81B60] text-lg">₦{quote.totalEstimate.toLocaleString()}</span></div>
              <div className="text-sm"><span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] block">Estimated Delivery</span> <span className="font-semibold text-gray-800">{form.deliveryDate}</span></div>
              <div className="text-sm"><span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] block">Contact Phone</span> <span className="font-semibold text-gray-800">{form.contactPhone}</span></div>
              <div className="pt-3 border-t border-pink-200 text-xs text-[#D81B60] font-bold flex items-center gap-1.5">
                <span>⚠️ Note: Payment validates order.</span>
              </div>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed mb-8">
              We are located <strong className="text-gray-800">Near Emir Palace, Minna, Niger State</strong>. We will call you at <strong className="text-gray-800">{form.contactPhone}</strong> or send your invoice on WhatsApp within 1-2 hours to finalize details.
            </p>

            <div className="flex gap-4 justify-center">
              <button 
                onClick={resetForm}
                className="px-8 py-3.5 bg-[#D81B60] text-white rounded-2xl hover:bg-[#AD1457] transition-all font-bold tracking-wider text-xs uppercase shadow-lg shadow-pink-200"
              >
                Create Another Estimate
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-[40px] shadow-[0_24px_70px_-15px_rgba(216,27,96,0.12)] overflow-hidden flex flex-col lg:flex-row border border-pink-100/40">
            
            {/* Form Input Columns */}
            <div className="lg:w-2/3 p-8 lg:p-14 border-b lg:border-b-0 lg:border-r border-pink-50 max-h-[85vh] lg:max-h-none overflow-y-auto">
              <div className="flex items-center gap-3 mb-4">
                <Utensils className="text-[#D81B60] stroke-[2.5] w-6 h-6" />
                <h3 className="text-3xl font-bold text-[#2D2D2D] font-serif tracking-tight">Select Detailed Volumes</h3>
              </div>
              <p className="text-gray-400 mb-10 text-sm">Fine-tune the exact box/pack counts below. Or click any item card in the menu above to trigger auto-suggestions!</p>
              
              {/* Step 1: Menu Items Quantity Selector */}
              <div className="space-y-6 mb-12">
                <label className="block text-xs font-bold text-[#D81B60] uppercase tracking-[0.2em]">01. Detailed Catering List counts</label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {MENU_ITEMS.map(item => {
                    const quantity = form.items[item.id] || 0;
                    return (
                      <div 
                        key={item.id}
                        className={`p-4 sm:p-5 rounded-3xl border-2 transition-all duration-300 flex items-center justify-between ${
                          quantity > 0 
                            ? 'border-[#D81B60] bg-[#FFF0F3]/40 shadow-sm' 
                            : 'border-pink-50/50 bg-white hover:border-pink-100'
                        }`}
                      >
                        <div className="flex flex-col max-w-[60%]">
                          <span className="font-bold text-gray-800 text-xs sm:text-sm truncate leading-tight">{item.name}</span>
                          <span className="text-[10px] sm:text-[11px] text-gray-400 font-medium">₦{item.price.toLocaleString()} per {item.quantity}</span>
                        </div>
                        
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.id, false)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                              quantity > 0 
                                ? 'bg-[#D81B60]/10 text-[#D81B60] hover:bg-[#D81B60] hover:text-white' 
                                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                            }`}
                            disabled={quantity === 0}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          
                          <span className={`w-6 text-center font-bold text-sm ${quantity > 0 ? 'text-[#D81B60]' : 'text-gray-400'}`}>
                            {quantity}
                          </span>
                          
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.id, true)}
                            className="w-8 h-8 rounded-full bg-[#D81B60] text-white hover:bg-[#AD1457] flex items-center justify-center transition-colors shadow-md shadow-pink-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Event Parameters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-pink-50 mb-8">
                <div>
                  <label className="block text-xs font-bold text-[#D81B60] uppercase tracking-[0.2em] mb-3">02. Celebrate Event Style</label>
                  <select 
                    name="eventType"
                    value={form.eventType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-pink-100 rounded-2xl focus:border-[#D81B60] focus:outline-none bg-white font-semibold text-gray-700 text-xs tracking-wider"
                  >
                    {EVENT_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#D81B60] uppercase tracking-[0.2em] mb-3">03. Anticipated Guests</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="10" 
                      max="1500" 
                      step="10"
                      value={form.guestCount}
                      onChange={(e) => setForm({ ...form, guestCount: parseInt(e.target.value) })}
                      className="flex-grow h-2 bg-pink-100 rounded-full appearance-none cursor-pointer accent-[#D81B60]"
                    />
                    <div className="px-3 py-1.5 bg-[#FFF0F3] text-[#D81B60] border border-pink-200/50 rounded-xl font-bold font-mono text-xs min-w-[85px] text-center shadow-inner">
                      {form.guestCount} Pax
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Contact & Logistics */}
              <div className="pt-6 border-t border-pink-50 space-y-6">
                <label className="block text-xs font-bold text-[#D81B60] uppercase tracking-[0.2em]">04. Coordinate Delivery & Details</label>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                      <User className="w-4 h-4" />
                    </span>
                    <input 
                      type="text" 
                      name="contactName"
                      required
                      placeholder="Your Name *"
                      value={form.contactName}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3.5 border-2 border-pink-50 rounded-2xl focus:border-[#D81B60] focus:outline-none bg-white font-medium text-gray-700 text-sm"
                    />
                  </div>

                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input 
                      type="tel" 
                      name="contactPhone"
                      required
                      placeholder="Nigerian Phone *"
                      value={form.contactPhone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3.5 border-2 border-pink-50 rounded-2xl focus:border-[#D81B60] focus:outline-none bg-white font-medium text-gray-700 text-sm"
                    />
                  </div>

                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <input 
                      type="date" 
                      name="deliveryDate"
                      value={form.deliveryDate}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3.5 border-2 border-pink-50 rounded-2xl focus:border-[#D81B60] focus:outline-none bg-white font-medium text-gray-700 text-sm"
                    />
                  </div>
                </div>
                
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input 
                    type="email" 
                    name="contactEmail"
                    placeholder="Email Address (Optional)"
                    value={form.contactEmail}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3.5 border-2 border-pink-50 rounded-2xl focus:border-[#D81B60] focus:outline-none bg-white font-medium text-gray-700 text-sm"
                  />
                </div>
              </div>

            </div>

            {/* Quote Summary Side panel */}
            <div className="lg:w-1/3 bg-[#FFF0F3]/40 backdrop-blur-sm p-8 lg:p-12 flex flex-col justify-between border-l border-pink-100/60">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="text-[#D81B60] w-5 h-5" />
                  <h4 className="text-lg font-bold text-gray-800 font-serif">Invoicing Estimate</h4>
                </div>
                
                {/* Active items inside cart summary */}
                <div className="space-y-3.5 max-h-[220px] overflow-y-auto mb-8 pr-1 scrollbar-hide">
                  {MENU_ITEMS.filter(it => (form.items[it.id] || 0) > 0).map(it => {
                    const qty = form.items[it.id];
                    return (
                      <div key={it.id} className="flex justify-between items-center text-xs text-gray-600 bg-white p-3 rounded-2xl border border-pink-50 shadow-sm animate-fade-in">
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-gray-800 truncate">{it.name}</span>
                          <span className="text-[10px] text-gray-400 font-medium">{qty} x per {it.quantity}</span>
                        </div>
                        <span className="font-extrabold text-[#D81B60] ml-2 flex-shrink-0">₦{(it.price * qty).toLocaleString()}</span>
                      </div>
                    );
                  })}
                  {MENU_ITEMS.filter(it => (form.items[it.id] || 0) > 0).length === 0 && (
                    <p className="text-gray-400 text-xs italic text-center py-8 bg-white/70 rounded-2xl border border-dashed border-pink-200">
                      Catering menu list currently empty. Select items on the menu above.
                    </p>
                  )}
                </div>

                {/* Pricing Breakdowns */}
                <div className="space-y-4 mb-8 pt-4 border-t border-pink-100 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[9px]">Items Subtotal</span>
                    <span className="font-bold text-gray-800">₦{quote.itemsCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[9px]">Staff Setup Fee (5%)</span>
                    <span className="font-bold text-gray-800">₦{quote.serviceCharge.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[9px]">Logistical Delivery</span>
                    <span className="font-extrabold text-green-600 bg-green-50 px-2.5 py-1 rounded-lg">
                      {quote.itemsCost === 0 ? '₦0' : quote.deliveryFee === 0 ? 'FREE' : `₦${quote.deliveryFee.toLocaleString()}`}
                    </span>
                  </div>
                  {quote.itemsCost > 0 && quote.itemsCost < 40000 && (
                    <p className="text-[10px] text-gray-400 text-right leading-none mt-2 italic font-medium">Add ₦{(40000 - quote.itemsCost).toLocaleString()} more value for free delivery.</p>
                  )}
                </div>

                {/* Grand Estimated Invoice display */}
                <div className="bg-white p-6 rounded-[28px] shadow-lg border border-pink-100 mb-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-8 h-8 bg-[#FFF0F3] rounded-bl-full pointer-events-none" />
                  <p className="text-[10px] uppercase text-gray-400 font-extrabold tracking-widest mb-1">Catering Quotation</p>
                  <p className="text-4xl font-extrabold text-[#D81B60] tracking-tight">₦{quote.totalEstimate.toLocaleString()}</p>
                  <span className="block mt-2.5 text-[9px] text-[#D81B60] font-bold tracking-wide uppercase flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> Minimum 50% deposit validates date
                  </span>
                </div>
              </div>

              {/* Submit button */}
              <button 
                type="submit" 
                className="w-full py-4.5 bg-[#2D2D2D] hover:bg-black text-white rounded-2xl font-bold hover:shadow-xl transition-all shadow-md flex items-center justify-center space-x-2.5 group active:scale-[0.98] cursor-pointer"
              >
                <span className="uppercase tracking-widest text-[10px] font-bold">Request Official Proposal</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth="2.5" />
              </button>
            </div>

          </form>
        )}
      </div>
    </section>
  );
};

export default BookingForm;
