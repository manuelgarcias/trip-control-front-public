<template>
  <v-container class="full-background-color d-flex align-center ma-0 pa-0">
    <v-img
      :width="300"
      aspect-ratio="16/9"
      cover
      src="src\assets\images\general\404.png"
    />
  </v-container> 
</template>

<script setup lang="ts">

</script>

<style scoped>
.full-background-color {
  background-color: var(--default-primary-color) !important;
  min-width: 100%
}
</style>