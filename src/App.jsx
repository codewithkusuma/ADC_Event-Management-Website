import React, { useEffect, useState } from 'react';
import Layout from './components/Layout';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import FleaMarket from './components/FleaMarket';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  // Simulated loading screen for that "premium" feel
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center z-[10000]">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-primary tracking-widest animate-pulse">ADC</h1>
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-white to-transparent mx-auto mt-4" />
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <FleaMarket />
      <Contact />
      <Footer />
    </Layout>
  );
}

export default App;
