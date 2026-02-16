import { useMutation, useQueryClient } from '@tanstack/react-query';
import { rewardsApi } from '@api/rewards.api';
import { handleApiError } from '@api/client';

export const useRedeemReward = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (rewardId: number) => rewardsApi.redeem(rewardId),
    onSuccess: () => {
      // Invalidate relevant queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['redemptions'] });
      queryClient.invalidateQueries({ queryKey: ['tenantSummary'] });
    },
    onError: (error) => {
      const apiError = handleApiError(error);
      throw apiError;
    },
  });
};
