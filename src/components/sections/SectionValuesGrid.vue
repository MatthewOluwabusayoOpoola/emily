<template>
  <section class="values-grid" aria-label="Values and pillars">
    <div class="values-grid__inner">
      <div
        v-for="(value, i) in values"
        :key="i"
        class="values-grid__item"
        v-reveal="{ delay: i * 50 }"
      >
        <div class="values-grid__eyebrow-wrap">
          <BaseLimeSquare />
          <span class="values-grid__eyebrow">{{ value.eyebrow }}</span>
        </div>
        <h3 class="values-grid__title">{{ value.title }}</h3>
        <p class="values-grid__body">{{ value.body }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseLimeSquare from '../base/BaseLimeSquare.vue'

defineProps({
  values: {
    type: Array,
    required: true,
    // Shape: [{ eyebrow, title, body }]
  },
})
</script>

<style scoped>
.values-grid {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-graphite);
}

.values-grid__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 56px;
}

.values-grid__item {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.values-grid__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.values-grid__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.values-grid__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-semibold);
  font-size: var(--typography-scale-h3);
  color: var(--colors-off-white);
  letter-spacing: var(--typography-tracking-display);
}

.values-grid__body {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-body);
  line-height: var(--typography-line-height-body);
  color: var(--colors-pewter);
}

@media (max-width: 1024px) {
  .values-grid {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
  }
  .values-grid__inner {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
}

@media (max-width: 640px) {
  .values-grid {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
  .values-grid__inner {
    grid-template-columns: 1fr;
  }
}
</style>
