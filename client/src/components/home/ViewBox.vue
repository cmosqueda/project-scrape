<script setup lang="ts">
import { Trash2, Copy, FileDown, ArrowLeft, MousePointer2, RefreshCw } from "lucide-vue-next";

interface ControlItem {
  name: string;
  icon: any;
  action: () => void;
  variant?: "danger" | "default";
}

const controlItems: ControlItem[] = [
  {
    name: "Clear Selection",
    icon: Trash2,
    variant: "danger",
    action: () => console.log("cleared"),
  },
  {
    name: "Copy All",
    icon: Copy,
    action: () => console.log("copied all"),
  },
  {
    name: "Export for ML",
    icon: FileDown,
    action: () => console.log("saved in csv"),
  },
];

const reloadIframe = () => {
  // Logic to reload the iframe source
  console.log("Reloading...");
};
</script>

<template>
  <div class="w-[90%] h-full flex flex-col border border-slate-300 rounded-lg overflow-hidden bg-white shadow-sm">
    <div class="flex items-center justify-between p-2 bg-slate-50 border-b border-slate-200">
      <div class="flex items-center gap-2">
        <button class="p-2 hover:bg-slate-200 rounded-md transition-colors text-slate-600" title="Return to Dashboard">
          <ArrowLeft :size="18" />
        </button>
        <div class="h-4 w-[1px] bg-slate-300 mx-1"></div>
        <div class="flex items-center gap-2 px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
          <MousePointer2 :size="14" />
          <span>Selector Active</span>
        </div>
      </div>

      <div class="flex items-center gap-1">
        <button
          @click="reloadIframe"
          class="p-2 hover:bg-slate-200 rounded-md transition-colors text-slate-600 mr-2"
          title="Reload Page"
        >
          <RefreshCw :size="18" />
        </button>

        <button
          v-for="item in controlItems"
          :key="item.name"
          @click="item.action"
          class="p-2 rounded-md transition-all flex items-center justify-center group relative"
          :class="[item.variant === 'danger' ? 'text-red-500 hover:bg-red-50' : 'text-slate-600 hover:bg-slate-200']"
        >
          <component :is="item.icon" :size="18" />

          <span
            class="absolute top-full mt-2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-10"
          >
            {{ item.name }}
          </span>
        </button>
      </div>
    </div>

    <div class="relative flex-1 bg-slate-200 overflow-hidden">
      <iframe src="https://example.org" frameborder="0" class="h-full w-full bg-white"></iframe>
    </div>
  </div>
</template>

<style scoped>
/* Standard iFrame overlay prevention if needed later */
iframe {
  pointer-events: auto;
}
</style>
