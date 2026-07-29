import { create } from 'zustand';
import { fetchResources, type Resource } from '@/utils/api';

interface ResourceStore {
  resources: Resource[];
  loading: boolean;
  loadResources: (type?: 'video' | 'image' | 'document') => Promise<void>;
  addResource: (resource: Resource) => void;
  removeResource: (id: string) => void;
  getByType: (type: 'video' | 'image' | 'document') => Resource[];
}

export const useResourceStore = create<ResourceStore>((set, get) => ({
  resources: [],
  loading: false,
  loadResources: async (type) => {
    set({ loading: true });
    try {
      const resources = await fetchResources(type);
      set({ resources, loading: false });
    } catch {
      set({ loading: false });
    }
  },
  addResource: (resource) => {
    set((state) => ({ resources: [resource, ...state.resources] }));
  },
  removeResource: (id) => {
    set((state) => ({ resources: state.resources.filter((r) => r.id !== id) }));
  },
  getByType: (type) => get().resources.filter((r) => r.type === type),
}));
