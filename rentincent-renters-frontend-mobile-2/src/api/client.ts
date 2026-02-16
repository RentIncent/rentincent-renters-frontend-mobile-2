import axios, { AxiosError } from 'axios';
import { getApiBaseUrl } from '@config/api';
import { getAuthToken } from '@stores/auth.store';

const baseURL = getApiBaseUrl();
console.log('🌐 API Base URL:', baseURL);

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Inject auth token
apiClient.interceptors.request.use(
  async (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('📤 Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor: Handle errors globally
apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ Response:', response.config.method?.toUpperCase(), response.config.url, response.status);
    return response;
  },
  async (error: AxiosError) => {
    if (error.response) {
      console.error('❌ Response error:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('❌ Network error - no response received:', error.message);
      if (error.config) {
        const baseUrl = error.config.baseURL || '';
        const url = error.config.url || '';
        console.error('   Attempted URL:', baseUrl + url);
      }
    } else {
      console.error('❌ Request setup error:', error.message);
    }

    if (error.response?.status === 401) {
      // Token expired - will be handled by TanStack Query's error handling
      console.log('Unauthorized - token may have expired');
    }
    return Promise.reject(error);
  }
);

export interface ApiError {
  message: string;
  status?: number;
  detail?: string;
}

export const handleApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.detail || error.message;
    return {
      message,
      status: error.response?.status,
      detail: error.response?.data?.detail,
    };
  }
  return {
    message: 'An unexpected error occurred',
  };
};
