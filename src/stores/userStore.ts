import { create } from 'zustand';
import type { User } from '../types';

interface UserState {
  user: User;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: {
    id: 'PH2024001',
    name: '旺财的铲屎官',
    isVip: false,
    stats: {
      points: '1,280',
      coupons: '8',
      following: '12',
      footprints: '256',
    },
  },
  isLoggedIn: false,
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
  updateUser: (partial) =>
    set((state) => ({ user: { ...state.user, ...partial } })),
}));
