import React from 'react';

export interface User {
  id: string;
  username: string;
  handle: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  followingIds: string[]; // List of user IDs this user follows
  isVerified: boolean;
  favoriteGenres: string[];
  favoriteArtists: string[];
  email?: string;
  password?: string;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  content: string;
  timestamp: number;
}

export interface Post {
  id: string;
  user: User;
  content: string;
  image?: string;
  likes: number;
  likedBy: string[]; // IDs of users who liked this post
  isLiked?: boolean; // UI helper, derived from likedBy
  comments: Comment[];
  timestamp: number;
  type: 'text' | 'image' | 'track_share';
  trackTitle?: string;
  trackArtist?: string;
  trackCover?: string;
}

export interface Review {
  id: string;
  title: string;
  artist: string;
  coverImage: string;
  summary: string;
  fullReview: string;
  wldScore: number;
  metrics: {
    production: number;
    lyrics: number;
    originality: number;
    vibe: number;
  };
  author: User;
  timestamp: number;
}

export interface UserReview {
  id: string;
  artist: string;
  song: string;
  rating: number; // 1-5
  content: string;
  userId: string;
  username: string;
  userAvatar: string;
  timestamp: number;
}

export interface SearchResult {
  title: string;
  uri: string;
  snippet?: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}