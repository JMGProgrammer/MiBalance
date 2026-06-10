export interface Budget {
  id: number;
  category_id: number;
  category_name?: string;
  category_color?: string;
  amount_limit: number;
  month: number;
  year: number;
  spent?: number;
  percentage?: number;
  created_at: string;
}

export type CreateBudgetDTO = Omit<Budget, 'id' | 'created_at' | 'category_name' | 'category_color' | 'spent' | 'percentage'>;
