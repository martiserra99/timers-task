<template>
  <Card class="flex flex-col gap-5">
    <ul class="flex flex-col gap-5">
      <li
        class="flex flex-col gap-5 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-700 dark:bg-neutral-800"
      >
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <span
              class="text-lg font-medium text-neutral-500 dark:text-neutral-100"
            >
              Name
            </span>
            <Status status="active" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-6xl font-medium text-neutral-900 dark:text-white">
              00:00
            </span>
            <div class="flex items-center justify-center gap-3">
              <ButtonLink
                :to="`/timers/${'t1'}`"
                variant="secondary"
                size="icon"
              >
                <Eye />
              </ButtonLink>
              <ButtonLink as="button" variant="secondary" size="icon">
                <Trash />
              </ButtonLink>
            </div>
          </div>
        </div>
        <div
          class="flex items-center justify-center rounded-xl border border-neutral-200 bg-white py-1 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
        >
          00:00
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
</script>
