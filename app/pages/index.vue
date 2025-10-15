<template>
  <div>
    <p>{{ initial }}</p>
    <p>{{ remaining }}</p>
    <button @click="start">Start</button>
    <button @click="stop">Stop</button>
    <button @click="restart">Restart</button>
  </div>
</template>

<script setup lang="ts">
const { initial, remaining, start, stop, restart } = useTimer(90);
</script>
