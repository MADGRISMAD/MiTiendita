<template>
  <span class="word" :class="tone">Mi Tiendita</span>
</template>

<script setup>
defineProps({
  tone: { type: String, default: "light" },
});
</script>

<style scoped>
.word {
  font-family: "Archivo", var(--font-sans);
  font-weight: 800;
  font-stretch: 88%;
  letter-spacing: -0.04em;
  white-space: nowrap;
}
.light { color: var(--timber-ink, #1b2227); }
.dark { color: #ffffff; }
</style>
