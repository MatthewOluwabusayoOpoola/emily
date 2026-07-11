<template>
  <section class="meet" aria-label="Meet Emily">
    <div class="meet__inner">
      <div class="meet__images" v-reveal>
        <div class="meet__img-large">
          <img
            v-if="portraitImage"
            :src="portraitImage"
            :alt="name + ' portrait'"
            loading="lazy"
          />
          <div
            v-else
            class="meet__img-placeholder meet__img-placeholder--large"
            aria-hidden="true"
          ></div>
        </div>
        <div class="meet__img-small">
          <img
            v-if="lifestyleImage"
            :src="lifestyleImage"
            alt="Lifestyle shot"
            loading="lazy"
          />
          <div
            v-else
            class="meet__img-placeholder meet__img-placeholder--small"
            aria-hidden="true"
          ></div>
        </div>
      </div>

      <div class="meet__content" v-reveal="{ delay: 80 }">
        <div class="meet__eyebrow-wrap">
          <BaseLimeSquare />
          <span class="meet__eyebrow">{{ eyebrow }}</span>
        </div>
        <h2 class="meet__h2">Meet {{ name }}</h2>
        <p class="meet__body" v-for="(para, i) in paragraphs" :key="i">
          {{ para }}
        </p>
        <BaseButton variant="ghost" to="/about">About Emily</BaseButton>
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseLimeSquare from "../base/BaseLimeSquare.vue";
import BaseButton from "../base/BaseButton.vue";

defineProps({
  name: { type: String, required: true },
  eyebrow: { type: String, default: "Your Coach" },
  paragraphs: { type: Array, required: true },
  portraitImage: { type: String, default: null },
  lifestyleImage: { type: String, default: null },
});
</script>

<style scoped>
.meet {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}

.meet__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 40% 60%;
  gap: 80px;
  align-items: start;
}

.meet__images {
  position: relative;
  height: 520px;
}

.meet__img-large {
  position: absolute;
  top: 0;
  left: 0;
  width: 80%;
  height: 400px;
  overflow: hidden;
}

.meet__img-small {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 55%;
  height: 200px;
  overflow: hidden;
}

.meet__img-large img,
.meet__img-small img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.meet__img-placeholder {
  width: 100%;
  height: 100%;
}

.meet__img-placeholder--large {
  background: var(--colors-graphite);
}

.meet__img-placeholder--small {
  background: var(--colors-deep-graphite);
}

.meet__content {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 40px;
}

.meet__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.meet__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.meet__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  line-height: var(--typography-line-height-display);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}

.meet__body {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-body);
  line-height: var(--typography-line-height-body);
  color: var(--colors-pewter);
}

@media (max-width: 1024px) {
  .meet {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
  }
  .meet__inner {
    grid-template-columns: 1fr;
    gap: 48px;
  }
  .meet__images {
    height: 360px;
  }
}

@media (max-width: 640px) {
  .meet {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
}
</style>
