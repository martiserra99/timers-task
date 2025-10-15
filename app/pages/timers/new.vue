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
        :error="nameError"
        @input="clearErrors"
        @blur="clearErrors"
      />
      <Input
        v-model="minutes"
        label="Minutes"
        id="minutes"
        type="number"
        placeholder="Enter the minutes"
        :error="minutesError"
        @input="clearErrors"
        @blur="clearErrors"
      />
      <Input
        v-model="seconds"
        label="Seconds"
        id="seconds"
        type="number"
        placeholder="Enter the seconds"
        :error="secondsError"
        @input="clearErrors"
        @blur="clearErrors"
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

const nameError = ref<string | undefined>(undefined);
const minutesError = ref<string | undefined>(undefined);
const secondsError = ref<string | undefined>(undefined);

function clearErrors() {
  nameError.value = undefined;
  minutesError.value = undefined;
  secondsError.value = undefined;
}

function submit() {
  let success = true;

  if (name.value === "") {
    nameError.value = "Required";
    success = false;
  }

  if (minutes.value === "") {
    minutesError.value = "Required";
    success = false;
  } else if (+minutes.value < 0) {
    minutesError.value = "Must be a positive number";
    success = false;
  }

  if (seconds.value === "") {
    secondsError.value = "Required";
    success = false;
  } else if (+seconds.value < 0) {
    secondsError.value = "Must be a positive number";
    success = false;
  }

  if (
    minutes.value !== "" &&
    seconds.value !== "" &&
    +minutes.value * 60 + +seconds.value === 0
  ) {
    secondsError.value = "Must be a positive number";
    success = false;
  }

  if (success) {
    const id = insert(name.value, +minutes.value * 60 + +seconds.value);
    router.push(`/timers/${id}`);
  }
}
</script>
