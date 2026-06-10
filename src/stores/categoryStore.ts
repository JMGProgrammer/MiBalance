import { create } from 'zustand';
import type { Category, CreateCategoryDTO } from '../types/category';
import { categoriesService } from '../services/categories.service';

interface CategoryState {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
  addCategory: (data: CreateCategoryDTO) => Promise<void>;
  updateCategory: (id: number, data: Partial<CreateCategoryDTO>) => Promise<void>;
  deleteCategory: (id: number) => Promise<void>;
  clearError: () => void;
}

export const useCategoryStore = create<CategoryState>((set) => ({
  categories: [],
  isLoading: false,
  error: null,

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const categories = await categoriesService.getAll();
      set({ categories, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al cargar categorías',
        isLoading: false
      });
    }
  },

  addCategory: async (data) => {
    try {
      const newCategory = await categoriesService.create(data);
      set((state) => ({ categories: [...state.categories, newCategory] }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al crear categoría'
      });
      throw error;
    }
  },

  updateCategory: async (id, data) => {
    try {
      const updated = await categoriesService.update(id, data);
      set((state) => ({
        categories: state.categories.map((c) => (c.id === id ? updated : c))
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al actualizar categoría'
      });
      throw error;
    }
  },

  deleteCategory: async (id) => {
    try {
      await categoriesService.delete(id);
      set((state) => ({
        categories: state.categories.filter((c) => c.id !== id)
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error al eliminar categoría'
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
