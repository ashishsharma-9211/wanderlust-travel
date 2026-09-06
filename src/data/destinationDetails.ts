export interface DestinationDetail {
  name: string;
  country: string;
  heroImage: string;
  detailImage: string;
  cinematicTagline: string;
  bestTime: string;
  recommendedDuration: string;
  popularStyle: string;
  overview: string;
  activities: { title: string; description: string }[];
  moods: string[];
}

export const destinationDetails: DestinationDetail[] = [
  {
    name: 'Santorini',
    country: 'Greece',
    heroImage:
      'https://images.pexels.com/photos/3727255/pexels-photo-3727255.jpeg?auto=compress&cs=tinysrgb&w=2400',
    detailImage:
      'https://images.pexels.com/photos/17034836/pexels-photo-17034836.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cinematicTagline: 'Where white villages meet the endless blue.',
    bestTime: 'May — October',
    recommendedDuration: '5–7 Days',
    popularStyle: 'Romance & Relaxation',
    overview:
      'Santorini is not a destination you visit — it is one you feel. Carved from a volcanic caldera, the island drapes whitewashed villages across cliffs that plunge into impossibly deep blue water. Every sunset here is a ceremony, every narrow alley a discovery. It is a place that teaches you to slow down and look.',
    activities: [
      { title: 'Sunset Sailing', description: 'Glide past the caldera on a private catamaran as the sky turns amber and the villages glow above you.' },
      { title: 'Explore Oia', description: 'Wander the iconic blue-domed lanes of Oia before the crowds, when the morning light turns the stone to gold.' },
      { title: 'Volcanic Beaches', description: 'Swim off the black sand of Perissa or the dramatic red cliffs of Akrotiri, remnants of an ancient eruption.' },
      { title: 'Greek Culinary Experience', description: 'A farm-to-table feast of sun-ripened tomatoes, fresh-caught octopus, and Assyrtiko wine grown in volcanic soil.' },
    ],
    moods: ['Romance', 'Ocean', 'Sunset'],
  },
  {
    name: 'Kyoto',
    country: 'Japan',
    heroImage:
      'https://images.pexels.com/photos/16226405/pexels-photo-16226405.jpeg?auto=compress&cs=tinysrgb&w=2400',
    detailImage:
      'https://images.pexels.com/photos/16104833/pexels-photo-16104833.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cinematicTagline: 'Where ancient traditions live beneath modern skies.',
    bestTime: 'March — May (Cherry blossom) / October — November (Autumn)',
    recommendedDuration: '7–10 Days',
    popularStyle: 'Culture & Discovery',
    overview:
      'Kyoto is the quiet heart of Japan, where geisha still walk lantern-lit alleys and monks tend gardens that have not changed in five hundred years. It is a city of a thousand temples, where every bamboo grove and tea house holds a story. To visit Kyoto is to step out of time — not backward, but deeper.',
    activities: [
      { title: 'Bamboo Forest', description: 'Walk through the towering groves of Arashiyama at dawn, when the wind turns the stalks into a living instrument.' },
      { title: 'Traditional Tea Ceremony', description: 'Sit on tatami as a tea master guides you through a ritual refined over centuries — every gesture intentional.' },
      { title: 'Fushimi Inari Shrine', description: 'Hike beneath ten thousand vermilion torii gates that wind up the sacred mountain, each donated by a believer.' },
      { title: 'Hidden Ramen Streets', description: 'Slip into a six-seat counter on a backstreet where the broth has been perfected across three generations.' },
    ],
    moods: ['Culture', 'History', 'Food'],
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    heroImage:
      'https://images.pexels.com/photos/20993670/pexels-photo-20993670.jpeg?auto=compress&cs=tinysrgb&w=2400',
    detailImage:
      'https://images.pexels.com/photos/2474699/pexels-photo-2474699.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cinematicTagline: 'Find stillness between jungle and ocean.',
    bestTime: 'April — October',
    recommendedDuration: '7–14 Days',
    popularStyle: 'Nature & Wellness',
    overview:
      'Bali is an island where the sacred and the sensual are inseparable. Terraced rice paddies cascade down hillsides like green stairways. Temples cling to cliffs above the surf. The air smells of frangipani and incense. This is a place that asks you to exhale — and then exhale again, until what remains is only presence.',
    activities: [
      { title: 'Rice Terraces', description: 'Walk the emerald tiers of Tegalalang at first light, when mist still clings to the valley and farmers begin their day.' },
      { title: 'Temple Exploration', description: 'Visit Tanah Lot at sunset, a sea temple perched on a rock that becomes an island with the tide.' },
      { title: 'Waterfall Trekking', description: 'Hike through jungle to hidden falls like Sekumpul, where you can swim in pools untouched by crowds.' },
      { title: 'Beach Sunset', description: 'End your day on the black sands of Lovina or the cliffs of Uluwatu, where the sun melts into the Indian Ocean.' },
    ],
    moods: ['Nature', 'Wellness', 'Tropical'],
  },
  {
    name: 'Iceland',
    country: 'Nordic',
    heroImage:
      'https://images.pexels.com/photos/26586198/pexels-photo-26586198.jpeg?auto=compress&cs=tinysrgb&w=2400',
    detailImage:
      'https://images.pexels.com/photos/1539391/pexels-photo-1539391.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cinematicTagline: 'At the edge of fire and ice.',
    bestTime: 'September — March (Northern Lights) / June — August (Midnight Sun)',
    recommendedDuration: '7–10 Days',
    popularStyle: 'Adventure & Wilderness',
    overview:
      'Iceland is the planet stripped to its elements — lava and glacier, steam and stone. You can stand on a continental fault line, watch geysers erupt from the earth, and walk on a glacier that is older than your country. It is raw, vast, and deeply humbling. A place that reminds you how small and how alive you are.',
    activities: [
      { title: 'Northern Lights', description: 'Stand beneath a sky set ablaze by ribbons of green and violet light, the aurora dancing above the black desert.' },
      { title: 'Glacier Exploration', description: 'Strap on crampons and walk across Vatnajökull, Europe\'s largest glacier, exploring ice caves of impossible blue.' },
      { title: 'Blue Lagoon', description: 'Soak in geothermal waters surrounded by lava fields, silica mud on your face and steam rising into the cold air.' },
      { title: 'Golden Circle', description: 'Drive the classic route — Thingvellir\'s rift valley, Geysir\'s eruptions, and Gullfoss\'s thundering double waterfall.' },
    ],
    moods: ['Adventure', 'Wilderness', 'Discovery'],
  },
];

export function getDestinationDetail(name: string): DestinationDetail | undefined {
  return destinationDetails.find((d) => d.name === name);
}
