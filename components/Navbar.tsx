
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="text-2xl md:text-3xl font-serif tracking-[0.2em] font-light hover:opacity-70 transition-opacity">
          ANEEF
        </Link>
        
        <div className="hidden md:flex items-center space-x-12 text-xs tracking-[0.3em] uppercase font-medium">
          <Link to="/" className={`hover:text-[#c5a059] transition-colors ${pathname === '/' ? 'text-[#c5a059]' : 'text-white/70'}`}>Portfolio</Link>
          <Link to="/gallery" className={`hover:text-[#c5a059] transition-colors ${pathname === '/gallery' ? 'text-[#c5a059]' : 'text-white/70'}`}>Collections</Link>
          <Link to="/contact" className={`hover:text-[#c5a059] transition-colors ${pathname === '/contact' ? 'text-[#c5a059]' : 'text-white/70'}`}>Book Now</Link>
        </div>

        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
