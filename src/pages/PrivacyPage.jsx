import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage({ onBack }) {
  return (
    <div className="py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </button>
      <div className="p-8 rounded-2xl bg-glass border border-white/10 space-y-6">
        <h1 className="font-display font-extrabold text-3xl text-white uppercase tracking-wider">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-300 leading-relaxed">
          The Battle Arena Android app collects only account email, username, display name, in-game name, game ID, birth date (for 18+ age verification under Indian law and the DPDP Act), and device security signals (Device ID, VPN/proxy detection, and root/cloner anti-cheat checks).
        </p>
        <p className="text-sm text-gray-300 leading-relaxed">
          Private information (email, birth date, wallet ledger) is protected in Firebase Cloud Firestore and is never shown publicly on this website. The app uses Firebase Authentication, Cloud Firestore, Firebase App Check / Play Integrity, and Google Mobile Ads (AdMob).
        </p>
        <p className="text-sm text-gray-300 leading-relaxed">
          Account deletion is available inside the app under Settings &gt; Account Settings &gt; Delete Account. For privacy inquiries, contact KrownForge Labs at{' '}
          <a
            href="mailto:battlearena.official99@gmail.com"
            className="text-[#00B7FF] hover:underline font-semibold"
          >
            battlearena.official99@gmail.com
          </a>.
        </p>
      </div>
    </div>
  );
}