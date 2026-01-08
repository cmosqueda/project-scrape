<script setup lang="ts"></script>

<template>
  <div class="flex flex-col items-center justify-center">
    <h1>Welcome to Project Scrape!</h1>
    <p>Enter the URL of the website or web page you like to scrape data from.</p>

    <!-- input field -->
    <div class="mt-4">
      <input
        type="text"
        placeholder="ex. https://example.com"
        class="border border-gray-300 rounded-l px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        class="bg-blue-500 text-white rounded-r px-4 py-2 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Scrape
      </button>
    </div>
  </div>
</template>

<style scoped>
h1 {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
}
p {
  font-size: 1.2rem;
  color: #555;
}
</style>
