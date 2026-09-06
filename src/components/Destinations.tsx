import { useRef, useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ClipReveal, FadeReveal } from './Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { DestinationOverlay } from './DestinationOverlay';
import { destinationDetails, getDestinationDetail } from '../data/destinationDetails';

interface Destination {
  name: string;
  country: string;
  tagline: string;
  image: string;
  index: string;
}

const destinations: Destination[] = [
  {
    name: 'Santorini',
    country: 'Greece',
    tagline: 'Where the sea meets the sky in infinite blue.',
    image:
      'https://images.pexels.com/photos/17034836/pexels-photo-17034836.jpeg?auto=compress&cs=tinysrgb&w=1200',
    index: '01',
  },
  {
    name: 'Kyoto',
    country: 'Japan',
    tagline: 'Ancient temples beneath falling blossoms.',
    image:
      'https://images.pexels.com/photos/16226405/pexels-photo-16226405.jpeg?auto=compress&cs=tinysrgb&w=1200',
    index: '02',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Emerald rice terraces carved into the soul.',
    image:
      'https://images.pexels.com/photos/20993670/pexels-photo-20993670.jpeg?auto=compress&cs=tinysrgb&w=1200',
    index: '03',
  },
  {
    name: 'Iceland',
    country: 'Nordic',
    tagline: 'Fire, ice, and the dance of the northern lights.',
    image:
      'https://images.pexels.com/photos/26586198/pexels-photo-26586198.jpeg?auto=compress&cs=tinysrgb&w=1200',
    index: '04',
  },
];

export function Destinations() {
  const [openDestination, setOpenDestination] = useState<string | null>(null);

  const detail = openDestination ? getDestinationDetail(openDestination) : null;

  const handleAddToJourney = () => {
    if (!openDestination) return;
    window.dispatchEvent(
      new CustomEvent('preselect-destination', { detail: openDestination })
    );
    setOpenDestination(null);
    setTimeout(() => {
      document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <section
      id="destinations"
      className="relative bg-charcoal px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-20 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <FadeReveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-sunset" />
                <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                  Featured Destinations
                </span>
              </div>
            </FadeReveal>
            <FadeReveal delay={150}>
              <h2 className="font-serif text-4xl text-cream sm:text-5xl md:text-6xl lg:text-7xl">
                Places that <span className="italic text-sunset">stay</span> with
                you
              </h2>
            </FadeReveal>
          </div>
          <FadeReveal delay={300}>
            <p className="max-w-sm text-sm leading-relaxed text-cream/50 font-light">
              Four destinations, each chosen not for their fame but for the
              feeling they leave behind. These are the places that change people.
            </p>
          </FadeReveal>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Santorini — large, left, spans 7 cols, tall */}
          <ClipReveal className="md:col-span-7" delay={0} direction="left">
            <DestinationCard
              destination={destinations[0]}
              aspect="aspect-[4/5] md:aspect-[16/12]"
              onExplore={() => setOpenDestination('Santorini')}
            />
          </ClipReveal>

          {/* Kyoto — right, spans 5 cols, medium tall */}
          <ClipReveal className="md:col-span-5" delay={200} direction="right">
            <DestinationCard
              destination={destinations[1]}
              aspect="aspect-[4/5] md:aspect-[16/12]"
              onExplore={() => setOpenDestination('Kyoto')}
            />
          </ClipReveal>

          {/* Bali — left, spans 5 cols */}
          <ClipReveal className="md:col-span-5" delay={100} direction="bottom">
            <DestinationCard
              destination={destinations[2]}
              aspect="aspect-[4/3] md:aspect-[16/10]"
              onExplore={() => setOpenDestination('Bali')}
            />
          </ClipReveal>

          {/* Iceland — right, spans 7 cols */}
          <ClipReveal className="md:col-span-7" delay={250} direction="top">
            <DestinationCard
              destination={destinations[3]}
              aspect="aspect-[4/3] md:aspect-[16/10]"
              onExplore={() => setOpenDestination('Iceland')}
            />
          </ClipReveal>
        </div>
      </div>

      {detail && (
        <DestinationOverlay
          destination={detail}
          onClose={() => setOpenDestination(null)}
          onAddToJourney={handleAddToJourney}
        />
      )}
    </section>
  );
}

function DestinationCard({
  destination,
  aspect,
  onExplore,
}: {
  destination: Destination;
  aspect: string;
  onExplore: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  return (
    <button
      ref={cardRef}
      onClick={onExplore}
      onMouseMove={handleMouseMove}
      className={`group relative block w-full ${aspect} overflow-hidden text-left`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.6s] ease-expo-out group-hover:scale-110"
        style={{ backgroundImage: `url(${destination.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent transition-all duration-700 group-hover:from-charcoal/95 group-hover:via-charcoal/30" />

      {/* Subtle cursor-following spotlight */}
      {!reducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgba(242,140,91,0.15), transparent 70%)',
          }}
        />
      )}

      <div className="absolute left-6 top-6 text-xs uppercase tracking-ultra-wide text-cream/60 transition-colors duration-500 group-hover:text-cream/80">
        {destination.index} / 04
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <div className="overflow-hidden">
          <div className="translate-y-2 transition-transform duration-700 ease-expo-out group-hover:translate-y-0">
            <span className="text-xs uppercase tracking-ultra-wide text-sunset">
              {destination.country}
            </span>
          </div>
        </div>
        <h3 className="mt-2 font-serif text-3xl text-cream transition-transform duration-700 ease-expo-out group-hover:-translate-y-1 md:text-4xl lg:text-5xl">
          {destination.name}
        </h3>
        <p className="mt-3 max-w-xs translate-y-2 text-sm text-cream/60 font-light leading-relaxed opacity-0 transition-all duration-700 ease-expo-out group-hover:translate-y-0 group-hover:opacity-100">
          {destination.tagline}
        </p>
        <div className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-ultra-wide text-cream/80 transition-all duration-500 group-hover:text-sunset">
          Explore
          <ArrowUpRight
            size={16}
            className="transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1"
          />
        </div>
      </div>
    </button>
  );
}
