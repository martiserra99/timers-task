<template>
  <button @click="increment()">Increment</button>
</template>

<script setup lang="ts">
const counter = useCounterStore();

const { increment } = counter;
</script>
