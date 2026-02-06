
import React from 'react';
import { PLACES } from '../constants';

export const CategoryGrid: React.FC = () => {
  return (
    <section id="destinations" className="py-20 max-w-7xl mx-auto px-4">
      <div className="mb-12">
        <h3 className="text-3xl font-serif text-slate-900 mb-2">Unmissable Spots</h3>
        <p className="text-slate-500">Curated experiences across the district</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PLACES.map((place) => (
          <div key={place.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={place.image} 
                alt={place.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-md text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                  {place.category}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-slate-800">{place.name}</h4>
                <div className="flex items-center gap-1 text-slate-400 text-sm">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                   {place.location}
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {place.description}
              </p>
              <button className="w-full py-2 text-sm font-semibold text-emerald-600 border border-emerald-100 bg-emerald-50 rounded-lg hover:bg-emerald-600 hover:text-white transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
