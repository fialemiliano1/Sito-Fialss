import { useEffect, useRef } from 'react';
import { Mail, MessageCircle, Instagram, Youtube, ExternalLink } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { isAvailable } = useAdmin();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    {
      icon: Youtube,
      label: 'YouTube',
      href: 'https://www.youtube.com/@Fialss',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/emiliano.fialdinii/',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 sm:py-32 relative"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            style={{ animationDelay: '0.1s' }}
          >
            <MessageCircle size={16} className="text-cyan-400" />
            <span className="text-sm text-slate-300">Resta in Contatto</span>
          </div>
          <h2
            className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            style={{ animationDelay: '0.2s' }}
          >
            <span className="gradient-text">Contattami</span>
          </h2>
          <p
            className="reveal opacity-0 text-lg text-slate-400 max-w-2xl mx-auto"
            style={{ animationDelay: '0.3s' }}
          >
            Hai un progetto in mente? Scrivimi e creiamo qualcosa di straordinario insieme.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Contact Card */}
          <div
            className="reveal opacity-0 glass rounded-2xl p-8 text-center"
            style={{ animationDelay: '0.4s' }}
          >
            {/* Email */}
            <a
              href="mailto:fialemiliano@gmail.com"
              className="inline-flex items-center gap-4 p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all group mb-8"
            >
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-cyan-500/30 transition-all">
                <Mail className="text-purple-400" size={32} />
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-400 mb-1">Scrivimi a</p>
                <p className="text-white font-medium text-lg">fialemiliano@gmail.com</p>
              </div>
            </a>

            {/* Social Links */}
            <div className="mb-8">
              <p className="text-slate-400 mb-4">Seguimi sui social</p>
              <div className="flex justify-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon size={28} />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full ${
              isAvailable ? 'bg-green-500/20' : 'bg-amber-500/20'
            }`}>
              <div className={`w-3 h-3 rounded-full ${isAvailable ? 'bg-green-400 animate-pulse' : 'bg-amber-400'}`} />
              <span className={isAvailable ? 'text-green-400' : 'text-amber-400'}>
                {isAvailable ? 'Disponibile per nuovi progetti' : 'Attualmente occupato'}
              </span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div
          className="reveal opacity-0 mt-16 text-center"
          style={{ animationDelay: '0.5s' }}
        >
          <a
            href="mailto:fialemiliano@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105"
          >
            <ExternalLink size={20} />
            Inizia un progetto
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
