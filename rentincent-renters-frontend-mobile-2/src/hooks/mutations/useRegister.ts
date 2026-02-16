import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@api/auth.api';
import { useAuthStore } from '@stores/auth.store';
import { RegisterRequest } from '@/types/api';
import { handleApiError } from '@api/client';

export const useRegister = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    onSuccess: async (response) => {
      await setAuth(response.token, response.user);
      // Invalidate all queries on registration
      queryClient.invalidateQueries();
    },
    onError: (error) => {
      const apiError = handleApiError(error);
      throw apiError;
    },
  });
};
