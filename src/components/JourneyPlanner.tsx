import { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  Compass,
  Heart,
  Search,
  RotateCcw,
  Sparkles,
  Check,
} from 'lucide-react';
import { FadeReveal } from './Reveal';
import {
  destinations as allDestinations,
  travelStyles,
  tripDurations,
  generateJourney,
  type JourneyResult,
  type DestinationData,
} from '../data/journeyData';

type PlannerPhase = 'form' | 'loading' | 'result';

export function JourneyPlanner() {
  const [selectedDestination, setSelectedDestination] = useState<DestinationData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [style, setStyle] = useState('Adventure');
  const [duration, setDuration] = useState('1 Week');
  const [travelers, setTravelers] = useState(2);
  const [phase, setPhase] = useState<PlannerPhase>('form');
  const [result, setResult] = useState<JourneyResult | null>(null);
  const [visibleDays, setVisibleDays] = useState(0);

  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const onPreselect = (e: Event) => {
      const destName = (e as CustomEvent<string>).detail;
      const dest = allDestinations.find((d) => d.name === destName);
      if (dest) {
        setSelectedDestination(dest);
        setSearchQuery(`${dest.name}, ${dest.country}`);
        setPhase('form');
        setResult(null);
      }
    };
    window.addEventListener('preselect-destination', onPreselect);
    return () => window.removeEventListener('preselect-destination', onPreselect);
  }, []);

  const filteredDestinations = allDestinations.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectDestination = (d: DestinationData) => {
    setSelectedDestination(d);
    setSearchQuery(`${d.name}, ${d.country}`);
    setShowSuggestions(false);
  };

  const handleCreateJourney = () => {
    if (!selectedDestination) return;
    setPhase('loading');

    setTimeout(() => {
      const journey = generateJourney(selectedDestination.name, style, duration);
      setResult(journey);
      setPhase('result');
      setVisibleDays(0);
    }, 2400);
  };

  const handleReset = () => {
    setPhase('form');
    setResult(null);
    setSelectedDestination(null);
    setSearchQuery('');
    setStyle('Adventure');
    setDuration('1 Week');
    setTravelers(2);
    setVisibleDays(0);
  };

  useEffect(() => {
    if (phase !== 'result' || !result) return;
    if (visibleDays >= result.itinerary.length) return;
    const t = setTimeout(() => setVisibleDays((v) => v + 1), 200);
    return () => clearTimeout(t);
  }, [phase, result, visibleDays]);

  const canSubmit = selectedDestination !== null;

  return (
    <section
      id="planner"
      className="relative overflow-hidden bg-charcoal px-6 py-32 md:px-12 md:py-40"
    >
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
          {/* Left — intro */}
          <div className="lg:col-span-5">
            <FadeReveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-sunset" />
                <span className="text-xs uppercase tracking-mega text-sunset font-medium">
                  Journey Planner
                </span>
              </div>
            </FadeReveal>
            <FadeReveal delay={150}>
              <h2 className="font-serif text-4xl leading-[1.1] text-cream sm:text-5xl md:text-6xl">
                Where will
                <br />
                the world
                <br />
                <span className="italic text-sunset">take you?</span>
              </h2>
            </FadeReveal>
            <FadeReveal delay={300}>
              <p className="mt-8 max-w-md text-base leading-[1.8] text-cream/50 font-light">
                Tell us what calls to you. We'll craft a journey that turns that
                feeling into an experience you'll never forget.
              </p>
            </FadeReveal>
            <FadeReveal delay={450}>
              <div className="mt-12 space-y-4">
                {[
                  { icon: Compass, text: 'Personalized itinerary generated instantly' },
                  { icon: MapPin, text: 'No booking fees, ever' },
                  { icon: Heart, text: 'Designed by local experts who live there' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-4 text-sm text-cream/60">
                    <item.icon size={18} className="text-sunset shrink-0" />
                    {item.text}
                  </div>
                ))}
              </div>
            </FadeReveal>
          </div>

          {/* Right — interactive panel */}
          <div className="lg:col-span-7">
            <FadeReveal delay={200} duration={1.4}>
              <div className="rounded-sm border border-cream/10 bg-ocean-600/40 p-8 backdrop-blur-sm md:p-12">
                {phase === 'form' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleCreateJourney();
                    }}
                    className="space-y-10"
                    style={{ animation: 'formIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards' }}
                  >
                    {/* Destination search */}
                    <div>
                      <label className="mb-4 flex items-center gap-2 text-xs uppercase tracking-ultra-wide text-cream/50">
                        <MapPin size={14} className="text-sunset" />
                        Destination
                      </label>
                      <div ref={searchRef} className="relative">
                        <div className="relative">
                          <Search
                            size={16}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/30"
                          />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => {
                              setSearchQuery(e.target.value);
                              setShowSuggestions(true);
                              setSelectedDestination(null);
                            }}
                            onFocus={() => setShowSuggestions(true)}
                            placeholder="Search Santorini, Kyoto, Bali..."
                            className="w-full rounded-full border border-cream/20 bg-ocean-700/40 py-3.5 pl-11 pr-4 text-sm text-cream placeholder-cream/30 transition-all duration-300 focus:border-sunset focus:outline-none"
                          />
                          {selectedDestination && (
                            <Check
                              size={16}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-sunset"
                            />
                          )}
                        </div>

                        {showSuggestions && filteredDestinations.length > 0 && (
                          <div
                            className="absolute z-20 mt-2 w-full overflow-hidden rounded-sm border border-cream/10 bg-ocean-700 shadow-2xl shadow-ocean-900/50"
                            style={{ animation: 'suggestionsIn 0.3s cubic-bezier(0.16,1,0.3,1) forwards' }}
                          >
                            {filteredDestinations.map((d, i) => (
                              <button
                                key={d.name}
                                type="button"
                                onClick={() => selectDestination(d)}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-200 hover:bg-ocean-600"
                                style={{
                                  animation: `suggestionItem 0.3s ease ${i * 0.04}s both`,
                                }}
                              >
                                <div
                                  className="h-10 w-10 shrink-0 rounded-sm bg-cover bg-center"
                                  style={{ backgroundImage: `url(${d.image})` }}
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="text-sm text-cream">{d.name}</div>
                                  <div className="text-xs text-cream/40">{d.country}</div>
                                </div>
                                <MapPin size={14} className="text-cream/20" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Quick picks */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {allDestinations.slice(0, 4).map((d) => (
                          <button
                            key={d.name}
                            type="button"
                            onClick={() => selectDestination(d)}
                            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-ultra-wide transition-all duration-300 ${
                              selectedDestination?.name === d.name
                                ? 'border-sunset bg-sunset/20 text-sunset'
                                : 'border-cream/15 text-cream/40 hover:border-cream/40 hover:text-cream/70'
                            }`}
                          >
                            {d.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Travel Style */}
                    <div>
                      <label className="mb-4 flex items-center gap-2 text-xs uppercase tracking-ultra-wide text-cream/50">
                        <Compass size={14} className="text-sunset" />
                        Travel Style
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {travelStyles.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setStyle(s)}
                            className={`relative overflow-hidden rounded-full border px-5 py-2.5 text-xs uppercase tracking-ultra-wide transition-all duration-400 ${
                              style === s
                                ? 'border-sunset text-cream'
                                : 'border-cream/20 text-cream/60 hover:border-cream/50 hover:scale-[1.03]'
                            }`}
                            style={{
                              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                          >
                            {style === s && (
                              <span
                                className="absolute inset-0 bg-sunset"
                                style={{ animation: 'styleSelect 0.4s cubic-bezier(0.16,1,0.3,1) forwards' }}
                              />
                            )}
                            <span className="relative z-10">{s}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Duration */}
                    <div>
                      <label className="mb-4 flex items-center gap-2 text-xs uppercase tracking-ultra-wide text-cream/50">
                        <Calendar size={14} className="text-sunset" />
                        Duration
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {tripDurations.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setDuration(d)}
                            className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-ultra-wide transition-all duration-300 ${
                              duration === d
                                ? 'border-sunset bg-sunset text-cream'
                                : 'border-cream/20 text-cream/60 hover:border-cream/50 hover:scale-[1.03]'
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Travelers */}
                    <div>
                      <label className="mb-4 flex items-center gap-2 text-xs uppercase tracking-ultra-wide text-cream/50">
                        <Users size={14} className="text-sunset" />
                        Travelers — {travelers}
                      </label>
                      <div className="flex items-center gap-6">
                        <button
                          type="button"
                          onClick={() => setTravelers(Math.max(1, travelers - 1))}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-all duration-300 hover:border-sunset hover:bg-sunset hover:scale-110 active:scale-95"
                        >
                          –
                        </button>
                        <span className="font-serif text-3xl text-cream min-w-[2ch] text-center">
                          {travelers}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTravelers(Math.min(12, travelers + 1))}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-all duration-300 hover:border-sunset hover:bg-sunset hover:scale-110 active:scale-95"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className={`group flex w-full items-center justify-center gap-3 rounded-full py-5 text-xs uppercase tracking-ultra-wide transition-all duration-500 ${
                        canSubmit
                          ? 'bg-sunset text-cream hover:bg-sunset-light hover:shadow-2xl hover:shadow-sunset/20 hover:scale-[1.02] active:scale-95'
                          : 'bg-cream/10 text-cream/30 cursor-not-allowed'
                      }`}
                    >
                      Create My Journey
                      <ArrowRight
                        size={16}
                        className={`transition-transform duration-500 ${canSubmit ? 'group-hover:translate-x-1.5' : ''}`}
                      />
                    </button>
                    {!canSubmit && (
                      <p
                        className="-mt-6 text-center text-xs text-cream/30"
                        style={{ animation: 'fadeIn 0.4s ease forwards' }}
                      >
                        Select a destination to begin
                      </p>
                    )}
                  </form>
                )}

                {phase === 'loading' && (
                  <div
                    className="flex flex-col items-center justify-center py-24"
                    style={{ animation: 'formIn 0.4s ease forwards' }}
                  >
                    <div className="relative">
                      <div className="h-16 w-16 rounded-full border-2 border-cream/10" />
                      <div
                        className="absolute inset-0 h-16 w-16 rounded-full border-2 border-transparent border-t-sunset"
                        style={{ animation: 'spin 1s linear infinite' }}
                      />
                      <Compass
                        size={20}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sunset/50"
                      />
                    </div>
                    <p className="mt-8 font-serif text-xl text-cream">
                      Crafting your perfect journey...
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-ultra-wide text-cream/30">
                      {selectedDestination?.name} • {style} • {duration}
                    </p>
                  </div>
                )}

                {phase === 'result' && result && (
                  <div
                    style={{ animation: 'formIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards' }}
                  >
                    {/* Result header with destination image */}
                    <div className="relative mb-8 h-48 overflow-hidden rounded-sm md:h-56">
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${result.destination.image})`,
                          animation: 'resultImage 1.2s cubic-bezier(0.16,1,0.3,1) forwards',
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <span className="text-xs uppercase tracking-ultra-wide text-sunset">
                          Your Journey
                        </span>
                        <h3 className="mt-2 font-serif text-3xl text-cream md:text-4xl">
                          {result.tripTitle}
                        </h3>
                        <p className="mt-1 text-sm text-cream/50 font-light">
                          {result.duration} • {result.style} Experience
                        </p>
                      </div>
                    </div>

                    {/* Tagline */}
                    <p
                      className="mb-8 font-serif text-lg italic text-cream/60"
                      style={{ animation: 'resultText 0.6s ease 0.3s both' }}
                    >
                      {result.tagline}
                    </p>

                    {/* Itinerary */}
                    <div className="mb-8">
                      <div
                        className="mb-5 flex items-center gap-3"
                        style={{ animation: 'resultText 0.5s ease 0.4s both' }}
                      >
                        <span className="text-xs uppercase tracking-ultra-wide text-cream/40">
                          Suggested Itinerary
                        </span>
                        <div className="h-px flex-1 bg-cream/10" />
                      </div>
                      <div className="space-y-1">
                        {result.itinerary.map((day, i) => (
                          <div
                            key={i}
                            className="group flex gap-5 border-b border-cream/5 py-4 transition-colors duration-300 hover:bg-ocean-700/30"
                            style={{
                              opacity: i < visibleDays ? 1 : 0,
                              transform: i < visibleDays ? 'translateX(0)' : 'translateX(-20px)',
                              transition: 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)',
                            }}
                          >
                            <div className="shrink-0 pt-0.5">
                              <span className="font-serif text-xs text-sunset min-w-[3.5rem] block">
                                {day.day}
                              </span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="text-sm font-medium text-cream">
                                {day.title}
                              </h4>
                              <p className="mt-1 text-xs leading-relaxed text-cream/40 font-light">
                                {day.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Key experiences */}
                    <div className="mb-8">
                      <div
                        className="mb-4 flex items-center gap-3"
                        style={{ animation: 'resultText 0.5s ease 0.5s both' }}
                      >
                        <Sparkles size={14} className="text-sunset" />
                        <span className="text-xs uppercase tracking-ultra-wide text-cream/40">
                          Key Experiences
                        </span>
                        <div className="h-px flex-1 bg-cream/10" />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {result.keyExperiences.map((exp, i) => (
                          <span
                            key={exp}
                            className="inline-flex items-center gap-2 rounded-full border border-cream/15 px-4 py-2 text-xs text-cream/60"
                            style={{
                              opacity: i < visibleDays ? 1 : 0,
                              transform: i < visibleDays ? 'translateY(0)' : 'translateY(8px)',
                              transition: 'opacity 0.4s ease, transform 0.4s ease',
                            }}
                          >
                            <span className="h-1 w-1 rounded-full bg-sunset" />
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Reset */}
                    <button
                      onClick={handleReset}
                      className="group flex w-full items-center justify-center gap-3 rounded-full border border-cream/20 py-4 text-xs uppercase tracking-ultra-wide text-cream/70 transition-all duration-500 hover:border-sunset hover:text-sunset hover:scale-[1.02] active:scale-95"
                    >
                      <RotateCcw
                        size={14}
                        className="transition-transform duration-500 group-hover:-rotate-180"
                      />
                      Plan Another Journey
                    </button>
                  </div>
                )}
              </div>
            </FadeReveal>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes formIn {
          from { opacity: 0; transform: translateY(16px) }
          to { opacity: 1; transform: translateY(0) }
        }
        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }
        @keyframes suggestionsIn {
          from { opacity: 0; transform: translateY(-8px) }
          to { opacity: 1; transform: translateY(0) }
        }
        @keyframes suggestionItem {
          from { opacity: 0; transform: translateX(-10px) }
          to { opacity: 1; transform: translateX(0) }
        }
        @keyframes styleSelect {
          from { transform: scaleX(0); transform-origin: left }
          to { transform: scaleX(1); transform-origin: left }
        }
        @keyframes spin {
          to { transform: rotate(360deg) }
        }
        @keyframes resultImage {
          from { transform: scale(1.15); opacity: 0 }
          to { transform: scale(1); opacity: 1 }
        }
        @keyframes resultText {
          from { opacity: 0; transform: translateY(12px) }
          to { opacity: 1; transform: translateY(0) }
        }
      `}</style>
    </section>
  );
}
