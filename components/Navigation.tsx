import React, { useState, useEffect } from 'react';
import { SectionId } from '../types';
import { RESUME_URL } from '../constants';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'About', id: SectionId.About },
    { label: 'Skills', id: SectionId.Skills },
    { label: 'Projects', id: SectionId.Projects },
    { label: 'Experience', id: SectionId.Experience },
    { label: 'Contact', id: SectionId.Contact },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#2e3141]/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-white font-bold text-xl tracking-widest cursor-pointer uppercase border-2 border-white px-3 py-1 hover:bg-white hover:text-[#2e3141] transition-colors duration-300"
          onClick={() => scrollToSection(SectionId.Home)}
        >
          GOKUL A
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-medium text-gray-300 hover:text-white uppercase tracking-widest transition-colors duration-300"
            >
              {item.label}
            </button>
          ))}
          <a
            href={RESUME_URL}
            download
            className="text-sm font-bold bg-white text-[#2e3141] px-5 py-2 hover:bg-gray-200 transition-colors uppercase tracking-widest rounded-sm"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#2e3141] border-t border-gray-700">
          <div className="flex flex-col p-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left text-gray-300 hover:text-white uppercase tracking-widest"
              >
                {item.label}
              </button>
            ))}
             <a
              href={RESUME_URL}
              download
              className="text-center font-bold bg-white text-[#2e3141] px-5 py-3 hover:bg-gray-200 transition-colors uppercase tracking-widest"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
