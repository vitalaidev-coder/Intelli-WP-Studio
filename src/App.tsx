import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-brand-dark text-brand-light selection:bg-brand-cyan/30">
        {/* Background glow effects */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-dark-glow -z-10" />
        
        <Navbar />
        <main className="max-w-7xl mx-auto py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="border-t border-brand-light/10 py-12 text-center text-brand-light/40 mt-20">
          <p>© 2026 IntelliWP Studio. Tous droits réservés.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
