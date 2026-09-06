import { useEffect, useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

const navLinks = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Stories', href: '#stories' },
  { label: 'Planner', href: '#planner' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-700 expo-out"
        style={{
          transform: loaded ? 'translateY(0)' : 'translateY(-100%)',
          opacity: loaded ? 1 : 0,
          transition: 'transform 1s cubic-bezier(0.16,1,0.3,1), opacity 1s ease',
        }}
      >
        <div
          className={`transition-all duration-700 expo-out ${
            scrolled
              ? 'bg-ocean-500/95 backdrop-blur-md py-4 shadow-lg shadow-ocean-900/30'
              : 'bg-transparent py-6'
          }`}
        >
          <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-12">
            <a
              href="#top"
              className="group flex items-center gap-2 text-cream"
            >
              <Globe
                size={22}
                className="text-sunset transition-transform duration-700 expo-out group-hover:rotate-180"
              />
              <span className="font-serif text-xl tracking-ultra-wide font-medium">
                WANDERLUST
              </span>
            </a>

            <ul className="hidden items-center gap-10 lg:flex">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group relative text-xs uppercase tracking-ultra-wide text-cream/80 transition-colors duration-300 hover:text-cream"
                    style={{
                      opacity: loaded ? 1 : 0,
                      transform: loaded ? 'translateY(0)' : 'translateY(-10px)',
                      transition: `opacity 0.8s ease ${0.5 + i * 0.08}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${0.5 + i * 0.08}s, color 0.3s ease`,
                    }}
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-sunset transition-all duration-500 expo-out group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <a
                href="#planner"
                className="hidden rounded-full border border-cream/30 px-6 py-2.5 text-xs uppercase tracking-ultra-wide text-cream transition-all duration-500 hover:border-sunset hover:bg-sunset hover:text-cream hover:scale-[1.03] active:scale-95 lg:inline-block"
                style={{
                  opacity: loaded ? 1 : 0,
                  transform: loaded ? 'translateY(0)' : 'translateY(-10px)',
                  transition:
                    'opacity 0.8s ease 0.9s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.9s, all 0.5s ease',
                }}
              >
                Plan a Trip
              </a>
              <button
                onClick={() => setMenuOpen(true)}
                className="text-cream transition-transform hover:scale-110 lg:hidden"
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-ocean-500/98 backdrop-blur-xl"
            style={{ animation: 'fadeIn 0.4s ease forwards' }}
          />
          <div className="relative flex h-full flex-col items-center justify-center gap-8">
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute right-6 top-6 text-cream transition-transform duration-300 hover:rotate-90"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-3xl text-cream transition-all duration-500 hover:text-sunset"
                style={{
                  opacity: 0,
                  animation: `fadeInUp 0.5s ease ${0.1 + i * 0.08}s forwards`,
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#planner"
              onClick={() => setMenuOpen(false)}
              className="mt-4 rounded-full bg-sunset px-8 py-3 text-xs uppercase tracking-ultra-wide text-cream"
              style={{
                opacity: 0,
                animation: 'fadeInUp 0.5s ease 0.5s forwards',
              }}
            >
              Plan a Trip
            </a>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px) }
          to { opacity: 1; transform: translateY(0) }
        }
      `}</style>
    </>
  );
}
