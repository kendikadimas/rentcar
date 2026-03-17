import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingBar from './components/BookingBar';
import Fleet from './components/Fleet';
import Experience from './components/Experience';
import FAQ from './components/FAQ';
import LocalService from './components/LocalService';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-brand-black min-h-screen text-white selection:bg-brand-red selection:text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <BookingBar />
      <Fleet />
      <Experience />
      <LocalService />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
