import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-8">Contactez-nous</h1>
      <div className="bg-brand-surface border border-brand-light/10 p-8 rounded-2xl shadow-2xl">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Nom</label>
              <input type="text" className="w-full bg-brand-dark border border-brand-light/20 rounded-lg p-3 focus:outline-none focus:border-brand-cyan transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" className="w-full bg-brand-dark border border-brand-light/20 rounded-lg p-3 focus:outline-none focus:border-brand-cyan transition-colors" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Message</label>
            <textarea rows={5} className="w-full bg-brand-dark border border-brand-light/20 rounded-lg p-3 focus:outline-none focus:border-brand-cyan transition-colors"></textarea>
          </div>
          <button type="submit" className="w-full bg-brand-gradient text-brand-dark font-bold py-4 rounded-lg shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-[1.02] transition-transform">
            Envoyer le message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
