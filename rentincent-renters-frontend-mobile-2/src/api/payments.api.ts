import { apiClient } from './client';
import { Payment } from '@/types/api';

export const paymentsApi = {
  getActive: async (): Promise<Payment[]> => {
    const response = await apiClient.get<Payment[]>('/v1/payments/active');
    return response.data;
  },

  confirm: async (paymentId: number): Promise<Payment> => {
    const response = await apiClient.post<Payment>(`/v1/payments/${paymentId}/confirm`);
    return response.data;
  },

  requestConfirmation: async (paymentId: number): Promise<void> => {
    await apiClient.post(`/v1/payments/${paymentId}/request-confirmation`);
  },
};
