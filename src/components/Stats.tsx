import { useCountUp } from '../hooks/useCountUp';
import { FadeReveal } from './Reveal';

interface StatProps {
  value: number;
  suffix: string;
  label: string;
}

function Stat({ value, suffix, label }: StatProps) {
  const { count, ref } = useCountUp(value);

  return (
    <div ref={ref} className="text-center md:text-left">
      <div className="font-serif text-6xl text-cream sm:text-7xl md:text-8xl lg:text-9xl">
        {count}
        <span className="text-sunset">{suffix}</span>
      </div>
      <div className="mt-4 text-xs uppercase tracking-ultra-wide text-cream/50">
        {label}
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="relative bg-ocean-700 px-6 py-32 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-20 text-center">
          <FadeReveal>
            <div className="mb-6 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-sunset" />
              <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                By the Numbers
              </span>
              <span className="h-px w-12 bg-sunset" />
            </div>
          </FadeReveal>
          <FadeReveal delay={150}>
            <h2 className="font-serif text-3xl text-cream/80 sm:text-4xl md:text-5xl">
              A decade of <span className="italic text-sunset">extraordinary</span> journeys
            </h2>
          </FadeReveal>
        </div>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-4 md:gap-8">
          <Stat value={120} suffix="+" label="Destinations Covered" />
          <Stat value={8500} suffix="+" label="Travelers Guided" />
          <Stat value={98} suffix="%" label="Would Return" />
          <Stat value={47} suffix="" label="Local Experts" />
        </div>
      </div>
    </section>
  );
}
