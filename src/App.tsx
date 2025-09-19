import React from 'react';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <ValueProps />
      <Services />
      <Portfolio />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;