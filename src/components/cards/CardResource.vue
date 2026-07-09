<template>
  <div
    class="card-resource"
    @mouseenter="cursor.activate('Get')"
    @mouseleave="cursor.deactivate()"
  >
    <div class="card-resource__media">
      <img v-if="resource.image" :src="resource.image" :alt="resource.title" loading="lazy" />
      <div v-else class="card-resource__placeholder" aria-hidden="true"></div>
      <span
        class="card-resource__badge"
        :class="resource.free ? 'card-resource__badge--free' : 'card-resource__badge--paid'"
      >{{ resource.free ? 'FREE' : 'PAID' }}</span>
    </div>
    <div class="card-resource__body">
      <div class="card-resource__eyebrow-wrap">
        <BaseLimeSquare />
        <span class="card-resource__category">{{ resource.category }}</span>
      </div>
      <h3 class="card-resource__title">{{ resource.title }}</h3>
      <p class="card-resource__desc">{{ resource.description }}</p>
    </div>
    <div class="card-resource__footer">
      <a
        :href="resource.downloadLink || '#'"
        class="card-resource__cta"
        :aria-label="`${resource.free ? 'Download' : 'Get access to'}: ${resource.title}`"
      >
        {{ resource.free ? 'Download Free' : 'Get Access' }} →
      </a>
    </div>
  </div>
</template>

<script setup>
import BaseLimeSquare from '../base/BaseLimeSquare.vue'
import { useCursor } from '../../composables/useCursor.js'

const cursor = useCursor()

defineProps({
  resource: {
    type: Object,
    required: true,
    // Shape: { title, category, description, free, price, image, downloadLink }
  },
})
</script>

<style scoped>
.card-resource {
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: var(--colors-graphite);
  transition: background var(--motion-duration-base) ease;
}

.card-resource:hover {
  background: var(--colors-deep-graphite);
}

.card-resource__media {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
}

.card-resource__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.card-resource:hover .card-resource__media img {
  transform: scale(1.03);
}

.card-resource__placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1e1e1e 0%, #2a2a2a 100%);
}

.card-resource__badge {
  position: absolute;
  top: 12px;
  right: 12px;
  font-family: var(--typography-font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  padding: 4px 8px;
}

.card-resource__badge--free {
  color: var(--colors-lime);
  border: 1px solid var(--colors-lime);
}

.card-resource__badge--paid {
  color: var(--colors-pewter);
  border: 1px solid var(--colors-pewter);
}

.card-resource__body {
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.card-resource__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-resource__category {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.card-resource__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-semibold);
  font-size: 20px;
  color: var(--colors-off-white);
  letter-spacing: var(--typography-tracking-display);
}

.card-resource__desc {
  font-family: var(--typography-font-body);
  font-size: 14px;
  color: var(--colors-pewter);
  line-height: 1.6;
}

.card-resource__footer {
  padding: 0 20px 24px;
}

.card-resource__cta {
  font-family: var(--typography-font-body);
  font-size: 13px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.05em;
  color: var(--colors-lime);
  text-decoration: none;
  transition: opacity var(--motion-duration-fast) ease;
}

.card-resource__cta:hover {
  opacity: 0.75;
}
</style>
