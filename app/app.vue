<template>
  <div>
    <h1 class="text-2xl font-bold">{{ text }}</h1>
    <button @click="changeText('Goobye')">Change text</button>
  </div>
</template>

<script setup lang="ts">
import { useText } from "~/composables/use-text";

const { text, changeText } = useText("Hello");
</script>
