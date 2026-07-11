<template>
  <section class="closing-cta" aria-label="Call to action">
    <div class="closing-cta__bg" aria-hidden="true">
      <img
        v-if="backgroundImage"
        :src="backgroundImage"
        alt=""
        loading="lazy"
      />
      <div v-else class="closing-cta__bg-placeholder"></div>
      <div class="closing-cta__overlay"></div>
    </div>

    <div class="closing-cta__inner" v-reveal>
      <h2 class="closing-cta__h2">
        <span
          v-for="(word, i) in headlineWords"
          :key="i"
          :class="[
            'closing-cta__word',
            { 'closing-cta__word--italic': word.italic },
          ]"
          >{{ word.text }} {{ " " }}
        </span>
      </h2>
      <p v-if="subheading" class="closing-cta__sub">{{ subheading }}</p>
      <BaseButton variant="primary" to="/contact">Work With Emily</BaseButton>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import BaseButton from "../base/BaseButton.vue";

const props = defineProps({
  headline: { type: String, required: true },
  pivotWord: { type: String, default: null },
  subheading: { type: String, default: null },
  backgroundImage: { type: String, default: null },
});

const headlineWords = computed(() =>
  props.headline.split(" ").map((text) => ({
    text,
    italic:
      props.pivotWord && text.toLowerCase() === props.pivotWord.toLowerCase(),
  })),
);
</script>

<style scoped>
.closing-cta {
  position: relative;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.closing-cta__bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.closing-cta__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.closing-cta__bg-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #111 0%, #0a0a0a 100%);
}

.closing-cta__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.85) 0%,
    rgba(0, 0, 0, 0.4) 100%
  );
}

.closing-cta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  text-align: center;
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  max-width: 800px;
  margin: 0 auto;
}

.closing-cta__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  line-height: 1.1;
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}

.closing-cta__word--italic {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
  font-style: italic;
  font-size: 0.85em;
}

.closing-cta__sub {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
  font-style: italic;
  font-size: 18px;
  color: var(--colors-pewter);
}

@media (max-width: 640px) {
  .closing-cta__inner {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
}
</style>
