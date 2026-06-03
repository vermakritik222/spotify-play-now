export interface Album {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
  rating: number;
  description: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  albumId: string;
  durationSec: number;
  coverUrl: string;
}

export interface Friend {
  id: string;
  name: string;
  avatarInitials: string;
  avatarColor: string;
  activity: string;
  timeAgo: string;
}

export interface User {
  id: string;
  name: string;
  avatarInitial: string;
}

export interface NavTab {
  id: string;
  label: string;
}
