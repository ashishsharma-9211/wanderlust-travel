import { useParallax } from '../hooks/useParallax';
import { FadeReveal } from './Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PARALLAX_IMAGE =
  'https://images.pexels.com/photos/39015157/pexels-photo-39015157.jpeg?auto=compress&cs=tinysrgb&w=2400';

export function ParallaxJourney() {
  const bgRef = useParallax(0.25);
  const textRef = useParallax(-0.12);
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative h-[120vh] overflow-hidden bg-ocean-500">
      <div
        ref={bgRef}
        className="absolute inset-0 -top-[10%] h-[120%]"
        style={{
          backgroundImage: `url(${PARALLAX_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-700/60 via-ocean-500/40 to-ocean-700/80" />

      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div
          ref={textRef}
          className="text-center"
          style={{ willChange: reducedMotion ? 'auto' : 'transform' }}
        >
          <FadeReveal>
            <span className="text-xs uppercase tracking-mega text-sunset font-medium">
              The Journey
            </span>
          </FadeReveal>
          <FadeReveal delay={200}>
            <h2 className="mt-8 font-serif text-5xl leading-[1.05] text-cream sm:text-7xl md:text-8xl lg:text-[9rem]">
              Every road leads
            </h2>
          </FadeReveal>
          <FadeReveal delay={400}>
            <h2 className="font-serif text-5xl leading-[1.05] text-cream italic sm:text-7xl md:text-8xl lg:text-[9rem]">
              somewhere <span className="text-sunset">unexpected</span>
            </h2>
          </FadeReveal>
          <FadeReveal delay={600}>
            <p className="mx-auto mt-10 max-w-md text-base text-cream/60 font-light leading-relaxed">
              The best moments are never in the brochure. They're found on a
              detour, at a roadside café, in a conversation with a stranger who
              becomes a friend.
            </p>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
