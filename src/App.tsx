import { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './sections/Hero';
import About from './sections/About';
import VideoCarousel from './sections/VideoCarousel';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import Navigation from './sections/Navigation';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';

declare global {
  interface Window {
    particlesJS: {
      load: (tagId: string, path: string, callback?: () => void) => void;
    };
  }
}

function HomePage() {
  const particlesLoaded = useRef(false);

  useEffect(() => {
    if (particlesLoaded.current) return;
    
    const script = document.createElement('script');
    script.src = '/particles.min.js';
    script.async = true;
    script.onload = () => {
      if (!particlesLoaded.current && window.particlesJS) {
        particlesLoaded.current = true;
        window.particlesJS.load('particles-js', '/particles-config.json', () => {
          console.log('Particles.js loaded');
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Particles Background */}
      <div id="particles-js" className="fixed inset-0 z-0" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <VideoCarousel />
        <Skills />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-slate-500 text-sm border-t border-white/5">
        <p>© 2025 Fials. Tutti i diritti riservati. Creato con passione per il video editing.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
