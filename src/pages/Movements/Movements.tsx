import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/common/Toast';
import { useMovementStore } from '../../stores/movementStore';
import { useCategoryStore } from '../../stores/categoryStore';
import { useConfigStore } from '../../stores/configStore';
import { formatCurrency } from '../../utils/formatters';
import { Plus, Edit2, Trash2, Search, Filter, Download, FileText } from 'lucide-react';
import { downloadCSV } from '../../utils/csv';
import { generatePDF } from '../../utils/pdf';
import { getCurrentMonth, getCurrentYear, getMonthName } from '../../utils/formatters';
import { useToast } from '../../hooks/useToast';
import { DEFAULTS } from '../../constants/defaults';
import type { Movement } from '../../types/movement';

export default function Movements() {
  const { movements, fetchMovements, addMovement, deleteMovement, isLoading } = useMovementStore();
  const { categories, fetchCategories } = useCategoryStore();
  const { config } = useConfigStore();
  const { toasts, addToast, removeToast } = useToast();
  const [searchParams] = useSearchParams();

  const [isModalOpen, setIsModalOpen] = useState(() => searchParams.get('new') === 'true');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedMovement, setSelectedMovement] = useState<Movement | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('');

  const [formData, setFormData] = useState({
    type: 'G' as 'I' | 'G',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    category_id: '',
  });

  useEffect(() => {
    fetchMovements();
    fetchCategories();
  }, [fetchMovements, fetchCategories]);

  const filteredMovements = movements.filter((movement) => {
    const matchesSearch =
      movement.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movement.category_name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType ? movement.type === filterType : true;
    return matchesSearch && matchesType;
  });

  const handleCreate = async () => {
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      addToast('El monto debe ser mayor a 0', 'error');
      return;
    }
    if (!formData.category_id) {
      addToast('Selecciona una categoría', 'error');
      return;
    }
    if (!formData.date) {
      addToast('Selecciona una fecha', 'error');
      return;
    }

    try {
      await addMovement({
        type: formData.type,
        amount: parseFloat(formData.amount),
        description: formData.description || undefined,
        date: formData.date,
        category_id: parseInt(formData.category_id),
        currency: config?.currency_code || DEFAULTS.CURRENCY_CODE,
      });

      setIsModalOpen(false);
      setFormData({
        type: 'G',
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        category_id: '',
      });
      addToast('Movimiento creado correctamente', 'success');
    } catch {
      addToast('Error al crear el movimiento', 'error');
    }
  };

  const handleDelete = async () => {
    if (selectedMovement) {
      try {
        await deleteMovement(selectedMovement.id);
        setIsDeleteModalOpen(false);
        setSelectedMovement(null);
        addToast('Movimiento eliminado', 'success');
      } catch {
        addToast('Error al eliminar el movimiento', 'error');
      }
    }
  };

  const handleExportCSV = () => {
    downloadCSV(filteredMovements);
  };

  const handleExportPDF = () => {
    const month = getCurrentMonth();
    const year = getCurrentYear();
    const totalIncome = filteredMovements
      .filter(m => m.type === 'I')
      .reduce((sum, m) => sum + m.amount, 0);
    const totalExpenses = filteredMovements
      .filter(m => m.type === 'G')
      .reduce((sum, m) => sum + m.amount, 0);

    generatePDF({
      period: `${getMonthName(month)} ${year}`,
      movements: filteredMovements,
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      currencySymbol: config?.currency_symbol || DEFAULTS.CURRENCY_SYMBOL,
    });
  };

  const expenseCategories = categories.filter((c) => c.type === 'G');
  const incomeCategories = categories.filter((c) => c.type === 'I');
  const currentCategories = formData.type === 'G' ? expenseCategories : incomeCategories;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-graphite-900">Movimientos</h2>
          <p className="text-graphite-500">Gestiona tus ingresos y gastos</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={18} className="mr-2" />
          Nuevo Movimiento
        </Button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-graphite-400" size={18} />
            <Input
              placeholder="Buscar movimientos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-graphite-500" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-graphite-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Todos</option>
              <option value="I">Ingresos</option>
              <option value="G">Gastos</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={handleExportCSV}>
              <Download size={16} className="mr-1" />
              CSV
            </Button>
            <Button variant="secondary" onClick={handleExportPDF}>
              <FileText size={16} className="mr-1" />
              PDF
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 bg-graphite-50 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : filteredMovements.length === 0 ? (
          <p className="text-graphite-500 text-center py-8">
            No se encontraron movimientos
          </p>
        ) : (
          <div className="space-y-3">
            {filteredMovements.map((movement) => (
              <div
                key={movement.id}
                className="flex items-center justify-between p-4 bg-graphite-50 rounded-lg hover:bg-graphite-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: movement.category_color + '20' }}
                  >
                    <span
                      className="text-xl"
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

                <div className="flex items-center gap-4">
                  <span
                    className={`font-semibold text-lg ${
                      movement.type === 'I' ? 'text-green-600' : 'text-danger-500'
                    }`}
                  >
                    {movement.type === 'I' ? '+' : '-'}
                    {formatCurrency(movement.amount, config?.currency_symbol)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button className="p-2 text-graphite-400 hover:text-graphite-600 hover:bg-graphite-200 rounded-lg transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedMovement(movement);
                        setIsDeleteModalOpen(true);
                      }}
                      className="p-2 text-graphite-400 hover:text-danger-500 hover:bg-danger-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nuevo Movimiento">
        <div className="space-y-4">
          <div className="flex gap-2">
            <Button
              variant={formData.type === 'G' ? 'primary' : 'secondary'}
              onClick={() => setFormData({ ...formData, type: 'G', category_id: '' })}
              className="flex-1"
            >
              Gasto
            </Button>
            <Button
              variant={formData.type === 'I' ? 'primary' : 'secondary'}
              onClick={() => setFormData({ ...formData, type: 'I', category_id: '' })}
              className="flex-1"
            >
              Ingreso
            </Button>
          </div>

          <Input
            label="Monto"
            type="number"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          />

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
              {currentCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Fecha"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />

          <Input
            label="Descripción (opcional)"
            placeholder="Descripción del movimiento"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
        title="Eliminar Movimiento"
      >
        <div className="space-y-4">
          <p className="text-graphite-600">
            ¿Estás seguro de que deseas eliminar este movimiento? Esta acción no se puede deshacer.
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
