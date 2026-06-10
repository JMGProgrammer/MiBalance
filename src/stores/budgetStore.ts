import { create } from 'zustand';
import type { Budget, CreateBudgetDTO } from '../types/budget';
import { budgetsService } from '../services/budgets.service';
import { getCurrentMonth, getCurrentYear } from '../utils/formatters';

interface BudgetState {
  budgets: Budget[];
  isLoading: boolean;
  error: string | null;
  fetchBudgets: (month?: number, year?: number) => Promise<void>;
  addBudget: (data: CreateBudgetDTO) => Promise<void>;
  updateBudget: (id: number, data: Partial<CreateBudgetDTO>) => Promise<void>;
  deleteBudget: (id: number) => Promise<void>;
  clearError: () => void;
}

export const useBudgetStore = create<BudgetState>((set) => ({
  budgets: [],
  isLoading: false,
  error: null,

  fetchBudgets: async (month?: number, year?: number) => {
    set({ isLoading: true, error: null });
    try {
      const targetMonth = month || getCurrentMonth();
      const targetYear = year || getCurrentYear();
      const budgets = await budgetsService.getAll(targetMonth, targetYear);
      set({ budgets, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al cargar presupuestos',
        isLoading: false
      });
    }
  },

  addBudget: async (data) => {
    try {
      const newBudget = await budgetsService.create(data);
      set((state) => ({ budgets: [...state.budgets, newBudget] }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al crear presupuesto'
      });
      throw error;
    }
  },

  updateBudget: async (id, data) => {
    try {
      const updated = await budgetsService.update(id, data);
      set((state) => ({
        budgets: state.budgets.map((b) => (b.id === id ? updated : b))
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al actualizar presupuesto'
      });
      throw error;
    }
  },

  deleteBudget: async (id) => {
    try {
      await budgetsService.delete(id);
      set((state) => ({
        budgets: state.budgets.filter((b) => b.id !== id)
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al eliminar presupuesto'
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
