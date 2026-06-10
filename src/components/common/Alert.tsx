import { ReactNode } from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  children: ReactNode;
  className?: string;
}

export function Alert({ type, children, className = '' }: AlertProps) {
  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: <CheckCircle className="text-green-500" size={20} />,
    },
    error: {
      bg: 'bg-danger-50',
      border: 'border-danger-200',
      text: 'text-danger-800',
      icon: <AlertCircle className="text-danger-500" size={20} />,
    },
    warning: {
      bg: 'bg-warning-50',
      border: 'border-warning-200',
      text: 'text-warning-800',
      icon: <AlertTriangle className="text-warning-500" size={20} />,
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: <Info className="text-blue-500" size={20} />,
    },
  };

  const { bg, border, text, icon } = styles[type];

  return (
    <div className={`flex items-start gap-3 p-4 rounded-lg border ${bg} ${border} ${className}`}>
      <div className="flex-shrink-0">{icon}</div>
      <div className={`text-sm ${text}`}>{children}</div>
    </div>
  );
}
