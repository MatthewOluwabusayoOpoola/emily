<template>
  <section class="feature-blocks" aria-label="Included features">
    <div class="feature-blocks__inner">
      <h2 class="feature-blocks__h2" v-reveal>What's Included</h2>
      <div class="feature-blocks__grid">
        <div
          v-for="(feature, i) in features"
          :key="i"
          class="feature-blocks__item"
          v-reveal="{ delay: i * 60 }"
        >
          <div class="feature-blocks__eyebrow-wrap">
            <BaseLimeSquare />
            <span class="feature-blocks__eyebrow">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <h3 class="feature-blocks__title">{{ feature.title }}</h3>
          <p class="feature-blocks__body">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseLimeSquare from '../base/BaseLimeSquare.vue'

defineProps({
  features: {
    type: Array,
    required: true,
    // Shape: [{ title, description }]
  },
})
</script>

<style scoped>
.feature-blocks {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-graphite);
}

.feature-blocks__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.feature-blocks__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  text-align: center;
}

.feature-blocks__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px;
}

.feature-blocks__item {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feature-blocks__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.feature-blocks__eyebrow {
  font-family: var(--typography-font-mono);
  font-size: 11px;
  color: var(--colors-lime);
  letter-spacing: 0.1em;
}

.feature-blocks__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-semibold);
  font-size: var(--typography-scale-h3);
  color: var(--colors-off-white);
  letter-spacing: var(--typography-tracking-display);
}

.feature-blocks__body {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-body);
  line-height: var(--typography-line-height-body);
  color: var(--colors-pewter);
}

@media (max-width: 1024px) {
  .feature-blocks { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
  .feature-blocks__grid { grid-template-columns: 1fr 1fr; gap: 32px; }
}

@media (max-width: 640px) {
  .feature-blocks { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
  .feature-blocks__grid { grid-template-columns: 1fr; }
}
</style>
