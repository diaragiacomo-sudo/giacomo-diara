
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-black border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center space-x-2">
          <a href="#home" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center font-bold text-sm text-white">G</div>
            <span className="font-bold text-lg tracking-tight text-white">Giacomo Diara</span>
          </a>
        </div>
        
        <div className="text-gray-500 text-[10px] tracking-[0.2em] uppercase">
          &copy; {new Date().getFullYear()} Giacomo Diara. Strategie Digitali & SMM.
        </div>
        
        <div className="flex space-x-8 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
          <a href="#home" className="hover:text-blue-500 transition-colors">Home</a>
          <a href="#projects" className="hover:text-blue-500 transition-colors">Progetti</a>
          <a href="#contact" className="hover:text-blue-500 transition-colors">Lavora con me</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
