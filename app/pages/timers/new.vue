<template>
  <Card>
    <h2 class="mb-2 text-center text-3xl font-medium text-neutral-900">
      Create timer
    </h2>
    <p class="mb-5 text-center text-base font-medium text-neutral-500">
      Introduce the name and the duration.
    </p>
    <form class="flex flex-col gap-5">
      <Input
        label="Name"
        id="name"
        type="text"
        placeholder="Enter the name"
        error="Something wrong"
      />
      <Input
        label="Minutes"
        id="minutes"
        type="number"
        placeholder="Enter the minutes"
        error="Something wrong"
      />
      <Button
        as="button"
        type="submit"
        variant="primary"
        size="normal"
        class="w-full"
      >
        Create
      </Button>
      <ButtonLink to="/" variant="secondary" size="normal" class="w-full">
        <ArrowLeft class="size-5 stroke-neutral-900" />
        Go back to timers
      </ButtonLink>
    </form>
  </Card>
</template>

<script setup lang="ts">
import { ArrowLeft } from "lucide-vue-next";
</script>
