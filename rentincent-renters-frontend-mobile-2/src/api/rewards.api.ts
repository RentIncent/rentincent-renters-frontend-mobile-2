import { apiClient } from './client';
import { Redemption } from '@/types/api';

export const rewardsApi = {
  getRedemptions: async (): Promise<Redemption[]> => {
    const response = await apiClient.get<Redemption[]>('/v1/rewards/redemptions');
    return response.data;
  },

  redeem: async (rewardId: number): Promise<Redemption> => {
    const response = await apiClient.post<Redemption>('/v1/rewards/redemptions', {
      reward_id: rewardId,
    });
    return response.data;
  },
};
