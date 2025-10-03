
import type { User, Clan, Event, Tournament, Resource, Listing, Message } from '../types';

export const users: User[] = [
  { uid: '1', displayName: 'Kofi_Gamer', email: 'kofi@email.com', avatarUrl: 'https://picsum.photos/seed/kofi/100/100', clanId: 'c1', role: 'admin', skills: ['FPS', 'Strategy'], downloads: ['r1'] },
  { uid: '2', displayName: 'Ama_Pro', email: 'ama@email.com', avatarUrl: 'https://picsum.photos/seed/ama/100/100', clanId: 'c1', role: 'user', skills: ['MOBA'], downloads: [] },
  { uid: '3', displayName: 'Yaw_Noob', email: 'yaw@email.com', avatarUrl: 'https://picsum.photos/seed/yaw/100/100', clanId: 'c2', role: 'user', skills: ['Fighting'], downloads: ['r2', 'r3'] },
];

export const clans: Clan[] = [
  { id: 'c1', name: 'Accra Avengers', ownerId: '1', members: ['1', '2'], description: 'The best clan in Greater Accra. We dominate in all games.' },
  { id: 'c2', name: 'Kumasi Kings', ownerId: '3', members: ['3'], description: 'Royal gamers from the heart of Ashanti.' },
];

export const events: Event[] = [
  { id: 'e1', title: 'Friday Night FIFA', description: 'Local FIFA 24 tournament. Winner takes all!', location: 'Accra Mall', time: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), createdBy: '1', participants: ['1', '2'], status: 'upcoming' },
  { id: 'e2', title: 'Street Fighter Scrims', description: 'Casual matches at the University of Ghana.', location: 'UG Campus', time: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), createdBy: '3', participants: ['3'], status: 'upcoming' },
];

export const tournaments: Tournament[] = [
    { id: 't1', title: 'LocalPlay Launch Tournament', eventId: 'e1', bracket: {}, status: 'registration' }
];

export const resources: Resource[] = [
  { id: 'r1', title: 'Advanced Aiming Techniques', type: 'video', storagePath: '/videos/aim.mp4', sizeBytes: 15728640, downloadable: true },
  { id: 'r2', title: 'MOBA Laning Guide', type: 'pdf', storagePath: '/pdfs/laning.pdf', sizeBytes: 2097152, downloadable: true },
  { id: 'r3', title: 'Fighting Game Combos', type: 'audio', storagePath: '/audio/combos.mp3', sizeBytes: 5242880, downloadable: true },
];

export const listings: Listing[] = [
  { id: 'l1', title: 'Pro Gaming Mouse', price: 150, sellerId: '1', description: 'Slightly used, perfect condition. Great for FPS games.', images: ['https://picsum.photos/seed/mouse/400/300'], category: 'accessory' },
  { id: 'l2', title: 'High-Level CoD Account', price: 300, sellerId: '2', description: 'Max level with rare skins. DM for details.', images: ['https://picsum.photos/seed/cod/400/300'], category: 'account' },
];

export const messages: Message[] = [
    { id: 'm1', from: '1', text: 'Hey everyone, ready for the tourney?', createdAt: new Date().toISOString() },
    { id: 'm2', from: '2', text: 'Born ready! Let\'s go!', createdAt: new Date().toISOString() },
];
