import type { Album, Track, Friend, User, NavTab } from './types';

export const currentUser: User = {
  id: '1',
  name: 'sionhyunahmsel',
  avatarInitial: 'S',
};

export const currentAlbum: Album = {
  id: 'short-n-sweet',
  title: 'Short n Sweet',
  artist: 'Sabrina Carpenter',
  imageUrl: '/sabrina_carpenter.jpg',
  rating: 5,
  description:
    "Sabrina Carpenter's breakout era — bubblegum pop with a razor-sharp wit. Short n Sweet is all cheeky hooks, sun-drenched production, and lyrics that land like a perfectly timed punchline.",
};

export const currentTrack: Track = {
  id: 'track-1',
  title: 'Espresso',
  artist: 'Sabrina Carpenter',
  albumId: 'short-n-sweet',
  durationSec: 175,
  coverUrl: '/sabrina_carpenter.jpg',
};

export const friends: Friend[] = [
  {
    id: '1',
    name: 'Lauren Staehle',
    avatarInitials: 'LS',
    avatarColor: 'bg-rose-500',
    activity: 'Dancing on My Own · Robyn',
    timeAgo: '31 m',
  },
  {
    id: '2',
    name: 'Nicola Zuckber',
    avatarInitials: 'NZ',
    avatarColor: 'bg-violet-500',
    activity: "Why Don't We · Kiss Me",
    timeAgo: '4 h',
  },
  {
    id: '3',
    name: 'Vanessa',
    avatarInitials: 'VA',
    avatarColor: 'bg-amber-500',
    activity: 'Solar Power · Lorde',
    timeAgo: '14 h',
  },
  {
    id: '4',
    name: 'Konham Za',
    avatarInitials: 'KZ',
    avatarColor: 'bg-teal-600',
    activity: 'Book dialogue · Acoustic',
    timeAgo: '2 d',
  },
];

export const navTabs: NavTab[] = [
  { id: 'overview', label: 'OVERVIEW' },
  { id: 'podcasts', label: 'PODCASTS' },
  { id: 'charts', label: 'CHARTS' },
  { id: 'genres', label: 'GENRES & MOODS' },
  { id: 'new-releases', label: 'NEW RELEASES' },
  { id: 'discover', label: 'DISCOVER' },
  { id: 'concerts', label: 'CONCERTS' },
];
