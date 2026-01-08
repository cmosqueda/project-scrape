<script setup lang="ts">
import UrlInput from "../../components/home/UrlInput.vue";
import ViewBox from "../../components/home/ViewBox.vue";
// API TEST
// import { onMounted } from "vue";
// import { TestService } from "../api/testService";

// onMounted(async () => {
//   try {
//     const response = await TestService.testConnection();
//     console.log("Test API Response:", response.data);
//   } catch (error) {
//     console.error("Error fetching test data:", error);
//   }
// });
</script>

<template>
  <main class="flex flex-col h-full items-center justify-center w-full gap-10 p-10">
    <UrlInput />
    <ViewBox />
  </main>
</template>

<style scoped></style>
