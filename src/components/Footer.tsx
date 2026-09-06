import { Globe, Instagram, Twitter, Youtube, Mail } from 'lucide-react';
import { FadeReveal } from './Reveal';

const footerLinks = {
  Explore: ['Destinations', 'Experiences', 'Travel Stories', 'Journey Planner'],
  Company: ['About Us', 'Our Team', 'Careers', 'Press'],
  Support: ['Contact', 'FAQ', 'Travel Insurance', 'Privacy Policy'],
};

export function Footer() {
  return (
    <footer className="relative bg-ocean-900 px-6 pt-24 pb-8 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <FadeReveal>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <a href="#top" className="group flex items-center gap-2 text-cream">
                <Globe
                  size={24}
                  className="text-sunset transition-transform duration-700 expo-out group-hover:rotate-180"
                />
                <span className="font-serif text-2xl tracking-ultra-wide font-medium">
                  WANDERLUST
                </span>
              </a>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/40 font-light">
                The world is waiting. We're here to help you answer. Crafting
 extraordinary journeys since 2015.
              </p>
              <div className="mt-8 flex items-center gap-4">
                {[Instagram, Twitter, Youtube, Mail].map((Icon, i) => (
                  <a
                    key={i}
                    href="#top"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-all duration-300 hover:border-sunset hover:bg-sunset hover:text-cream hover:scale-110 active:scale-95"
                    aria-label="Social link"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="lg:col-span-2">
                <h4 className="text-xs uppercase tracking-ultra-wide text-sunset font-medium">
                  {title}
                </h4>
                <ul className="mt-6 space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="text-sm text-cream/50 font-light transition-all duration-300 hover:text-cream hover:translate-x-1 inline-block"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter */}
            <div className="lg:col-span-2">
              <h4 className="text-xs uppercase tracking-ultra-wide text-sunset font-medium">
                Newsletter
              </h4>
              <p className="mt-6 text-sm text-cream/40 font-light">
                Stories from the road, monthly.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 flex flex-col gap-3"
              >
                <input
                  type="email"
                  placeholder="Your email"
                  className="border-b border-cream/20 bg-transparent pb-2 text-sm text-cream placeholder-cream/30 focus:border-sunset focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="group self-start inline-flex items-center gap-1.5 text-xs uppercase tracking-ultra-wide text-sunset transition-colors duration-300 hover:text-sunset-light"
                >
                  Subscribe
                  <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </button>
              </form>
            </div>
          </div>
        </FadeReveal>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 md:flex-row">
          <p className="text-xs text-cream/30">
            © 2026 Wanderlust. All journeys reserved.
          </p>
          <p className="text-xs text-cream/30">
            Crafted for those who travel to feel.
          </p>
        </div>
      </div>
    </footer>
  );
}
