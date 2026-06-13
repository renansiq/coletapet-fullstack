import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface AuthState {
  token: string | null;
  user: Pick<User, 'id' | 'name' | 'email' | 'role'> | null;
  isAuthenticated: boolean;
  login: (token: string, user: Pick<User, 'id' | 'name' | 'email' | 'role'>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      login: (token, user) => set({ token, user, isAuthenticated: true }),
      logout: () => set({ token: null, user: null, isAuthenticated: false }),
    }),
    { name: 'coleta-pet-auth' },
  ),
);
