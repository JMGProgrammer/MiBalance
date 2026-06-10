import { create } from 'zustand';
import type { Movement, CreateMovementDTO, MovementFilters } from '../types/movement';
import { movementsService } from '../services/movements.service';

interface MovementState {
  movements: Movement[];
  filters: MovementFilters;
  isLoading: boolean;
  error: string | null;
  fetchMovements: () => Promise<void>;
  addMovement: (data: CreateMovementDTO) => Promise<void>;
  updateMovement: (id: number, data: Partial<CreateMovementDTO>) => Promise<void>;
  deleteMovement: (id: number) => Promise<void>;
  setFilters: (filters: MovementFilters) => void;
  clearError: () => void;
}

export const useMovementStore = create<MovementState>((set) => ({
  movements: [],
  filters: {},
  isLoading: false,
  error: null,

  fetchMovements: async () => {
    set({ isLoading: true, error: null });
    try {
      const movements = await movementsService.getAll();
      set({ movements, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al cargar movimientos',
        isLoading: false
      });
    }
  },

  addMovement: async (data) => {
    try {
      const newMovement = await movementsService.create(data);
      set((state) => ({ movements: [newMovement, ...state.movements] }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al crear movimiento'
      });
      throw error;
    }
  },

  updateMovement: async (id, data) => {
    try {
      const updated = await movementsService.update(id, data);
      set((state) => ({
        movements: state.movements.map((m) => (m.id === id ? updated : m))
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al actualizar movimiento'
      });
      throw error;
    }
  },

  deleteMovement: async (id) => {
    try {
      await movementsService.delete(id);
      set((state) => ({
        movements: state.movements.filter((m) => m.id !== id)
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al eliminar movimiento'
      });
      throw error;
    }
  },

  setFilters: (filters) => set({ filters }),

  clearError: () => set({ error: null }),
}));
