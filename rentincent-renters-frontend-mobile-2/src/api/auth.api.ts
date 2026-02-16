import { apiClient } from './client';
import { LoginRequest, RegisterRequest, AuthResponse } from '@/types/api';

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', {
      email: data.email,
      password: data.password,
      name: data.name,
      address: data.address,
      monthly_rent: data.monthlyRent,
      landlord_name: data.landlordName,
      landlord_email: data.landlordEmail,
      landlord_mobile: data.landlordMobile,
    });
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },
};
