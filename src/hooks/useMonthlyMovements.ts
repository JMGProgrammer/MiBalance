import { useMemo } from 'react';
import { useMovementStore } from '../stores/movementStore';
import { getCurrentMonth, getCurrentYear } from '../utils/formatters';

export function useMonthlyMovements(month?: number, year?: number) {
  const { movements, isLoading, error } = useMovementStore();

  const targetMonth = month || getCurrentMonth();
  const targetYear = year || getCurrentYear();

  const monthlyMovements = useMemo(() => {
    return movements.filter(m => {
      const date = new Date(m.date);
      return date.getMonth() + 1 === targetMonth && date.getFullYear() === targetYear;
    });
  }, [movements, targetMonth, targetYear]);

  const totalIncome = useMemo(() =>
    monthlyMovements.filter(m => m.type === 'I').reduce((sum, m) => sum + m.amount, 0),
    [monthlyMovements]
  );

  const totalExpenses = useMemo(() =>
    monthlyMovements.filter(m => m.type === 'G').reduce((sum, m) => sum + m.amount, 0),
    [monthlyMovements]
  );

  const balance = totalIncome - totalExpenses;

  return { monthlyMovements, totalIncome, totalExpenses, balance, isLoading, error };
}
