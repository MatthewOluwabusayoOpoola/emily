<template>
  <div
    v-if="!isTouchDevice"
    class="cursor"
    :class="{ 'cursor--active': cursor.isActive.value, 'cursor--dot': !cursor.isActive.value }"
    :style="{ transform: `translate(${cursor.position.x}px, ${cursor.position.y}px)` }"
    aria-hidden="true"
  >
    <span v-if="cursor.isActive.value" class="cursor__label">{{ cursor.label.value }}</span>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useCursor } from '../../composables/useCursor.js'

const cursor = useCursor()
const isTouchDevice = ref(true)
let rafId = null
let mouseX = 0
let mouseY = 0
let curX = 0
let curY = 0

function onMouseMove(e) {
  mouseX = e.clientX
  mouseY = e.clientY
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

function animate() {
  curX = lerp(curX, mouseX, 0.15)
  curY = lerp(curY, mouseY, 0.15)
  cursor.updatePosition(curX - 40, curY - 40)
  rafId = requestAnimationFrame(animate)
}

onMounted(() => {
  isTouchDevice.value = window.matchMedia('(hover: none)').matches
  if (!isTouchDevice.value) {
    window.addEventListener('mousemove', onMouseMove)
    animate()
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<style scoped>
.cursor {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 9999;
  transition: width 0.2s ease, height 0.2s ease, border-radius 0.2s ease;
  will-change: transform;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cursor--active {
  width: 80px;
  height: 80px;
  border-radius: 999px;
  background: var(--colors-lime);
}
.cursor--dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--colors-lime);
  transform: translate(var(--mx, 0px), var(--my, 0px)) translate(34px, 34px);
}
.cursor__label {
  font-family: var(--typography-font-body);
  font-size: 12px;
  font-weight: var(--typography-weight-medium);
  color: var(--colors-void);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  user-select: none;
}
</style>
