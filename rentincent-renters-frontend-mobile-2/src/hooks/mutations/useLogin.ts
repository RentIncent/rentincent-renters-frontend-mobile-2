import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@api/auth.api';
import { useAuthStore } from '@stores/auth.store';
import { LoginRequest } from '@/types/api';
import { handleApiError } from '@api/client';

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: async (response) => {
      await setAuth(response.token, response.user);
      // Invalidate all queries on login
      queryClient.invalidateQueries();
    },
    onError: (error) => {
      const apiError = handleApiError(error);
      throw apiError;
    },
  });
};
