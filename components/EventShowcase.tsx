import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Play, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Heart,
  Quote,
  Maximize2,
  Calendar,
  MapPin,
  Users
} from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  title: string;
  role: string;
  event: string;
  location: string;
  quote: string;
  videoThumb: string;
  avatar: string;
  rating: number;
  highlightText: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Hajia Fatima S. Bello',
    role: 'Mother of the Bride',
    title: 'The Royal Wedding Suna',
    event: '1000-Guest Wedding Reception & Suna',
    location: 'Anguwan Sarki, Minna',
    quote: "LAM Catering didn't just serve food; they created an absolute royalty atmosphere! The Alakaki honey treats were warm and crisp, and the flaky meat pies disappeared within minutes. True traditional craft and first-class presentation. Highly recommended!",
    highlightText: "The Alakaki and meat pies were a culinary masterpiece!",
    videoThumb: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 't2',
    name: 'Alhaji Mukhtar Ibrahim',
    role: 'Managing Director',
    title: 'Minna Financial Summit Gala',
    event: 'Corporate Executive Dinner',
    location: 'Near Emir Palace, Minna',
    quote: "Executing a corporate lunch for VIP bank executives requires absolute precision. LAM delivered beautifully styled platters, crispy spring rolls and samosas that stayed warm for hours, and professional service. Their efficiency is unmatched in Niger State.",
    highlightText: "Professional service and phenomenal small chops for VIPs.",
    videoThumb: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 't3',
    name: 'Mrs. Zainab Abubakar',
    role: 'Corporate HR Planner',
    title: 'Executive Retirement Banquet',
    event: '300 Pax High-End Banquet',
    location: 'Chanchaga, Minna',
    quote: "Our stakeholders were amazed by the signature Meat Pies and soft glazed donuts. The 'Bespoke Feast Builder' online gave us an exact, transparent quote, and their local team executed flawlessly. LAM is currently our permanent brand caterer.",
    highlightText: "Our stakeholders were completely blown away!",
    videoThumb: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=600',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    rating: 5
  }
];

const CAROUSEL_PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800',
    title: 'Premium Small Chops Platter',
    desc: 'Golden samosas, spring rolls & sweet puff-puff.'
  },
  {
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
    title: 'Luxe Buffet Line Design',
    desc: 'Bespoke floral setups for Minna events.'
  },
  {
    url: 'https://images.unsplash.com/photo-1560507074-b9eb43faab00?auto=format&fit=crop&q=80&w=800',
    title: 'Signature Glazed Doughnuts',
    desc: 'Light, fluffy daily baked sweet treats.'
  },
  {
    url: 'https://images.unsplash.com/photo-1532635241-17e820add50f?auto=format&fit=crop&q=80&w=800',
    title: 'Suna Celebrations Catering',
    desc: 'Feeding large families with ultimate warmth.'
  },
  {
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    title: 'Artisanal Dessert Webbing',
    desc: 'Traditional Tsatsafa baked with sweet sugar.'
  }
];

