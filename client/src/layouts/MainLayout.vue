<script setup lang="ts">
import { ref } from "vue";
import SidebarNav from "../components/main/SidebarNav.vue";

const isSidebarCollapsed = ref(false);
</script>

<template>
  <div class="w-full h-full flex">
    <SidebarNav :is-collapsed="isSidebarCollapsed" @toggle="isSidebarCollapsed = !isSidebarCollapsed" />

    <main class="flex flex-1">
      <router-view />
    </main>
  </div>
</template>

<style scoped></style>
