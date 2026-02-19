
import React from 'react';

const Vision: React.FC = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden px-4">
      {/* Decorative Layer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.01] select-none pointer-events-none uppercase">
        STRATEGIA
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-sm font-black tracking-[0.4em] uppercase text-blue-500 mb-10">La Visione</h2>
        <h3 className="text-5xl md:text-7xl font-black mb-12 leading-[0.95] tracking-tighter">
          L'AI NON SOSTITUISCE <br /> IL CREATORE, <br /> 
          <span className="text-blue-600">LO AMPLIFICA.</span>
        </h3>
        
        <div className="space-y-10 text-xl text-gray-400 leading-relaxed font-medium text-justify md:text-center">
          <p>
            Il mio approccio è guidato dalla sperimentazione costante. Non guardo all'intelligenza artificiale come a un tool esterno, ma come al motore che permette di costruire community digitali dove il valore circola senza attriti.
          </p>
          <p>
            Costruire un ecosistema significa progettare un ponte tra tecnologia pura e bisogni umani. Il mio obiettivo? Sostituire la complessità con la velocità, creando piattaforme che non siano solo strumenti, ma vere e proprie destinazioni digitali.
          </p>
        </div>
        
        <div className="mt-20 flex justify-center space-x-4">
          <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
          <div className="w-4 h-1.5 bg-gray-800 rounded-full"></div>
          <div className="w-4 h-1.5 bg-gray-800 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
