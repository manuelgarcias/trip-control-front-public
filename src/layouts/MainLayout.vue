<template>
  <v-layout>
    <v-app-bar color="primary">
      <v-app-bar-nav-icon variant="text" @click.stop="drawer = !drawer" />
      <v-toolbar-title> Trip Control </v-toolbar-title>
      <v-btn icon="mdi-account" variant="text" />
    </v-app-bar>
    <v-navigation-drawer
      v-model="drawer"
      :location="smAndDown ? 'bottom' : undefined"
      persistent
    >
      <v-list nav dense class="pa-0">
        <v-container
          v-for="(itemMenu, imIndex) in menu"
          :key="`im-${itemMenu.name}`"
          class="pr-0 pl-0 pb-0 pt-1"
        >
          <v-container
            class="pa-0 mt-0 mb-0 text-blue-grey-darken-1 cursor-pointer "
            :class="{
              'menu-container': activeMenuStates[itemMenu.name]
            }"
          >
            <v-list-item
              :prepend-icon="itemMenu.icon"
              :title="itemMenu.displayText"
              min-height="40px"
              max-height="42px"
              class="rounded-0 ml-3 mr-1 pb-1 pt-0 pb-0 rounded opacity-100" 
              :class="{
                'custom-active-menu-item': activeMenuStates[itemMenu.name],
                'menu-default': activeMenuStates[itemMenu.name]
              }"
              :ripple="false"
              @click="openedMenu[itemMenu.name] = !openedMenu[itemMenu.name]"
              :disabled="activeMenuStates[itemMenu.name]"
            />
          </v-container>
          <v-expand-transition>
            <v-container
              class="pa-0"
              v-show="openedMenu[itemMenu.name]"
            >
              <v-list-item
                v-for="(itemGroup, igIndex) in itemMenu.group"
                :key="`ig-${igIndex}-${itemGroup.route === route.name ? 'active' : 'inactive'}`"
                :title="itemGroup.text"
                link
                :to="{ name: itemGroup.route }"
                class="mb-0 pl-8 pt-0 pb-0 rounded-0 router-default"
                min-height="40px"
                max-height="42px"
                :ripple="false"
              >
                <template #prepend>
                  <v-icon
                    :class="{ 'icon-animated': itemGroup.route === route.name }"
                    size="x-small"
                  >
                    {{ itemGroup.route === route.name ? 'mdi-record-circle' : 'mdi-record-circle-outline' }}
                  </v-icon>
                </template>
              </v-list-item>
            </v-container>
          </v-expand-transition>
        </v-container>
      </v-list>
    </v-navigation-drawer>
    <v-main class="w-100">
      <v-container>
        <router-view />
      </v-container>
    </v-main>
  </v-layout>
</template>
<script lang="ts" setup>
import { computed, onMounted, reactive, ref, type Ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { IMenu, IPermissionGroup } from '@/types/auth';
import { useDisplay } from 'vuetify';
const { smAndDown } = useDisplay();
const authStore = useAuthStore();
const menu = authStore.menu;
const route = useRoute();
const drawer:Ref<boolean> = ref(false);
let openedMenu:Ref<Record<string, boolean>> = ref(menu?.reduce<Record<string, boolean>>((acumulator:Record<string, boolean>, current:IMenu) => {
  acumulator[current.name] = true
  return acumulator;
}, {}));

//computeds
const activeMenuStates = computed<Record<string, boolean>>(() => {
  let menuStates = {};
  menu.forEach((item: IMenu) => {
    const currentMenu = item.group.some((group: IPermissionGroup) => group.route === route.name);
    menuStates[item.name] = currentMenu;
  });
  return menuStates;
})
</script>

<style scoped>
.group-parent{
  transition: 0.5s ease-in-out;
}
.custom-active-menu-item {
  background-color: #3175adb4 !important;
}
.menu-container {
  border-right: 4px solid var(--default-primary-color) !important;
  color: #ffffff;
}
.router-default :deep(.v-list-item__overlay) {
  background-color: #FFF !important;
}
.menu-default :deep(.v-list-item__prepend) {
  color: var(--default-primary-color) !important;
}
.menu-default :deep(.v-list-item-title) {
  color: var(--default-primary-color)!important;
  font-weight: 600 !important;
}
.router-default :deep(.v-list-item__prepend) {
  color: var(--default-primary-color) !important;
}
.router-default :deep(.v-list-item-title) {
  color: var(--default-primary-color) !important;
}
.icon-animated {
  animation: icon-animation 0.3s ease-in-out !important;
}
@keyframes icon-animation {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.2);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>