import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useMovementStore } from '../../stores/movementStore';
import { useConfigStore } from '../../stores/configStore';
import { formatCurrency, getCurrentMonth, getCurrentYear, getMonthName } from '../../utils/formatters';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Charts() {
  const { movements, fetchMovements } = useMovementStore();
  const { config } = useConfigStore();

  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth());
  const [currentYear, setCurrentYear] = useState(getCurrentYear());

  useEffect(() => {
    fetchMovements();
  }, [fetchMovements]);

  const monthMovements = movements.filter((m) => {
    const date = new Date(m.date);
    return date.getMonth() + 1 === currentMonth && date.getFullYear() === currentYear;
  });

  const totalIncome = monthMovements
    .filter((m) => m.type === 'I')
    .reduce((sum, m) => sum + m.amount, 0);

  const totalExpenses = monthMovements
    .filter((m) => m.type === 'G')
    .reduce((sum, m) => sum + m.amount, 0);

  const expensesByCategory = monthMovements
    .filter((m) => m.type === 'G')
    .reduce((acc, m) => {
      const category = m.category_name || 'Otros';
      acc[category] = (acc[category] || 0) + m.amount;
      return acc;
    }, {} as Record<string, number>);

  const topCategories = Object.entries(expensesByCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const maxExpense = Math.max(...Object.values(expensesByCategory), 1);

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (currentMonth === 1) {
        setCurrentMonth(12);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 12) {
        setCurrentMonth(1);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-graphite-900">Gráficas</h2>
        <p className="text-graphite-500">Visualiza tus finanzas</p>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => navigateMonth('prev')}
          className="p-2 hover:bg-graphite-100 rounded-lg transition-colors"
        >
          <ChevronLeft size={24} className="text-graphite-600" />
        </button>
        <h3 className="text-lg font-semibold text-graphite-900">
          {getMonthName(currentMonth)} {currentYear}
        </h3>
        <button
          onClick={() => navigateMonth('next')}
          className="p-2 hover:bg-graphite-100 rounded-lg transition-colors"
        >
          <ChevronRight size={24} className="text-graphite-600" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h4 className="text-lg font-semibold text-graphite-900 mb-4">Resumen del Mes</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-graphite-600">Ingresos</span>
                <span className="font-semibold text-green-600">
                  {formatCurrency(totalIncome, config?.currency_symbol)}
                </span>
              </div>
              <div className="w-full h-4 bg-graphite-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${totalIncome > 0 ? 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-graphite-600">Gastos</span>
                <span className="font-semibold text-danger-500">
                  {formatCurrency(totalExpenses, config?.currency_symbol)}
                </span>
              </div>
              <div className="w-full h-4 bg-graphite-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-danger-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-graphite-100">
              <div className="flex justify-between items-center">
                <span className="text-graphite-600 font-medium">Balance</span>
                <span
                  className={`font-bold text-xl ${
                    totalIncome - totalExpenses >= 0 ? 'text-green-600' : 'text-danger-500'
                  }`}
                >
                  {formatCurrency(totalIncome - totalExpenses, config?.currency_symbol)}
                </span>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h4 className="text-lg font-semibold text-graphite-900 mb-4">Gastos por Categoría</h4>
          {topCategories.length === 0 ? (
            <p className="text-graphite-500 text-center py-8">
              No hay gastos registrados este mes
            </p>
          ) : (
            <div className="space-y-4">
              {topCategories.map(([category, amount], index) => {
                const colors = ['#E74C3C', '#3498DB', '#9B59B6', '#F39C12', '#1ABC9C'];
                return (
                  <div key={category}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-graphite-600">{category}</span>
                      <span className="font-semibold text-graphite-900">
                        {formatCurrency(amount, config?.currency_symbol)}
                      </span>
                    </div>
                    <div className="w-full h-3 bg-graphite-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(amount / maxExpense) * 100}%`,
                          backgroundColor: colors[index % colors.length],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card className="lg:col-span-2">
          <h4 className="text-lg font-semibold text-graphite-900 mb-4">Comparativa Ingresos vs Gastos</h4>
          {movements.length === 0 ? (
            <p className="text-graphite-500 text-center py-8">
              No hay datos para mostrar
            </p>
          ) : (
            <div className="flex items-end justify-center gap-8 h-64 px-4">
              <div className="flex flex-col items-center gap-2">
                <div className="w-24 bg-green-100 rounded-t-lg relative" style={{ height: '200px' }}>
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-green-500 rounded-t-lg transition-all duration-500"
                    style={{
                      height: `${totalIncome > 0 ? 100 : 0}%`,
                    }}
                  />
                </div>
                <span className="text-sm font-medium text-graphite-600">Ingresos</span>
                <span className="text-sm font-bold text-green-600">
                  {formatCurrency(totalIncome, config?.currency_symbol)}
                </span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-24 bg-danger-100 rounded-t-lg relative" style={{ height: '200px' }}>
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-danger-500 rounded-t-lg transition-all duration-500"
                    style={{
                      height: `${totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0}%`,
                    }}
                  />
                </div>
                <span className="text-sm font-medium text-graphite-600">Gastos</span>
                <span className="text-sm font-bold text-danger-500">
                  {formatCurrency(totalExpenses, config?.currency_symbol)}
                </span>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
