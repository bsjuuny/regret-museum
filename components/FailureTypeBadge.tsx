import { FailureType } from '@/types/exhibit';
import { failureTypeColors } from '@/data/failureTypes';

interface FailureTypeBadgeProps {
  type: FailureType;
  label: string;
  size?: 'sm' | 'md';
}

export default function FailureTypeBadge({ type, label, size = 'md' }: FailureTypeBadgeProps) {
  const colors = failureTypeColors[type];
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-block font-bold rounded-full border ${colors.badge} ${sizeClass}`}
    >
      {label}
    </span>
  );
}
