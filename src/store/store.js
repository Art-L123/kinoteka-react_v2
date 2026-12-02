import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      isAuthenticated: false,

      login: (login, password) => {
        if (login.trim().toLowerCase() === 'admin' && password === '12345') {
          set({ isAuthenticated: true });
          return true;
        }
        return false;
      },

      logout: () => set({ isAuthenticated: false }),
    }),
    { name: 'kinoteka-auth' }
  )
);
