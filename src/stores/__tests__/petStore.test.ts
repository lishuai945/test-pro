import { describe, it, expect, beforeEach } from 'vitest';
import { usePetStore } from '../petStore';

describe('petStore', () => {
  beforeEach(() => {
    usePetStore.setState({
      activeTab: 0,
      pets: usePetStore.getState().pets,
      currentPet: usePetStore.getState().currentPet,
      healthRecords: usePetStore.getState().healthRecords,
      photos: usePetStore.getState().photos,
    });
  });

  it('has initial pet data', () => {
    const { currentPet } = usePetStore.getState();
    expect(currentPet).not.toBeNull();
    expect(currentPet!.name).toBe('旺财');
    expect(currentPet!.breed).toBe('金毛寻回犬');
  });

  it('sets active tab', () => {
    usePetStore.getState().setActiveTab(2);
    expect(usePetStore.getState().activeTab).toBe(2);
  });

  it('adds health record', () => {
    const before = usePetStore.getState().healthRecords.length;
    usePetStore.getState().addHealthRecord({
      icon: 'vaccines',
      title: '新疫苗',
      value: '测试',
      time: '今天',
      color: '#2bee5b',
    });
    expect(usePetStore.getState().healthRecords.length).toBe(before + 1);
    expect(usePetStore.getState().healthRecords[0].title).toBe('新疫苗');
  });

  it('adds photo', () => {
    const before = usePetStore.getState().photos.length;
    usePetStore.getState().addPhoto({ id: 99, color: '#fff' });
    expect(usePetStore.getState().photos.length).toBe(before + 1);
  });
});
