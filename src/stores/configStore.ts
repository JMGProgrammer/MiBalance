import { create } from 'zustand';
import type { Config } from '../types/config';
import { configService } from '../services/config.service';

interface ConfigState {
  config: Config | null;
  isLoading: boolean;
  error: string | null;
  fetchConfig: () => Promise<void>;
  updateConfig: (currencyCode: string, currencySymbol: string) => Promise<void>;
  clearError: () => void;
}

export const useConfigStore = create<ConfigState>((set) => ({
  config: null,
  isLoading: false,
  error: null,

  fetchConfig: async () => {
    set({ isLoading: true, error: null });
    try {
      const config = await configService.get();
      set({ config, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al cargar configuración',
        isLoading: false
      });
    }
  },

  updateConfig: async (currencyCode, currencySymbol) => {
    try {
      const config = await configService.update(currencyCode, currencySymbol);
      set({ config });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al actualizar configuración'
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
