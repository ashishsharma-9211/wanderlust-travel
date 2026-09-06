export interface DestinationData {
  name: string;
  country: string;
  image: string;
  journeyTitle: string;
  tagline: string;
}

export interface ItineraryDay {
  day: string;
  title: string;
  description: string;
}

export interface JourneyResult {
  destination: DestinationData;
  style: string;
  duration: string;
  tripTitle: string;
  tagline: string;
  itinerary: ItineraryDay[];
  keyExperiences: string[];
}

export const destinations: DestinationData[] = [
  {
    name: 'Santorini',
    country: 'Greece',
    image:
      'https://images.pexels.com/photos/3727255/pexels-photo-3727255.jpeg?auto=compress&cs=tinysrgb&w=1200',
    journeyTitle: 'Santorini Escape',
    tagline: 'Where the Aegean meets the sky in infinite blue',
  },
  {
    name: 'Kyoto',
    country: 'Japan',
    image:
      'https://images.pexels.com/photos/16226405/pexels-photo-16226405.jpeg?auto=compress&cs=tinysrgb&w=1200',
    journeyTitle: 'Kyoto Reverie',
    tagline: 'Ancient temples beneath falling blossoms',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    image:
      'https://images.pexels.com/photos/20993670/pexels-photo-20993670.jpeg?auto=compress&cs=tinysrgb&w=1200',
    journeyTitle: 'Bali Sanctuary',
    tagline: 'Emerald rice terraces carved into the soul',
  },
  {
    name: 'Iceland',
    country: 'Nordic',
    image:
      'https://images.pexels.com/photos/26586198/pexels-photo-26586198.jpeg?auto=compress&cs=tinysrgb&w=1200',
    journeyTitle: 'Iceland Odyssey',
    tagline: 'Fire, ice, and the dance of the northern lights',
  },
  {
    name: 'Paris',
    country: 'France',
    image:
      'https://images.pexels.com/photos/29129687/pexels-photo-29129687.jpeg?auto=compress&cs=tinysrgb&w=1200',
    journeyTitle: 'Parisian Rendezvous',
    tagline: 'The city of light, love, and timeless elegance',
  },
  {
    name: 'Dubai',
    country: 'UAE',
    image:
      'https://images.pexels.com/photos/30554306/pexels-photo-30554306.jpeg?auto=compress&cs=tinysrgb&w=1200',
    journeyTitle: 'Dubai Mirage',
    tagline: 'Where the desert rises into glass and gold',
  },
];

export const travelStyles = [
  'Adventure',
  'Luxury',
  'Nature',
  'Culture',
  'Relaxation',
];

export const tripDurations = [
  'Weekend',
  '3–5 Days',
  '1 Week',
  '2 Weeks',
  '1 Month',
];

const durationDayMap: Record<string, number> = {
  Weekend: 2,
  '3–5 Days': 5,
  '1 Week': 7,
  '2 Weeks': 14,
  '1 Month': 30,
};

const styleItineraries: Record<
  string,
  { title: string; description: string }[]
