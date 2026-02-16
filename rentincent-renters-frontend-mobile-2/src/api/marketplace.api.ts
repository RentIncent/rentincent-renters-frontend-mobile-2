import { apiClient } from './client';
import { MarketplaceResponse } from '@/types/api';

export const marketplaceApi = {
  getRewards: async (): Promise<MarketplaceResponse> => {
    const response = await apiClient.get<MarketplaceResponse>('/v1/marketplace');
    return response.data;
  },
};
