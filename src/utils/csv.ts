import type { Movement } from '../types/movement';

function escapeCSV(cell: string): string {
  if (cell.includes(',') || cell.includes('"') || cell.includes('\n')) {
    return `"${cell.replace(/"/g, '""')}"`;
  }
  return cell;
}

export function generateCSV(movements: Movement[]): string {
  const headers = ['Fecha', 'Tipo', 'Categoría', 'Monto', 'Moneda', 'Descripción'];

  const rows = movements.map(m => [
    m.date,
    m.type === 'I' ? 'Ingreso' : 'Gasto',
    m.category_name || '',
    m.amount.toString(),
    m.currency,
    m.description || ''
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(r => r.map(escapeCSV).join(','))
  ].join('\n');

  return csvContent;
}

export function downloadCSV(movements: Movement[], filename?: string): void {
  const csv = generateCSV(movements);
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename || `mibalance-movimientos-${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
