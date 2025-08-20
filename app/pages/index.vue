<template>
  <div class="flex flex-col w-full max-w-sm mx-auto shadow-lg rounded-3xl overflow-hidden mt-6 mb-6">
    <!-- Header -->
    <div class="flex flex-col items-center p-4 text-center tg-secondary-bg rounded-t-3xl">
      <span class="tg-text font-semibold">Emoji Car</span>
      <span class="text-xs font-light tg-hint">bot</span>
    </div>

    <!-- Hero -->
    <div class="flex flex-col items-center p-8 text-center tg-header-bg">
      <h1 class="text-3xl font-bold mt-4">BlueZoom</h1>
      <p class="text-sm tg-hint mt-2">
        Compact, stylish, fast.
        <a href="#" class="tg-link font-medium">Learn More</a>
      </p>
    </div>

    <!-- Add-ons -->
    <div class="p-4 tg-bg">
      <h2 class="text-xs font-bold uppercase tg-hint mb-4">Add-ons</h2>
      <div class="flex flex-col rounded-xl overflow-hidden tg-section-bg divide-y tg-section-separator">
        <div class="flex items-center p-4">
          <span class="font-medium tg-link">Add More</span>
        </div>
        <div class="flex items-center justify-between p-4">
          <span class="tg-text">Wheels</span>
          <span class="tg-hint text-sm">&gt;</span>
        </div>
      </div>
    </div>

    <!-- Buttons -->
    <div class="p-4 tg-section-bg rounded-b-3xl">
      <RouterLink
        to="/test-drive"
        class="block w-full py-3 text-center rounded-xl tg-button font-semibold shadow-lg mb-2"
      >
        Start a Test Drive
      </RouterLink>
      <button
        class="w-full py-3 rounded-xl bg-red-500 text-white font-semibold shadow-lg"
        @click="closeApp"
      >
        Close App
      </button>
    </div>
  </div>
</template>

<script setup>
function closeApp() {
  if (window.Telegram?.WebApp) {
    window.Telegram.WebApp.close()
  } else {
    alert('This would close the Mini App in Telegram.')
  }
}
</script>
