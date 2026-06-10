import { useEffect } from 'react';
import { Card } from '../../components/ui/Card';
import { useMovementStore } from '../../stores/movementStore';
import { useConfigStore } from '../../stores/configStore';
import { formatCurrency, getCurrentMonth, getCurrentYear, getMonthName } from '../../utils/formatters';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

export default function Dashboard() {
  const { movements, fetchMovements, isLoading } = useMovementStore();
  const { config } = useConfigStore();

  useEffect(() => {
    fetchMovements();
  }, [fetchMovements]);

  const currentMonth = getCurrentMonth();
  const currentYear = getCurrentYear();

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

  const balance = totalIncome - totalExpenses;

  const recentMovements = movements.slice(0, 5);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-graphite-100 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-graphite-900 mb-2">
          {getMonthName(currentMonth)} {currentYear}
        </h2>
        <p className="text-graphite-500">Resumen de tu situación financiera</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-graphite-500 mb-1">Ingresos</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(totalIncome, config?.currency_symbol)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-green-500" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-graphite-500 mb-1">Gastos</p>
              <p className="text-2xl font-bold text-danger-500">
                {formatCurrency(totalExpenses, config?.currency_symbol)}
              </p>
            </div>
            <div className="w-12 h-12 bg-danger-50 rounded-lg flex items-center justify-center">
              <TrendingDown className="text-danger-500" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-graphite-500 mb-1">Balance</p>
              <p className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-danger-500'}`}>
                {formatCurrency(balance, config?.currency_symbol)}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              balance >= 0 ? 'bg-green-50' : 'bg-danger-50'
            }`}>
              <Wallet className={balance >= 0 ? 'text-green-500' : 'text-danger-500'} size={24} />
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-graphite-900 mb-4">Últimos Movimientos</h3>
        {recentMovements.length === 0 ? (
          <p className="text-graphite-500 text-center py-8">
            No hay movimientos registrados este mes
          </p>
        ) : (
          <div className="space-y-3">
            {recentMovements.map((movement) => (
              <div
                key={movement.id}
                className="flex items-center justify-between p-3 bg-graphite-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: movement.category_color + '20' }}
                  >
                    <span
                      className="text-lg"
                      style={{ color: movement.category_color }}
                    >
                      {movement.type === 'I' ? '↑' : '↓'}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-graphite-900">
                      {movement.description || movement.category_name}
                    </p>
                    <p className="text-sm text-graphite-500">
                      {movement.category_name} • {new Date(movement.date).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-semibold ${
                    movement.type === 'I' ? 'text-green-600' : 'text-danger-500'
                  }`}
                >
                  {movement.type === 'I' ? '+' : '-'}
                  {formatCurrency(movement.amount, config?.currency_symbol)}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
