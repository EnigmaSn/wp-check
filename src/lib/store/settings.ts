import { create } from 'zustand';
import type { WpSettings } from '@/lib/wp/types';
import { getWpClient } from '@/lib/wp/client';

// === Settings Store State ===

interface SettingsState {
  settings: WpSettings | null;
  loading: boolean;
  error: string | null;
}

// === Settings Store Actions ===

interface SettingsActions {
  fetchSettings: () => Promise<void>;
  updateSetting: <K extends keyof WpSettings>(key: K, value: WpSettings[K]) => void;
  reset: () => void;
}

// === Initial State ===

const initialState: SettingsState = {
  settings: null,
  loading: false,
  error: null,
};

// === Store ===

export const useSettingsStore = create<SettingsState & SettingsActions>((set, get) => ({
  ...initialState,

  fetchSettings: async () => {
    set({ loading: true, error: null });
    try {
      const client = getWpClient();
      if (!client) {
        throw new Error('WordPress client not initialized');
      }
      const settings = await client.getSettings();
      set({ settings, loading: false });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      set({ error: message, loading: false });
    }
  },

  updateSetting: <K extends keyof WpSettings>(key: K, value: WpSettings[K]) => {
    const current = get().settings;
    if (current) {
      set({
        settings: {
          ...current,
          [key]: value,
        },
      });
    }
  },

  reset: () => {
    set(initialState);
  },
}));