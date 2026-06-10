import { sql } from './db';
import type { Category, CreateCategoryDTO } from '../types/category';

const DEMO_CATEGORIES: Category[] = [
  { id: 1, name: 'Alimentación', type: 'G', icon: 'utensils', color: '#E74C3C', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 2, name: 'Transporte', type: 'G', icon: 'car', color: '#3498DB', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 3, name: 'Entretenimiento', type: 'G', icon: 'film', color: '#9B59B6', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 4, name: 'Salud', type: 'G', icon: 'heart', color: '#E91E63', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 5, name: 'Educación', type: 'G', icon: 'book', color: '#00BCD4', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 6, name: 'Servicios', type: 'G', icon: 'wifi', color: '#FF9800', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 7, name: 'Otros Gastos', type: 'G', icon: 'more-horizontal', color: '#95A5A6', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 8, name: 'Salario', type: 'I', icon: 'briefcase', color: '#2ECC71', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 9, name: 'Inversiones', type: 'I', icon: 'trending-up', color: '#1ABC9C', is_default: true, created_at: '2026-06-08T00:00:00Z' },
  { id: 10, name: 'Otros Ingresos', type: 'I', icon: 'more-horizontal', color: '#27AE60', is_default: true, created_at: '2026-06-08T00:00:00Z' },
];

const localCategories = [...DEMO_CATEGORIES];
let categoryIdCounter = DEMO_CATEGORIES.length + 1;

export const categoriesService = {
  async getAll(): Promise<Category[]> {
    if (!sql) return localCategories;

    try {
      return await sql`SELECT * FROM categories ORDER BY type, name` as Category[];
    } catch (error) {
      console.error('Error:', error);
      return localCategories;
    }
  },

  async getById(id: number): Promise<Category | null> {
    if (!sql) return localCategories.find(c => c.id === id) || null;

    try {
      const [result] = await sql`SELECT * FROM categories WHERE id = ${id}`;
      return (result as Category) || null;
    } catch {
      return null;
    }
  },

  async create(data: CreateCategoryDTO): Promise<Category> {
    if (!sql) {
      const newCategory: Category = { id: categoryIdCounter++, ...data, is_default: false, created_at: new Date().toISOString() };
      localCategories.push(newCategory);
      return newCategory;
    }

    const [result] = await sql`
      INSERT INTO categories (name, type, icon, color)
      VALUES (${data.name}, ${data.type}, ${data.icon || null}, ${data.color || null})
      RETURNING *
    `;
    return result as Category;
  },

  async update(id: number, data: Partial<CreateCategoryDTO>): Promise<Category> {
    if (!sql) {
      const index = localCategories.findIndex(c => c.id === id);
      if (index === -1) throw new Error('No encontrada');
      localCategories[index] = { ...localCategories[index], ...data };
      return localCategories[index];
    }

    const [result] = await sql`
      UPDATE categories
      SET name = COALESCE(${data.name}, name),
          type = COALESCE(${data.type}, type),
          icon = ${data.icon ?? null},
          color = ${data.color ?? null}
      WHERE id = ${id}
      RETURNING *
    `;
    return result as Category;
  },

  async delete(id: number): Promise<void> {
    if (!sql) {
      const index = localCategories.findIndex(c => c.id === id);
      if (index !== -1) localCategories.splice(index, 1);
      return;
    }

    await sql`DELETE FROM categories WHERE id = ${id}`;
  },
};
