export interface Category {
  id: number;
  name: string;
  type: 'I' | 'G';
  icon?: string;
  color?: string;
  is_default: boolean;
  created_at: string;
}

export type CreateCategoryDTO = Omit<Category, 'id' | 'is_default' | 'created_at'>;
