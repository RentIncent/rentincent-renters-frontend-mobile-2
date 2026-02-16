import React from 'react';
import { Badge } from '@components/ui/Badge';
import { PaymentStatus } from '@/types/api';

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
}

export const PaymentStatusBadge: React.FC<PaymentStatusBadgeProps> = ({ status }) => {
  const getVariant = (): 'success' | 'warning' | 'error' | 'info' | 'default' => {
    switch (status) {
      case 'confirmed':
        return 'success';
      case 'late':
        return 'error';
      case 'pending_confirmation':
        return 'warning';
      case 'upcoming':
        return 'info';
      default:
        return 'default';
    }
  };

  const getLabel = (): string => {
    switch (status) {
      case 'confirmed':
        return 'Confirmed';
      case 'late':
        return 'Late';
      case 'pending_confirmation':
        return 'Pending';
      case 'upcoming':
        return 'Upcoming';
      default:
        return status;
    }
  };

  return <Badge label={getLabel()} variant={getVariant()} />;
};
