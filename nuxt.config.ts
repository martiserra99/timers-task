import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  modules: ["@pinia/nuxt"],
  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      title: "Timers Task",
      meta: [{ name: "description", content: "This is the timers task." }],
    },
  },
});
