import React from 'react';
import { Trophy, Flame, PlayCircle, Gift, ShieldAlert, Award } from 'lucide-react';

export default function FeaturesGrid() {
  const features = [
    { icon: Trophy, title: 'Esports Tournaments', desc: 'Solo, Duo, and Squad custom tournaments with room codes and organizer results.', color: 'text-[#00B7FF]' },
    { icon: Flame, title: 'Daily Streak', desc: '7-day check-in loyalty streak rewarding active players with bonus points.', color: 'text-[#A855F7]' },
    { icon: Award, title: 'Daily Spin & Win', desc: 'Up to 20 daily spins with transparent odds and first-time welcome bonus.', color: 'text-[#F5B942]' },
    { icon: PlayCircle, title: 'Gaming Reels & Shorts', desc: 'Vertical 9:16 gaming clips and embedded YouTube Shorts highlights.', color: 'text-[#00B7FF]' },
    { icon: Gift, title: 'Promotional Redeem Store', desc: '18+ loyalty points redemption for limited-stock voucher codes with manual review.', color: 'text-[#F5B942]' },
    { icon: ShieldAlert, title: 'Anti-Cheat Security', desc: '1 Device = 1 Account, Play Integrity readiness, VPN/cloner checks, and proof verification.', color: 'text-[#A855F7]' },
  ];

  return (
    <section id="explore" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-wider uppercase">
          Explore <span className="text-[#00B7FF] text-glow-blue">App Features</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={i} className="p-7 rounded-2xl bg-glass border border-white/10 hover:border-[#00B7FF]/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#090F22] border border-white/15 flex items-center justify-center mb-4">
                <Icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="font-display font-bold text-xl text-white uppercase tracking-wide">{f.title}</h3>
              <p className="mt-2 text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}