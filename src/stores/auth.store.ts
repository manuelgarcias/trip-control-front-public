import { defineStore } from 'pinia';
import type { ILoginCredentials, IUser } from '@/types/auth';
import { authService } from '@/services/auth.service';
import { storage } from '@/utils/storage';
import { useIndexedDB } from '@/composables/useIndexedDB';
import router from '@/router';
import { useNotify } from '@/composables/useNotify';
import type { Ref } from 'vue';
import type { INotification } from '@/types/generic';
import { useLoaderStore } from './loader.store';

export const useAuthStore = defineStore('auth', {
  state: (): IUser => ({
    token: storage.get('token'),
    id: storage.get('id'),
    username: storage.get('username'),
    email: storage.get('email'),
    name: storage.get('name'),
    roles: (() => { try { return JSON.parse(storage.get('roles')); } catch { return []; } })(),
    menu: (() => { try { return JSON.parse(storage.get('menu')); } catch { return []; } })()
  }),

  getters: {
    isAuthenticated: (s) => Boolean(s.token),
  },

  actions: {
    async login(payload: ILoginCredentials) {
      const notifyComposable = useNotify();
      const loaderStore = useLoaderStore();
      loaderStore.show();
      try {
        const {token, user} = await authService.login(payload);
        storage.set('token', token);
        storage.set('id', user.id);
        storage.set('username', user.username);
        storage.set('email', user.email);
        storage.set('name', user.name);
        storage.set('roles', JSON.stringify(user.roles ?? []));
        storage.set('menu', JSON.stringify(user.menu ?? []));
      } catch (e) {
        notifyComposable.showNotification(e as INotification[]);
        loaderStore.hide();
      }
  
      //router.push({ name: 'home' });
    },
    logout() {
      this.user = null;
      this.token = null;
      storage.remove('user');
      storage.remove('token');
      router.push({ name: 'login' });
    }
  },
});
