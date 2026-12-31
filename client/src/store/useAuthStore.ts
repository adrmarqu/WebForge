import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState
{
    user: string | null;
    email: string | null;
    setUser: (user: string) => void;
    setEmail: (email: string) => void;
    logout: () => void;
};

export const useAuthStore = create<AuthState>()(persist(
    (set, get) =>
    ({
        user: null,
        email: null,
        setUser: (user) => set({ user: user }),
        setEmail: (email) => set({ email: email }),
        logout: () => set({ user: null, email: null })
    }),
    { name: 'webforge-auth' }
));

export const getLogin = (): string | null => useAuthStore(state => state.user) || "a";