
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Philosophy from './components/Philosophy';
import Contact from './components/Contact';
import Assistant from './components/Assistant';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <main>
    <Hero />
    <Philosophy />
    <Gallery />
    <Assistant />
    <Contact />
  </main>
);

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate luxury loading experience
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#050505] flex flex-col items-center justify-center z-[100]">
        <h1 className="text-4xl md:text-6xl font-serif tracking-widest animate-pulse gold-gradient">ANEEF</h1>
        <div className="w-48 h-[1px] bg-white/10 mt-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 h-full bg-[#c5a059] animate-[loading_2s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(250%); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#050505]">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<div className="pt-24"><Gallery /></div>} />
          <Route path="/contact" element={<div className="pt-24"><Contact /></div>} />
        </Routes>
        <footer className="py-12 border-t border-white/5 text-center text-white/40 text-sm tracking-widest uppercase">
          <div className="mb-4 font-serif text-lg text-white/80">ANEEF PHOTOGRAPHY</div>
          <p>© {new Date().getFullYear()} ANEEF. ALL RIGHTS RESERVED.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
