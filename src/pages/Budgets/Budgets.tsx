import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/common/Toast';
import { useBudgetStore } from '../../stores/budgetStore';
import { useCategoryStore } from '../../stores/categoryStore';
import { useConfigStore } from '../../stores/configStore';
import { useToast } from '../../hooks/useToast';
import { formatCurrency, getCurrentMonth, getCurrentYear, getMonthName } from '../../utils/formatters';
import { Plus, Edit2, Trash2, AlertTriangle } from 'lucide-react';
import type { Budget } from '../../types/budget';

export default function Budgets() {
  const { budgets, fetchBudgets, addBudget, deleteBudget, isLoading } = useBudgetStore();
  const { categories, fetchCategories } = useCategoryStore();
  const { config } = useConfigStore();
  const { toasts, addToast, removeToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);

  const [formData, setFormData] = useState({
    category_id: '',
    amount_limit: '',
  });

  const currentMonth = getCurrentMonth();
  const currentYear = getCurrentYear();

  useEffect(() => {
    fetchBudgets(currentMonth, currentYear);
    fetchCategories();
  }, [fetchBudgets, fetchCategories, currentMonth, currentYear]);

  const expenseCategories = categories.filter((c) => c.type === 'G');

  const handleCreate = async () => {
    if (!formData.category_id) {
      addToast('Selecciona una categoría', 'error');
      return;
    }
    if (!formData.amount_limit || parseFloat(formData.amount_limit) <= 0) {
      addToast('El límite debe ser mayor a 0', 'error');
      return;
    }

    try {
      await addBudget({
        category_id: parseInt(formData.category_id),
        amount_limit: parseFloat(formData.amount_limit),
        month: currentMonth,
        year: currentYear,
      });

      setIsModalOpen(false);
      setFormData({ category_id: '', amount_limit: '' });
      addToast('Presupuesto creado correctamente', 'success');
    } catch {
      addToast('Error al crear el presupuesto', 'error');
    }
  };

  const handleDelete = async () => {
    if (selectedBudget) {
      try {
        await deleteBudget(selectedBudget.id);
        setIsDeleteModalOpen(false);
        setSelectedBudget(null);
        addToast('Presupuesto eliminado', 'success');
      } catch {
        addToast('Error al eliminar el presupuesto', 'error');
      }
    }
  };

  const getPercentage = (spent: number, limit: number) => {
    return Math.min((spent / limit) * 100, 100);
  };

  const getAlertLevel = (percentage: number) => {
    if (percentage >= 100) return 'error';
    if (percentage >= 80) return 'warning';
    return 'normal';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-graphite-900">Presupuestos</h2>
          <p className="text-graphite-500">
            {getMonthName(currentMonth)} {currentYear}
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={18} className="mr-2" />
          Nuevo Presupuesto
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-graphite-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : budgets.length === 0 ? (
        <Card>
          <p className="text-graphite-500 text-center py-8">
            No hay presupuestos definidos para este mes
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {budgets.map((budget) => {
            const percentage = getPercentage(budget.spent || 0, budget.amount_limit);
            const alertLevel = getAlertLevel(percentage);

            return (
              <Card key={budget.id} className="relative">
                {alertLevel !== 'normal' && (
                  <div
                    className={`absolute top-4 right-4 p-1 rounded-full ${
                      alertLevel === 'error' ? 'bg-danger-100' : 'bg-warning-100'
                    }`}
                  >
                    <AlertTriangle
                      size={16}
                      className={alertLevel === 'error' ? 'text-danger-500' : 'text-warning-500'}
                    />
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: budget.category_color + '20' }}
                  >
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: budget.category_color }}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-graphite-900">{budget.category_name}</h4>
                    <p className="text-sm text-graphite-500">Presupuesto mensual</p>
                  </div>
                </div>

                <div className="mb-4">
                  <ProgressBar
                    value={budget.spent || 0}
                    max={budget.amount_limit}
                    color={budget.category_color}
                  />
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-graphite-500">
                    Gastado: {formatCurrency(budget.spent || 0, config?.currency_symbol)}
                  </span>
                  <span className="text-graphite-500">
                    Límite: {formatCurrency(budget.amount_limit, config?.currency_symbol)}
                  </span>
                </div>

                <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-graphite-100">
                  <button className="p-2 text-graphite-400 hover:text-graphite-600 hover:bg-graphite-50 rounded-lg transition-colors">
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedBudget(budget);
                      setIsDeleteModalOpen(true);
                    }}
                    className="p-2 text-graphite-400 hover:text-danger-500 hover:bg-danger-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nuevo Presupuesto">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-graphite-700 mb-1">
              Categoría
            </label>
            <select
              value={formData.category_id}
              onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              className="w-full px-3 py-2 border border-graphite-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Seleccionar categoría</option>
              {expenseCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Límite mensual"
            type="number"
            placeholder="0.00"
            value={formData.amount_limit}
            onChange={(e) => setFormData({ ...formData, amount_limit: e.target.value })}
          />

          <div className="flex gap-3 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">
              Cancelar
            </Button>
            <Button onClick={handleCreate} className="flex-1">
              Guardar
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Eliminar Presupuesto"
      >
        <div className="space-y-4">
          <p className="text-graphite-600">
            ¿Estás seguro de que deseas eliminar este presupuesto?
          </p>

          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => setIsDeleteModalOpen(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button variant="danger" onClick={handleDelete} className="flex-1">
              Eliminar
            </Button>
          </div>
        </div>
      </Modal>

      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          type={toast.type}
          message={toast.message}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}
