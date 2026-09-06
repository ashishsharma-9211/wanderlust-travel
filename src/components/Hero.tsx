import { useEffect, useState } from 'react';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HERO_IMAGE =
  'https://images.pexels.com/photos/16166873/pexels-photo-16166873.jpeg?auto=compress&cs=tinysrgb&w=2400';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  const parallaxOffset = reducedMotion ? 0 : scrollY * 0.35;
  const zoomScale = reducedMotion ? 1 : 1.08 + Math.min(scrollY * 0.0006, 0.12);
  const contentOpacity = reducedMotion ? 1 : Math.max(0, 1 - scrollY / 500);

  const show = () =>
    loaded
      ? { opacity: 1, transform: 'translateY(0)' }
      : { opacity: 0, transform: 'translateY(30px)' };

  const transition = (dur: string, delay: string) =>
    `opacity ${dur} cubic-bezier(0.16,1,0.3,1) ${delay}, transform ${dur} cubic-bezier(0.16,1,0.3,1) ${delay}`;

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-ocean-500"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${HERO_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translate3d(0, ${parallaxOffset}px, 0) scale(${zoomScale})`,
          willChange: 'transform',
        }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-ocean-500/60 via-ocean-500/40 to-ocean-500/90 transition-opacity duration-1000"
        style={{ opacity: loaded ? 1 : 0 }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ocean-700/70 via-transparent to-transparent transition-opacity duration-1000"
        style={{ opacity: loaded ? 1 : 0 }}
      />

      <div
        className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-24 md:px-12"
        style={{
          opacity: contentOpacity,
          transition: 'opacity 0.4s ease-out',
        }}
      >
        <div className="max-w-3xl">
          {/* BEYOND THE MAP label */}
          <div
            className="mb-8 flex items-center gap-4"
            style={{
              ...show(),
              transition: transition('1s', '0.2s'),
            }}
          >
            <span
              className="h-px bg-sunset"
              style={{
                width: loaded ? '3rem' : 0,
                transition: 'width 1s cubic-bezier(0.16,1,0.3,1) 0.4s',
              }}
            />
            <span className="text-xs uppercase tracking-mega text-sunset font-medium">
              Beyond the Map
            </span>
          </div>

          {/* Headline with curtain reveal per line */}
          <h1 className="font-serif text-[3.5rem] leading-[0.95] text-cream sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            <span className="block overflow-hidden">
              <span
                className="block"
                style={{
                  transform: loaded ? 'translateY(0)' : 'translateY(110%)',
                  transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1) 0.5s',
                }}
              >
                EXPLORE
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block italic text-sunset"
                style={{
                  transform: loaded ? 'translateY(0)' : 'translateY(110%)',
                  transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1) 0.7s',
                }}
              >
                WITHOUT
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block"
                style={{
                  transform: loaded ? 'translateY(0)' : 'translateY(110%)',
                  transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1) 0.9s',
                }}
              >
                LIMITS.
              </span>
            </span>
          </h1>

          {/* Subtitle fades upward after headline */}
          <p
            className="mt-8 max-w-xl text-lg text-cream/70 font-light leading-relaxed"
            style={{
              ...show(),
              transition: transition('1s', '1.2s'),
            }}
          >
            Discover places that change the way you see the world.
          </p>

          {/* CTA buttons appear last */}
          <div
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{
              ...show(),
              transition: transition('1s', '1.4s'),
            }}
          >
            <a
              href="#destinations"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-sunset px-8 py-4 text-xs uppercase tracking-ultra-wide text-cream transition-all duration-500 hover:bg-sunset-light hover:shadow-2xl hover:shadow-sunset/30 hover:scale-[1.03] active:scale-95"
            >
              Start Exploring
              <ArrowRight
                size={16}
                className="transition-transform duration-500 group-hover:translate-x-1.5"
              />
            </a>
            <a
              href="#intro"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-cream/30 px-8 py-4 text-xs uppercase tracking-ultra-wide text-cream transition-all duration-500 hover:border-cream hover:bg-cream/10 hover:scale-[1.03] active:scale-95"
            >
              <Play size={14} className="text-sunset transition-transform duration-500 group-hover:scale-110" />
              Watch the Journey
              <ArrowRight
                size={16}
                className="transition-transform duration-500 group-hover:translate-x-1.5"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1s ease 1.8s',
        }}
      >
        <span className="text-[10px] uppercase tracking-ultra-wide text-cream/50">
          Scroll
        </span>
        <div className="relative h-12 w-px bg-cream/20 overflow-hidden">
          {!reducedMotion && (
            <div className="absolute inset-x-0 top-0 h-4 w-px bg-sunset animate-scrollIndicator" />
          )}
        </div>
        <ChevronDown size={16} className="text-cream/40" />
      </div>
    </section>
  );
}
