import React from 'react';
import { Mail } from 'lucide-react';

export default function Footer({ setActivePage }) {
  const go = (id) => {
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050711] border-t border-white/10 pt-14 pb-10 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img
              src="/logo.png"
              alt="BATTLE ARENA Logo"
              className="w-9 h-9 object-contain shrink-0"
            />
            <span className="font-display font-extrabold text-2xl tracking-widest text-white">
              BATTLE<span className="text-[#00B7FF]">ARENA</span>
            </span>
          </div>
          <p className="text-gray-400 text-sm">
            Independent free-to-play mobile esports community platform developed by KrownForge Labs.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold uppercase tracking-widest text-white mb-3 text-sm">
            Pages
          </h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><button onClick={() => go('home')} className="hover:text-white">Home</button></li>
            <li><button onClick={() => go('leaderboard')} className="hover:text-white">Leaderboard</button></li>
            <li><button onClick={() => go('explore')} className="hover:text-white">Explore App</button></li>
            <li><button onClick={() => go('download')} className="hover:text-white">Download Center</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold uppercase tracking-widest text-white mb-3 text-sm">
            Legal &amp; Support
          </h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><button onClick={() => go('terms')} className="hover:text-white">Terms &amp; Conditions</button></li>
            <li><button onClick={() => go('privacy')} className="hover:text-white">Privacy Policy</button></li>
            <li><button onClick={() => go('contact')} className="hover:text-white">Contact Support</button></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 text-center space-y-3">
        <p className="text-xs text-gray-500">
          &copy; 2026 BATTLE ARENA (KrownForge Labs). Strictly 18+. Non-monetary loyalty points only.
        </p>

        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#090F22] border border-white/10 text-xs sm:text-sm text-gray-300">
          <Mail className="w-4 h-4 text-[#00B7FF]" />
          <span>Support Email:</span>
          <a
            href="mailto:battlearena.official99@gmail.com"
            className="text-[#00B7FF] hover:underline font-mono font-semibold"
          >
            battlearena.official99@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}