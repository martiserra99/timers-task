<template>
  <NuxtLink :class="buttonVariants({ variant, size })">
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
import { buttonVariants } from "~/classes/button";

interface Props {
  variant: "primary" | "secondary";
  size: "normal" | "icon";
}

defineProps<Props>();
</script>
