<template>
  <Card class="flex flex-col gap-5">
    <div
      v-if="timers.length === 0"
      class="rounded-xl border border-neutral-200 bg-white px-4 py-4 dark:border-neutral-700 dark:bg-neutral-800"
    >
      <p class="text-center text-base text-neutral-400">
        There are no timers yet
      </p>
    </div>
    <ul v-else class="flex flex-col gap-5">
      <li
        v-for="timer in timers"
        :key="timer.id"
        class="flex flex-col gap-5 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-700 dark:bg-neutral-800"
      >
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <span
              class="text-lg font-medium text-neutral-500 dark:text-neutral-100"
            >
              {{ timer.name }}
            </span>
            <Status :status="timer.status" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-6xl font-medium text-neutral-900 dark:text-white">
              {{ timer.remaining }}
            </span>
            <div class="flex items-center justify-center gap-3">
              <ButtonLink
                :to="`/timers/${timer.id}`"
                variant="secondary"
                size="icon"
              >
                <Eye />
              </ButtonLink>
              <Button @click="remove(timer.id)" variant="secondary" size="icon">
                <Trash />
              </Button>
            </div>
          </div>
        </div>
        <div
          class="flex items-center justify-center rounded-xl border border-neutral-200 bg-white py-1 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
        >
          {{ timer.initial }}
        </div>
      </li>
    </ul>
    <ButtonLink to="/timers/new" variant="primary" size="normal" class="w-full">
      Create new timer
    </ButtonLink>
  </Card>
</template>

<script setup lang="ts">
import { Eye, Trash } from "lucide-vue-next";

const store = useTimersStore();

const { timers } = storeToRefs(store);

const { remove } = store;
</script>
