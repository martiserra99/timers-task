<template>
  <div
    class="flex min-h-screen items-center justify-center bg-[url(/background.svg)] px-8 py-8 font-sans"
  >
    <div class="absolute top-6 right-6 flex items-center justify-center">
      <Button v-if="dark" variant="secondary" size="icon" @click="setLight">
        <Moon />
      </Button>
      <Button v-else variant="secondary" size="icon" @click="setDark">
        <Sun />
      </Button>
    </div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { Sun, Moon } from "lucide-vue-next";

const dark = ref(true);

useHead(() => ({
  bodyAttrs: {
    class: dark.value ? "dark" : undefined,
  },
}));

function setLight() {
  dark.value = false;
}

function setDark() {
  dark.value = true;
}
</script>
