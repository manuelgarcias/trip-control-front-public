import axios from 'axios';
import { storage } from '@/utils/storage';
import { useTenancyStore } from '@/stores/tenancy.store';

export const http = axios.create();

http.interceptors.request.use((config) => {
  const tenancyStore = useTenancyStore();
  const token = storage.get<string>('token');
  config.headers.Authorization = `Bearer ${token}`;
  //config.timeout = 5000;
  config.baseURL = tenancyStore.apiUrl;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['Content-Type'] = 'application/json';
  config.headers.Accept = 'application/json';
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (error) => {
    if (!error.response) {
      return Promise.reject([
        {
          title: 'No se puede completar la solicitud',
          text: 'Por favor, revise su conexión a internet',
          type: 'error'
        }
      ]);
    } else {
      return Promise.reject(error.response.data.detail);
    }
  }
);
