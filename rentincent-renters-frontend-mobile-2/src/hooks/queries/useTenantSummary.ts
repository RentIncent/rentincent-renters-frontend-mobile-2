import { useQuery } from '@tanstack/react-query';
import { tenantApi } from '@api/tenant.api';

export const useTenantSummary = () => {
  return useQuery({
    queryKey: ['tenantSummary'],
    queryFn: () => tenantApi.getSummary(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};
