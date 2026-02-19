
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Rispondi come Giacomo Diara, Social Media Manager Junior. 
                   Profilo: Gestione social, content strategy, copy creativo, passioni: Juventus.
                   Domanda: ${query}
                   Mantieni un tono professionale, fresco e orientato ai risultati social.`,
        config: {
          systemInstruction: "Sei l'assistente virtuale di Giacomo Diara, un SMM Junior. Rispondi in modo conciso."
        }
      });
      setResponse(result.text || "Al momento non riesco a rispondere, riprova più tardi.");
    } catch (error) {
      setResponse("Sembra che ci sia un problema di connessione. Puoi contattarmi direttamente via email!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl w-80 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="p-4 bg-blue-600 flex justify-between items-center">
            <span className="font-bold text-sm tracking-widest uppercase">SMM Assistant</span>
            <button onClick={() => setIsOpen(false)} className="text-white">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="p-4 max-h-60 overflow-y-auto text-sm">
            {response ? (
              <div className="bg-black/40 p-3 rounded-lg text-gray-300 border border-gray-800">
                {response}
              </div>
            ) : (
              <p className="text-gray-400">Chiedimi consigli sulla gestione dei tuoi social o sulla mia strategia di contenuto.</p>
            )}
            {isLoading && (
              <div className="flex space-x-1 mt-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-150"></div>
              </div>
            )}
          </div>
          <form onSubmit={handleAsk} className="p-3 border-t border-gray-800 bg-black/20">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Fai una domanda..."
              className="w-full bg-black border border-gray-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all group"
        >
          <svg className="w-6 h-6 text-white group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
