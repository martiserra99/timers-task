<template>
  <div>
    <label
      :for="id"
      class="mb-1 block text-sm/6 font-medium text-neutral-900 dark:text-white"
    >
      {{ label }}
    </label>
    <input
      v-model="model"
      :id="id"
      :type="type"
      :placeholder="placeholder"
      :class="`block w-full rounded-xl border bg-white px-3 py-3 text-base text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none dark:border-neutral-600 dark:bg-neutral-700 dark:text-white dark:focus:border-neutral-200 ${Boolean(error) ? 'border-red-600 dark:border-red-400' : 'border-neutral-200'}`"
      autocomplete="off"
    />
    <p
      v-if="Boolean(error)"
      class="mt-1 text-sm text-red-600 dark:text-red-400"
    >
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label: string;
  id: string;
  type: string;
  placeholder: string;
  error: string | undefined;
}

defineProps<Props>();

const model = defineModel();
</script>
