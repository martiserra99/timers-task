<template>
  <Card class="flex flex-col gap-5">
    <div class="flex items-end justify-between">
      <p class="text-xl font-medium text-neutral-900 dark:text-white">
        Name {{ id }}
      </p>
      <Status status="active" />
    </div>
    <div
      class="flex items-center justify-center rounded-xl border border-neutral-200 bg-white py-1 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
    >
      00:00
    </div>
    <div
      class="flex items-center justify-center rounded-xl border border-neutral-200 bg-white py-8 dark:border-neutral-600 dark:bg-neutral-700"
    >
      <span class="text-5xl font-medium text-neutral-900 dark:text-white">
        00:00
      </span>
    </div>
    <div class="flex items-center justify-center gap-5">
      <Button as="button" variant="secondary" size="normal" class="w-full">
        Start
      </Button>
      <Button as="button" variant="secondary" size="normal" class="w-full">
        Stop
      </Button>
      <Button as="button" variant="secondary" size="normal" class="w-full">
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

const route = useRoute();

const { id } = route.params;
</script>
