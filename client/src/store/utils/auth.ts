import { useAuthStore } from '../useAuthStore.ts';

/* Get username */
export const getLogin = (): string | undefined => useAuthStore((state) => state.username) || undefined;