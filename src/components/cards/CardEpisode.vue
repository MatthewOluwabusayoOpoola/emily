<template>
  <a
    :href="episode.link"
    target="_blank"
    rel="noopener"
    class="card-episode"
    :aria-label="`Listen to Episode ${episode.number}: ${episode.title} — ${episode.duration}`"
  >
    <div class="card-episode__media">
      <img v-if="episode.image" :src="episode.image" :alt="episode.title" loading="lazy" />
      <div v-else class="card-episode__placeholder" aria-hidden="true">
        <span class="card-episode__ep-num">{{ episode.number }}</span>
      </div>
    </div>
    <div class="card-episode__body">
      <span class="card-episode__num">EP. {{ episode.number }}</span>
      <h3 class="card-episode__title">{{ episode.title }}</h3>
      <span class="card-episode__dur">{{ episode.duration }}</span>
    </div>
  </a>
</template>

<script setup>
defineProps({
  episode: {
    type: Object,
    required: true,
    // Shape: { number, title, duration, image, link, category }
  },
})
</script>

<style scoped>
.card-episode {
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-decoration: none;
  width: 260px;
  flex-shrink: 0;
}

.card-episode__media {
  width: 260px;
  height: 260px;
  overflow: hidden;
  position: relative;
}

.card-episode__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.card-episode:hover .card-episode__media img {
  transform: scale(1.03);
}

.card-episode__placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-graphite);
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-episode__ep-num {
  font-family: var(--typography-font-mono);
  font-size: 40px;
  font-weight: var(--typography-weight-bold);
  color: var(--colors-lime);
  opacity: 0.3;
}

.card-episode__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-episode__num {
  font-family: var(--typography-font-mono);
  font-size: 11px;
  color: var(--colors-lime);
  letter-spacing: 0.1em;
}

.card-episode__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-semibold);
  font-size: 16px;
  color: var(--colors-off-white);
  line-height: 1.35;
  letter-spacing: var(--typography-tracking-display);
  transition: color var(--motion-duration-fast) ease;
}

.card-episode:hover .card-episode__title {
  color: var(--colors-lime);
}

.card-episode__dur {
  font-family: var(--typography-font-body);
  font-size: 12px;
  color: var(--colors-pewter);
}
</style>
