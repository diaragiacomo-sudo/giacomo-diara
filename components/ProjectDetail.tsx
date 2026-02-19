
import React, { useEffect } from 'react';
import { projects } from './Projects';

interface ProjectDetailProps {
  projectId: string;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ projectId }) => {
  const project = projects.find(p => p.id === projectId);

  // Scroll top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Progetto non trovato</h1>
          <a href="#projects" className="text-blue-500 hover:underline font-bold uppercase tracking-widest text-sm">Torna alla Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <a href="#projects" className="inline-flex items-center text-blue-500 hover:text-blue-400 mb-12 group font-bold uppercase tracking-widest text-xs">
          <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Torna ai Progetti
        </a>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div>
              <div className="flex gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase rounded-full tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-5xl font-extrabold mb-6 tracking-tight text-white">{project.title}</h1>
              <p className="text-xl text-gray-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-3xl">
              <h3 className="text-blue-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">Impatto Misurato</h3>
              <p className="text-2xl font-medium text-white mb-2">{project.result}</p>
              <div className="w-12 h-1 bg-blue-600 rounded-full mt-4"></div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-widest text-sm">Strategia Applicata</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center mr-3 mt-1 shrink-0">
                    <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                  </div>
                  <span className="text-gray-400">Definizione dei Content Pillar e del tono di voce specifico per il target di riferimento.</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center mr-3 mt-1 shrink-0">
                    <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                  </div>
                  <span className="text-gray-400">Analisi settimanale delle performance per ottimizzare l'orario di pubblicazione e il formato dei contenuti.</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center mr-3 mt-1 shrink-0">
                    <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                  </div>
                  <span className="text-gray-400">Coinvolgimento proattivo della community attraverso monitoraggio di hashtag e interazioni dirette.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:sticky lg:top-32">
            <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-2xl bg-gray-900 aspect-video">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-2xl bg-gray-900">
               <div className="p-4 border-b border-gray-800 bg-black/40 text-xs font-bold text-gray-500 uppercase tracking-widest">Preview Content</div>
               <img src={`https://picsum.photos/seed/${project.id}-social/400/700`} alt={`${project.title} Social Content`} className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>
        </div>

        <div className="mt-24 pt-16 border-t border-gray-900">
          <h2 className="text-3xl font-bold mb-12">Altre Campagne</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.filter(p => p.id !== projectId).slice(0, 2).map(p => (
              <a href={`#project/${p.id}`} key={p.id} className="group block p-6 bg-gray-900/30 border border-gray-800 rounded-2xl hover:border-blue-500/50 transition-all">
                <span className="text-blue-500 text-xs font-bold uppercase tracking-widest mb-2 block">Prossimo Case Study</span>
                <h4 className="text-xl font-bold group-hover:text-blue-500 transition-colors">{p.title}</h4>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
