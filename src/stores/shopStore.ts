import { create } from 'zustand';
import type { Product, Category } from '../types';

interface ShopState {
  categories: Category[];
  recommended: Product[];
  trending: Product[];
  searchValue: string;
  setSearchValue: (value: string) => void;
}

export const useShopStore = create<ShopState>((set) => ({
  categories: [
    { icon: 'restaurant', name: '食品', color: '#ff6b6b' },
    { icon: 'toys', name: '玩具', color: '#4ea8f6' },
    { icon: 'checkroom', name: '服饰', color: '#ffd93d' },
    { icon: 'medical_services', name: '健康', color: '#2bee5b' },
    { icon: 'shower', name: '洗护', color: '#a78bfa' },
    { icon: 'bed', name: '窝垫', color: '#ff9a8b' },
    { icon: 'leaderboard', name: '牵引', color: '#34d399' },
    { icon: 'more_horiz', name: '更多', color: '#9ca3af' },
  ],
  recommended: [
    { id: '1', name: '高级牵引绳', description: '耐用皮革，1.5米', price: '168.00' },
    { id: '2', name: '互动玩具球', description: '适合巡回游戏', price: '38.00' },
    { id: '3', name: '有机狗粮', description: '鸡肉米饭配方', price: '288.00' },
    { id: '4', name: '猫咪罐头', description: '金枪鱼味', price: '12.80' },
  ],
  trending: [
    { id: '5', name: '舒适猫咪胸背带 蓝色', price: '89.00' },
    { id: '6', name: '小型犬黄色雨衣', price: '128.00' },
    { id: '7', name: '发声骨头毛绒玩具', price: '25.00' },
    { id: '8', name: '防滑金属水碗', price: '45.00' },
  ],
  searchValue: '',
  setSearchValue: (value) => set({ searchValue: value }),
}));
