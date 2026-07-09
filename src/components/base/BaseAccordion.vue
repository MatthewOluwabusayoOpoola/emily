<template>
  <div class="accordion">
    <div
      v-for="(item, i) in items"
      :key="i"
      class="accordion__row"
    >
      <button
        class="accordion__trigger"
        :aria-expanded="openIndex === i"
        :aria-controls="`accordion-panel-${i}`"
        @click="toggle(i)"
      >
        <span class="accordion__question" :class="{ 'accordion__question--active': openIndex === i }">
          {{ item.question }}
        </span>
        <span class="accordion__icon" :class="{ 'accordion__icon--open': openIndex === i }" aria-hidden="true">+</span>
      </button>
      <div
        :id="`accordion-panel-${i}`"
        class="accordion__panel"
        :class="{ 'accordion__panel--open': openIndex === i }"
        role="region"
      >
        <div class="accordion__content">
          <p>{{ item.answer }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  items: { type: Array, required: true },
})

const openIndex = ref(null)

function toggle(i) {
  openIndex.value = openIndex.value === i ? null : i
}
</script>

<style scoped>
.accordion__row {
  border-bottom: 1px solid rgba(240, 237, 232, 0.12);
}
.accordion__row:first-child {
  border-top: 1px solid rgba(240, 237, 232, 0.12);
}

.accordion__trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 0;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  gap: 16px;
}

.accordion__question {
  font-family: var(--typography-font-body);
  font-size: 16px;
  font-weight: var(--typography-weight-medium);
  color: var(--colors-off-white);
  transition: color var(--motion-duration-fast) ease;
}
.accordion__question--active {
  color: var(--colors-lime);
}

.accordion__icon {
  font-size: 20px;
  color: var(--colors-off-white);
  transition: transform var(--motion-duration-base) ease, color var(--motion-duration-fast) ease;
  flex-shrink: 0;
  line-height: 1;
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
}
.accordion__icon--open {
  transform: rotate(45deg);
  color: var(--colors-lime);
}

.accordion__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--motion-duration-base) ease;
}
.accordion__panel--open {
  grid-template-rows: 1fr;
}
.accordion__content {
  overflow: hidden;
}
.accordion__content p {
  padding-bottom: 24px;
  font-family: var(--typography-font-body);
  font-size: 16px;
  line-height: var(--typography-line-height-body);
  color: var(--colors-pewter);
}
</style>
