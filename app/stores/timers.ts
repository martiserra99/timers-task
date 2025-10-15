import { defineStore } from "pinia";
import { nanoid } from "nanoid";

import type { Timer, Status } from "~/types/timer";

interface Value {
  id: string;
  name: string;
  initial: number;
  remaining: number;
}

export const useTimersStore = defineStore("timers", () => {
  const object = ref<Record<string, Value>>({});
  const active = ref<string | null>(null);
  const sorted = ref<string[]>([]);

  const timers = computed<Timer[]>(() => {
    return sorted.value.map((id) => {
      const value: Value = object.value[id] as Value;
      const timer: Timer = {
        id: value.id,
        name: value.name,
        status: status(value, active.value),
        initial: format(value.initial),
        remaining: format(value.remaining),
      };
      return timer;
    });
  });

  const intervalId = ref<number | null>(null);

  function insert(name: string, initial: number): string {
    const id = nanoid();
    object.value[id] = { id, name, initial, remaining: initial };
    sorted.value.unshift(id);
    return id;
  }

  function remove(id: string) {
    if (active.value === id) {
      stop();
    }
    delete object.value[id];
    sorted.value = sorted.value.filter((i) => i === id);
  }

  function start(id: string) {
    stop();
    const timer = object.value[id] as Value;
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
    const timer = object.value[id] as Value;
    timer.remaining = timer.initial;
    start(id);
  }

  return {
    timers,
    active,
    insert,
    remove,
    start,
    stop,
    restart,
  };
});

function status(value: Value, active: string | null): Status {
  if (value.id === active) return "active";
  else if (value.remaining <= 0) return "finished";
  return "stopped";
}

function format(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
