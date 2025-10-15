<template>
  <Card class="flex flex-col gap-5">
    <ul class="flex flex-col gap-5">
      <li class="flex flex-col gap-5 rounded-2xl border border-neutral-200 p-5">
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <span class="text-lg font-medium text-neutral-500">Name</span>
            <Status status="active" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-6xl font-medium text-neutral-900"> 00:00 </span>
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
          class="flex items-center justify-center rounded-xl border border-neutral-200 py-1"
        >
          00:00
        </div>
      </li>
      <li class="flex flex-col gap-5 rounded-2xl border border-neutral-200 p-5">
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <span class="text-lg font-medium text-neutral-500">Name</span>
            <Status status="active" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-6xl font-medium text-neutral-900"> 00:00 </span>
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
          class="flex items-center justify-center rounded-xl border border-neutral-200 py-1"
        >
          00:00
        </div>
      </li>
    </ul>
    <ButtonLink to="/timers/new" variant="primary" size="normal" class="w-full">
      Hello
    </ButtonLink>
  </Card>
</template>

<script setup lang="ts">
import { Eye, Trash } from "lucide-vue-next";
</script>
