
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', project: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert(`Messaggio ricevuto. Giacomo Diara ti risponderà entro 24 ore.`);
      setFormData({ name: '', email: '', project: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section className="py-24 bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-sm font-black tracking-[0.4em] uppercase text-blue-500 mb-6">Contatti</h2>
            <h3 className="text-5xl font-black mb-8 leading-tight">Diamo vita al tuo ecosistema.</h3>
            <p className="text-gray-400 text-xl mb-12 font-medium">
              Sia che tu abbia bisogno di un CMS custom, di integrare l'AI nei tuoi processi o di una consulenza strategica per un progetto sportivo, sono pronto ad ascoltarti.
            </p>
            
            <div className="space-y-10">
              <div className="flex items-center space-x-6 group">
                <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeWidth={2}/></svg>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 uppercase font-black tracking-widest mb-1">Email Diretta</span>
                  <span className="text-2xl font-bold">giacomo.diara@icloud.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/30 p-12 rounded-[40px] border border-gray-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl"></div>
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Il tuo Nome</label>
                <input 
                  type="text" required
                  className="w-full bg-black/50 border border-gray-800 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-blue-600 transition-all font-medium"
                  placeholder="Nome e Cognome"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Email Professionale</label>
                <input 
                  type="email" required
                  className="w-full bg-black/50 border border-gray-800 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-blue-600 transition-all font-medium"
                  placeholder="email@azienda.it"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Dettagli Progetto</label>
                <textarea 
                  rows={4} required
                  className="w-full bg-black/50 border border-gray-800 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-blue-600 transition-all font-medium resize-none"
                  placeholder="Raccontami la tua sfida..."
                  value={formData.project}
                  onChange={(e) => setFormData({...formData, project: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all uppercase tracking-[0.2em] shadow-2xl shadow-blue-900/40 active:scale-95 flex justify-center items-center"
              >
                {isSubmitting ? "Invio in corso..." : "Parliamo del tuo progetto"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
