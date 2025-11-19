import { defineStore } from 'pinia';
import { useCommons } from '@/composables/useCommons';
import type { ITenancyData, IResponse, ITenancy } from '@/types/generic';
import { tenancyService } from '@/services/tenancy.service';
import { useLoaderStore } from './loader.store';

const commonsComposable = useCommons();

export const useTenancyStore = defineStore('tenancy', {
  state: (): ITenancyData => {
    const {
      protocol,
      subdomain,
      domain,
      apiPort,
      port
    } = commonsComposable.getTenancyDataByDomain();

    return {
      protocol,
      subdomain,
      domain,
      apiPort,
      port,
      loginImage: ''
    };
  },

  getters: {
    apiUrl: (state) => `${state.protocol}//${state.subdomain}.${state.domain}${state.apiPort ? `:${state.apiPort}` : ''}`
  },

  actions: {
    async getTenancyData ():Promise<void> {
      const loaderStore = useLoaderStore();
      const defaultImage = import.meta.env.VITE_DEFAULT_LOGIN_IMAGE as string;
      const defaultFavicon = import.meta.env.VITE_DEFAULT_FAVICON as string;
      await tenancyService.getTenancyData().then((response) => {
        const favicon = response?.data?.favicon ?? defaultFavicon;
        this.loginImage = response?.data?.loginImage ?? defaultImage;
        commonsComposable.setFavicon(favicon);
        loaderStore.display = false;
      }).catch((error) => {
        this.loginImage = defaultImage;
        commonsComposable.setFavicon(defaultFavicon);
        loaderStore.display = false;
      });
    },
    setLoginImage (url: string): void {
      if(url !== '') {
        this.loginImage = url;
      } else {
        const defaultImage = import.meta.env.VITE_DEFAULT_LOGIN_ERROR_IMAGE as string;
        this.loginImage = defaultImage;
      }
    }
  },
});
