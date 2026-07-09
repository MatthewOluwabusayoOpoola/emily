<template>
  <section class="curriculum" aria-label="Course curriculum">
    <div class="curriculum__inner">
      <h2 class="curriculum__h2" v-reveal>What's Inside</h2>
      <div class="curriculum__rows">
        <div
          v-for="(module, i) in modules"
          :key="i"
          class="curriculum__row"
        >
          <button
            class="curriculum__trigger"
            :aria-expanded="openIndex === i"
            :aria-controls="`module-panel-${i}`"
            @click="toggle(i)"
          >
            <div class="curriculum__trigger-left">
              <div class="curriculum__eyebrow-wrap">
                <BaseLimeSquare />
                <span class="curriculum__module-num">Module {{ module.number }}</span>
              </div>
              <h3
                class="curriculum__module-title"
                :class="{ 'curriculum__module-title--active': openIndex === i }"
              >{{ module.title }}</h3>
            </div>
            <span
              class="curriculum__icon"
              :class="{ 'curriculum__icon--open': openIndex === i }"
              aria-hidden="true"
            >+</span>
          </button>
          <div
            :id="`module-panel-${i}`"
            class="curriculum__panel"
            :class="{ 'curriculum__panel--open': openIndex === i }"
            role="region"
          >
            <div class="curriculum__content">
              <ul class="curriculum__lessons">
                <li v-for="lesson in module.lessons" :key="lesson" class="curriculum__lesson">
                  <span class="curriculum__lesson-marker" aria-hidden="true"></span>
                  {{ lesson }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import BaseLimeSquare from '../base/BaseLimeSquare.vue'

defineProps({
  modules: {
    type: Array,
    required: true,
    // Shape: [{ number, title, lessons: [] }]
  },
})

const openIndex = ref(0)

function toggle(i) {
  openIndex.value = openIndex.value === i ? null : i
}
</script>

<style scoped>
.curriculum {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}

.curriculum__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.curriculum__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  text-align: center;
}

.curriculum__rows {
  display: flex;
  flex-direction: column;
}

.curriculum__row {
  border-bottom: 1px solid rgba(240, 237, 232, 0.12);
}

.curriculum__row:first-child {
  border-top: 1px solid rgba(240, 237, 232, 0.12);
}

.curriculum__trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 0;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  gap: 24px;
}

.curriculum__trigger-left {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.curriculum__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.curriculum__module-num {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.curriculum__module-title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-semibold);
  font-size: 22px;
  color: var(--colors-pewter);
  letter-spacing: var(--typography-tracking-display);
  transition: color var(--motion-duration-fast) ease;
}

.curriculum__module-title--active {
  color: var(--colors-off-white);
}

.curriculum__icon {
  font-size: 24px;
  color: var(--colors-off-white);
  line-height: 1;
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
  flex-shrink: 0;
  transition: transform var(--motion-duration-base) ease, color var(--motion-duration-fast) ease;
}

.curriculum__icon--open {
  transform: rotate(45deg);
  color: var(--colors-lime);
}

.curriculum__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--motion-duration-base) ease;
}

.curriculum__panel--open {
  grid-template-rows: 1fr;
}

.curriculum__content {
  overflow: hidden;
}

.curriculum__lessons {
  list-style: none;
  padding: 0 0 32px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.curriculum__lesson {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--typography-font-body);
  font-size: 16px;
  color: var(--colors-pewter);
  line-height: 1.5;
}

.curriculum__lesson-marker {
  display: inline-block;
  width: 6px;
  height: 6px;
  background: var(--colors-lime);
  flex-shrink: 0;
}

@media (max-width: 1024px) {
  .curriculum { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
}

@media (max-width: 640px) {
  .curriculum { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
}
</style>
