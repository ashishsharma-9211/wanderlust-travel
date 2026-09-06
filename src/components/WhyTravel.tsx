import { Compass, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { FadeReveal } from './Reveal';

const features = [
  {
    icon: Compass,
    title: 'Tailored Itineraries',
    description:
      'No two journeys are alike. Every trip is crafted around your dreams, pace, and curiosity — not a template.',
  },
  {
    icon: Heart,
    title: 'Local Connections',
    description:
      "We open doors that maps can't. Family-run guesthouses, hidden trails, and guides who call these places home.",
  },
  {
    icon: Sparkles,
    title: 'Unforgettable Moments',
    description:
      "Sunrise hot-air balloon rides. Private dinners on clifftops. The experiences you'll retell for decades.",
  },
  {
    icon: ShieldCheck,
    title: 'Seamless Support',
    description:
      'From the first spark of inspiration to the journey home, we handle every detail so you can simply be present.',
  },
];

export function WhyTravel() {
  return (
    <section className="relative bg-cream px-6 py-32 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-5">
            <FadeReveal>
              <div className="sticky top-32">
                <div className="mb-6 flex items-center gap-4">
                  <span className="h-px w-12 bg-sunset" />
                  <span className="text-xs uppercase tracking-mega text-teal font-medium">
                    Why Travel With Us
                  </span>
                </div>
                <h2 className="font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl md:text-6xl">
                  Travel that feels
                  <br />
                  <span className="italic text-sunset">personally</span> yours
                </h2>
                <p className="mt-8 max-w-md text-base leading-[1.8] text-charcoal/60 font-light">
                  We're not a booking engine. We're a team of obsessive travelers,
                  local experts, and storytellers who believe a great trip is
                  measured in moments, not miles.
                </p>
                <div className="mt-10 flex items-center gap-4">
                  <div className="h-px w-12 bg-charcoal/20" />
                  <span className="text-xs uppercase tracking-ultra-wide text-charcoal/40">
                    Est. 2015
                  </span>
                </div>
              </div>
            </FadeReveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px bg-charcoal/10 sm:grid-cols-2">
              {features.map((feature, i) => (
                <FadeReveal key={feature.title} delay={i * 120}>
                  <div className="group h-full bg-cream p-8 transition-all duration-500 hover:bg-sand/40 hover:-translate-y-1 md:p-10">
                    <feature.icon
                      size={32}
                      className="text-sunset transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-110"
                    />
                    <h3 className="mt-6 font-serif text-2xl text-charcoal">
                      {feature.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal/60 font-light">
                      {feature.description}
                    </p>
                  </div>
                </FadeReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
