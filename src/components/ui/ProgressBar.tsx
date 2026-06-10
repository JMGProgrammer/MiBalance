interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  color = '#2ECC71',
  size = 'md',
  showLabel = true,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const sizeStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const getBarColor = () => {
    if (percentage >= 100) return '#E74C3C';
    if (percentage >= 80) return '#F39C12';
    return color;
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-graphite-600">{Math.round(percentage)}%</span>
          <span className="text-sm text-graphite-500">
            {value} / {max}
          </span>
        </div>
      )}
      <div className={`w-full bg-graphite-100 rounded-full ${sizeStyles[size]}`}>
        <div
          className={`${sizeStyles[size]} rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%`, backgroundColor: getBarColor() }}
        />
      </div>
    </div>
  );
}
