<template>
  <div class="marquee-interrupt" aria-hidden="true" role="presentation">
    <BaseMarquee
      :text="text"
      :speed="speed"
      :direction="direction"
      size="clamp(48px, 6vw, 80px)"
    />
  </div>
</template>

<script setup>
import BaseMarquee from '../base/BaseMarquee.vue'

defineProps({
  text: { type: String, default: 'Ambition. Strategy. Freedom.' },
  speed: { type: Number, default: 35 },
  direction: { type: String, default: 'left' },
})
</script>

<style scoped>
.marquee-interrupt {
  background: var(--colors-lime);
  padding: 24px 0;
  overflow: hidden;
}

.marquee-interrupt :deep(.marquee__item) {
  color: var(--colors-void);
  font-size: clamp(48px, 6vw, 80px);
}

.marquee-interrupt :deep(.marquee__static) {
  color: var(--colors-void);
}
</style>
