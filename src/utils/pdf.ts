import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Movement } from '../types/movement';

interface PDFData {
  period: string;
  movements: Movement[];
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  currencySymbol: string;
}

function toFixed(value: number | string, decimals: number = 2): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return num.toFixed(decimals);
}

export function generatePDF(data: PDFData): void {
  const doc = new jsPDF();

  // Colores
  const graphite = [45, 45, 45];
  const green = [46, 204, 113];
  const red = [231, 76, 60];

  // Título
  doc.setFontSize(24);
  doc.setTextColor(...graphite);
  doc.text('MiBalance', 14, 22);

  doc.setFontSize(10);
  doc.setTextColor(150);
  doc.text('Reporte de Movimientos', 14, 28);

  // Línea separadora
  doc.setDrawColor(200);
  doc.line(14, 32, 196, 32);

  // Resumen
  doc.setFontSize(12);
  doc.setTextColor(...graphite);
  doc.text(`Periodo: ${data.period}`, 14, 42);

  doc.setFontSize(11);
  doc.setTextColor(...green);
  doc.text(`Ingresos: ${data.currencySymbol}${toFixed(data.totalIncome)}`, 14, 52);

  doc.setTextColor(...red);
  doc.text(`Gastos: ${data.currencySymbol}${toFixed(data.totalExpenses)}`, 14, 60);

  doc.setTextColor(...graphite);
  doc.setFontSize(12);
  doc.text(`Balance: ${data.currencySymbol}${toFixed(data.balance)}`, 14, 72);

  // Línea separadora
  doc.line(14, 78, 196, 78);

  // Tabla de movimientos
  const tableData = data.movements.map(m => [
    m.date,
    m.type === 'I' ? 'Ingreso' : 'Gasto',
    m.category_name || '-',
    `${data.currencySymbol}${toFixed(m.amount)}`,
    m.description || '-'
  ]);

  autoTable(doc, {
    startY: 84,
    head: [['Fecha', 'Tipo', 'Categoria', 'Monto', 'Descripcion']],
    body: tableData,
    theme: 'grid',
    headStyles: {
      fillColor: graphite,
      textColor: [255, 255, 255],
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 8,
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245],
    },
    columnStyles: {
      3: { halign: 'right' },
    },
  });

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Generado el ${new Date().toLocaleDateString('es-ES')} - MiBalance`,
      14,
      doc.internal.pageSize.height - 10
    );
  }

  // Descargar
  doc.save(`mibalance-reporte-${data.period.replace(/\s/g, '-')}.pdf`);
}
