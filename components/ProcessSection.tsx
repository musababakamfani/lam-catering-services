
import React from 'react';

const ProcessSection: React.FC = () => {
  const steps = [
    {
      title: "Consultation",
      desc: "Connect with our expert planners to discuss your event vision, dietary needs, and flavor profiles.",
      icon: "01"
    },
    {
      title: "Customization",
      desc: "Whether it's a Wedding Cake or a Corporate Lunch, we tailor every menu item to match your style.",
      icon: "02"
    },
    {
      title: "Catering & Delivery",
      desc: "Our team ensures timely delivery and impeccable presentation, so you can focus on your guests.",
      icon: "03"
    }
  ];

  return (
    <section id="process" className="py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-[#2D2D2D] mb-6 font-serif">How We Make It Simple</h2>
          <div className="w-24 h-1.5 bg-[#D81B60] mx-auto mb-8 rounded-full"></div>
          <p className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed">
            From the first chat to the last bite, our process is designed for ease and excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-10 bg-white/90 backdrop-blur-sm rounded-[32px] shadow-xl border-t-8 border-pink-100 hover:border-[#D81B60]/40 transition-all group">
              <span className="absolute -top-6 -left-6 w-14 h-14 bg-[#D81B60] text-white flex items-center justify-center rounded-2xl font-bold text-2xl shadow-xl group-hover:rotate-6 transition-transform shadow-pink-200">
                {step.icon}
              </span>
              <h3 className="text-2xl font-bold text-[#2D2D2D] mb-4 mt-4 font-serif">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {step.desc}
              </p>
              <div className="mt-8 flex justify-end">
                <div className="px-3 py-1 bg-pink-50 rounded flex items-center justify-center text-[#D81B60] font-bold text-[10px] tracking-widest uppercase">LAM Services</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
