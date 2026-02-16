import { apiClient } from './client';
import { TenantSummary } from '@/types/api';

export const tenantApi = {
  getSummary: async (): Promise<TenantSummary> => {
    const response = await apiClient.get<TenantSummary>('/v1/tenant/summary');
    return response.data;
  },
};
