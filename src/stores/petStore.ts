import { create } from 'zustand';
import type { Pet, HealthRecord, Photo } from '../types';

interface PetState {
  pets: Pet[];
  currentPet: Pet | null;
  healthRecords: HealthRecord[];
  photos: Photo[];
  activeTab: number;
  setCurrentPet: (pet: Pet) => void;
  setActiveTab: (tab: number) => void;
  addHealthRecord: (record: HealthRecord) => void;
  addPhoto: (photo: Photo) => void;
}

export const usePetStore = create<PetState>((set) => ({
  pets: [
    {
      id: '1',
      name: '旺财',
      breed: '金毛寻回犬',
      badges: ['疫苗齐全', '已绝育', '性格温顺'],
      chipId: '982000...6789',
      adoptDate: '2021-08-15',
      nextDeworm: '2023-11-20',
    },
  ],
  currentPet: {
    id: '1',
    name: '旺财',
    breed: '金毛寻回犬',
    badges: ['疫苗齐全', '已绝育', '性格温顺'],
    chipId: '982000...6789',
    adoptDate: '2021-08-15',
    nextDeworm: '2023-11-20',
  },
  healthRecords: [
    { icon: 'monitor_weight', title: '体重记录', value: '28.5 kg', time: '昨天', color: '#4ea8f6' },
    { icon: 'vaccines', title: '疫苗接种', value: '狂犬疫苗', time: '2023-10-01', color: '#2bee5b' },
    { icon: 'shower', title: '日常', value: '洗澡美容', time: '3天前', color: '#ffd93d' },
    { icon: 'medication', title: '驱虫', value: '体内外驱虫', time: '2023-09-15', color: '#ff6b6b' },
  ],
  photos: [
    { id: 1, color: '#e8f5e9' },
    { id: 2, color: '#fff3e0' },
    { id: 3, color: '#e3f2fd' },
    { id: 4, color: '#fce4ec' },
    { id: 5, color: '#f3e5f5' },
    { id: 6, color: '#e0f2f1' },
  ],
  activeTab: 0,
  setCurrentPet: (pet) => set({ currentPet: pet }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  addHealthRecord: (record) =>
    set((state) => ({ healthRecords: [record, ...state.healthRecords] })),
  addPhoto: (photo) =>
    set((state) => ({ photos: [...state.photos, photo] })),
}));
