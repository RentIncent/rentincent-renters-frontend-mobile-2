import { useQuery } from '@tanstack/react-query';
import { marketplaceApi } from '@api/marketplace.api';

export const useMarketplace = () => {
  return useQuery({
    queryKey: ['marketplace'],
    queryFn: () => marketplaceApi.getRewards(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};
