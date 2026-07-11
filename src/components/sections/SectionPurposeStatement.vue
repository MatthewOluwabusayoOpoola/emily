<template>
  <section class="purpose" aria-label="Purpose statement">
    <div class="purpose__bg-image purpose__bg-image--left" aria-hidden="true">
      <img v-if="bgLeft" :src="bgLeft" alt="" loading="lazy" />
      <div v-else class="purpose__bg-placeholder"></div>
    </div>
    <div class="purpose__bg-image purpose__bg-image--right" aria-hidden="true">
      <img v-if="bgRight" :src="bgRight" alt="" loading="lazy" />
      <div v-else class="purpose__bg-placeholder"></div>
    </div>

    <div class="purpose__inner">
      <h2 class="purpose__h2" v-reveal>
        <span
          v-for="(word, i) in headlineWords"
          :key="i"
          :class="['purpose__word', { 'purpose__word--italic': word.italic }]"
          >{{ word.text }} {{ " " }}
        </span>
      </h2>
      <BaseButton variant="ghost" to="/contact" v-reveal="{ delay: 150 }"
        >Work With Me</BaseButton
      >
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import BaseButton from "../base/BaseButton.vue";

const props = defineProps({
  headline: { type: String, required: true },
  pivotWord: { type: String, default: null },
  bgLeft: { type: String, default: null },
  bgRight: { type: String, default: null },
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
.purpose {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
  position: relative;
  overflow: hidden;
  text-align: center;
}

.purpose__bg-image {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 260px;
  height: 360px;
  overflow: hidden;
  opacity: 0.6;
  pointer-events: none;
}

.purpose__bg-image--left {
  left: 0;
}
.purpose__bg-image--right {
  right: 0;
}

.purpose__bg-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.purpose__bg-placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-graphite);
}

.purpose__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  max-width: 800px;
  margin: 0 auto;
}

.purpose__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  line-height: 1.1;
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}

.purpose__word--italic {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
  font-style: italic;
  font-size: 0.85em;
}

@media (max-width: 1024px) {
  .purpose {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
  }
  .purpose__bg-image {
    display: none;
  }
}

@media (max-width: 640px) {
  .purpose {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
}
</style>
