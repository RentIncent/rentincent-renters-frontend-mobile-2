import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/types/api';

const TOKEN_KEY = 'rentincent.auth.token';
const USER_KEY = 'rentincent.auth.user';

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;

  // Actions
  setAuth: (token: string, user: User) => Promise<void>;
  clearAuth: () => Promise<void>;
  loadAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isLoading: true,

  setAuth: async (token: string, user: User) => {
    await AsyncStorage.multiSet([
      [TOKEN_KEY, token],
      [USER_KEY, JSON.stringify(user)],
    ]);
    set({ token, user });
  },

  clearAuth: async () => {
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
    set({ token: null, user: null });
  },

  loadAuth: async () => {
    try {
      const [[, storedToken], [, storedUser]] = await AsyncStorage.multiGet([
        TOKEN_KEY,
        USER_KEY,
      ]);

      if (storedToken && storedUser) {
        set({
          token: storedToken,
          user: JSON.parse(storedUser),
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error('Failed to load auth:', error);
      set({ isLoading: false });
    }
  },
}));

// Helper function for API client
export const getAuthToken = (): string | null => {
  return useAuthStore.getState().token;
};
