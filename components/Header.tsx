
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none text-slate-900">Uttara Kannada</h1>
            <span className="text-xs text-emerald-600 font-semibold tracking-wider uppercase">Explorer Guide</span>
          </div>
        </div>
        <nav className="hidden md:flex gap-6">
          <a href="#destinations" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Destinations</a>
          <a href="#guide" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">AI Guide</a>
          <a href="#culture" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Culture</a>
        </nav>
      </div>
    </header>
  );
};
