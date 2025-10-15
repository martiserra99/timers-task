<template>
  <Card class="flex flex-col gap-5">
    <div class="flex items-end justify-between">
      <p class="text-xl font-medium text-neutral-900">Name {{ id }}</p>
      <Status status="active" />
    </div>
    <div
      class="flex items-center justify-center rounded-xl border border-neutral-200 py-1"
    >
      00:00
    </div>
    <div
      class="flex items-center justify-center rounded-xl border border-neutral-200 py-8"
    >
      <span class="text-5xl font-medium text-neutral-900">00:00</span>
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
