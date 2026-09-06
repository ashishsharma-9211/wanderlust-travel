import { ArrowUpRight } from 'lucide-react';
import { SlideReveal, FadeReveal } from './Reveal';

const stories = [
  {
    title: 'A Week in the Aegean Light',
    location: 'Santorini, Greece',
    excerpt:
      "We arrived at the villa as the sun dipped behind the caldera, painting everything in amber and rose. For seven days, time moved differently there.",
    image:
      'https://images.pexels.com/photos/32865029/pexels-photo-32865029.jpeg?auto=compress&cs=tinysrgb&w=1200',
    author: 'Elena M.',
    duration: '7 days',
  },
  {
    title: 'Chasing the Northern Lights',
    location: 'Reykjavik, Iceland',
    excerpt:
      "The aurora appeared at 2 AM — a ribbon of green light undulating across the sky like a living thing. Nobody spoke. Nobody needed to.",
    image:
      'https://images.pexels.com/photos/36826106/pexels-photo-36826106.jpeg?auto=compress&cs=tinysrgb&w=1200',
    author: 'Marcus T.',
    duration: '5 days',
  },
  {
    title: 'Temples in the Mist',
    location: 'Kyoto, Japan',
    excerpt:
      "At 6 AM, the path to Kiyomizu-dera was empty except for fallen cherry blossoms. The temple emerged from the fog like a half-remembered dream.",
    image:
      'https://images.pexels.com/photos/31855372/pexels-photo-31855372.jpeg?auto=compress&cs=tinysrgb&w=1200',
    author: 'Sophie L.',
    duration: '10 days',
  },
];

export function TravelStories() {
  return (
    <section
      id="stories"
      className="relative bg-ocean-500 px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-20 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <FadeReveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-sunset" />
                <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                  Travel Stories
                </span>
              </div>
            </FadeReveal>
            <FadeReveal delay={150}>
              <h2 className="font-serif text-4xl text-cream sm:text-5xl md:text-6xl lg:text-7xl">
                Moments worth
                <br />
                <span className="italic text-sunset">telling</span>
              </h2>
            </FadeReveal>
          </div>
          <FadeReveal delay={300}>
            <a
              href="#stories"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-ultra-wide text-cream/70 transition-colors hover:text-sunset"
            >
              All Stories
              <ArrowUpRight
                size={16}
                className="transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1"
              />
            </a>
          </FadeReveal>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
          {stories.map((story, i) => (
            <SlideReveal key={story.title} delay={i * 180} x={-60}>
              <article className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.6s] ease-expo-out group-hover:scale-110"
                    style={{ backgroundImage: `url(${story.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-700/60 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <div className="absolute bottom-4 right-4 translate-y-2 rounded-full bg-cream/95 px-4 py-1.5 text-xs uppercase tracking-ultra-wide text-charcoal opacity-0 transition-all duration-700 ease-expo-out group-hover:translate-y-0 group-hover:opacity-100">
                    {story.duration}
                  </div>
                </div>
                <div className="mt-6">
                  <span className="text-xs uppercase tracking-ultra-wide text-sunset">
                    {story.location}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-cream leading-snug transition-colors duration-300 group-hover:text-sunset md:text-3xl">
                    {story.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-cream/50 font-light">
                    {story.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sunset to-teal" />
                    <span className="text-xs text-cream/60">{story.author}</span>
                  </div>
                </div>
              </article>
            </SlideReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
