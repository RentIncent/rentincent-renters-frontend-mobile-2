import { useMutation, useQueryClient } from '@tanstack/react-query';
import { paymentsApi } from '@api/payments.api';
import { handleApiError } from '@api/client';

export const useConfirmPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (paymentId: number) => paymentsApi.confirm(paymentId),
    onSuccess: () => {
      // Invalidate relevant queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['payments'] });
      queryClient.invalidateQueries({ queryKey: ['tenantSummary'] });
    },
    onError: (error) => {
      const apiError = handleApiError(error);
      throw apiError;
    },
  });
};
