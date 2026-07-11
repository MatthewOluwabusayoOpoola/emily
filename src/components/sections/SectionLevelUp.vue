<template>
  <section class="level-up" aria-label="Time to Level Up">
    <div class="level-up__inner">
      <div class="level-up__left" v-reveal>
        <div class="level-up__images">
          <div class="level-up__img-wrap level-up__img-wrap--a">
            <img v-if="imageA" :src="imageA" alt="" loading="lazy" />
            <div v-else class="level-up__img-placeholder"></div>
          </div>
          <div class="level-up__img-wrap level-up__img-wrap--b">
            <img v-if="imageB" :src="imageB" alt="" loading="lazy" />
            <div
              v-else
              class="level-up__img-placeholder level-up__img-placeholder--b"
            ></div>
          </div>
        </div>
        <h2 class="level-up__h2">Time To Level Up</h2>
        <p class="level-up__body">{{ body }}</p>
        <router-link to="/contact" class="level-up__cta"
          >Let's Get Started →</router-link
        >
      </div>
      <div class="level-up__right" v-reveal="{ delay: 100 }">
        <div class="level-up__feature-img">
          <img
            v-if="featureImage"
            :src="featureImage"
            :alt="featureImageAlt || ''"
            loading="lazy"
          />
          <div
            v-else
            class="level-up__feature-placeholder"
            aria-hidden="true"
          ></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  body: { type: String, required: true },
  imageA: { type: String, default: null },
  imageB: { type: String, default: null },
  featureImage: { type: String, default: null },
  featureImageAlt: { type: String, default: "" },
});
</script>

<style scoped>
.level-up {
  background: var(--colors-pale-ivory);
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  padding-right: 0;
}

.level-up__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 40% 60%;
  align-items: center;
  gap: 80px;
}

.level-up__left {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.level-up__images {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 8px;
}

.level-up__img-wrap {
  aspect-ratio: 1;
  overflow: hidden;
}

.level-up__img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.level-up__img-placeholder {
  width: 100%;
  height: 100%;
  background: #ddd9d3;
}

.level-up__img-placeholder--b {
  background: #c8c4be;
}

.level-up__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  text-transform: uppercase;
  color: var(--colors-void);
}

.level-up__body {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-body);
  line-height: var(--typography-line-height-body);
  color: var(--colors-void);
  opacity: 0.7;
}

.level-up__cta {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-semibold);
  font-size: 14px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--colors-lime);
  text-decoration: none;
  transition: opacity var(--motion-duration-fast) ease;
  display: inline-block;
}
.level-up__cta:hover {
  opacity: 0.75;
}

.level-up__feature-img {
  height: 600px;
  overflow: hidden;
}

.level-up__feature-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.level-up__feature-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #c8c4be 0%, #ddd9d3 100%);
}

@media (max-width: 1024px) {
  .level-up {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
    padding-right: var(--spacing-margin-tablet);
  }
  .level-up__inner {
    grid-template-columns: 1fr;
    gap: 48px;
  }
  .level-up__feature-img {
    height: 360px;
  }
}

@media (max-width: 640px) {
  .level-up {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
}
</style>
