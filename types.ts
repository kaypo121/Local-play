
export interface User {
  uid: string;
  displayName: string;
  email: string;
  avatarUrl: string;
  clanId?: string;
  role: 'user' | 'admin';
  skills: string[];
  downloads: string[];
}

export interface Clan {
  id: string;
  name: string;
  ownerId: string;
  members: string[];
  description: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  time: string;
  createdBy: string;
  participants: string[];
  status: 'upcoming' | 'ongoing' | 'finished';
}

export interface Tournament {
  id: string;
  title: string;
  eventId: string;
  bracket: any; // Simplified for MVP
  status: 'registration' | 'active' | 'completed';
}

export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'pdf' | 'audio';
  storagePath: string;
  sizeBytes: number;
  downloadable: boolean;
}

export interface Listing {
  id:string;
  title: string;
  price: number;
  sellerId: string;
  description: string;
  images: string[];
  category: 'account' | 'accessory' | 'item';
}

export interface Message {
  id: string;
  from: string;
  text: string;
  createdAt: string;
}
