import { useEffect, useRef } from 'react';
import { User, Film, Sparkles, Target } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';

const iconMap: Record<string, React.ElementType> = {
  Film,
  Sparkles,
  Target,
};

const About = () => {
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
      id="about"
      ref={sectionRef}
      className="py-24 sm:py-32 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            style={{ animationDelay: '0.1s' }}
          >
            <User size={16} className="text-purple-400" />
            <span className="text-sm text-slate-300">Chi Sono</span>
          </div>
          <h2
            className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            style={{ animationDelay: '0.2s' }}
          >
            {editableContent.about.title}
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Bio */}
          <div
            className="reveal opacity-0 space-y-6"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="glass rounded-2xl p-8">
              {editableContent.about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={`text-lg text-slate-300 leading-relaxed ${idx > 0 ? 'mt-6' : ''}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Quote */}
            <div className="glass rounded-xl p-6 border-l-4 border-purple-500">
              <p className="text-slate-400 italic">
                {editableContent.about.quote}
              </p>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="space-y-6">
            {editableContent.features.map((feature, index) => {
              const IconComponent = iconMap[feature.icon] || Film;
              return (
                <div
                  key={feature.title}
                  className="reveal opacity-0 glass rounded-xl p-6 transition-all duration-300 hover:bg-white/5 group"
                  style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-cyan-500/30 transition-all">
                      <IconComponent className="text-purple-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Experience Badge */}
            <div
              className="reveal opacity-0 glass rounded-xl p-6 text-center"
              style={{ animationDelay: '0.7s' }}
            >
              <div className="text-5xl font-bold gradient-text mb-2">2+</div>
              <div className="text-slate-400">Anni di Esperienza Professionale</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
