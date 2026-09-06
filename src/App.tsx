import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Intro } from '@/components/Intro';
import { Destinations } from '@/components/Destinations';
import { Experiences } from '@/components/Experiences';
import { ParallaxJourney } from '@/components/ParallaxJourney';
import { WhyTravel } from '@/components/WhyTravel';
import { TravelStories } from '@/components/TravelStories';
import { Stats } from '@/components/Stats';
import { Testimonials } from '@/components/Testimonials';
import { JourneyPlanner } from '@/components/JourneyPlanner';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="bg-cream">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Destinations />
        <Experiences />
        <ParallaxJourney />
        <WhyTravel />
        <TravelStories />
        <Stats />
        <Testimonials />
        <JourneyPlanner />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
