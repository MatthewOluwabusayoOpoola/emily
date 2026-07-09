<template>
  <div class="scroll-line" :class="{ 'scroll-line--visible': visible }" ref="el" aria-hidden="true">
    <p class="scroll-line__text">{{ text }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const props = defineProps({
  text: { type: String, default: 'You know you\'re meant for more.' },
})

const el = ref(null)
const visible = ref(false)

let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        visible.value = true
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!reduced) {
          gsap.fromTo(el.value, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' })
        }
      }
    },
    { threshold: 0.5 }
  )
  if (el.value) observer.observe(el.value)
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<style scoped>
.scroll-line {
  text-align: center;
  padding: 48px var(--spacing-margin-desktop);
  opacity: 0;
}
.scroll-line--visible {
  opacity: 1;
}
.scroll-line__text {
  font-family: var(--typography-font-body);
  font-size: 13px;
  font-weight: var(--typography-weight-medium);
  font-style: italic;
  letter-spacing: 0.05em;
  color: var(--colors-pewter);
  font-variant: small-caps;
}
</style>
