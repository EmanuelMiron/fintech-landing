import React from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import FuturePayment from './sections/FuturePayment';
import WhyUs from './sections/WhyUs';
import Step from './sections/Step';
import Mission from './sections/Mission';
import Plans from './sections/Plans';
import CTA from './sections/CTA';
import Footer from './sections/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <FuturePayment />
      <WhyUs />
      <Step />
      <Mission />
      <Plans />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
