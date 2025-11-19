<template>
  <v-container fluid>
    <v-card
      elevation="1"
    >
      <template #title>
        <h3> Usuarios </h3>
        <v-text-field
          label="Buscar"
          type="text"
          density="compact"
          hide-details
          append-icon="mdi mdi-text-search"
          @click:append=""
        />
      </template>
      <v-card-text>
        <template v-if="!smAndDown">
          <v-data-table
            :headers="headers"
            :items="items"
            class="elevation-1"
            :items-per-page="-1"
            hide-default-footer
          >
            <template #item.roles="{ value }">
              <v-chip
                v-for="rol in value"
                size="small"
                class="mr-1"
              >
                {{ rol }}
              </v-chip>
            </template>
            <template #item.actions="{ item: { id } }">
              <v-btn
                icon="mdi-pencil"
                color="primary"
                variant="tonal"
                class="mr-1"
                size="small"
                @click="editItem(id)"
              />
              <v-btn
                icon="mdi-delete"
                color="error"
                variant="tonal"
                size="small"
                @click="deleteItem(id)"
              />
            </template>
          </v-data-table>
        </template>
        <template v-else>
          <GridTableView
            :headers="headers"
            :items="items"
          >
            <template #item.roles="{ value }">
              <div class="ml-3">
                <v-chip
                  v-for="rol in value"
                  size="x-small"
                  class="mb-1"
                >                
                  <span class="font-weight-bold">
                    {{ rol }}
                  </span>
                </v-chip>
              </div>
            </template>
            <template
              #header.actions="{ header }"
            >
              <v-col cols="6" class="pt-0 pb-0 align-content-center">
                <strong>{{ header.title }}</strong>
              </v-col>
            </template>
            <template
              #item.actions="{ item: { id } }"
            >
              <v-col cols="6" class="pt-0 pb-0">
                <div class="text-right pt-1">
                  <v-btn
                    icon="mdi-pencil"
                    color="primary"
                    size="x-small"
                    variant="tonal"
                    @click="editItem(id)"
                    class="mb-1"
                  />
                  <v-btn
                    icon="mdi-delete"
                    color="error"
                    size="x-small"
                    variant="tonal"
                    @click="deleteItem(id)"
                  />
                </div>
              </v-col>
            </template>
          </GridTableView>
        </template>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { useDisplay } from 'vuetify'
import GridTableView from '../Commons/GridTableView.vue';

// Detecta si es pantalla pequeña
const { smAndDown } = useDisplay();

// Encabezados de la tabla
const headers = [
  { title: 'Nombre', key: 'name' },
  { title: 'Documento', key: 'document' },
  { title: 'Correo', key: 'email' },
  { title: 'Roles', key: 'roles' },
  { title: 'Acciones', key: 'actions', sortable: false, width:'15%' },
]

// Datos
const items = [
  { id: 1, name: 'Manuel Guillermo Garcia Sandoval', document: 'CC 1052486542', email: 'mggs312@gmail.com', roles: ['administrador', 'control'] },
  { id: 2, name: 'Manuel Guillermo Garcia Sandoval', document: 'CC 1052486542', email: 'mggs312@gmail.com', roles: ['administrador', 'control'] },
  { id: 3, name: 'Manuel Guillermo Garcia Sandoval', document: 'CC 1052486542', email: 'mggs312@gmail.com', roles: ['administrador', 'control'] },
]

// Métodos de acción
const editItem = (item) => {
  console.log('Editar', item)
}

const deleteItem = (item) => {
  console.log('Eliminar', item)
}
</script>

<style scoped>
/* Puedes ajustar el estilo de separación o alineación aquí */
.v-card {
  transition: box-shadow 0.2s ease;
}

.v-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>
