<template>
  <div class="flex flex-col p-8 tg-bg rounded-3xl">
    <h1 class="text-2xl font-bold tg-text text-center mb-4">Test Drive Booking</h1>
    <p class="text-sm tg-hint text-center">
      You are now on a new page within the Mini App.
    </p>

    <div class="bg-blue-100 tg-secondary-bg rounded-xl p-4 mt-8">
      <p class="tg-text">Booking form or more details go here.</p>
    </div>

    <RouterLink
      to="/"
      class="block mt-6 py-3 text-center rounded-xl bg-gray-200 tg-text font-semibold"
    >
      ← Back
    </RouterLink>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  if (window.Telegram?.WebApp) {
    window.Telegram.WebApp.BackButton.show()
    window.Telegram.WebApp.onEvent('backButtonClicked', () => {
      window.history.back()
    })
  }
})

onUnmounted(() => {
  if (window.Telegram?.WebApp) {
    window.Telegram.WebApp.BackButton.hide()
  }
})
</script>
