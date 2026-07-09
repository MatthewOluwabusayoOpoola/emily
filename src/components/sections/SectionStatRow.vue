<template>
  <section class="stat-row" :class="`stat-row--${theme}`" aria-label="Statistics">
    <div class="stat-row__inner">
      <div
        v-for="(stat, i) in stats"
        :key="i"
        class="stat-row__item"
        v-reveal="{ delay: i * 80 }"
      >
        <div class="stat-row__number">
          <span v-if="stat.prefix" class="stat-row__prefix">{{ stat.prefix }}</span>
          <BaseCounter :target="Math.round(stat.value)" :suffix="stat.suffix || ''" />
        </div>
        <p class="stat-row__label">{{ stat.label }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseCounter from '../base/BaseCounter.vue'

defineProps({
  stats: {
    type: Array,
    required: true,
    // Shape: [{ value, suffix, prefix, label }]
  },
  theme: { type: String, default: 'dark' }, // 'dark' | 'light'
})
</script>

<style scoped>
.stat-row {
  padding: 80px var(--spacing-margin-desktop);
}

.stat-row--dark { background: var(--colors-void); }
.stat-row--light { background: var(--colors-pale-ivory); }

.stat-row__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  gap: 48px;
  flex-wrap: wrap;
}

.stat-row__item {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-row__number {
  font-family: var(--typography-font-mono);
  font-weight: var(--typography-weight-bold);
  font-size: clamp(48px, 6vw, 80px);
  color: var(--colors-lime);
  line-height: 1;
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 2px;
}

.stat-row--light .stat-row__number {
  color: var(--colors-void);
}

.stat-row__prefix {
  font-family: var(--typography-font-mono);
  font-weight: var(--typography-weight-bold);
  font-size: 0.5em;
  color: inherit;
}

.stat-row__label {
  font-family: var(--typography-font-body);
  font-size: 13px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.stat-row--light .stat-row__label {
  color: var(--colors-void);
  opacity: 0.6;
}

@media (max-width: 1024px) {
  .stat-row { padding: 64px var(--spacing-margin-tablet); }
}

@media (max-width: 640px) {
  .stat-row {
    padding: 48px var(--spacing-margin-mobile);
  }
  .stat-row__inner {
    gap: 32px;
  }
  .stat-row__number {
    font-size: clamp(36px, 10vw, 56px);
  }
}
</style>
