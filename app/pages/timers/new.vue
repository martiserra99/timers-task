<template>
  <Card>
    <h2
      class="mb-2 text-center text-3xl font-medium text-neutral-900 dark:text-white"
    >
      Create timer
    </h2>
    <p
      class="mb-5 text-center text-base font-medium text-neutral-500 dark:text-neutral-400"
    >
      Introduce the name and the duration.
    </p>
    <form @submit.prevent="submit" class="flex flex-col gap-5">
      <Input
        v-model="name"
        label="Name"
        id="name"
        type="text"
        placeholder="Enter the name"
        :error="undefined"
      />
      <Input
        v-model="minutes"
        label="Minutes"
        id="minutes"
        type="number"
        placeholder="Enter the minutes"
        :error="undefined"
      />
      <Input
        v-model="seconds"
        label="Seconds"
        id="seconds"
        type="number"
        placeholder="Enter the seconds"
        :error="undefined"
      />
      <Button type="submit" variant="primary" size="normal" class="w-full">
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

const { insert } = useTimersStore();
const router = useRouter();

const name = ref("");
const minutes = ref("");
const seconds = ref("");

function submit() {
  const id = insert(name.value, +minutes.value * 60 + +seconds.value);
  router.push(`/timers/${id}`);
}
</script>
