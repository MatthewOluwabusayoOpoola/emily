<template>
  <router-link
    :to="`/services/${service.slug}`"
    class="card-service"
    :class="`card-service--${size}`"
    :aria-label="`${service.title} — ${service.tagline}`"
    @mouseenter="cursor.activate('View')"
    @mouseleave="cursor.deactivate()"
  >
    <div class="card-service__media">
      <img v-if="service.image" :src="service.image" :alt="service.title" loading="lazy" class="card-service__img" />
      <div v-else class="card-service__placeholder" aria-hidden="true"></div>
      <div class="card-service__overlay" aria-hidden="true"></div>
    </div>

    <div class="card-service__meta-top">
      <span class="card-service__type">{{ service.type }}</span>
    </div>

    <div class="card-service__meta-bottom">
      <div class="card-service__index">{{ service.index }}</div>
      <h3 class="card-service__title">{{ service.title }}</h3>
      <p class="card-service__tagline">{{ service.tagline }}</p>
    </div>
  </router-link>
</template>

<script setup>
import { useCursor } from '../../composables/useCursor.js'

const cursor = useCursor()

defineProps({
  service: {
    type: Object,
    required: true,
    // Shape: { id, index, type, title, slug, tagline }
  },
  size: { type: String, default: 'medium' }, // 'large' | 'medium'
})
</script>

<style scoped>
.card-service {
  display: block;
  position: relative;
  overflow: hidden;
  text-decoration: none;
}

.card-service--large {
  height: 500px;
}
.card-service--medium {
  height: 240px;
}

.card-service__media {
  position: absolute;
  inset: 0;
  transition: transform 0.4s ease;
}
.card-service:hover .card-service__media {
  transform: scale(1.03);
}

.card-service__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-service__placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--colors-graphite) 0%, #2a2a2a 100%);
}

.card-service__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%);
  transition: background 0.35s ease;
}
.card-service:hover .card-service__overlay {
  background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.1) 100%);
}

.card-service__meta-top {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 2;
}

.card-service__type {
  font-family: var(--typography-font-body);
  font-size: 11px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--colors-off-white);
}

.card-service__meta-bottom {
  position: absolute;
  bottom: 24px;
  left: 24px;
  right: 24px;
  z-index: 2;
}

.card-service__index {
  font-family: var(--typography-font-mono);
  font-size: 12px;
  color: var(--colors-lime);
  margin-bottom: 8px;
}

.card-service__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: clamp(24px, 3vw, 32px);
  color: var(--colors-off-white);
  letter-spacing: var(--typography-tracking-display);
  margin-bottom: 8px;
}

.card-service__tagline {
  font-family: var(--typography-font-body);
  font-size: 14px;
  color: var(--colors-off-white);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.25s ease, transform 0.25s ease;
  line-height: 1.5;
}
.card-service:hover .card-service__tagline {
  opacity: 0.85;
  transform: translateY(0);
}
</style>
