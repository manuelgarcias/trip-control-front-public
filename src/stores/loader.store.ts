import { defineStore } from 'pinia';

export const useLoaderStore = defineStore('loader', {
  state: () => ({
    message: 'Cargando... Por favor espere',
    color: '#b0b0b0',
    display: true
  }),

  getters: {

  },

  actions: {
    show(message: string): void {
      this.message = message || this.message;
      this.display = true;
    },
    hide() {
      this.display = false;
    }
  },
});