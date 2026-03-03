import { describe, it, expect } from 'vitest';
import { useUserStore } from '../userStore';

describe('userStore', () => {
  it('has initial user data', () => {
    const { user } = useUserStore.getState();
    expect(user.name).toBe('旺财的铲屎官');
    expect(user.id).toBe('PH2024001');
  });

  it('starts logged out', () => {
    expect(useUserStore.getState().isLoggedIn).toBe(false);
  });

  it('logs in', () => {
    useUserStore.getState().login();
    expect(useUserStore.getState().isLoggedIn).toBe(true);
  });

  it('logs out', () => {
    useUserStore.getState().login();
    useUserStore.getState().logout();
    expect(useUserStore.getState().isLoggedIn).toBe(false);
  });

  it('updates user', () => {
    useUserStore.getState().updateUser({ name: '新名字' });
    expect(useUserStore.getState().user.name).toBe('新名字');
  });
});
