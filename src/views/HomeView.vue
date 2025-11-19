<template>
  <section>
    <h1>Bienvenido, {{ auth.user?.name ?? 'Usuario' }}</h1>
    <p v-if="message">{{ message }}</p>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth.store';
import { http } from '@/services/http/client';

const auth = useAuthStore();
const message = ref('');

const ping = async () => {
  const { data } = await http.get('/health');
  message.value = data?.message ?? 'OK';
};
</script>
