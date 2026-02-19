
import React, { useState } from 'react';

interface NavbarProps {
  isScrolled: boolean;
  currentPath: string;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, currentPath }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Chi Sono', href: '#about' },
    { name: 'Competenze', href: '#skills' },
    { name: 'Progetti', href: '#projects' },
    { name: 'Visione', href: '#vision' },
    { name: 'Contatti', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || currentPath !== '#home' ? 'bg-black/90 backdrop-blur-xl py-4 border-b border-gray-800' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#home" className="flex items-center space-x-2 group">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center font-black text-xl group-hover:rotate-12 transition-transform shadow-lg shadow-blue-900/40">G</div>
          <span className="font-extrabold text-xl tracking-tighter uppercase">Giacomo <span className="text-blue-500">Diara</span></span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-blue-500 ${currentPath === link.href ? 'text-blue-500 border-b-2 border-blue-600 pb-1' : 'text-gray-400'}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-full transition-all uppercase tracking-widest shadow-lg shadow-blue-900/20"
          >
            Contattami
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? <path d="M6 18L18 6M6 6l12 12" strokeWidth={2.5} /> : <path d="M4 6h16M4 12h16m-7 6h7" strokeWidth={2.5} />}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden bg-black fixed inset-0 z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-gray-500">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth={2} /></svg>
        </button>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="text-3xl font-black uppercase tracking-widest text-white hover:text-blue-500"
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
