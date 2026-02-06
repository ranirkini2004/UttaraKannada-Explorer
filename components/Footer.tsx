
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-slate-800 pb-12 mb-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white">
              UK
            </div>
            <span className="font-bold text-white text-xl">Uttara Kannada</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
            <a href="#" className="hover:text-white transition-colors">Partners</a>
          </div>
        </div>
        <div className="text-center text-sm">
          <p>© {new Date().getFullYear()} Uttara Kannada Digital Guide. Powered by Gemini AI. <br />
          Experience the Green Heartland of Karnataka.</p>
        </div>
      </div>
    </footer>
  );
};
