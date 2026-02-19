
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[85vh] flex items-center relative overflow-hidden px-4">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-blue-900/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10 w-full text-center lg:text-left grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 mb-8 border border-blue-500/30 bg-blue-500/5 rounded-full">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
            <span className="text-blue-400 text-[10px] font-black tracking-[0.2em] uppercase">Ecosistemi Digitali & AI</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
            GIACOMO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-800">DIARA</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-200 mb-8 max-w-2xl mx-auto lg:mx-0">
            Sviluppo digitale, AI e progetti web su misura orientati ai risultati.
          </h2>
          <p className="text-gray-500 text-lg md:text-xl mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Trasformo visioni complesse in architetture digitali solide. Dalla creazione di CMS personalizzati all'integrazione di intelligenza artificiale, ogni riga di codice è finalizzata alla crescita strategica.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            <a href="#projects" className="px-10 py-5 bg-white text-black font-black rounded-xl transition-all hover:bg-blue-600 hover:text-white shadow-2xl shadow-blue-900/20 active:scale-95">
              SCOPRI I PROGETTI
            </a>
            <a href="#contact" className="px-10 py-5 border-2 border-gray-800 text-white font-black rounded-xl transition-all hover:border-blue-500 hover:bg-blue-500/10 active:scale-95">
              CONTATTAMI
            </a>
          </div>
        </div>
        
        <div className="hidden lg:block lg:col-span-4 relative">
          <div className="aspect-square bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-[40px] p-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="h-full flex flex-col justify-between relative z-10">
              <div className="space-y-4">
                <div className="h-2 w-12 bg-blue-600 rounded-full"></div>
                <div className="h-2 w-24 bg-gray-800 rounded-full"></div>
                <div className="h-2 w-16 bg-gray-800 rounded-full"></div>
              </div>
              <div className="text-6xl font-black text-white/5 group-hover:text-blue-600/10 transition-colors">CODE</div>
              <div className="flex justify-end">
                <div className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth={2} /></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
