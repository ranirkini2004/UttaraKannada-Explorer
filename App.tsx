
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { AIChatGuide } from './components/AIChatGuide';
import { CultureSection } from './components/CultureSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        
        {/* Statistics Bar */}
        <div className="bg-white border-b border-slate-100 py-10">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">80%+</div>
              <div className="text-slate-500 text-sm">Forest Cover</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">140km</div>
              <div className="text-slate-500 text-sm">Coastline</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">500+</div>
              <div className="text-slate-500 text-sm">Temples</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">20+</div>
              <div className="text-slate-500 text-sm">Waterfalls</div>
            </div>
          </div>
        </div>

        <CategoryGrid />
        
        <AIChatGuide />
        
        <CultureSection />
        
        {/* Interactive Call to Action */}
        <section className="py-20 bg-emerald-50 text-center px-4">
          <div className="max-w-2xl mx-auto">
             <h3 className="text-3xl font-serif text-slate-900 mb-4">Plan Your Visit</h3>
             <p className="text-slate-600 mb-8">Ready to explore the hidden gems of Uttara Kannada? Download our curated itineraries or talk to Vishwa to customize your trip.</p>
             <button className="bg-emerald-600 text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-emerald-600/20 hover:scale-105 transition-all">
               Get Started
             </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
