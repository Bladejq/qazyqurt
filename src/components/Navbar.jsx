import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar = ({ scrollToSection, refs, onOpenProposal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Жоба туралы', refName: 'about' },
    { label: 'Бағыттар', refName: 'directions' },
    { label: 'Кабинеттер', refName: 'rooms' },
    { label: 'Кадрлар', refName: 'team' },
    { label: 'Бюджет', refName: 'budget' },
    { label: 'Галерея', refName: 'gallery' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          <div className="flex items-center gap-3">
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none">
              <path d="M20 80L50 20L80 80" stroke="#4F46E5" strokeWidth="10" strokeLinecap="round" />
              <path d="M40 80L50 60L60 80" stroke="#10B981" strokeWidth="8" strokeLinecap="round" />
              <circle cx="50" cy="20" r="6" fill="#4F46E5" />
            </svg>
            <div className="flex flex-col">
              <span className="font-black text-2xl tracking-tight text-slate-900 leading-none">QAZYQURT</span>
              <span className="text-[10px] font-bold text-indigo-600 tracking-widest uppercase mt-1">STEM CENTER</span>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8 font-semibold text-slate-600">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(refs[item.refName])}
                className="hover:text-indigo-600 transition-colors relative group text-sm sm:text-base font-medium"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button 
              onClick={onOpenProposal}
              className="bg-slate-900 hover:bg-indigo-600 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 flex items-center gap-2"
            >
              Ұсыныс хат <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setIsMenuOpen(false);
                scrollToSection(refs[item.refName]);
              }}
              className="block w-full text-left py-2 text-slate-700 font-medium hover:text-indigo-600"
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => {
              setIsMenuOpen(false);
              onOpenProposal();
            }}
            className="block w-full text-center bg-indigo-600 text-white py-2.5 rounded-xl font-medium"
          >
            Ұсыныс хат
          </button>
        </div>
      )}
    </nav>
  );
};