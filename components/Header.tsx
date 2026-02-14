import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { NAVIGATION } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-emerald-900 p-2 rounded-lg text-white">
                <Zap size={24} fill="currentColor" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-emerald-950 tracking-tight">
              Müller Elektro
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAVIGATION.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-emerald-700 font-medium transition-colors text-sm uppercase tracking-wide"
              >
                {item.name}
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
            >
              Jetzt anfragen
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAVIGATION.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-emerald-700 hover:bg-emerald-50"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="pt-4">
              <a 
                href="#contact"
                className="block w-full text-center bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold"
                onClick={() => setIsOpen(false)}
              >
                Jetzt anfragen
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
