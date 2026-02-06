
import { Place } from './types';

export const DISTRICT_INFO = {
  name: "Uttara Kannada",
  state: "Karnataka",
  headquarters: "Karwar",
  area: "10,291 km²",
  highlights: [
    "Most forested district in Karnataka (over 80%)",
    "Home to world-famous Gokarna beaches",
    "Rich heritage of Yakshagana and local arts",
    "Breathtaking Sahyadri range waterfalls"
  ]
};

export const PLACES: Place[] = [
  {
    id: '1',
    name: 'Gokarna Beaches',
    category: 'Beach',
    description: 'A cluster of beautiful beaches including Om Beach, Half Moon Beach, and Kudle Beach, known for their spiritual vibes and scenic beauty.',
    image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80',
    location: 'Gokarna',
    coordinates: { lat: 14.5444, lng: 74.3185 }
  },
  {
    id: '2',
    name: 'Murudeshwar Temple',
    category: 'Temple',
    description: 'Home to the world\'s second tallest Shiva statue and a massive Raja Gopura overlooking the Arabian Sea.',
    image: 'https://images.unsplash.com/photo-1590050752117-23a9d7fc2173?auto=format&fit=crop&w=800&q=80',
    location: 'Murudeshwar',
    coordinates: { lat: 14.0942, lng: 74.4849 }
  },
  {
    id: '3',
    name: 'Dandeli Wildlife',
    category: 'Forest',
    description: 'Famous for white water rafting, jungle stays, and spotting black panthers in the Kali Tiger Reserve.',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80',
    location: 'Dandeli',
    coordinates: { lat: 15.2447, lng: 74.6212 }
  },
  {
    id: '4',
    name: 'Unchalli Falls',
    category: 'Waterfall',
    description: 'A magnificent 116m drop, also known as Lushington Falls, created by the Aghanashini River.',
    image: 'https://images.unsplash.com/photo-1433086466789-f797406a20b7?auto=format&fit=crop&w=800&q=80',
    location: 'Siddapur',
    coordinates: { lat: 14.5886, lng: 74.8465 }
  },
  {
    id: '5',
    name: 'Yana Rocks',
    category: 'Heritage',
    description: 'Two massive monolithic limestone rock formations surrounded by deep evergreen forests.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    location: 'Sirsi',
    coordinates: { lat: 14.5900, lng: 74.5600 }
  },
  {
    id: '6',
    name: 'Karwar Beach',
    category: 'Beach',
    description: 'The scenic port town that inspired Rabindranath Tagore to write his first play.',
    image: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&w=800&q=80',
    location: 'Karwar',
    coordinates: { lat: 14.8185, lng: 74.1300 }
  }
];
