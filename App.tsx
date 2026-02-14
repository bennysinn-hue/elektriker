import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Workflow from './components/Workflow';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-950">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Workflow />
      </main>
      <Footer />
    </div>
  );
}

export default App;