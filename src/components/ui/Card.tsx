import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-card p-5 ${
        hover ? 'hover:shadow-card-hover transition-shadow duration-200' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
