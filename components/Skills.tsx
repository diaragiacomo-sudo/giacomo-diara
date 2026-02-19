
import React from 'react';

const skills = [
  {
    title: "Sviluppo Web & CMS",
    description: "Creazione di architetture solide in PHP, HTML5 e CMS personalizzati progettati per performance e scalabilità.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" strokeWidth={2}/></svg>
    )
  },
  {
    title: "WordPress & Custom Plugin",
    description: "Sviluppo di plugin su misura per estendere le funzionalità di WP e ottimizzare l'esperienza editoriale.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 4H4v14a2 2 0 002 2h12a2 2 0 002-2v-5M9 9h1.172a2 2 0 011.414.586L15 13m0 0l3-3m-3 3l-3-3" strokeWidth={2}/></svg>
    )
  },
  {
    title: "Integrazione AI",
    description: "Implementazione di modelli generativi per l'automazione dei contenuti e l'ottimizzazione dei processi aziendali.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth={2}/></svg>
    )
  },
  {
    title: "Progetti Editoriali Sportivi",
    description: "Consulenza e sviluppo per piattaforme ad alto traffico nel settore calcio e sportivo.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" strokeWidth={2}/></svg>
    )
  },
  {
    title: "Monetizzazione & AdSense",
    description: "Strategie avanzate per massimizzare le rendite pubblicitarie attraverso posizionamenti e ottimizzazione UX.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth={2}/></svg>
    )
  },
  {
    title: "Visione Strategica",
    description: "Analisi di mercato e fattibilità per il lancio di nuovi prodotti digitali e community proprietarie.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeWidth={2}/></svg>
    )
  }
];

const Skills: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0a0a] px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-sm font-black tracking-[0.4em] uppercase text-blue-500 mb-6">Competenze</h2>
          <h3 className="text-4xl md:text-5xl font-black">L'Arsenale Tecnico</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="p-10 bg-gray-900/20 border border-gray-800 rounded-[32px] hover:border-blue-600/50 transition-all group hover:-translate-y-2 duration-500"
            >
              <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {skill.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{skill.title}</h4>
              <p className="text-gray-500 leading-relaxed font-medium">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
