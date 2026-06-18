import React from 'react';

const Services: React.FC = () => {
  const services = [
    { title: 'WordPress Vitrine', price: '390 €', desc: '5 pages, design moderne, SEO optimisé.' },
    { title: 'App Frontend', price: '790 €', desc: 'Multi-pages, intégration API, performance max.' },
    { title: 'MVP Fullstack', price: '1 490 €', desc: 'App complète avec base de données.' },
  ];

  return (
    <div className="py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-12">Nos Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <div key={i} className="bg-brand-surface border border-brand-light/10 p-8 rounded-2xl hover:border-brand-cyan/50 transition-colors shadow-xl">
            <h3 className="text-2xl font-bold mb-2">{s.title}</h3>
            <p className="text-brand-cyan font-mono text-xl mb-4">À partir de {s.price}</p>
            <p className="text-brand-light/70">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
