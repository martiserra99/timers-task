<script setup lang="ts">
interface Props {
  label: string;
  id: string;
  type: string;
  placeholder: string;
  error: string | undefined;
}

defineProps<Props>();
</script>

<template>
  <div>
    <label :for="id" class="mb-1 block text-sm/6 font-medium text-neutral-900">
      {{ label }}
    </label>
    <input
      :id="id"
      :type="type"
      :placeholder="placeholder"
      :class="`block w-full rounded-xl border bg-white px-3 py-3 text-base text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none ${Boolean(error) ? 'border-red-600' : 'border-neutral-200'}`"
    />
    <p v-if="Boolean(error)" class="mt-1 text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>
