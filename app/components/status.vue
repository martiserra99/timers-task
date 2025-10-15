<template>
  <span
    v-if="status === 'active'"
    class="rounded-xl bg-green-500/25 px-3 py-1 text-green-500"
  >
    Active
  </span>
  <span
    v-else-if="status === 'stopped'"
    class="rounded-xl bg-orange-500/25 px-3 py-1 text-orange-500"
  >
    Stopped
  </span>
  <span v-else class="rounded-xl bg-red-500/25 px-3 py-1 text-red-500">
    Finished
  </span>
</template>

<script setup lang="ts">
import type { Status } from "~/types/timer";

interface Props {
  status: Status;
}

defineProps<Props>();
</script>