> = {
  Adventure: [
    { title: 'Arrival & First Light', description: 'Land, settle in, and chase the sunset from a dramatic vantage point above the landscape.' },
    { title: 'Hidden Trails', description: 'Trek through off-the-beaten-path terrain with a local guide who knows every shortcut and secret viewpoint.' },
    { title: 'Wild Waters', description: 'Kayak, raft, or swim through the region\'s most spectacular natural waterways.' },
    { title: 'Summit or Cavern', description: 'Rise before dawn for a guided ascent or descent into the area\'s most striking geological feature.' },
    { title: 'Local Immersion', description: 'Share a meal with a local family and learn the traditions that shaped this wild landscape.' },
    { title: 'Free Exploration', description: 'A day untethered — wander, photograph, and discover at your own pace.' },
    { title: 'Farewell Vista', description: 'One final viewpoint at golden hour before the journey home.' },
  ],
  Luxury: [
    { title: 'Private Arrival', description: 'Chauffeured transfer to your accommodation, champagne greeting, and an evening of total repose.' },
    { title: 'Curated Indulgence', description: 'A private guided experience of the destination\'s finest cultural or natural treasure, away from crowds.' },
    { title: 'Spa & Restoration', description: 'A full day dedicated to wellness — thermal baths, massage, and silence.' },
    { title: 'Culinary Journey', description: 'A tasting menu at the region\'s most celebrated table, paired with rare vintages.' },
    { title: 'Bespoke Excursion', description: 'A chartered boat, private flight, or exclusive access experience designed just for you.' },
    { title: 'Sunset Soirée', description: 'A private sunset dinner at a location reserved entirely for your party.' },
    { title: 'Leisurely Departure', description: 'A slow morning, a final gourmet breakfast, and a seamless private transfer.' },
  ],
  Nature: [
    { title: 'Arrival & Acclimation', description: 'Settle into your accommodation nestled in nature and take a gentle evening walk to orient yourself.' },
    { title: 'Forest or Field', description: 'A guided walk through the region\'s most biodiverse ecosystem, learning the flora and fauna.' },
    { title: 'Water & Wildlife', description: 'Spend the day by a lake, river, or coast, observing wildlife in its natural habitat.' },
    { title: 'Sunrise Ritual', description: 'Rise early for a meditation or quiet observation as the landscape awakens around you.' },
    { title: 'The Quiet Path', description: 'A solo hike on a lesser-known trail, carrying only what you need for the day.' },
    { title: 'Stargazing Night', description: 'An evening under unpolluted skies, guided by an astronomer or simply your own wonder.' },
    { title: 'Final Reflection', description: 'A morning of journaling and a farewell walk before the journey home.' },
  ],
  Culture: [
    { title: 'Arrival & Old Streets', description: 'Wander the historic quarter on your first evening, letting the architecture tell its story.' },
    { title: 'Living Traditions', description: 'Visit artisans, workshops, and family-run ateliers preserving centuries-old crafts.' },
    { title: 'Sacred Spaces', description: 'A guided tour of the destination\'s most significant temples, churches, or historical monuments.' },
    { title: 'Culinary Heritage', description: 'A cooking class or market tour that reveals the soul of the local cuisine.' },
    { title: 'Performance & Arts', description: 'Attend a traditional performance, concert, or gallery opening unique to the region.' },
    { title: 'Conversation & Connection', description: 'An evening spent with locals — a homestay dinner or community gathering.' },
    { title: 'Farewell & Reflection', description: 'A final morning visit to a quiet cultural site before departure.' },
  ],
  Relaxation: [
    { title: 'Arrival & Unwind', description: 'Settle in, disconnect, and let the pace of the destination slow your breathing.' },
    { title: 'Slow Morning', description: 'No alarm. Breakfast at leisure. A gentle stroll with no destination in mind.' },
    { title: 'Water Therapy', description: 'A day by the sea, pool, or thermal springs — swimming, reading, doing nothing at all.' },
    { title: 'Mindful Practice', description: 'A guided yoga, meditation, or breathwork session in a serene setting.' },
    { title: 'Pampering Day', description: 'Spa treatments, a long nap, and an evening walk as the light turns golden.' },
    { title: 'Sunset & Stillness', description: 'Find a beautiful spot, watch the sun go down, and simply be present.' },
    { title: 'Gentle Departure', description: 'A slow breakfast and a peaceful transfer — carrying the calm home with you.' },
  ],
};

const keyExperiencesByStyle: Record<string, string[]> = {
  Adventure: ['Guided wilderness trek', 'Sunrise summit hike', 'Wildwater kayaking', 'Local guide immersion', 'Hidden viewpoint excursion'],
  Luxury: ['Private chauffeur transfers', 'Exclusive access experiences', 'Michelin-level dining', 'Bespoke spa rituals', 'Private sunset dinner'],
  Nature: ['Wildlife observation walks', 'Sunrise nature meditation', 'Stargazing with astronomer', 'Solo wilderness hikes', 'Biodiversity guided tours'],
  Culture: ['Artisan workshop visits', 'Traditional cooking class', 'Sacred site guided tours', 'Local performance evening', 'Homestay dinner experience'],
  Relaxation: ['Thermal spring soaks', 'Guided meditation sessions', 'Spa treatment packages', 'Sunset contemplation spots', 'Unstructured beach days'],
};

export function generateJourney(
  destinationName: string,
  style: string,
  duration: string
): JourneyResult {
  const destination =
    destinations.find((d) => d.name === destinationName) ?? destinations[0];
  const totalDays = durationDayMap[duration] ?? 7;
  const baseItinerary = styleItineraries[style] ?? styleItineraries.Adventure;

  const itinerary: ItineraryDay[] = [];
  for (let i = 0; i < totalDays; i++) {
    const base = baseItinerary[i % baseItinerary.length];
    itinerary.push({
      day: `DAY ${String(i + 1).padStart(2, '0')}`,
      title: base.title,
      description: base.description,
    });
  }

  const experiences = keyExperiencesByStyle[style] ?? keyExperiencesByStyle.Adventure;

  return {
    destination,
    style,
    duration,
    tripTitle: destination.journeyTitle,
    tagline: destination.tagline,
    itinerary,
    keyExperiences: experiences,
  };
}
