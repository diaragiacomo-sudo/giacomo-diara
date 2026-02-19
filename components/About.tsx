
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <div className="absolute -top-10 -left-10 w-32 h-32 border-t-4 border-l-4 border-blue-600/30"></div>
             <div className="absolute -bottom-10 -right-10 w-32 h-32 border-b-4 border-r-4 border-blue-600/30"></div>
             <img 
               src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1000&auto=format&fit=crop" 
               alt="Giacomo Diara Workspace" 
               className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
             />
          </div>

          <div>
            <h2 className="text-sm font-black tracking-[0.4em] uppercase text-blue-500 mb-6">L'Identità</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-10 leading-tight">Costruisco architetture digitali per chi punta al massimo.</h3>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-medium">
              <p>
                Non mi limito a "creare siti". Sviluppo ecosistemi. La mia esperienza spazia dallo **sviluppo WordPress avanzato** alla creazione di **CMS personalizzati** e social network customizzati nati per scalare.
              </p>
              <p>
                Negli ultimi anni ho focalizzato la mia ricerca sull'**integrazione dell'AI** nei processi editoriali e web, automatizzando flussi di lavoro che prima richiedevano intere redazioni. Ogni progetto è un mix di visione strategica e concretezza operativa.
              </p>
              <div className="bg-gray-900/50 p-8 rounded-2xl border-l-4 border-blue-600">
                <p className="italic text-gray-300">
                  "Oltre al codice, c'è la strategia. Come nella vita e nel calcio (passione bianconera fin da piccolo), credo che la vittoria sia il risultato di una pianificazione meticolosa e di una fame costante di innovazione."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
