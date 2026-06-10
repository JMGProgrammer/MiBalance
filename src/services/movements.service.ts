import { sql } from './db';
import type { Movement, CreateMovementDTO, MovementFilters } from '../types/movement';

// Datos de demostración
const DEMO_MOVEMENTS: Movement[] = [
  { id: 1, type: 'I', amount: 3500, description: 'Salario mensual', date: '2026-06-01', category_id: 8, category_name: 'Salario', category_color: '#2ECC71', currency: 'USD', created_at: '2026-06-01T10:00:00Z', updated_at: '2026-06-01T10:00:00Z' },
  { id: 2, type: 'G', amount: 45.50, description: 'Supermercado', date: '2026-06-03', category_id: 1, category_name: 'Alimentación', category_color: '#E74C3C', currency: 'USD', created_at: '2026-06-03T14:30:00Z', updated_at: '2026-06-03T14:30:00Z' },
  { id: 3, type: 'G', amount: 25, description: 'Gasolina', date: '2026-06-05', category_id: 2, category_name: 'Transporte', category_color: '#3498DB', currency: 'USD', created_at: '2026-06-05T08:15:00Z', updated_at: '2026-06-05T08:15:00Z' },
  { id: 4, type: 'G', amount: 15, description: 'Netflix y Spotify', date: '2026-06-07', category_id: 3, category_name: 'Entretenimiento', category_color: '#9B59B6', currency: 'USD', created_at: '2026-06-07T20:00:00Z', updated_at: '2026-06-07T20:00:00Z' },
];

const localMovements = [...DEMO_MOVEMENTS];
let movementIdCounter = DEMO_MOVEMENTS.length + 1;

export const movementsService = {
  async getAll(filters?: MovementFilters): Promise<Movement[]> {
    if (!sql) {
      let result = [...localMovements];
      if (filters?.type) result = result.filter(m => m.type === filters.type);
      if (filters?.category_id) result = result.filter(m => m.category_id === filters.category_id);
      if (filters?.date_from) result = result.filter(m => m.date >= filters.date_from!);
      if (filters?.date_to) result = result.filter(m => m.date <= filters.date_to!);
      if (filters?.search) {
        const search = filters.search.toLowerCase();
        result = result.filter(m =>
          m.description?.toLowerCase().includes(search) ||
          m.category_name?.toLowerCase().includes(search)
        );
      }
      return result;
    }

    try {
      let baseQuery = `
        SELECT m.*, c.name as category_name, c.color as category_color
        FROM movements m
        JOIN categories c ON m.category_id = c.id
      `;
      const conditions: string[] = [];
      const values: (string | number)[] = [];

      if (filters?.type) {
        conditions.push(`m.type = $${values.length + 1}`);
        values.push(filters.type);
      }
      if (filters?.category_id) {
        conditions.push(`m.category_id = $${values.length + 1}`);
        values.push(filters.category_id);
      }
      if (filters?.date_from) {
        conditions.push(`m.date >= $${values.length + 1}`);
        values.push(filters.date_from);
      }
      if (filters?.date_to) {
        conditions.push(`m.date <= $${values.length + 1}`);
        values.push(filters.date_to);
      }
      if (filters?.search) {
        conditions.push(`(m.description ILIKE $${values.length + 1} OR c.name ILIKE $${values.length + 1})`);
        values.push(`%${filters.search}%`);
      }

      if (conditions.length > 0) {
        baseQuery += ` WHERE ${conditions.join(' AND ')}`;
      }
      baseQuery += ` ORDER BY m.date DESC, m.created_at DESC`;

      const result = await sql.query(baseQuery, values);
      return result as Movement[];
    } catch (error) {
      console.error('Error al obtener movimientos:', error);
      return localMovements;
    }
  },

  async create(data: CreateMovementDTO): Promise<Movement> {
    if (!sql) {
      const newMovement: Movement = {
        id: movementIdCounter++,
        ...data,
        category_name: 'Categoría',
        category_color: '#95A5A6',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      localMovements.unshift(newMovement);
      return newMovement;
    }

    try {
      const [result] = await sql`
        INSERT INTO movements (type, amount, description, date, category_id, currency)
        VALUES (${data.type}, ${data.amount}, ${data.description || null}, ${data.date}, ${data.category_id}, ${data.currency})
        RETURNING *
      `;
      return result as Movement;
    } catch (error) {
      console.error('Error al crear movimiento:', error);
      throw error;
    }
  },

  async update(id: number, data: Partial<CreateMovementDTO>): Promise<Movement> {
    if (!sql) {
      const index = localMovements.findIndex(m => m.id === id);
      if (index === -1) throw new Error('Movimiento no encontrado');
      localMovements[index] = { ...localMovements[index], ...data, updated_at: new Date().toISOString() };
      return localMovements[index];
    }

    try {
      const [result] = await sql`
        UPDATE movements
        SET type = COALESCE(${data.type}, type),
            amount = COALESCE(${data.amount}, amount),
            description = ${data.description ?? null},
            date = COALESCE(${data.date}, date),
            category_id = COALESCE(${data.category_id}, category_id),
            currency = COALESCE(${data.currency}, currency),
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ${id}
        RETURNING *
      `;
      return result as Movement;
    } catch (error) {
      console.error('Error al actualizar movimiento:', error);
      throw error;
    }
  },

  async delete(id: number): Promise<void> {
    if (!sql) {
      const index = localMovements.findIndex(m => m.id === id);
      if (index !== -1) localMovements.splice(index, 1);
      return;
    }

    try {
      await sql`DELETE FROM movements WHERE id = ${id}`;
    } catch (error) {
      console.error('Error al eliminar movimiento:', error);
      throw error;
    }
  },

  async getMonthlySummary(month: number, year: number) {
    if (!sql) {
      const monthMovements = localMovements.filter(m => {
        const d = new Date(m.date);
        return d.getMonth() + 1 === month && d.getFullYear() === year;
      });
      const income = monthMovements.filter(m => m.type === 'I').reduce((sum, m) => sum + m.amount, 0);
      const expenses = monthMovements.filter(m => m.type === 'G').reduce((sum, m) => sum + m.amount, 0);
      return { income, expenses, balance: income - expenses };
    }

    try {
      const result = await sql`
        SELECT type, SUM(amount) as total
        FROM movements
        WHERE EXTRACT(MONTH FROM date) = ${month} AND EXTRACT(YEAR FROM date) = ${year}
        GROUP BY type
      `;
      interface TypeTotal { type: string; total: string | number }
      const income = Number(result.find((r: TypeTotal) => r.type === 'I')?.total || 0);
      const expenses = Number(result.find((r: TypeTotal) => r.type === 'G')?.total || 0);
      return { income, expenses, balance: income - expenses };
    } catch {
      return { income: 0, expenses: 0, balance: 0 };
    }
  },
};
