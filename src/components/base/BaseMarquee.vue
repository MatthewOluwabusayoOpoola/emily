<template>
  <div
    class="marquee"
    :class="{ 'marquee--subliminal': subliminal, 'marquee--reduced': prefersReduced }"
    :style="{ '--marquee-size': size, '--marquee-opacity': opacity }"
    role="marquee"
    aria-label="Decorative scrolling text"
    aria-live="off"
  >
    <div v-if="prefersReduced" class="marquee__static">{{ text }}</div>
    <div v-else ref="trackRef" class="marquee__track">
      <span class="marquee__item">{{ text }}&nbsp;&nbsp;&nbsp;&nbsp;{{ text }}&nbsp;&nbsp;&nbsp;&nbsp;</span>
      <span class="marquee__item" aria-hidden="true">{{ text }}&nbsp;&nbsp;&nbsp;&nbsp;{{ text }}&nbsp;&nbsp;&nbsp;&nbsp;</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const props = defineProps({
  text: { type: String, required: true },
  speed: { type: Number, default: 40 },
  direction: { type: String, default: 'left' }, // 'left' | 'right'
  opacity: { type: [Number, String], default: 1 },
  size: { type: String, default: null },
  subliminal: { type: Boolean, default: false },
})

const trackRef = ref(null)
const prefersReduced = ref(false)
let tween = null

onMounted(() => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReduced.value = mq.matches
  if (prefersReduced.value || !trackRef.value) return

  const track = trackRef.value
  const item = track.querySelector('.marquee__item')
  if (!item) return

  const itemWidth = item.scrollWidth
  const xDir = props.direction === 'right' ? itemWidth : -itemWidth

  gsap.set(track, { x: 0 })
  tween = gsap.to(track, {
    x: xDir,
    duration: props.speed,
    ease: 'none',
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize((x) => parseFloat(x) % itemWidth),
    },
  })
})

onUnmounted(() => {
  if (tween) {
    tween.kill()
    tween = null
  }
})
</script>

<style scoped>
.marquee {
  overflow: hidden;
  width: 100%;
  position: relative;
}
.marquee__track {
  display: flex;
  flex-wrap: nowrap;
  width: max-content;
}
.marquee__item {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--marquee-size, var(--typography-scale-h2));
  letter-spacing: var(--typography-tracking-display);
  white-space: nowrap;
  color: var(--colors-off-white);
  flex-shrink: 0;
}
.marquee--subliminal .marquee__item {
  font-size: var(--marquee-size, var(--typography-scale-marquee));
  opacity: var(--marquee-opacity, 0.03);
  color: var(--colors-off-white);
}
.marquee__static {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--marquee-size, var(--typography-scale-h2));
  letter-spacing: var(--typography-tracking-display);
  text-align: center;
  color: var(--colors-off-white);
  opacity: var(--marquee-opacity, 1);
  padding: 20px;
}
</style>
