import type { CreateCategoryDTO } from '../types/category';

export const DEFAULT_CATEGORIES: CreateCategoryDTO[] = [
  // Gastos
  { name: 'Alimentación', type: 'G', icon: 'utensils', color: '#E74C3C' },
  { name: 'Transporte', type: 'G', icon: 'car', color: '#3498DB' },
  { name: 'Entretenimiento', type: 'G', icon: 'film', color: '#9B59B6' },
  { name: 'Salud', type: 'G', icon: 'heart', color: '#E91E63' },
  { name: 'Educación', type: 'G', icon: 'book', color: '#00BCD4' },
  { name: 'Servicios', type: 'G', icon: 'wifi', color: '#FF9800' },
  { name: 'Otros Gastos', type: 'G', icon: 'more-horizontal', color: '#95A5A6' },
  // Ingresos
  { name: 'Salario', type: 'I', icon: 'briefcase', color: '#2ECC71' },
  { name: 'Inversiones', type: 'I', icon: 'trending-up', color: '#1ABC9C' },
  { name: 'Otros Ingresos', type: 'I', icon: 'more-horizontal', color: '#27AE60' },
];
