// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: "My Nuxt App",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "My awesome Nuxt 3 app!" }
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/favicon.png" }
      ],
      script: [ { src: "https://telegram.org/js/telegram-web-app.js?59", defer: true } ]
    }
  },

  modules: [
    "@nuxtjs/tailwindcss"
  ],

  // Minify, optimize, treeshake
  vite: {
    build: {
      chunkSizeWarningLimit: 1000
    }
  },

  // Nitro server options
  nitro: {
    compressPublicAssets: true
  },

  // Auto clean and optimize in prod
  build: {
    analyze: false
  }
})
