
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import BookingForm from './components/BookingForm';
import ProcessSection from './components/ProcessSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <MenuSection />
      <ProcessSection />
      <BookingForm />
      <Footer />
    </div>
  );
};

export default App;
