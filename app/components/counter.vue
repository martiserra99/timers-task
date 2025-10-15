<template>
  <h1>{{ name }}</h1>
  <p class="text-2xl font-bold">{{ count }}</p>
  <p class="text-2xl font-bold">{{ doubleCount }}</p>
</template>

<script setup lang="ts">
defineProps<{ name: string }>();

const counter = useCounterStore();

const { count, doubleCount } = storeToRefs(counter);
</script>
