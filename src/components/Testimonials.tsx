import { FadeReveal } from './Reveal';

const testimonials = [
  {
    quote:
      "It wasn't a trip. It was a transformation. I went to Iceland searching for something I couldn't name, and I came back knowing exactly who I was.",
    author: 'Amara Okonkwo',
    role: 'Architect, Lagos',
    image:
      'https://images.pexels.com/photos/15088458/pexels-photo-15088458.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    quote:
      "Wanderlust understood that we didn't want a checklist — we wanted to feel Kyoto. The private tea ceremony at dawn was a moment I'll carry forever.",
    author: 'James Whitfield',
    role: 'Writer, London',
    image:
      'https://images.pexels.com/photos/18222475/pexels-photo-18222475.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    quote:
      "Every single detail was handled so seamlessly that I forgot I was traveling. I was just... living. Present. Fully alive in Bali.",
    author: 'Mira Saldívar',
    role: 'Designer, Mexico City',
    image:
      'https://images.pexels.com/photos/25856935/pexels-photo-25856935.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-sand/30 px-6 py-32 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-20">
          <FadeReveal>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-sunset" />
              <span className="text-xs uppercase tracking-mega text-teal font-medium">
                Travelers' Voices
              </span>
            </div>
          </FadeReveal>
          <FadeReveal delay={150}>
            <h2 className="font-serif text-4xl text-charcoal sm:text-5xl md:text-6xl lg:text-7xl">
              What they <span className="italic text-sunset">remember</span>
            </h2>
          </FadeReveal>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((t, i) => (
            <FadeReveal key={t.author} delay={i * 250} duration={1.8}>
              <figure
                className={`flex h-full flex-col ${
                  i === 1 ? 'lg:mt-16' : ''
                }`}
              >
                <div className="font-serif text-7xl leading-none text-sunset/30 transition-transform duration-700 hover:text-sunset/40">
                  &ldquo;
                </div>
                <blockquote className="mt-4 flex-1 text-lg leading-[1.7] text-charcoal/80 font-light md:text-xl">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <div className="h-14 w-14 overflow-hidden rounded-full">
                    <img
                      src={t.image}
                      alt={t.author}
                      className="h-full w-full object-cover transition-transform duration-700 ease-expo-out hover:scale-110"
                    />
                  </div>
                  <div>
                    <div className="font-serif text-lg text-charcoal">
                      {t.author}
                    </div>
                    <div className="text-xs uppercase tracking-ultra-wide text-charcoal/40">
                      {t.role}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
