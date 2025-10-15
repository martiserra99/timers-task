<template>
  <Card v-if="timer" class="flex flex-col gap-5">
    <div class="flex items-end justify-between">
      <p class="text-xl font-medium text-neutral-900 dark:text-white">
        {{ timer.name }}
      </p>
      <Status :status="timer.status" />
    </div>
    <div
      class="flex items-center justify-center rounded-xl border border-neutral-200 bg-white py-1 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
    >
      {{ timer.initial }}
    </div>
    <div
      class="flex items-center justify-center rounded-xl border border-neutral-200 bg-white py-8 dark:border-neutral-600 dark:bg-neutral-700"
    >
      <span class="text-5xl font-medium text-neutral-900 dark:text-white">
        {{ timer.remaining }}
      </span>
    </div>
    <div class="flex items-center justify-center gap-5">
      <Button
        @click="start(timer.id)"
        as="button"
        variant="secondary"
        size="normal"
        class="w-full"
      >
        Start
      </Button>
      <Button
        @click="stop()"
        as="button"
        variant="secondary"
        size="normal"
        class="w-full"
      >
        Stop
      </Button>
      <Button
        @click="restart(timer.id)"
        as="button"
        variant="secondary"
        size="normal"
        class="w-full"
      >
        Restart
      </Button>
    </div>
    <ButtonLink to="/" variant="secondary" size="normal" class="w-full">
      <ArrowLeft class="size-5 stroke-neutral-900" />
      Go back to timers
    </ButtonLink>
  </Card>
</template>

<script setup lang="ts">
import { ArrowLeft } from "lucide-vue-next";

import type { Timer } from "~/types/timer";

definePageMeta({
  middleware: "timer-exists",
});

const route = useRoute();

const { id } = route.params;

const store = useTimersStore();

const { timers } = storeToRefs(store);

const { start, stop, restart } = store;

const timer = computed(() =>
  timers.value.find((timer) => timer.id === id),
) as ComputedRef<Timer>;
</script>
