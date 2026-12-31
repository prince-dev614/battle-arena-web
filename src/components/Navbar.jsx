import React, { useState } from 'react';
import { Shield, Menu, X, Download } from 'lucide-react';

export default function Navbar({ activePage, setActivePage }) {
  const [open, setOpen] = useState(false);
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'explore', label: 'Explore App' },
    { id: 'download', label: 'Download' },
    { id: 'terms', label: 'Terms' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'contact', label: 'Support' },
  ];

  const go = (id) => {
    setActivePage(id);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#050711]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <button onClick={() => go('home')} className="flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B7FF] to-[#7C3AED] p-[1.5px] shadow-neon-blue">
            <div className="w-full h-full bg-[#090F22] rounded-[10px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#00B7FF]" />
            </div>
          </div>
          <div>
            <span className="font-display font-extrabold text-2xl tracking-widest text-white block leading-none">
              BATTLE<span className="text-[#00B7FF]">ARENA</span>
            </span>
            <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block mt-0.5">
              by KrownForge Labs
            </span>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => go(it.id)}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                activePage === it.id
                  ? 'text-white bg-white/10 border border-white/15 text-glow-blue'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {it.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => go('download')}
          className="hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-sm tracking-wider uppercase bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#A855F7] text-white shadow-neon-blue hover:brightness-110 transition-all"
        >
          <Download className="w-4 h-4" /> Get App
        </button>

        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-gray-300" aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#090F22] border-b border-white/10 px-4 pt-2 pb-5 space-y-1">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => go(it.id)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold ${
                activePage === it.id ? 'text-white bg-[#00B7FF]/15' : 'text-gray-400 hover:text-white'
              }`}
            >
              {it.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}