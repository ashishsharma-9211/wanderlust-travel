import { FadeReveal, CurtainReveal } from './Reveal';

export function Intro() {
  return (
    <section
      id="intro"
      className="relative bg-cream px-6 py-32 md:px-12 md:py-48"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-4">
            <FadeReveal>
              <div className="sticky top-32">
                <span className="text-xs uppercase tracking-mega text-teal font-medium">
                  The Philosophy
                </span>
                <div className="mt-6 h-px w-16 bg-sunset" />
              </div>
            </FadeReveal>
          </div>

          <div className="lg:col-span-8">
            <CurtainReveal>
              <h2 className="font-serif text-4xl leading-[1.15] text-charcoal sm:text-5xl md:text-6xl lg:text-[4.5rem]">
                We don't just take you places.
              </h2>
            </CurtainReveal>
            <CurtainReveal delay={200}>
              <h2 className="font-serif text-4xl leading-[1.15] text-charcoal sm:text-5xl md:text-6xl lg:text-[4.5rem] italic">
                We take you <span className="text-sunset">somewhere</span> you've
              </h2>
            </CurtainReveal>
            <CurtainReveal delay={400}>
              <h2 className="font-serif text-4xl leading-[1.15] text-charcoal sm:text-5xl md:text-6xl lg:text-[4.5rem]">
                never been before.
              </h2>
            </CurtainReveal>

            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
              <FadeReveal delay={300}>
                <p className="text-base leading-[1.8] text-charcoal/70 font-light">
                  Travel is not about the destination stamped in your passport.
                  It's about the moment you stand at the edge of a cliff in
                  Iceland and feel the wind carry something away from you — a
                  fear, a doubt, an old version of yourself.
                </p>
              </FadeReveal>
              <FadeReveal delay={450}>
                <p className="text-base leading-[1.8] text-charcoal/70 font-light">
                  Every journey we craft is built around that moment. Not
                  itineraries. Not checklists. But the quiet, extraordinary
                  experiences that make you see the world — and yourself —
                  differently.
                </p>
              </FadeReveal>
            </div>

            <FadeReveal delay={600}>
              <div className="mt-16 flex items-center gap-6">
                <span className="font-serif text-6xl text-sunset md:text-8xl">
                  01
                </span>
                <div className="h-px flex-1 bg-charcoal/10" />
                <span className="text-xs uppercase tracking-ultra-wide text-charcoal/40">
                  Wanderlust Manifesto
                </span>
              </div>
            </FadeReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
