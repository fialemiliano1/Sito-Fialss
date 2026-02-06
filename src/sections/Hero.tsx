import { useEffect, useRef } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { isAvailable, editableContent } = useAdmin();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToPortfolio = () => {
    const element = document.querySelector('#portfolio');
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f] z-0" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <div
          className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          style={{ animationDelay: '0.1s' }}
        >
          <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-green-400 animate-pulse' : 'bg-amber-400'}`} />
          <span className="text-sm text-slate-300">
            {isAvailable ? 'Disponibile per progetti' : 'Attualmente occupato'}
          </span>
        </div>

        {/* Main Title */}
        <h1
          className="reveal opacity-0 text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tighter"
          style={{ animationDelay: '0.2s' }}
        >
          <span className="animated-fials">FIALS</span>
        </h1>

        {/* Subtitle */}
        <p
          className="reveal opacity-0 text-xl sm:text-2xl md:text-3xl text-slate-300 mb-4 font-light"
          style={{ animationDelay: '0.3s' }}
        >
          {editableContent.hero.subtitle}
        </p>

        {/* Description */}
        <p
          className="reveal opacity-0 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-10"
          style={{ animationDelay: '0.4s' }}
        >
          {editableContent.hero.description}
        </p>

        {/* CTA Buttons */}
        <div
          className="reveal opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: '0.5s' }}
        >
          <button
            onClick={scrollToPortfolio}
            className="btn-glow group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105"
          >
            <Play size={20} className="group-hover:scale-110 transition-transform" />
            Guarda i miei lavori
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) {
                const navHeight = 80;
                const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({
                  top: elementPosition - navHeight,
                  behavior: 'smooth'
                });
              }
            }}
            className="px-8 py-4 glass rounded-full font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:scale-105"
          >
            Contattami
          </a>
        </div>

        {/* Stats */}
        <div
          className="reveal opacity-0 mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          style={{ animationDelay: '0.6s' }}
        >
          {editableContent.hero.stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold animated-fials">{stat.value}{stat.suffix}</div>
              <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-slate-500" size={24} />
      </div>
    </section>
  );
};

export default Hero;
