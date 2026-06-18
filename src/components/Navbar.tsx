import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="flex items-center justify-between py-6 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <Link to="/" className="flex items-center gap-2 group">
        <Cpu className="text-brand-cyan group-hover:rotate-90 transition-transform duration-500" size={32} />
        <span className="text-2xl font-black font-title tracking-tighter">
          IntelliWP <span className="text-brand-cyan">Studio</span>
        </span>
      </Link>
      <div className="hidden md:flex gap-8 font-medium">
        <Link to="/" className="hover:text-brand-cyan transition-colors">Accueil</Link>
        <Link to="/services" className="hover:text-brand-cyan transition-colors">Services</Link>
        <Link to="/contact" className="hover:text-brand-cyan transition-colors">Contact</Link>
      </div>
      <Link to="/contact" className="bg-brand-surface border border-brand-light/20 py-2 px-6 rounded-full hover:border-brand-cyan transition-colors">
        Démarrer un projet
      </Link>
    </nav>
  );
};

export default Navbar;
