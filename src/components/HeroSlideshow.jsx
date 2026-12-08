import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Pause,
  Play,
} from 'lucide-react';
import { heroSlides } from '../data/companyData';

const SLIDE_INTERVAL_MS = 4500;

export default function HeroSlideshow({ onNavigate }) {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const totalSlides = heroSlides.length;
  const isPaused = isHovered || isManuallyPaused;

  const goToSlide = useCallback(
    (index) => {
      setCurrent(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Automatic slideshow every 4.5s, paused on desktop hover or manual pause
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  // Touch / swipe gestures for mobile devices
  const handleTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Keyboard navigation when hero section is focused
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  };

  const handleCtaClick = (target) => {
    const id = target.replace('#', '');
    onNavigate(id);
  };

  const activeSlide = heroSlides[current];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Company Showcase Slideshow"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setIsHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setIsHovered(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full min-h-[600px] sm:min-h-[650px] lg:min-h-[720px] lg:h-[90vh] lg:max-h-[880px] overflow-hidden bg-slate-950 select-none focus:outline-none"
    >
      {/* Background Slides with smooth crossfade and subtle zoom */}
      {heroSlides.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10'
              }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`w-full h-full object-cover object-center ${isActive ? 'animate-ken-burns' : ''
                }`}
            />
            {/* Multi-stop dark overlay for strong text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
          </div>
        );
      })}

      {/* Slide Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center pt-20 pb-24">
        <div key={activeSlide.id} className="max-w-3xl animate-hero-text">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold uppercase tracking-widest text-amber-300 mb-5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{activeSlide.eyebrow}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
            {activeSlide.headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed max-w-2xl">
            {activeSlide.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => handleCtaClick(activeSlide.primaryCta.target)}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-orange-600 text-white font-semibold text-base hover:bg-orange-500 shadow-xl shadow-orange-600/30 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>{activeSlide.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleCtaClick(activeSlide.secondaryCta.target)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 backdrop-blur-md text-white font-semibold text-base border border-white/25 hover:bg-white/20 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>{activeSlide.secondaryCta.label}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Previous / Next Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full bg-slate-950/50 hover:bg-orange-600 text-white border border-white/20 backdrop-blur-md transition-all cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full bg-slate-950/50 hover:bg-orange-600 text-white border border-white/20 backdrop-blur-md transition-all cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Bottom Controls: Dots, Counter, Pause/Play & Mobile Arrows */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Slides">
            {heroSlides.map((slide, index) => {
              const isActive = index === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${index + 1}: ${slide.eyebrow}`}
                  onClick={() => goToSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${isActive
                    ? 'w-9 bg-amber-400 shadow-sm shadow-amber-400/50'
                    : 'w-2.5 bg-white/45 hover:bg-white/80'
                    }`}
                />
              );
            })}
          </div>

          {/* Right Status & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile compact prev/next */}
            <div className="flex sm:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="p-2 rounded-full bg-white/10 text-white border border-white/20"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="p-2 rounded-full bg-white/10 text-white border border-white/20"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsManuallyPaused((p) => !p)}
              aria-label={isManuallyPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/55 border border-white/20 text-xs font-medium text-slate-200 hover:bg-white/15 backdrop-blur-md transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">
                    {isHovered && !isManuallyPaused ? 'Paused on hover' : 'Paused'}
                  </span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-slate-300" />
                  <span className="hidden sm:inline">Auto</span>
                </>
              )}
            </button>

            <span className="text-xs sm:text-sm font-mono font-semibold text-white/90 bg-slate-950/55 px-3 py-1.5 rounded-full border border-white/15 backdrop-blur-md">
              {String(current + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
