import { useQuery } from '@tanstack/react-query';
import { paymentsApi } from '@api/payments.api';

export const usePayments = () => {
  return useQuery({
    queryKey: ['payments'],
    queryFn: () => paymentsApi.getActive(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
