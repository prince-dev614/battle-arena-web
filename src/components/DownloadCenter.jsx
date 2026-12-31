import React from 'react';
import { Smartphone, Store, ShieldCheck } from 'lucide-react';

export default function DownloadCenter() {
  return (
    <section id="download" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00B7FF]/10 border border-[#00B7FF]/30 text-[#00B7FF] text-xs font-bold uppercase tracking-widest mb-4">
          <Store className="w-4 h-4" /> Official App Store Center
        </div>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-wider uppercase">
          Download <span className="text-[#00B7FF] text-glow-blue">Battle Arena</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="p-8 rounded-2xl bg-glass border border-white/15 flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 rounded-xl bg-[#090F22] border border-white/20 flex items-center justify-center mb-5 shadow-neon-blue">
              <Store className="w-7 h-7 text-[#00B7FF]" />
            </div>
            <h3 className="font-display font-bold text-2xl text-white uppercase">Download from Play Store</h3>
            <p className="mt-2 text-gray-400 text-sm">Official Google Play distribution with Play Protect &amp; Play Integrity.</p>
          </div>
          <div className="mt-8 pt-5 border-t border-white/10">
            <button disabled className="w-full py-3.5 px-6 rounded-xl font-display font-bold text-sm tracking-wider uppercase bg-white/5 border border-white/15 text-gray-400 cursor-not-allowed">
              Coming Soon
            </button>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-glass border border-white/15 flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 rounded-xl bg-[#090F22] border border-white/20 flex items-center justify-center mb-5 shadow-neon-violet">
              <Smartphone className="w-7 h-7 text-[#A855F7]" />
            </div>
            <h3 className="font-display font-bold text-2xl text-white uppercase">Download from Android App Store</h3>
            <p className="mt-2 text-gray-400 text-sm">Official Android app store listing for Indian devices (coming soon).</p>
          </div>
          <div className="mt-8 pt-5 border-t border-white/10">
            <button disabled className="w-full py-3.5 px-6 rounded-xl font-display font-bold text-sm tracking-wider uppercase bg-white/5 border border-white/15 text-gray-400 cursor-not-allowed">
              Coming Soon
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 max-w-4xl mx-auto p-4 rounded-xl bg-[#090F22] border border-white/10 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#00B7FF] shrink-0 mt-0.5" />
        <p className="text-xs text-gray-400 leading-relaxed">
          <strong className="text-white">No Direct APK Hosting:</strong> This website does not host or distribute APK files. Always install Battle Arena only from verified official app stores once live.
        </p>
      </div>
    </section>
  );
}