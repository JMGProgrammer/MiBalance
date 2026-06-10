import { sql } from './db';
import type { Budget, CreateBudgetDTO } from '../types/budget';
import { getCurrentMonth, getCurrentYear } from '../utils/formatters';

const DEMO_BUDGETS: Budget[] = [
  { id: 1, category_id: 1, category_name: 'Alimentación', category_color: '#E74C3C', amount_limit: 500, month: 6, year: 2026, spent: 45.50, percentage: 9.1, created_at: '2026-06-01T00:00:00Z' },
  { id: 2, category_id: 2, category_name: 'Transporte', category_color: '#3498DB', amount_limit: 200, month: 6, year: 2026, spent: 25, percentage: 12.5, created_at: '2026-06-01T00:00:00Z' },
  { id: 3, category_id: 3, category_name: 'Entretenimiento', category_color: '#9B59B6', amount_limit: 100, month: 6, year: 2026, spent: 15, percentage: 15, created_at: '2026-06-01T00:00:00Z' },
];

const localBudgets = [...DEMO_BUDGETS];
let budgetIdCounter = DEMO_BUDGETS.length + 1;

export const budgetsService = {
  async getAll(month?: number, year?: number): Promise<Budget[]> {
    if (!sql) {
      return localBudgets.filter(b => {
        if (month && b.month !== month) return false;
        if (year && b.year !== year) return false;
        return true;
      });
    }

    try {
      return await sql`
        SELECT b.*, c.name as category_name, c.color as category_color
        FROM budgets b
        JOIN categories c ON b.category_id = c.id
        WHERE b.month = ${month || getCurrentMonth()} AND b.year = ${year || getCurrentYear()}
        ORDER BY c.name
      ` as Budget[];
    } catch {
      return localBudgets;
    }
  },

  async create(data: CreateBudgetDTO): Promise<Budget> {
    if (!sql) {
      const newBudget: Budget = { id: budgetIdCounter++, ...data, category_name: 'Categoría', category_color: '#95A5A6', spent: 0, percentage: 0, created_at: new Date().toISOString() };
      localBudgets.push(newBudget);
      return newBudget;
    }

    const [result] = await sql`
      INSERT INTO budgets (category_id, amount_limit, month, year)
      VALUES (${data.category_id}, ${data.amount_limit}, ${data.month}, ${data.year})
      RETURNING *
    `;
    return result as Budget;
  },

  async update(id: number, data: Partial<CreateBudgetDTO>): Promise<Budget> {
    if (!sql) {
      const index = localBudgets.findIndex(b => b.id === id);
      if (index === -1) throw new Error('No encontrado');
      localBudgets[index] = { ...localBudgets[index], ...data };
      return localBudgets[index];
    }

    const [result] = await sql`
      UPDATE budgets
      SET amount_limit = COALESCE(${data.amount_limit}, amount_limit)
      WHERE id = ${id}
      RETURNING *
    `;
    return result as Budget;
  },

  async delete(id: number): Promise<void> {
    if (!sql) {
      const index = localBudgets.findIndex(b => b.id === id);
      if (index !== -1) localBudgets.splice(index, 1);
      return;
    }

    await sql`DELETE FROM budgets WHERE id = ${id}`;
  },
};
