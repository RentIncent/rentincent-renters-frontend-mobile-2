import { useQuery } from '@tanstack/react-query';
import { rewardsApi } from '@api/rewards.api';

export const useRedemptions = () => {
  return useQuery({
    queryKey: ['redemptions'],
    queryFn: () => rewardsApi.getRedemptions(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
