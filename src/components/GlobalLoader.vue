<template>
  <div class="text-center">
    <!--v-model="loaderStore.display"-->
    <v-overlay
      :v-model="false"
      persistent
      scrim="white"
      opacity="0.9"
      class="d-flex justify-center align-center"
    >
      <div class="d-flex flex-column align-center">
        <v-progress-circular
          :size="50"
          color="gray"
          indeterminate
        />
        <div class="mt-3 text-subtitle-2 text-gray">
          {{ loaderStore.message }}
        </div>
      </div>
    </v-overlay>
  </div>
</template>

<script lang="ts" setup>
import { useLoaderStore } from '@/stores/loader.store';
const loaderStore = useLoaderStore();

</script>
