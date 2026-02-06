
export interface Place {
  id: string;
  name: string;
  category: 'Beach' | 'Temple' | 'Waterfall' | 'Forest' | 'Heritage';
  description: string;
  image: string;
  location: string;
  coordinates: { lat: number; lng: number };
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  groundingUrls?: Array<{ title: string; uri: string }>;
}

export interface GroundingLink {
  title: string;
  uri: string;
}
