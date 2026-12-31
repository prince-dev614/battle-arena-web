import React from 'react';
import { Download, Play, Sparkles } from 'lucide-react';

export default function HeroSection({ onExplore, onDownload }) {
  return (
    <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] bg-gradient-to-tr from-[#00B7FF]/20 via-[#7C3AED]/20 to-[#A855F7]/20 blur-3xl pointer-events-none rounded-full" />
      <div className="text-center relative z-10 max-w-4xl mx-auto">
        <img
          src="/logo.png"
          alt="BATTLE ARENA Official Logo"
          className="mx-auto mb-6 w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-[0_0_24px_rgba(0,183,255,0.4)]"
        />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-glass border border-[#00B7FF]/30 text-[#00B7FF] text-xs font-bold tracking-widest uppercase mb-7 shadow-neon-blue">
          <Sparkles className="w-4 h-4" /> Official Esports Platform &bull; 18+ Only
        </div>

        <h1 className="font-display font-extrabold text-5xl sm:text-7xl tracking-wider uppercase text-white leading-tight">
          COMPETE. CLIMB. <br />
          <span className="bg-gradient-to-r from-[#00B7FF] via-[#2563EB] to-[#A855F7] bg-clip-text text-transparent">
            CONQUER.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          <strong className="text-white">BATTLE ARENA</strong> is an independent, free-to-play mobile esports tournament and gaming community platform for players aged 18 and above.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onDownload}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-display font-bold text-base tracking-wider uppercase bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#A855F7] text-white shadow-neon-blue hover:brightness-110 transition-all"
          >
            <Download className="w-5 h-5" /> Official App Stores
          </button>
          <button
            onClick={onExplore}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-display font-bold text-base tracking-wider uppercase bg-glass border border-white/20 text-white hover:bg-white/10 transition-all"
          >
            <Play className="w-5 h-5 text-[#00B7FF]" /> Explore App
          </button>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <div className="p-4 rounded-xl bg-glass border border-white/10">
            <span className="text-xs text-gray-400 block uppercase font-semibold">Platform</span>
            <strong className="text-lg font-display text-white tracking-wider">Android</strong>
          </div>
          <div className="p-4 rounded-xl bg-glass border border-white/10">
            <span className="text-xs text-gray-400 block uppercase font-semibold">Eligibility</span>
            <strong className="text-lg font-display text-[#00B7FF] tracking-wider">18+ Only</strong>
          </div>
          <div className="p-4 rounded-xl bg-glass border border-white/10">
            <span className="text-xs text-gray-400 block uppercase font-semibold">Primary Game</span>
            <strong className="text-lg font-display text-white tracking-wider">Free Fire MAX</strong>
          </div>
          <div className="p-4 rounded-xl bg-glass border border-white/10">
            <span className="text-xs text-gray-400 block uppercase font-semibold">Model</span>
            <strong className="text-lg font-display text-[#F5B942] tracking-wider">Free To Play</strong>
          </div>
        </div>
      </div>
    </section>
  );
}