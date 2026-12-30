import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface NavigationState
{
    lastValidRoute: string;
    setLastValidRoute: (route: string) => void;
};

export const useNavigationStore = create<NavigationState>()(persist(
    (set, get) =>
    ({
        lastValidRoute: '/dashboard/welcome',
        setLastValidRoute: (route) => set({ lastValidRoute: route }),
    }),
    { name: 'webforge-navigation' }
));