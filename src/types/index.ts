// ============================================
// Core Type Definitions
// ============================================

// --- Pet ---
export interface Pet {
  id: string;
  name: string;
  breed: string;
  avatar?: string;
  badges: string[];
  chipId: string;
  adoptDate: string;
  nextDeworm: string;
}

export interface HealthRecord {
  icon: string;
  title: string;
  value: string;
  time: string;
  color: string;
}

export interface Photo {
  id: number;
  url?: string;
  color: string;
}

// --- User ---
export interface User {
  id: string;
  name: string;
  avatar?: string;
  stats: UserStats;
  isVip: boolean;
}

export interface UserStats {
  points: string;
  coupons: string;
  following: string;
  footprints: string;
}

// --- Shop ---
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: string;
  originalPrice?: string;
  image?: string;
}

export interface Category {
  icon: string;
  name: string;
  color: string;
}

// --- Community ---
export interface Post {
  id: string;
  username: string;
  avatar?: string;
  time: string;
  tag?: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  liked: boolean;
}

// --- Order ---
export interface OrderTab {
  icon: string;
  label: string;
}

// --- Service ---
export interface ServiceItem {
  icon: string;
  label: string;
  color: string;
}
