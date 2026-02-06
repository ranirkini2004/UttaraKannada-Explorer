
import React from 'react';

const CULTURAL_ITEMS = [
  {
    title: 'Yakshagana',
    description: 'A traditional theater form that combines dance, music, dialogue, costume, and makeup.',
    icon: '🎭'
  },
  {
    title: 'Coastal Cuisine',
    description: 'Fresh seafood, spicy fish curries, and unique rice dishes that define the local palate.',
    icon: '🥘'
  },
  {
    title: 'Handicrafts',
    description: 'Famous for Sandalwood carvings from Sirsi and the intricate art of the local artisans.',
    icon: '🪵'
  },
  {
    title: 'Folk Dances',
    description: 'Suggi Kunitha and other tribal dance forms that celebrate the harvest and forest spirits.',
    icon: '🥁'
  }
];

export const CultureSection: React.FC = () => {
  return (
    <section id="culture" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-serif text-slate-900 mb-4">A Mosaic of Traditions</h3>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Uttara Kannada is as much about its people and culture as it is about nature. Immerse yourself in a heritage that spans centuries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CULTURAL_ITEMS.map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-emerald-200 hover:shadow-lg transition-all text-center">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h4 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-emerald-50 rounded-[40px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
           <div className="w-full md:w-1/2 h-64 rounded-3xl overflow-hidden">
             <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Culture" />
           </div>
           <div className="w-full md:w-1/2">
             <h4 className="text-2xl font-serif text-slate-900 mb-4">Experience the Local Spirit</h4>
             <p className="text-slate-600 mb-6 italic">
               "The land where every tree tells a story and every wave sings a hymn."
             </p>
             <button className="text-emerald-700 font-bold flex items-center gap-2 group">
               Learn more about local festivals
               <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
             </button>
           </div>
        </div>
      </div>
    </section>
  );
};
