<template>
  <v-row dense>
    <v-col
      v-for="(item, idxItem) in items"
      :key="`col-${idxItem}`"
      cols="12"
      class="d-flex align-center"
    >
      <slot name="item" :item="item">
        <v-card class="flex-grow-1 pa-3" elevation="2">
          <v-row
            v-for="(header, idxHeader) in headers"
            :key="`dh-${idxHeader}`"
            :class="{
              'bg-blue-grey-lighten-5': idxHeader%2===0
            }"
          >
            <slot
              :name="`header.${header.key}`"
              :header="header"
            >
              <v-col cols="12" class="pt-0 pb-0">
                <strong>{{ header.title }}</strong>
              </v-col>
            </slot>
            <slot
              :name="`item.${header.key}`"
              :item="item"
              :value="(item as any)[header.key]"
              :header="header"
            >
              <v-col cols="12" class="pt-0 pb-0">
                {{ (item as any)[header.key] }}
              </v-col>
            </slot>
          </v-row>
        </v-card>
      </slot>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">

interface Props<T extends Record<string, any>> {
  items: T[];
  headers: Record<string, string>[];
  idKey?: string;
}

defineProps<Props<any>>();
</script>
