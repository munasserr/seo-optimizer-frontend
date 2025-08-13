import { Clock, CheckCircle, XCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'processing' | 'completed' | 'failed';
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'processing':
        return {
          color: 'bg-amber-50 text-amber-700 border-amber-200',
          icon: Clock,
          text: 'Processing',
        };
      case 'completed':
        return {
          color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: CheckCircle,
          text: 'Completed',
        };
      case 'failed':
        return {
          color: 'bg-red-50 text-red-700 border-red-200',
          icon: XCircle,
          text: 'Failed',
        };
      default:
        return {
          color: 'bg-gray-50 text-gray-700 border-gray-200',
          icon: Clock,
          text: 'Unknown',
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${config.color}`}
    >
      <Icon className="w-3 h-3" />
      <span>{config.text}</span>
    </span>
  );
};

export default StatusBadge; 