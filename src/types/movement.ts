export interface Movement {
  id: number;
  type: 'I' | 'G';
  amount: number;
  description?: string;
  date: string;
  category_id: number;
  category_name?: string;
  category_color?: string;
  currency: string;
  created_at: string;
  updated_at: string;
}

export type CreateMovementDTO = Omit<Movement, 'id' | 'created_at' | 'updated_at' | 'category_name' | 'category_color'>;

export interface MovementFilters {
  type?: 'I' | 'G';
  category_id?: number;
  date_from?: string;
  date_to?: string;
  search?: string;
}
