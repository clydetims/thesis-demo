import { CheckCircle, Clock, AlertCircle, Loader2, Package } from 'lucide-react';

interface BlockchainStatusIndicatorProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BlockchainStatusIndicator({ status, size = 'sm' }: BlockchainStatusIndicatorProps) {
  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  };

  const iconSize = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const getStatusConfig = () => {
    switch (status) {
      case 'blockchain_confirmed':
        return {
          label: 'Blockchain Confirmed',
          icon: <CheckCircle className={iconSize[size]} />,
          className: 'bg-[#35C38D]/10 text-[#35C38D] border border-[#35C38D]/20',
        };
      case 'confirmed':
        return {
          label: 'Processing',
          icon: <Loader2 className={`${iconSize[size]} animate-spin`} />,
          className: 'bg-blue-100 text-blue-700 border border-blue-200',
        };
      case 'queued_for_batch':
        return {
          label: 'Queued for Batch',
          icon: <Package className={iconSize[size]} />,
          className: 'bg-purple-100 text-purple-700 border border-purple-200',
        };
      case 'initiated':
        return {
          label: 'Initiated',
          icon: <Clock className={iconSize[size]} />,
          className: 'bg-yellow-100 text-yellow-700 border border-yellow-200',
        };
      case 'failed':
        return {
          label: 'Failed',
          icon: <AlertCircle className={iconSize[size]} />,
          className: 'bg-red-100 text-red-700 border border-red-200',
        };
      default:
        return {
          label: 'Unknown',
          icon: <Clock className={iconSize[size]} />,
          className: 'bg-gray-100 text-gray-700 border border-gray-200',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full ${sizeClasses[size]} ${config.className}`}>
      {config.icon}
      {config.label}
    </span>
  );
}
