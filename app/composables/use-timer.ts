export function useTimer(seconds: number) {
  const _time = ref(seconds);
  const _intervalId = ref<number | null>(null);

  const initial = computed(() => {
    return format(seconds);
  });

  const remaining = computed(() => {
    return format(_time.value);
  });

  function start() {
    if (_time.value > 0) {
      _intervalId.value = setInterval(() => {
        _time.value--;
        if (_time.value <= 0) {
          stop();
        }
      }, 1000);
    }
  }

  function stop() {
    if (_intervalId.value) {
      clearInterval(_intervalId.value);
      _intervalId.value = null;
    }
  }

  function restart() {
    stop();
    _time.value = seconds;
    start();
  }

  return { initial, remaining, start, stop, restart };
}

function format(seconds: number) {
  return `${Math.floor(seconds / 60)}:${seconds % 60}`;
}
