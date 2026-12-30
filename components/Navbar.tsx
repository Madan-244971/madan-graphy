
import React, { useState } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ['Home', 'About', 'Skills', 'Projects', 'AI Hub', 'Contact'];

  const isActive = (link: string) => {
    const formattedLink = link.toLowerCase().replace(' ', '-');
    return currentPage === formattedLink;
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div 
          className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent cursor-pointer flex items-center gap-3 group"
          onClick={() => onNavigate('Home')}
        >
          <div className="relative">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-cyan-500/30 group-hover:neon-border-cyan transition-all">
              <img 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100" 
                alt="Nexus Profile" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-cyan-400 border-2 border-[#030712] animate-pulse"></div>
          </div>
          <span className="tracking-tight">NEXUS<span className="text-white">.MAP</span></span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => onNavigate(link)}
              className={`text-[10px] font-bold tracking-[0.2em] transition-all hover:text-cyan-400 relative py-1 ${
                isActive(link) ? 'text-cyan-400' : 'text-gray-500'
              }`}
            >
              {link.toUpperCase()}
              {isActive(link) && (
                <div className="absolute bottom-0 left-0 w-full h-px bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,1)] animate-in fade-in zoom-in duration-300"></div>
              )}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass absolute top-full left-0 w-full p-6 flex flex-col space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => {
                onNavigate(link);
                setIsOpen(false);
              }}
              className={`text-left text-lg font-bold tracking-widest ${isActive(link) ? 'text-cyan-400' : 'text-gray-500'}`}
            >
              {link.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
