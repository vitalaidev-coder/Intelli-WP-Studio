import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-brand-gradient bg-clip-text text-transparent">
        Conception Web Propulsée par l'IA
      </h1>
      <p className="text-lg md:text-xl text-brand-light/80 max-w-2xl mb-8">
        Sites WordPress, apps frontend et projets fullstack réalisés avec Google Studio AI et Claude AI. Livraison rapide et qualité boostée par l'IA.
      </p>
      <div className="flex gap-4">
        <button className="bg-brand-cyan hover:bg-brand-cyan/90 text-brand-dark font-bold py-3 px-8 rounded-full transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)]">
          Nos Forfaits
        </button>
        <button className="bg-transparent border border-brand-purple text-brand-purple hover:bg-brand-purple/10 font-bold py-3 px-8 rounded-full transition-all">
          En savoir plus
        </button>
      </div>
    </div>
  );
};

export default Home;
