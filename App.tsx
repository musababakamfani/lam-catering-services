import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import MeatPiePromo from './components/MeatPiePromo';
import EventShowcase from './components/EventShowcase';
import BookingForm from './components/BookingForm';
import ProcessSection from './components/ProcessSection';
import Footer from './components/Footer';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <MenuSection />
      <MeatPiePromo />
      
      {/* Premium Visual Evidence & Stories */}
      <EventShowcase />
      
      <ProcessSection />
      <BookingForm />
      <Footer />

      {/* Persistent WhatsApp Booking Trigger */}
      <WhatsAppFloatingButton />
    </div>
  );
};

export default App;
