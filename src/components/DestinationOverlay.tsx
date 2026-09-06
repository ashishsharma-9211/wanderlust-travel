import { useState, useEffect, useRef } from 'react';
import { X, ArrowRight, Calendar, Clock, Compass } from 'lucide-react';
import type { DestinationDetail } from '../data/destinationDetails';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface DestinationOverlayProps {
  destination: DestinationDetail;
  onClose: () => void;
  onAddToJourney: () => void;
}

export function DestinationOverlay({
  destination,
  onClose,
  onAddToJourney,
}: DestinationOverlayProps) {
  const [mounted, setMounted] = useState(false);
  const [closing, setClosing] = useState(false);
  const [visibleActivities, setVisibleActivities] = useState(0);
  const reducedMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => setMounted(true), 20);
    return () => {
      document.body.style.overflow = '';
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mounted || visibleActivities >= destination.activities.length) return;
    const t = setTimeout(() => setVisibleActivities((v) => v + 1), 250);
    return () => clearTimeout(t);
  }, [mounted, visibleActivities, destination.activities.length]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      document.body.style.overflow = '';
      onClose();
    }, 600);
  };

  const handleAddToJourney = () => {
    setClosing(true);
    setTimeout(() => {
      document.body.style.overflow = '';
      onAddToJourney();
    }, 600);
  };

  const overlayOpacity = closing ? 0 : mounted ? 1 : 0;
  const contentTransform = closing
    ? 'translateY(40px)'
    : mounted
    ? 'translateY(0)'
    : 'translateY(60px)';

  const heroImageTransform = reducedMotion
    ? 'scale(1)'
    : closing
    ? 'scale(1)'
    : mounted
    ? 'scale(1)'
    : 'scale(1.12)';

  return (
    <div
      className="fixed inset-0 z-[80]"
      style={{
        opacity: overlayOpacity,
        transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm" onClick={handleClose} />

      {/* Scrollable content */}
      <div
        ref={scrollRef}
        className="absolute inset-0 overflow-y-auto"
        style={{
          transform: contentTransform,
          transition: 'transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div className="min-h-full bg-charcoal">
          {/* Cinematic hero image */}
          <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden md:h-[70vh]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${destination.heroImage})`,
                transform: `scale(${heroImageTransform})`,
                transition: 'transform 1.8s cubic-bezier(0.16,1,0.3,1)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/30 to-charcoal" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/50 via-transparent to-transparent" />

            {/* Close button */}
            <button
              onClick={handleClose}
              className="group absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-charcoal/40 text-cream backdrop-blur-sm transition-all duration-300 hover:border-sunset hover:bg-sunset hover:scale-110 active:scale-95 md:right-8 md:top-8 md:h-12 md:w-12"
              aria-label="Close destination"
            >
              <X
                size={20}
                className="transition-transform duration-300 group-hover:rotate-90"
              />
            </button>

            {/* Hero content */}
            <div className="absolute bottom-0 left-0 right-0 px-6 pb-12 md:px-12 md:pb-16">
              <div className="mx-auto max-w-[1400px]">
                <div
                  className="mb-4 flex items-center gap-4"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transition: 'opacity 0.8s ease 0.3s',
                  }}
                >
                  <span className="h-px w-12 bg-sunset" />
                  <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                    {destination.country}
                  </span>
                </div>

                <h1 className="font-serif text-5xl leading-[0.95] text-cream sm:text-7xl md:text-8xl lg:text-[8rem]">
                  <span className="block overflow-hidden">
                    <span
                      className="block"
                      style={{
                        transform: mounted ? 'translateY(0)' : 'translateY(110%)',
                        transition: 'transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.4s',
                      }}
                    >
                      {destination.name}
                    </span>
                  </span>
                </h1>

                <p
                  className="mt-6 max-w-xl font-serif text-lg italic text-cream/60 md:text-xl"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.8s ease 0.7s, transform 0.8s ease 0.7s',
                  }}
                >
                  {destination.cinematicTagline}
                </p>
              </div>
            </div>
          </div>

          {/* Body content */}
          <div className="px-6 py-16 md:px-12 md:py-24">
            <div className="mx-auto max-w-[1400px]">
              {/* Overview + quick facts */}
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
                <div className="lg:col-span-7">
                  <div
                    className="mb-6 flex items-center gap-4"
                    style={{
                      opacity: mounted ? 1 : 0,
                      transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                      transition: 'opacity 0.6s ease 0.9s, transform 0.6s ease 0.9s',
                    }}
                  >
                    <span className="h-px w-12 bg-sunset" />
                    <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                      Overview
                    </span>
                  </div>
                  <p
                    className="text-base leading-[1.9] text-cream/60 font-light md:text-lg"
                    style={{
                      opacity: mounted ? 1 : 0,
                      transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                      transition: 'opacity 0.6s ease 1s, transform 0.6s ease 1s',
                    }}
                  >
                    {destination.overview}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div
                    className="space-y-px bg-cream/10"
                    style={{
                      opacity: mounted ? 1 : 0,
                      transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                      transition: 'opacity 0.6s ease 1.1s, transform 0.6s ease 1.1s',
                    }}
                  >
                    {[
                      { icon: Calendar, label: 'Best Time to Visit', value: destination.bestTime },
                      { icon: Clock, label: 'Recommended Duration', value: destination.recommendedDuration },
                      { icon: Compass, label: 'Popular Travel Style', value: destination.popularStyle },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-4 bg-charcoal px-6 py-5">
                        <item.icon size={18} className="text-sunset shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs uppercase tracking-ultra-wide text-cream/40">
                            {item.label}
                          </div>
                          <div className="mt-1 text-sm text-cream/80">
                            {item.value}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Must-experience activities */}
              <div className="mt-20 md:mt-28">
                <div
                  className="mb-10 flex items-center gap-4"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                    transition: 'opacity 0.6s ease 1.2s, transform 0.6s ease 1.2s',
                  }}
                >
                  <span className="h-px w-12 bg-sunset" />
                  <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                    Must-Experience
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-px bg-cream/10 sm:grid-cols-2">
                  {destination.activities.map((activity, i) => (
                    <div
                      key={activity.title}
                      className="group bg-charcoal p-8 transition-colors duration-500 hover:bg-ocean-700/40 md:p-10"
                      style={{
                        opacity: i < visibleActivities ? 1 : 0,
                        transform: i < visibleActivities ? 'translateY(0)' : 'translateY(24px)',
                        transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)',
                      }}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-2xl text-sunset/40">
                          0{i + 1}
                        </span>
                        <h3 className="font-serif text-xl text-cream md:text-2xl">
                          {activity.title}
                        </h3>
                      </div>
                      <p className="mt-4 pl-11 text-sm leading-relaxed text-cream/50 font-light">
                        {activity.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Travel mood */}
              <div className="mt-20 md:mt-28">
                <div
                  className="mb-8 flex items-center gap-4"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                    transition: 'opacity 0.6s ease 1.4s, transform 0.6s ease 1.4s',
                  }}
                >
                  <span className="h-px w-12 bg-sunset" />
                  <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                    Travel Mood
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 md:gap-6">
                  {destination.moods.map((mood, i) => (
                    <span
                      key={mood}
                      className="font-serif text-2xl text-cream/70 md:text-4xl"
                      style={{
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'translateY(0)' : 'translateY(12px)',
                        transition: `opacity 0.5s ease ${1.5 + i * 0.15}s, transform 0.5s ease ${1.5 + i * 0.15}s`,
                      }}
                    >
                      {mood}
                      {i < destination.moods.length - 1 && (
                        <span className="ml-3 md:ml-6 text-sunset/40">•</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Add to my journey CTA */}
              <div
                className="mt-20 md:mt-28"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                  transition: 'opacity 0.6s ease 1.7s, transform 0.6s ease 1.7s',
                }}
              >
                <div className="flex flex-col items-start gap-6 border-t border-cream/10 pt-12 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-serif text-2xl text-cream md:text-3xl">
                      Ready to go?
                    </p>
                    <p className="mt-2 text-sm text-cream/40 font-light">
                      Add {destination.name} to your journey and we'll craft the rest.
                    </p>
                  </div>
                  <button
                    onClick={handleAddToJourney}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-sunset px-8 py-4 text-xs uppercase tracking-ultra-wide text-cream transition-all duration-500 hover:bg-sunset-light hover:shadow-2xl hover:shadow-sunset/30 hover:scale-[1.03] active:scale-95"
                  >
                    Add to My Journey
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-500 group-hover:translate-x-1.5"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
