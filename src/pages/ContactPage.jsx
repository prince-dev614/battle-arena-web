import React from 'react';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ContactPage({ onBack }) {
  return (
    <div className="py-14 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </button>
      <div className="p-8 rounded-2xl bg-glass border border-white/10 text-center space-y-6">
        <Mail className="w-12 h-12 text-[#00B7FF] mx-auto" />
        <h1 className="font-display font-extrabold text-3xl text-white uppercase tracking-wider">
          Contact &amp; Support
        </h1>
        <div className="p-5 rounded-xl bg-[#090F22] border border-white/10 text-left space-y-3 text-sm">
          <div>
            <span className="text-gray-400 block text-xs uppercase font-bold">Studio</span>
            <strong className="text-white">KrownForge Labs</strong>
          </div>
          <div>
            <span className="text-gray-400 block text-xs uppercase font-bold">Developer</span>
            <strong className="text-white">KrownForge Labs</strong>
          </div>
          <div>
            <span className="text-gray-400 block text-xs uppercase font-bold">Support Email</span>
            <a
              href="mailto:battlearena.official99@gmail.com"
              className="text-[#00B7FF] hover:underline font-mono break-all"
            >
              battlearena.official99@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}