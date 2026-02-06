
import React from 'react';
import { DISTRICT_INFO } from '../constants';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-black/40 z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1920&q=80" 
        className="absolute inset-0 w-full h-full object-cover"
        alt="Gokarna Beach"
      />
      <div className="relative z-20 max-w-7xl mx-auto px-4 text-white">
        <h2 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
          Where the Forest <br /> Meets the Sea
        </h2>
        <p className="max-w-xl text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
          Discover the soul of Karnataka in {DISTRICT_INFO.name}. From misty Sahyadri peaks to the pristine turquoise waters of the Arabian Sea.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-xl hover:shadow-emerald-500/20">
            Explore Destinations
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-full font-semibold border border-white/30 transition-all">
            Watch Local Arts
          </button>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {DISTRICT_INFO.highlights.map((highlight, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="mt-1 w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
              <p className="text-sm text-white/80">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
