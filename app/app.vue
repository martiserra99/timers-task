<template>
  <div>
    <h1 class="text-2xl font-bold">{{ text }}</h1>
    <button @click="changeText('Goobye')">Change text</button>
  </div>
</template>

<script setup lang="ts">
const text = ref("Hello world");

const changeText = (newText: string) => {
  text.value = newText;
};
</script>
