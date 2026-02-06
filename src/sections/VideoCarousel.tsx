import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Clapperboard } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';

const VideoCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const { carouselVideos } = useAdmin();

  const videos = carouselVideos.length > 0 ? carouselVideos : [];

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

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, videos.length]);

  const nextSlide = useCallback(() => {
    if (isTransitioning || videos.length === 0) return;
    setIsTransitioning(true);
    setIsPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % videos.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, videos.length]);

  const prevSlide = useCallback(() => {
    if (isTransitioning || videos.length === 0) return;
    setIsTransitioning(true);
    setIsPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, videos.length]);

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setIsPlaying(false);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  // Touch/swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  if (videos.length === 0) {
    return (
      <section id="portfolio" ref={sectionRef} className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Portfolio</h2>
          <p className="text-slate-400">Nessun video disponibile al momento</p>
        </div>
      </section>
    );
  }

  const currentVideo = videos[currentIndex];

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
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
            <Clapperboard size={16} className="text-cyan-400" />
            <span className="text-sm text-slate-300">Portfolio</span>
          </div>
          <h2
            className="reveal opacity-0 text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            style={{ animationDelay: '0.2s' }}
          >
            Progetti <span className="gradient-text">In Evidenza</span>
          </h2>
          <p
            className="reveal opacity-0 text-lg text-slate-400 max-w-2xl mx-auto"
            style={{ animationDelay: '0.3s' }}
          >
            Una selezione dei miei migliori lavori di video editing. Ogni progetto mostra
            tecniche e stili diversi, dai montaggi ad alta energia allo storytelling cinematografico.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="reveal opacity-0 relative"
          style={{ animationDelay: '0.4s' }}
        >
          {/* Main Video Display */}
          <div className="relative max-w-4xl mx-auto">
            {/* Navigation Buttons - positioned relative to video container */}
            <button
              onClick={prevSlide}
              disabled={isTransitioning}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-16 z-20 w-12 h-12 rounded-full glass flex items-center justify-center text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 disabled:opacity-50"
              aria-label="Video precedente"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              disabled={isTransitioning}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-16 z-20 w-12 h-12 rounded-full glass flex items-center justify-center text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 disabled:opacity-50"
              aria-label="Video successivo"
            >
              <ChevronRight size={24} />
            </button>

            <div className="glass rounded-2xl overflow-hidden shadow-2xl">
              {/* Video Container */}
              <div className="relative aspect-video bg-black">
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${currentVideo.youtubeId}?autoplay=1&rel=0&enablejsapi=1&origin=${window.location.origin}`}
                    title={currentVideo.title}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ willChange: 'transform' }}
                  />
                ) : (
                  <>
                    {/* Thumbnail */}
                    <img
                      src={`https://img.youtube.com/vi/${currentVideo.youtubeId}/maxresdefault.jpg`}
                      alt={currentVideo.title}
                      className="w-full h-full object-cover transition-transform duration-500"
                      loading="eager"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${currentVideo.youtubeId}/hqdefault.jpg`;
                      }}
                    />
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300">
                      <button
                        onClick={() => setIsPlaying(true)}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50"
                        aria-label="Riproduci video"
                      >
                        <Play size={32} className="text-white ml-1" fill="white" />
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Video Info */}
              <div className="p-4 sm:p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {currentVideo.tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`video-tag ${
                        tag.type === 'best'
                          ? 'tag-best'
                          : tag.type === 'top'
                          ? 'tag-top'
                          : 'tag-game'
                      }`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-1">
                  {currentVideo.title}
                </h3>
                <p className="text-sm text-slate-400">{currentVideo.description}</p>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-gradient-to-r from-purple-500 to-cyan-500'
                    : 'w-2 bg-slate-600 hover:bg-slate-500'
                }`}
                aria-label={`Vai al video ${index + 1}`}
              />
            ))}
          </div>

          {/* Video Counter */}
          <div className="text-center mt-4">
            <span className="text-slate-500 text-sm">
              {currentIndex + 1} / {videos.length}
            </span>
          </div>
        </div>

        {/* Keyboard hint */}
        <p className="text-center text-slate-500 text-sm mt-6">
          Usa le frecce ← → per navigare
        </p>
      </div>
    </section>
  );
};

export default VideoCarousel;
