import { defineStore } from "pinia";
import { nanoid } from "nanoid";

import type { Timer } from "~/types/timer";

export const useTimersStore = defineStore("timers", () => {
  const timers = ref<Record<string, Timer>>({});
  const active = ref<string | null>(null);
  const sorted = ref<string[]>([]);

  const intervalId = ref<number | null>(null);

  function insert(name: string, initial: number) {
    const id = nanoid();
    timers.value[id] = { id, name, initial, remaining: initial };
    sorted.value.unshift(id);
  }

  function remove(id: string) {
    if (active.value === id) {
      stop();
    }
    delete timers.value[id];
    sorted.value = sorted.value.filter((i) => i === id);
  }

  function start(id: string) {
    stop();
    const timer = timers.value[id] as Timer;
    if (timer.remaining > 0) {
      active.value = id;
      intervalId.value = setInterval(() => {
        timer.remaining--;
        if (timer.remaining <= 0) {
          stop();
        }
      }, 1000);
    }
  }

  function stop() {
    if (intervalId.value) {
      clearInterval(intervalId.value);
      intervalId.value = null;
    }
    active.value = null;
  }

  function restart(id: string) {
    const timer = timers.value[id] as Timer;
    timer.remaining = timer.initial;
    start(id);
  }

  return { timers, active, sorted, insert, remove, start, stop, restart };
});
