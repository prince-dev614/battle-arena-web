import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import LiveLeaderboard from './components/LiveLeaderboard';
import FeaturesGrid from './components/FeaturesGrid';
import DownloadCenter from './components/DownloadCenter';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const scrollTo = (id) => {
    setActivePage('home');
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050711] text-white">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-grow">
        {activePage === 'home' && (
          <>
            <HeroSection onExplore={() => scrollTo('explore')} onDownload={() => scrollTo('download')} />
            <LiveLeaderboard />
            <FeaturesGrid />
            <DownloadCenter />
          </>
        )}
        {activePage === 'leaderboard' && <LiveLeaderboard />}
        {activePage === 'explore' && <FeaturesGrid />}
        {activePage === 'download' && <DownloadCenter />}
        {activePage === 'terms' && <TermsPage onBack={() => setActivePage('home')} />}
        {activePage === 'privacy' && <PrivacyPage onBack={() => setActivePage('home')} />}
        {activePage === 'contact' && <ContactPage onBack={() => setActivePage('home')} />}
      </main>
      <Footer setActivePage={setActivePage} />
    </div>
  );
}