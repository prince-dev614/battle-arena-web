import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage({ onBack }) {
  return (
    <div className="py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </button>
      <div className="p-8 rounded-2xl bg-glass border border-white/10 space-y-6">
        <h1 className="font-display font-extrabold text-3xl text-white uppercase tracking-wider">Terms &amp; Conditions</h1>
        <p className="text-sm text-gray-300 leading-relaxed">BATTLE ARENA is strictly for users aged 18 and above. All points earned in the app are non-monetary loyalty points with no cash value outside the app. Promotional voucher redemptions are subject to limited stock, anti-cheat checks, and manual admin review.</p>
        <p className="text-sm text-gray-300 leading-relaxed">1 Device = 1 Account is strictly enforced. Modded APKs, cloners, emulators, root/hooking tools, VPNs, and duplicate screenshots result in permanent suspension.</p>
        <p className="text-sm text-gray-400 leading-relaxed">Independent platform by KrownForge Labs - not affiliated with or endorsed by any game publisher.</p>
      </div>
    </div>
  );
}