const EventShowcase: React.FC = () => {
  // Before and After Slider state
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  // Video Testimonials state
  const [activeTestimonial, setActiveTestimonial] = useState<string>('t1');
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoPercentage, setVideoPercentage] = useState(0);

  // Live Carousel ref & auto-scrolling
  const carouselRef = useRef<HTMLDivElement>(null);
  const currentTestimonial = TESTIMONIALS.find(t => t.id === activeTestimonial) || TESTIMONIALS[0];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setVideoPercentage(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleSliderMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left click held
      handleSliderMove(e.clientX);
    }
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmt = 400;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmt : scrollAmt,
        behavior: 'smooth'
      });
    }
  };

  const handlePlayVideoSimulator = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      setVideoPercentage(0);
    }
  };

  return (
    <section id="showcase" className="py-28 bg-[#FFF0F3]/60 relative overflow-hidden">
      {/* Repeating decorative watermark logo in sections */}
      <div className="absolute top-12 left-10 opacity-[0.03] text-[#D81B60] pointer-events-none hidden lg:block">
        <svg width="220" height="220" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-24">
          <span className="text-[10px] font-bold text-[#D81B60] uppercase tracking-[0.25em] bg-[#D81B60]/10 px-4 py-2 rounded-full">
            Elite Luxury Experiences
          </span>
          <h2 className="text-5xl lg:text-6xl font-bold text-[#2D2D2D] mt-4 mb-4 font-serif">
            The LAM Brand Difference
          </h2>
          <div className="w-24 h-1.5 bg-[#D81B60] mx-auto mb-8 rounded-full" />
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Witness how we transform raw setups into magnificent, five-star culinary banquets in Minna. Luxury taste meets traditional Nigerian warmth.
          </p>
        </div>

        {/* ================= BEFORE & AFTER INTERACTIVE SLIDER ================= */}
        <div className="mb-28">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-2">Interactive Transformation Showcase</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#2D2D2D]">Venue Styling Before & After</h3>
            <p className="text-gray-500 text-sm mt-2">Drag the center handle to reveal the magnificent LAM Catering tablescape upgrade.</p>
          </div>

          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative h-[25rem] sm:h-[35rem] w-full rounded-[40px] overflow-hidden shadow-2xl border-4 border-white select-none cursor-ew-resize bg-gray-100"
          >
            {/* BEFORE SCREEN (Behind / Left) */}
            <div className="absolute inset-0 w-full h-full">
              <img 
                src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1200" 
                alt="Empty event venue standard tables" 
                className="w-full h-full object-cover grayscale brightness-75"
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-8 left-8 bg-black/60 text-white font-mono px-4 py-2 rounded-2xl text-xs uppercase tracking-widest backdrop-blur-md">
                Before: Empty Venue & Plain Setup
              </div>
            </div>

            {/* AFTER SCREEN (Active Overlaid Slider Width / Right) */}
            <div 
              className="absolute inset-0 h-full overflow-hidden transition-all duration-75"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute inset-0 w-full h-full" style={{ width: containerRef.current?.getBoundingClientRect().width || '100%' }}>
                <img 
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200" 
                  alt="LAM luxury decorated catered table" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-8 right-8 bg-[#D81B60] text-white font-bold px-4 py-2 rounded-2xl text-xs uppercase tracking-widest shadow-xl flex items-center gap-1.5 z-30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>After: LAM Premium Banquet Luxury</span>
                </div>
              </div>
            </div>

            {/* Slider Boundary Handle Line */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white/90 cursor-ew-resize z-40 shadow-xl"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white text-[#D81B60] shadow-2xl flex items-center justify-center border-2 border-pink-100 flex-col hover:scale-110 transition-transform">
                <span className="text-xs font-extrabold flex gap-1 items-center">
                  <span>◀</span>
                  <span>▶</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= TESTIMONIAL VIDEO EXPERIENCE PLAYER ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-28">
          
          {/* Main Video Frame */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="mb-6">
              <span className="text-xs font-bold text-[#D81B60] uppercase tracking-widest">Client Video Transcripts</span>
              <h3 className="text-3xl sm:text-4xl font-bold font-serif text-[#2D2D2D] mt-1">Live Trust & Success Stories</h3>
              <p className="text-gray-500 text-sm mt-1">Select our regular high-society clients to listen to their catering feedback.</p>
            </div>

            {/* Simulation Player */}
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl bg-black border-4 border-white aspect-video flex items-center justify-center group flex-grow">
              <img 
                src={currentTestimonial.videoThumb} 
                alt={currentTestimonial.name} 
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-105 ${isPlaying ? 'brightness-[40%] scale-105 filter blur-[2px]' : 'brightness-75'}`}
              />
              
              {/* Play Simulator overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent z-10" />

              {/* Subtext transcription when playing */}
              {isPlaying ? (
                <div className="absolute inset-x-8 bottom-8 text-center z-20 space-y-3 animate-fade-in">
                  <div className="p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 max-w-lg mx-auto">
                    <Quote className="w-5 h-5 text-[#D81B60] mx-auto mb-1.5 opacity-80" />
                    <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-medium italic">
                      "{currentTestimonial.quote}"
                    </p>
                  </div>
                  {/* Progress simulation bar */}
                  <div className="w-48 mx-auto bg-white/20 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#D81B60] h-full transition-all duration-300" style={{ width: `${videoPercentage}%` }}></div>
                  </div>
                  <p className="text-[9px] text-[#DAA520] font-bold uppercase tracking-widest animation-pulse">🎥 Playing Client Audio Testimony</p>
                </div>
              ) : (
                <div className="absolute inset-x-8 bottom-8 text-center z-20 text-white space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#DAA520] block">Click to Play Transcript</span>
                  <p className="text-lg font-bold font-serif leading-snug">"{currentTestimonial.highlightText}"</p>
                  <p className="text-xs text-gray-300">{currentTestimonial.name} • {currentTestimonial.title}</p>
                </div>
              )}

              {/* Central Audio Play Button */}
              <button 
                onClick={handlePlayVideoSimulator}
                className="relative z-30 w-20 h-20 rounded-full bg-[#D81B60] text-white flex items-center justify-center hover:bg-[#AD1457] hover:scale-110 active:scale-95 shadow-2xl transition-all cursor-pointer"
                title={isPlaying ? "Pause testimony player" : "Play testimony transcript"}
              >
                {isPlaying ? (
                  <div className="flex gap-1.5 justify-center">
                    <span className="w-1.5 h-6 bg-white rounded-full animate-pulse-slow">|</span>
                    <span className="w-1.5 h-6 bg-white rounded-full animate-pulse">|</span>
                  </div>
                ) : (
                  <Play className="w-8 h-8 fill-current translate-x-0.5" />
                )}
              </button>
            </div>
          </div>

          {/* Testimonial Tabs Selector side */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              {TESTIMONIALS.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTestimonial(item.id);
                    setIsPlaying(false);
                    setVideoPercentage(0);
                  }}
                  className={`w-full text-left p-6 sm:p-7 rounded-[28px] border-2 transition-all duration-300 flex gap-4 ${
                    activeTestimonial === item.id 
                      ? 'border-[#D81B60] bg-white shadow-xl translate-x-1' 
                      : 'border-white bg-[#FFF0F3]/30 hover:border-pink-200'
                  }`}
                >
                  <img 
                    src={item.avatar} 
                    alt={item.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-white bg-pink-100 shadow-md flex-shrink-0"
                  />
                  
                  <div className="flex-grow min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-gray-800 text-sm truncate">{item.name}</span>
                      <div className="flex text-yellow-400">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#D81B60] block mb-1">
                      {item.role} • {item.title}
                    </span>
                    
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      "{item.quote}"
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* High-Society Nigerian Banquet Guarantee */}
            <div className="bg-white rounded-3xl p-6 border border-pink-50 shadow-lg mt-8 lg:mt-0">
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                <CheckCircle2 className="text-[#D81B60] w-4 h-4" />
                <span>Our Trust Standard</span>
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Whether celebrating a luxury wedding reception in Minna or a private naming family gathering home party, we maintain premium chef-standard sanitation rules and impeccable timing.
              </p>
            </div>
          </div>

        </div>

        {/* ================= LIVE EVENT PHOTO CAROUSEL ================= */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold text-[#E91E63] uppercase tracking-widest">Live Guest Gallery</span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#2D2D2D]">On-Site Event Moments</h3>
              <p className="text-gray-500 text-sm mt-0.5">Capturing real weddings, naming ceremonies (Suna) and corporate banquets we styled.</p>
            </div>

            {/* Slider buttons */}
            <div className="flex gap-2.5">
              <button 
                onClick={() => scrollCarousel('left')}
                className="w-11 h-11 bg-white hover:bg-[#D81B60] hover:text-white text-gray-600 rounded-full border border-pink-100 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-95"
                title="Scroll gallery left"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => scrollCarousel('right')}
                className="w-11 h-11 bg-white hover:bg-[#D81B60] hover:text-white text-gray-600 rounded-full border border-pink-100 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-95"
                title="Scroll gallery right"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrolling Gallery Container */}
          <div 
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {CAROUSEL_PHOTOS.map((photo, i) => (
              <div 
                key={i}
                className="min-w-[280px] sm:min-w-[340px] max-w-[340px] snap-center bg-white rounded-[28px] overflow-hidden shadow-xl border border-pink-50 flex-shrink-0 group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={photo.url} 
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-[10px] text-white/90 uppercase tracking-widest font-mono flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#D81B60]" /> Minna Locations
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="font-bold text-gray-800 text-sm font-serif">{photo.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{photo.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default EventShowcase;
