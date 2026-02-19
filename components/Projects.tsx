
import React from 'react';
import { Project } from '../types';

export const projects: Project[] = [
  {
    id: "football-portal",
    title: "Piattaforma Editoriale Sportiva",
    description: "Sito dedicato al calcio con gestione in tempo reale dei contenuti, ottimizzato per Google News e massimizzazione AdSense.",
    result: "+200k visualizzazioni uniche mensili con un'architettura ultra-veloce.",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop",
    tags: ["PHP", "AdSense", "Google News"]
  },
  {
    id: "ai-wp-plugin",
    title: "AI Article Generator Plugin",
    description: "Plugin custom per WordPress che utilizza modelli LLM per generare articoli coerenti e ottimizzati SEO in totale autonomia.",
    result: "Riduzione del 90% dei tempi di produzione contenuti per network di siti.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    tags: ["WordPress", "AI", "SEO Automation"]
  },
  {
    id: "no-db-social",
    title: "Social Network Personalizzato No-DB",
    description: "Esperimento tecnico di un social network custom che non utilizza database tradizionali, focalizzato sulla privacy e la velocità.",
    result: "Latenza di caricamento ridotta a meno di 100ms per ogni interazione utente.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    tags: ["Custom Code", "Innovation", "Privacy"]
  }
];

const Projects: React.FC = () => {
  return (
    <section className="py-24 bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-sm font-black tracking-[0.4em] uppercase text-blue-500 mb-6">Progetti Selezionati</h2>
            <h3 className="text-4xl md:text-5xl font-black">Casi Studio Reali</h3>
          </div>
          <p className="text-gray-500 max-w-sm font-medium">
            Una panoramica di come trasformo sfide tecniche in soluzioni digitali di successo e monetizzabili.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {projects.map((project) => (
            <a 
              href={`#project/${project.id}`} 
              key={project.id} 
              className="group block relative bg-gray-900/40 rounded-[40px] p-4 border border-gray-800 hover:border-blue-600 transition-all duration-500"
            >
              <div className="relative overflow-hidden rounded-[32px] aspect-video mb-8">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <span className="bg-blue-600 text-white px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest">Dettagli</span>
                </div>
              </div>
              
              <div className="px-4 pb-4">
                <div className="flex gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{tag}</span>
                  ))}
                </div>
                <h4 className="text-2xl font-black mb-4 group-hover:text-blue-500 transition-colors">{project.title}</h4>
                <div className="bg-black/50 p-6 rounded-2xl border border-gray-800">
                  <span className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Risultato</span>
                  <p className="text-sm font-bold text-gray-200">{project.result}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
