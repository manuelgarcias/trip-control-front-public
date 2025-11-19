/*import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/stores/auth.store';

export function useAuth() {
  const auth = useAuthStore();
  const { isAuthenticated, user, token } = storeToRefs(auth);
  return { ...auth, isAuthenticated, user, token };
}*/