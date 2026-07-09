<template>
  <section class="episode-strip" aria-label="Latest episodes">
    <div class="episode-strip__header" v-reveal>
      <h2 class="episode-strip__h2">Latest Episodes</h2>
    </div>

    <div
      class="episode-strip__scroll"
      ref="scrollRef"
      @mousedown="startDrag"
      @mousemove="onDrag"
      @mouseup="endDrag"
      @mouseleave="endDrag"
    >
      <div class="episode-strip__track">
        <CardEpisode
          v-for="episode in episodes"
          :key="episode.id"
          :episode="episode"
        />
      </div>
    </div>

    <div class="episode-strip__progress" aria-hidden="true">
      <div class="episode-strip__progress-fill" :style="{ width: scrollProgress + '%' }"></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import CardEpisode from '../cards/CardEpisode.vue'

defineProps({
  episodes: { type: Array, required: true },
})

const scrollRef = ref(null)
const scrollProgress = ref(0)
let isDragging = false
let startX = 0
let scrollLeft = 0

function startDrag(e) {
  isDragging = true
  startX = e.pageX - scrollRef.value.offsetLeft
  scrollLeft = scrollRef.value.scrollLeft
  scrollRef.value.style.cursor = 'grabbing'
}

function onDrag(e) {
  if (!isDragging) return
  e.preventDefault()
  const x = e.pageX - scrollRef.value.offsetLeft
  const walk = (x - startX) * 1.5
  scrollRef.value.scrollLeft = scrollLeft - walk
}

function endDrag() {
  isDragging = false
  if (scrollRef.value) scrollRef.value.style.cursor = 'grab'
}

function updateProgress() {
  if (!scrollRef.value) return
  const { scrollLeft, scrollWidth, clientWidth } = scrollRef.value
  const max = scrollWidth - clientWidth
  scrollProgress.value = max > 0 ? (scrollLeft / max) * 100 : 0
}

onMounted(() => {
  if (scrollRef.value) {
    scrollRef.value.addEventListener('scroll', updateProgress, { passive: true })
    scrollRef.value.style.cursor = 'grab'
  }
})

onUnmounted(() => {
  if (scrollRef.value) {
    scrollRef.value.removeEventListener('scroll', updateProgress)
  }
})
</script>

<style scoped>
.episode-strip {
  padding: var(--spacing-section-y) 0;
  background: var(--colors-void);
  overflow: hidden;
}

.episode-strip__header {
  padding: 0 var(--spacing-margin-desktop);
  margin-bottom: 48px;
  max-width: var(--spacing-content-max-width);
  margin-left: auto;
  margin-right: auto;
}

.episode-strip__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}

.episode-strip__scroll {
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding: 0 var(--spacing-margin-desktop);
  user-select: none;
}

.episode-strip__scroll::-webkit-scrollbar {
  display: none;
}

.episode-strip__track {
  display: flex;
  gap: 0;
  width: max-content;
  pointer-events: none;
}

.episode-strip__scroll.is-dragging .episode-strip__track {
  pointer-events: none;
}

.episode-strip__progress {
  height: 2px;
  background: rgba(240, 237, 232, 0.1);
  margin: 24px var(--spacing-margin-desktop) 0;
}

.episode-strip__progress-fill {
  height: 100%;
  background: var(--colors-lime);
  transition: width 0.1s linear;
}

@media (max-width: 1024px) {
  .episode-strip__header,
  .episode-strip__scroll,
  .episode-strip__progress {
    padding-left: var(--spacing-margin-tablet);
    padding-right: var(--spacing-margin-tablet);
    margin-left: 0;
    margin-right: 0;
  }
}

@media (max-width: 640px) {
  .episode-strip__header,
  .episode-strip__scroll,
  .episode-strip__progress {
    padding-left: var(--spacing-margin-mobile);
    padding-right: var(--spacing-margin-mobile);
  }
}
</style>
