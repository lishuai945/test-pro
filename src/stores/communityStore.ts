import { create } from 'zustand';
import type { Post } from '../types';

interface CommunityState {
  categories: string[];
  activeCategory: number;
  posts: Post[];
  setActiveCategory: (index: number) => void;
  toggleLike: (postId: string) => void;
}

export const useCommunityStore = create<CommunityState>((set) => ({
  categories: ['全部', '日常', '攻略', '领养', '问答'],
  activeCategory: 0,
  posts: [
    {
      id: '1',
      username: 'CorgiFan_123',
      time: '2小时前',
      tag: '日常',
      content: '今天终于出太阳了！☀️ 带小柯基去公园玩了好久，追飞盘追到停不下来！#柯基 #公园日 #晴天',
      likes: 128,
      comments: 23,
      liked: true,
    },
    {
      id: '2',
      username: 'ShelterHelpers',
      time: '5小时前',
      tag: '领养',
      content: 'Luna 需要一个家！🏠 这只3个月大的小猫咪已打完疫苗，活泼可爱，正在寻找永久的家。如有兴趣请私信我们！#领养代替购买 #小猫咪 #救助',
      likes: 256,
      comments: 45,
      liked: false,
    },
    {
      id: '3',
      username: 'VetDr_Smith',
      time: '1天前',
      tag: '攻略',
      content: '🩺 猫咪突然不吃干粮了怎么办？\n\n可以试试在干粮里拌一些湿粮或温水，增强食物的气味。猫咪是非常依赖嗅觉来进食的动物！\n\n另外要注意观察是否有口腔问题，如果持续几天不吃建议就医。',
      likes: 512,
      comments: 89,
      liked: true,
    },
    {
      id: '4',
      username: '狗子日记',
      time: '2天前',
      tag: '日常',
      content: '新入手的小黄鸭玩具，我家二哈爱不释手 🦆 已经叼着睡了两晚了哈哈哈',
      likes: 89,
      comments: 12,
      liked: false,
    },
  ],
  setActiveCategory: (index) => set({ activeCategory: index }),
  toggleLike: (postId) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post
      ),
    })),
}));
