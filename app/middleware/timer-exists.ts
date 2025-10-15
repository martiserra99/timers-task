export default defineNuxtRouteMiddleware(async (to) => {
  const store = useTimersStore();
  const id = String(to.params.id);
  const exists = store.timers.some((t) => t.id === id);
  if (!exists) return navigateTo("/");
});
