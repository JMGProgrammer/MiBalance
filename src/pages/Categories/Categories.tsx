import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/common/Toast';
import { useCategoryStore } from '../../stores/categoryStore';
import { useToast } from '../../hooks/useToast';
import { Plus, Edit2, Trash2, Tag } from 'lucide-react';
import type { Category } from '../../types/category';

export default function Categories() {
  const { categories, fetchCategories, addCategory, deleteCategory, isLoading } = useCategoryStore();
  const { toasts, addToast, removeToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [activeTab, setActiveTab] = useState<'G' | 'I'>('G');

  const [formData, setFormData] = useState({
    name: '',
    type: 'G' as 'I' | 'G',
    color: '#E74C3C',
  });

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const filteredCategories = categories.filter((c) => c.type === activeTab);

  const handleCreate = async () => {
    if (!formData.name.trim()) {
      addToast('El nombre es obligatorio', 'error');
      return;
    }
    if (formData.name.length > 50) {
      addToast('El nombre no puede tener más de 50 caracteres', 'error');
      return;
    }

    try {
      await addCategory({
        name: formData.name.trim(),
        type: formData.type,
        color: formData.color,
      });

      setIsModalOpen(false);
      setFormData({ name: '', type: activeTab, color: '#E74C3C' });
      addToast('Categoría creada correctamente', 'success');
    } catch {
      addToast('Error al crear la categoría', 'error');
    }
  };

  const handleDelete = async () => {
    if (selectedCategory) {
      try {
        await deleteCategory(selectedCategory.id);
        setIsDeleteModalOpen(false);
        setSelectedCategory(null);
        addToast('Categoría eliminada', 'success');
      } catch {
        addToast('Error al eliminar la categoría', 'error');
      }
    }
  };

  const colorOptions = [
    '#E74C3C', '#3498DB', '#9B59B6', '#F39C12', '#1ABC9C',
    '#2ECC71', '#E91E63', '#00BCD4', '#FF9800', '#95A5A6',
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-graphite-900">Categorías</h2>
          <p className="text-graphite-500">Organiza tus ingresos y gastos</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={18} className="mr-2" />
          Nueva Categoría
        </Button>
      </div>

      <div className="flex gap-2">
        <Button
          variant={activeTab === 'G' ? 'primary' : 'secondary'}
          onClick={() => setActiveTab('G')}
        >
          Gastos
        </Button>
        <Button
          variant={activeTab === 'I' ? 'primary' : 'secondary'}
          onClick={() => setActiveTab('I')}
        >
          Ingresos
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 bg-graphite-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : filteredCategories.length === 0 ? (
        <Card>
          <p className="text-graphite-500 text-center py-8">
            No hay categorías de {activeTab === 'G' ? 'gastos' : 'ingresos'}
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map((category) => (
            <Card key={category.id} hover>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: category.color + '20' }}
                  >
                    <Tag size={20} style={{ color: category.color }} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-graphite-900">{category.name}</h4>
                    {category.is_default && (
                      <span className="text-xs text-graphite-400">Predeterminada</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button className="p-2 text-graphite-400 hover:text-graphite-600 hover:bg-graphite-50 rounded-lg transition-colors">
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedCategory(category);
                      setIsDeleteModalOpen(true);
                    }}
                    className="p-2 text-graphite-400 hover:text-danger-500 hover:bg-danger-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nueva Categoría">
        <div className="space-y-4">
          <Input
            label="Nombre"
            placeholder="Nombre de la categoría"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <div>
            <label className="block text-sm font-medium text-graphite-700 mb-2">
              Tipo
            </label>
            <div className="flex gap-2">
              <Button
                variant={formData.type === 'G' ? 'primary' : 'secondary'}
                onClick={() => setFormData({ ...formData, type: 'G' })}
                className="flex-1"
              >
                Gasto
              </Button>
              <Button
                variant={formData.type === 'I' ? 'primary' : 'secondary'}
                onClick={() => setFormData({ ...formData, type: 'I' })}
                className="flex-1"
              >
                Ingreso
              </Button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-graphite-700 mb-2">
              Color
            </label>
            <div className="flex flex-wrap gap-2">
              {colorOptions.map((color) => (
                <button
                  key={color}
                  onClick={() => setFormData({ ...formData, color })}
                  className={`w-8 h-8 rounded-full transition-transform ${
                    formData.color === color ? 'scale-125 ring-2 ring-offset-2 ring-graphite-400' : ''
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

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
        title="Eliminar Categoría"
      >
        <div className="space-y-4">
          <p className="text-graphite-600">
            ¿Estás seguro de que deseas eliminar la categoría "{selectedCategory?.name}"?
          </p>
          <p className="text-sm text-graphite-500">
            Si hay movimientos asociados, no podrá ser eliminada sin reasignarlos primero.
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
