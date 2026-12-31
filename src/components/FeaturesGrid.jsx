import React, { useState } from 'react';
import {
  Trophy,
  Target,
  PlayCircle,
  Gift,
  ShieldAlert,
  Award,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export default function FeaturesGrid() {
  const [openIndex, setOpenIndex] = useState(null);

  const features = [
    {
      icon: Trophy,
      title: 'Esports Tournaments',
      short: 'Click to read how custom tournaments work.',
      explanation:
        'Compete inside the Android app in Solo, Duo, and Squad custom tournaments for Free Fire MAX and other mobile titles. Verified room IDs, match schedules, and organizer-verified results are managed directly inside the Battle Arena app.',
      color: 'text-[#00B7FF]',
    },
    {
      icon: Target,
      title: 'Mission',
      short: 'Click to read how in-app missions work.',
      explanation:
        'Complete verified in-app missions inside the Battle Arena Android app to earn promotional loyalty points toward your leaderboard standing. Mission availability and progress tracking are managed exclusively inside the official app.',
      color: 'text-[#A855F7]',
    },
    {
      icon: Award,
      title: 'Daily Spin & Win',
      short: 'Click to read about daily spin rules.',
      explanation:
        'Registered app users get up to 20 daily promotional spins with transparent odds and a first-time welcome bonus. Earned points are non-monetary loyalty points used within the Battle Arena ecosystem.',
      color: 'text-[#F5B942]',
    },
    {
      icon: PlayCircle,
      title: 'Gaming Reels & Shorts',
      short: 'Click to read about gaming highlights.',
      explanation:
        'Watch and engage with vertical 9:16 gaming clips and Battle Arena Shorts highlights inside the mobile app, celebrating top plays and community moments.',
      color: 'text-[#00B7FF]',
    },
    {
      icon: Gift,
      title: 'Promotional Redeem Store',
      short: 'Click to read how loyalty redemption works.',
      explanation:
        'Strictly for 18+ verified players, non-monetary loyalty points can be redeemed for limited-stock promotional voucher codes inside the app. Every request goes through anti-cheat checks and manual admin review. Points hold no cash value outside the app.',
      color: 'text-[#F5B942]',
    },
    {
      icon: ShieldAlert,
      title: 'Anti-Cheat Security',
      short: 'Click to read about fair play protection.',
      explanation:
        'Battle Arena strictly enforces 1 Device = 1 Account using Play Integrity readiness, VPN/proxy detection, root/cloner checks, and screenshot proof verification so only fair players climb the leaderboard.',
      color: 'text-[#A855F7]',
    },
  ];

  const toggleCard = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="explore" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-wider uppercase">
          Explore <span className="text-[#00B7FF] text-glow-blue">App Features</span>
        </h2>
        <p className="mt-3 text-sm text-gray-400">
          Click any section below to view its full explanation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {features.map((f, i) => {
          const Icon = f.icon;
          const isOpen = openIndex === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggleCard(i)}
              aria-expanded={isOpen}
              className={`w-full text-left p-7 rounded-2xl bg-glass border transition-all focus:outline-none focus:ring-2 focus:ring-[#00B7FF] ${
                isOpen
                  ? 'border-[#00B7FF]/70 shadow-neon-blue'
                  : 'border-white/10 hover:border-[#00B7FF]/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#090F22] border border-white/15 flex items-center justify-center shrink-0">
                  <Icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#00B7FF] bg-[#090F22] border border-white/10 px-2.5 py-1 rounded-full">
                  {isOpen ? (
                    <>
                      Close <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      Details <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </span>
              </div>

              <h3 className="mt-4 font-display font-bold text-xl text-white uppercase tracking-wide">
                {f.title}
              </h3>

              {!isOpen && (
                <p className="mt-2 text-gray-400 text-sm leading-relaxed">{f.short}</p>
              )}

              {isOpen && (
                <div className="mt-3 pt-3 border-t border-white/10 text-gray-300 text-sm leading-relaxed">
                  {f.explanation}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}