import { ArrowRight } from 'lucide-react';
import { FadeReveal, CurtainReveal } from './Reveal';

const CTA_IMAGE =
  'https://images.pexels.com/photos/9487026/pexels-photo-9487026.jpeg?auto=compress&cs=tinysrgb&w=2400';

export function FinalCTA() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ocean-500">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${CTA_IMAGE})`,
          backgroundPosition: 'center 40%',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-500/80 via-ocean-500/50 to-ocean-700/90" />

      <div className="relative z-10 px-6 text-center md:px-12">
        <FadeReveal>
          <span className="text-xs uppercase tracking-mega text-sunset font-medium">
            Your journey begins here
          </span>
        </FadeReveal>

        <div className="mt-8">
          <CurtainReveal>
            <h2 className="font-serif text-5xl leading-[0.95] text-cream sm:text-7xl md:text-8xl lg:text-[10rem]">
              THE WORLD
            </h2>
          </CurtainReveal>
          <CurtainReveal delay={200}>
            <h2 className="font-serif text-5xl leading-[0.95] text-cream italic sm:text-7xl md:text-8xl lg:text-[10rem]">
              IS <span className="text-sunset">WAITING.</span>
            </h2>
          </CurtainReveal>
        </div>

        <FadeReveal delay={500}>
          <p className="mx-auto mt-10 max-w-md text-lg text-cream/60 font-light">
            Stop dreaming about someday.
          </p>
        </FadeReveal>

        <FadeReveal delay={650}>
          <a
            href="#planner"
            className="group mt-12 inline-flex items-center justify-center gap-3 rounded-full bg-sunset px-10 py-5 text-xs uppercase tracking-ultra-wide text-cream transition-all duration-500 hover:bg-sunset-light hover:shadow-2xl hover:shadow-sunset/30 hover:scale-[1.03] active:scale-95"
          >
            Start Your Journey
            <ArrowRight
              size={18}
              className="transition-transform duration-500 group-hover:translate-x-1.5"
            />
          </a>
        </FadeReveal>
      </div>
    </section>
  );
}
