<template>
  <div>Id: {{ id }}</div>
</template>

<script setup lang="ts">
const route = useRoute();

const { id } = route.params;
</script>
