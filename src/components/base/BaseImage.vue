<template>
  <div class="base-image" :style="{ aspectRatio: aspectRatio || undefined }">
    <img
      :src="src || placeholder"
      :alt="alt"
      :loading="aboveFold ? 'eager' : 'lazy'"
      :class="['base-image__img', { 'base-image__img--loaded': loaded }]"
      @load="loaded = true"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  src: { type: String, default: null },
  alt: { type: String, default: '' },
  aboveFold: { type: Boolean, default: false },
  aspectRatio: { type: String, default: null },
})

const loaded = ref(false)
const placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3C/svg%3E'
</script>

<style scoped>
.base-image {
  overflow: hidden;
  width: 100%;
}
.base-image__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.4s ease;
  display: block;
}
.base-image__img--loaded {
  opacity: 1;
}
</style>
