import { useState } from 'react';
import { FadeReveal } from './Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Experience {
  title: string;
  label: string;
  description: string;
  image: string;
  color: string;
}

const experiences: Experience[] = [
  {
    title: 'Adventure',
    label: 'For the bold',
    description:
      'Summit volcanic peaks at dawn, trek through untouched rainforests, and kayak between glaciers. For those who travel to feel alive.',
    image:
      'https://images.pexels.com/photos/2162052/pexels-photo-2162052.jpeg?auto=compress&cs=tinysrgb&w=1600',
    color: 'from-sunset/80 to-charcoal/40',
  },
  {
    title: 'Ocean',
    label: 'For the dreamers',
    description:
      'Dive into coral gardens teeming with life, sail across impossibly blue waters, and sleep where the waves sing you to rest.',
    image:
      'https://images.pexels.com/photos/17681765/pexels-photo-17681765.jpeg?auto=compress&cs=tinysrgb&w=1600',
    color: 'from-teal/80 to-ocean-500/40',
  },
  {
    title: 'City',
    label: 'For the curious',
    description:
      "Lose yourself in neon-lit streets, underground jazz bars, and centuries-old markets where every corner tells a story.",
    image:
      'https://images.pexels.com/photos/18441167/pexels-photo-18441167.jpeg?auto=compress&cs=tinysrgb&w=1600',
    color: 'from-ocean-300/80 to-charcoal/40',
  },
  {
    title: 'Nature',
    label: 'For the wanderers',
    description:
      'Walk through misty forests where sunlight breaks through the canopy, and find silence so deep it becomes its own kind of music.',
    image:
      'https://images.pexels.com/photos/29347337/pexels-photo-29347337.jpeg?auto=compress&cs=tinysrgb&w=1600',
    color: 'from-teal-dark/80 to-ocean-700/40',
  },
];

export function Experiences() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experiences"
      className="relative h-screen min-h-[700px] overflow-hidden bg-charcoal"
    >
      {/* Background images with crossfade */}
      {experiences.map((exp, i) => (
        <div
          key={exp.title}
          className="absolute inset-0 transition-all duration-[1.2s] ease-expo-out"
          style={{
            opacity: i === active ? 1 : 0,
            transform: i === active && !reducedMotion ? 'scale(1)' : 'scale(1.06)',
          }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${exp.image})` }}
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t ${exp.color}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-transparent to-charcoal/50" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center px-6 md:px-12">
        <div className="mb-12">
          <FadeReveal>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-sunset" />
              <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                Travel Experiences
              </span>
            </div>
          </FadeReveal>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Active experience content */}
          <div className="lg:col-span-7">
            <div key={active}>
              <span
                className="text-sm uppercase tracking-ultra-wide text-cream/60"
                style={{ animation: 'expFade 0.6s ease forwards' }}
              >
                {experiences[active].label}
              </span>
              <h2
                className="mt-4 font-serif text-6xl text-cream md:text-8xl lg:text-[9rem]"
                style={{ animation: 'expFade 0.8s ease 0.1s forwards', opacity: 0 }}
              >
                {experiences[active].title}
              </h2>
              <p
                className="mt-8 max-w-lg text-lg text-cream/70 font-light leading-relaxed"
                style={{ animation: 'expFade 0.8s ease 0.3s forwards', opacity: 0 }}
              >
                {experiences[active].description}
              </p>
            </div>
          </div>

          {/* Experience selector */}
          <div className="flex flex-col justify-center gap-2 lg:col-span-5">
            {experiences.map((exp, i) => (
              <button
                key={exp.title}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group relative flex items-center justify-between border-b border-cream/10 py-5 text-left transition-all duration-500"
              >
                <div className="flex items-center gap-6">
                  <span
                    className={`text-xs font-medium transition-colors duration-500 ${
                      i === active ? 'text-sunset' : 'text-cream/30'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={`font-serif text-2xl transition-all duration-500 md:text-3xl ${
                      i === active
                        ? 'text-cream translate-x-2'
                        : 'text-cream/40'
                    }`}
                  >
                    {exp.title}
                  </span>
                </div>
                <div
                  className={`h-px transition-all duration-500 ease-expo-out ${
                    i === active ? 'w-12 bg-sunset' : 'w-0 bg-sunset'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes expFade {
          from { opacity: 0; transform: translateY(20px) }
          to { opacity: 1; transform: translateY(0) }
        }
      `}</style>
    </section>
  );
}
