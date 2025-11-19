import type { Router } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';

export function applyGuards(router: Router) {
  router.beforeEach((to, _from, next) => {
    const auth = useAuthStore();

    if (to.meta?.title) document.title = String(to.meta.title);

    /*if (to.meta?.requiresAuth && !auth.isAuthenticated) {
      return next({ name: 'login', query: { redirect: to.fullPath } });
    }

    if (to.meta?.guestOnly && auth.isAuthenticated) {
      return next({ name: 'home' });
    }*/

    next();
  });
}