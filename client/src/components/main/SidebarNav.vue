<script setup lang="ts">
import { Home, Info, HelpCircle, ChevronLeft, ChevronRight } from "lucide-vue-next";

const props = defineProps<{
  isCollapsed: boolean;
}>();

const emit = defineEmits(["toggle"]);

const navItems = [
  { name: "Home", icon: Home, to: "/" },
  { name: "About", icon: Info, to: "/about" },
  { name: "Help", icon: HelpCircle, to: "/help" },
];
</script>

<template>
  <aside
    class="h-screen bg-slate-900 text-white transition-all duration-300 ease-in-out flex flex-col relative"
    :class="[isCollapsed ? 'w-16' : 'w-64']"
  >
    <button
      @click="emit('toggle')"
      class="absolute -right-3 top-10 bg-blue-600 rounded-full p-1 hover:bg-blue-500 transition-colors border-2 border-slate-900 z-50"
    >
      <ChevronLeft v-if="!isCollapsed" :size="18" />
      <ChevronRight v-else :size="18" />
    </button>

    <div class="p-4 mb-4 flex items-center overflow-hidden">
      <div class="min-w-[32px] h-8 bg-blue-500 rounded flex items-center justify-center font-bold">PS</div>
      <span v-if="!isCollapsed" class="ml-3 font-semibold text-xl transition-opacity duration-300">
        Project Scrape
      </span>
    </div>

    <nav class="flex-1 px-2 space-y-2">
      <router-link
        v-for="item in navItems"
        :key="item.name"
        :to="item.to"
        class="flex items-center p-2 rounded-lg hover:bg-slate-800 transition-colors group"
        active-class="bg-slate-800 text-blue-400"
      >
        <component :is="item.icon" :size="24" class="min-w-[24px] text-slate-400 group-hover:text-white" />
        <span v-if="!isCollapsed" class="ml-3 transition-opacity duration-200">
          {{ item.name }}
        </span>
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
span {
  white-space: nowrap;
}
</style>
