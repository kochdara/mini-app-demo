<script setup>
import { onMounted } from 'vue'

function applyThemeColors(themeParams) {
  if (!themeParams) return
  for (const key in themeParams) {
    document.documentElement.style.setProperty(
      `--tg-theme-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`,
      themeParams[key]
    )
  }
}

onMounted(() => {
  if (window.Telegram?.WebApp) {
    const WebApp = window.Telegram.WebApp
    WebApp.ready()
    WebApp.setBackgroundColor(WebApp.themeParams.bg_color)
    applyThemeColors(WebApp.themeParams)

    WebApp.onEvent('themeChanged', () => {
      applyThemeColors(WebApp.themeParams)
      WebApp.setBackgroundColor(WebApp.themeParams.bg_color)
    })
  }
})
</script>

<template>
  <NuxtPage />
</template>

<style>
:root {
  --tg-theme-bg-color: #f7f7f7;
  --tg-theme-secondary-bg-color: #ffffff;
  --tg-theme-header-bg-color: #ffffff;
  --tg-theme-text-color: #000000;
  --tg-theme-button-color: #2481cc;
  --tg-theme-button-text-color: #ffffff;
  --tg-theme-link-color: #2481cc;
  --tg-theme-hint-color: #888888;
}
body {
  font-family: 'Inter', sans-serif;
  background-color: var(--tg-theme-bg-color);
  color: var(--tg-theme-text-color);
}
</style>
