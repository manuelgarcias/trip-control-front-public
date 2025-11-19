import { createApp } from 'vue';
import { createPinia } from 'pinia';
import './assets/main.css';
import Notifications from '@kyvg/vue3-notification';
// Vuetify
import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import '@mdi/font/css/materialdesignicons.css';

import App from './App.vue';
import router from './router';

const vuetify = createVuetify({
  components,
  directives,
});

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(vuetify);
app.use(Notifications, { duration: 5000 });

app.mount('#app');
