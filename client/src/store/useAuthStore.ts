import { create } from 'zustand';

interface AuthState
{
    username?: string;
    email?: string;

    setUser: (username: string) => void;
    setEmail: (email: string) => void;
    logout: () => void;
};

export const useAuthStore = create<AuthState>()((set) =>
({
    username: "adrmarqu",
    email: undefined,

    setUser: (username) => set({ username }),
    setEmail: (email) => set({ email }),
    logout: () => set({ username: undefined, email: undefined }),
}));