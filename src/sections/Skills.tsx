import { useEffect, useRef } from 'react';
import { Wrench, Zap, Palette, Video } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';

const serviceIconMap: Record<string, React.ElementType> = {
  Video,
  Zap,
  Palette,
  Wrench,
};

interface Software {
  name: string;
  category: string;
  icon: string;
}

const software: Software[] = [
  {
    name: 'Adobe After Effects',
    category: 'Motion Graphics & VFX',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Adobe_After_Effects_CC_icon.svg/1200px-Adobe_After_Effects_CC_icon.svg.png',
  },
  {
    name: 'Adobe Premiere Pro',
    category: 'Video Editing',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Adobe_Premiere_Pro_CC_icon.svg/1200px-Adobe_Premiere_Pro_CC_icon.svg.png',
  },
  {
    name: 'DaVinci Resolve',
    category: 'Color Grading & Editing',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/DaVinci_Resolve_Studio.png',
  },
  {
    name: 'Adobe Photoshop',
    category: 'Image Editing',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Adobe_Photoshop_CC_icon.svg/1200px-Adobe_Photoshop_CC_icon.svg.png',
  },
];

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { editableContent } = useAdmin();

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

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 sm:py-32 relative"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            style={{ animationDelay: '0.1s' }}
          >
            <Wrench size={16} className="text-purple-400" />
            <span className="text-sm text-slate-300">Skills & Strumenti</span>
          </div>
          <h2
            className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            style={{ animationDelay: '0.2s' }}
          >
            {editableContent.skills.title}
          </h2>
          <p
            className="reveal opacity-0 text-lg text-slate-400 max-w-2xl mx-auto"
            style={{ animationDelay: '0.3s' }}
          >
            {editableContent.skills.description}
          </p>
        </div>

        {/* Software Grid */}
        <div
          className="reveal opacity-0 grid grid-cols-2 sm:grid-cols-4 gap-6 mb-16"
          style={{ animationDelay: '0.4s' }}
        >
          {software.map((sw) => (
            <div
              key={sw.name}
              className="software-logo glass rounded-xl p-6 text-center transition-all duration-300 hover:bg-white/5 group"
            >
              {/* Logo */}
              <div className="w-16 h-16 mx-auto mb-4 relative">
                <img
                  src={sw.icon}
                  alt={sw.name}
                  className="w-full h-full object-contain filter drop-shadow-lg"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'w-full h-full rounded-lg flex items-center justify-center text-xl font-bold bg-gradient-to-br from-purple-500/20 to-cyan-500/20 text-purple-400';
                    fallback.textContent = sw.name.split(' ').pop()?.charAt(0) || 'A';
                    (e.target as HTMLImageElement).parentNode?.appendChild(fallback);
                  }}
                />
              </div>

              {/* Info */}
              <h3 className="text-sm sm:text-base font-semibold text-white mb-1">{sw.name}</h3>
              <p className="text-xs text-slate-400">{sw.category}</p>
            </div>
          ))}
        </div>

        {/* Services Section */}
        <div className="mt-20">
          <h3
            className="reveal opacity-0 text-2xl sm:text-3xl font-bold text-center mb-12"
            style={{ animationDelay: '0.5s' }}
          >
            Cosa <span className="gradient-text">Offro</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {editableContent.services.map((service, index) => {
              const ServiceIcon = serviceIconMap[service.icon] || Video;
              return (
                <div
                  key={service.title}
                  className="reveal opacity-0 glass rounded-xl p-6 text-center transition-all duration-300 hover:bg-white/5 group hover:-translate-y-1"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-4 group-hover:from-purple-500/30 group-hover:to-cyan-500/30 transition-all">
                    <ServiceIcon className="text-purple-400" size={28} />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h4>
                  <p className="text-sm text-slate-400">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Skills Tags */}
        <div
          className="reveal opacity-0 mt-16 text-center"
          style={{ animationDelay: '1s' }}
        >
          <p className="text-slate-400 mb-4">Competenze Aggiuntive</p>
          <div className="flex flex-wrap justify-center gap-3">
            {editableContent.skills.additionalSkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full glass text-sm text-slate-300 hover:bg-white/10 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
