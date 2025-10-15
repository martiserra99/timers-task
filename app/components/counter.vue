<template>
  <p class="text-2xl font-bold">{{ count }}</p>
  <p class="text-2xl font-bold">{{ doubleCount }}</p>
</template>

<script setup lang="ts">
const counter = useCounterStore();

const { count, doubleCount } = storeToRefs(counter);
</script>
