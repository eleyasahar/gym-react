import React from 'react';

import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Programs from './Components/Programs';
import Gallery from './Components/Gallery';
import Plans from './Components/Plans';
import Testimonials from './Components/Testimonials';
import BMIwidget from './Components/BMIwidget';
import BookingForm from './Components/BookingForm';

const App = () => {
  return (
    <div className="min-h-screen bg-[#080b08] text-white font-sans antialiased selection:bg-green-400 selection:text-black">
      <Navbar />
      <Hero />
      <Programs />
      <BMIwidget />
      <Gallery />
      <Plans />
      <Testimonials />
      <BookingForm />
    </div>
  );
};

export default App;
