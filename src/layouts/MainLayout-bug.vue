<template>
  <v-layout>
    <v-app-bar color="primary">
      <v-app-bar-nav-icon variant="text" @click.stop="drawer = !drawer" />
      <v-toolbar-title>My files</v-toolbar-title>
      <v-btn icon="mdi-account" variant="text" />
    </v-app-bar>

    <v-navigation-drawer
      v-model="drawer"
      :location="$vuetify.display.mobile ? 'bottom' : undefined"
      persistent
    >
      <!--:key="`im-${imIndex}`" :value="itemMenu.name"-->
      <v-list nav dense class="pa-0">
        <v-list-group
          v-for="itemMenu in menu"
          :key="`im-${itemMenu.name}`"
          :model-value="openedMenu[itemMenu.name]"
        >
          <template #activator="{ props }">
            <v-container
              class="pa-0 mt-1 mb-1 text-blue-grey-darken-1"
              :class="{
                'menu-container': activeMenuStates[itemMenu.name]
              }"
            >
              <!--:disabled="activeMenu[itemMenu.name]"-->
              <v-list-item
                v-bind="props"
                :prepend-icon="itemMenu.icon"
                :title="itemMenu.displayText"
                min-height="40px"
                max-height="42px"
                class="rounded-0 ml-3 mr-3 pt-1 pb-1 pt-0 pb-0 rounded" 
                :class="{
                  'custom-active-menu-item': activeMenuStates[itemMenu.name],
                  'menu-default': activeMenuStates[itemMenu.name]
                }"
                :ripple="false"
              />
            </v-container>
          </template>
          <!--:prepend-icon="itemMenu.icon"-->
          <v-container
            class="pa-0 mt-1 mb-1 text-blue-grey-darken-1"
            :class="{
              'menu-container': activeMenuStates[itemMenu.name]
            }"
          >
            <v-list-item
              v-for="(itemGroup, igIndex) in itemMenu.group"
              :key="`ig-${igIndex}-${itemGroup.route === route.name ? 'active' : 'inactive'}`"
              :title="itemGroup.text"
              link
              :to="{ name: itemGroup.route }"
              class="mb-0 pl-0 rounded-0 router-default"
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
        </v-list-group>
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
import { computed, nextTick, onMounted, reactive, ref, type Ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { IMenu, IPermissionGroup } from '@/types/auth';
const authStore = useAuthStore();
//const menu = authStore.menu;
const route = useRoute();
const drawer:Ref<boolean> = ref(false);
let openedMenu:Ref<Record<string, boolean>> = ref({});

const menu = authStore.menu.map((itemMenu: IMenu) => ({
  ...itemMenu,
  open: true
}));

//computeds
const activeMenuStates = computed<Record<string, boolean>>(() => {
  let menuStates = {};
  menu.forEach((item: IMenu) => {
    const currentMenu = item.group.some((group: IPermissionGroup) => group.route === route.name);
    menuStates[item.name] = currentMenu;
  });
  return menuStates;
})

/*const setOpenedMenu = (route:string) => {
  const active = menu.find((item:IMenu) => 
    item.group.some(groupItem => groupItem.route === route)
  );
  console.log('|||||||||||||||||');
  console.log(active);
  active.open = !active.open;
  const menuValue = active?.name ? `im-${active.name}` : '';
  openedMenu.value[0] = menuValue;
};*/



onMounted(() => {
  const active = menu.find((item:IMenu) => 
    item.group.some(groupItem => groupItem.route === route.name)
  );
  const activeMenuName = active ? active.name : '';
  menu.forEach((item:IMenu) => {
    openedMenu.value[item.name] = item.name === activeMenuName;
  });
});
</script>

<style scoped>
.group-parent{
  transition: 0.5s ease-in-out;
}
.custom-active-menu-item {
  background-color: #3175ad94 !important;
}
.menu-container {
  border-right: 4px solid var(--default-primary-color) !important;
  color: #ffffff;
}
.v-list-group__items .v-list-item {
  padding-inline-start: 30px !important;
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