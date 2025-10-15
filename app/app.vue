<template>
  <div>
    <p class="text-4xl font-bold">{{ count }}</p>
    <p class="text-2xl font-bold">{{ doubleCount }}</p>
    <button @click="increment()">Increment</button>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";

const counter = useCounterStore();

const { count, doubleCount } = storeToRefs(counter);

const { increment } = counter;
</script>
