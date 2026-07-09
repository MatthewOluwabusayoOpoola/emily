<template>
  <router-link
    :to="`/work/${work.slug}`"
    class="card-work"
    :aria-label="`View work: ${work.title}`"
    @mouseenter="cursor.activate('View')"
    @mouseleave="cursor.deactivate()"
  >
    <div class="card-work__media">
      <img v-if="work.image" :src="work.image" :alt="work.title" loading="lazy" class="card-work__img" />
      <div v-else class="card-work__placeholder" aria-hidden="true"></div>
      <div class="card-work__overlay" aria-hidden="true">
        <div class="card-work__overlay-content">
          <span class="card-work__category">{{ work.category }}</span>
          <h3 class="card-work__title">{{ work.title }}</h3>
        </div>
      </div>
    </div>
    <div class="card-work__footer">
      <span class="card-work__result">{{ work.result }}</span>
    </div>
  </router-link>
</template>

<script setup>
import { useCursor } from '../../composables/useCursor.js'

const cursor = useCursor()

defineProps({
  work: {
    type: Object,
    required: true,
    // Shape: { slug, title, category, image, result }
  },
})
</script>

<style scoped>
.card-work {
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-decoration: none;
}

.card-work__media {
  position: relative;
  height: 320px;
  overflow: hidden;
}

.card-work__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.card-work:hover .card-work__img { transform: scale(1.03); }

.card-work__placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--colors-graphite) 0%, #222 100%);
  transition: transform 0.4s ease;
}
.card-work:hover .card-work__placeholder { transform: scale(1.03); }

.card-work__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: flex-end;
  padding: 24px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.card-work:hover .card-work__overlay { opacity: 1; }

.card-work__overlay-content {
  transform: translateY(12px);
  transition: transform 0.3s ease 0.08s;
}
.card-work:hover .card-work__overlay-content { transform: translateY(0); }

.card-work__category {
  display: block;
  font-family: var(--typography-font-body);
  font-size: 11px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--colors-lime);
  margin-bottom: 8px;
}

.card-work__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: 20px;
  color: var(--colors-off-white);
  letter-spacing: var(--typography-tracking-display);
}

.card-work__footer {
  padding: 0 4px;
}

.card-work__result {
  font-family: var(--typography-font-mono);
  font-size: 12px;
  color: var(--colors-lime);
}
</style>
