import { useAuthStore } from '@stores/auth.store';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@api/auth.api';

export const useAuth = () => {
  const { token, user, isLoading, clearAuth } = useAuthStore();
  const queryClient = useQueryClient();

  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSettled: async () => {
      await clearAuth();
      queryClient.clear(); // Clear all cached queries
    },
  });

  return {
    isAuthenticated: !!token,
    user,
    isLoading,
    logout: logoutMutation.mutate,
    isLoggingOut: logoutMutation.isPending,
  };
};
