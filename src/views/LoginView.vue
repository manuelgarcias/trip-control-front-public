<template>
  <v-container class="d-flex justify-center h-100">
      <v-sheet
        max-width="420"
        class="bg-background flex-1-1 px-4"
      >
        <v-img
          :src="tenancy.loginImage"
          :width="200"
          class="mx-auto mb-4"
          contain
          @error="tenancy.setLoginImage('')"
        ></v-img>
        <div class="text-h5 text-center mb-8 font-weight-medium">
          Accede a tu cuenta
        </div>
        <v-sheet
          class="border-opacity-25 border-thin rounded-lg overflow-hidden"
        >
          <v-text-field
            v-model="email"
            variant="solo"
            placeholder="Correo"
            density="compact"
            hide-details
            class="v-text-field_rounded-0"
          />
          <v-divider></v-divider>
          <v-text-field
            v-model="password"
            variant="solo"
            placeholder="Contraseña"
            density="compact"
            type="password"
            hide-details
            class="v-text-field_rounded-0"
          />
        </v-sheet>
        <div class="py-4">
          <div class="d-flex justify-space-between align-center">
            <v-checkbox
              label="Recordarme"
              density="default"
              hide-details
              class="ms-n3"
            ></v-checkbox>
            <a
              href="#"
              class="text-decoration-none text-primary text-body-2 font-weight-medium"
            >
              Olvidó su contraseña?
            </a>
          </div>
        </div>
        <v-btn
          block
          color="primary"
          class="rounded-lg mb-8"
          variant="elevated"
          @click="login()"
        >
          INICIAR SESIÓN
        </v-btn>
        <!--<div v-if="false" class="text-center text-body-2">
          Don't have an account?
          <a
            href="#"
            class="text-decoration-none text-primary font-weight-medium"
          >
            Sign up
          </a>
        </div>-->
      </v-sheet>
  </v-container>
  
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { useAuthStore } from '@/stores/auth.store';
  import { useTenancyStore } from '@/stores/tenancy.store';
  const email = ref<string>('mggs312@gmail.com');
  const password = ref<string>('4dm!n');
  const auth = useAuthStore();
  const tenancy = useTenancyStore();
  
  const login = async (): Promise<void> => {
    await auth.login({ email: email.value, password: password.value });
  };

  const getTenancyData = async (): Promise<void> => {
    await tenancy.getTenancyData();
  }

  getTenancyData();

</script>

