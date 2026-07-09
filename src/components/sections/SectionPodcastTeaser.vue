<template>
  <section class="podcast-teaser" aria-label="Podcast section">
    <div class="podcast-teaser__marquee-bg" aria-hidden="true">
      <BaseMarquee
        text="NOW LISTENING"
        :speed="60"
        :opacity="0.04"
        size="clamp(80px, 15vw, 200px)"
        :subliminal="true"
      />
    </div>

    <div class="podcast-teaser__inner" v-reveal>
      <div class="podcast-teaser__eyebrow-wrap">
        <BaseLimeSquare />
        <span class="podcast-teaser__eyebrow">Listen & Learn</span>
      </div>
      <h2 class="podcast-teaser__h2">{{ podcastName }}</h2>
      <div class="podcast-teaser__media">
        <div class="podcast-teaser__portrait-wrap">
          <img v-if="portraitImage" :src="portraitImage" :alt="podcastName" loading="lazy" />
          <div v-else class="podcast-teaser__portrait-placeholder" aria-hidden="true"></div>
        </div>
      </div>
      <router-link to="/podcast" class="podcast-teaser__link">Listen to All Episodes →</router-link>
    </div>
  </section>
</template>

<script setup>
import BaseMarquee from '../base/BaseMarquee.vue'
import BaseLimeSquare from '../base/BaseLimeSquare.vue'

defineProps({
  podcastName: { type: String, default: 'The Emily Podcast' },
  portraitImage: { type: String, default: null },
})
</script>

<style scoped>
.podcast-teaser {
  background: var(--colors-void);
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  position: relative;
  overflow: hidden;
  text-align: center;
  min-height: 80vh;
  display: flex;
  align-items: center;
}

.podcast-teaser__marquee-bg {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  pointer-events: none;
  overflow: hidden;
}

.podcast-teaser__inner {
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}

.podcast-teaser__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: center;
}

.podcast-teaser__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.podcast-teaser__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}

.podcast-teaser__media {
  position: relative;
  display: inline-block;
}

.podcast-teaser__portrait-wrap {
  width: 280px;
  height: 280px;
  overflow: hidden;
}

.podcast-teaser__portrait-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.podcast-teaser__portrait-placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-graphite);
  border-radius: 4px;
}

.podcast-teaser__link {
  font-family: var(--typography-font-body);
  font-size: 14px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.08em;
  color: var(--colors-off-white);
  text-decoration: none;
  position: relative;
}
.podcast-teaser__link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--colors-lime);
  transition: width var(--motion-duration-fast) ease;
}
.podcast-teaser__link:hover::after { width: 100%; }

@media (max-width: 1024px) {
  .podcast-teaser { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
}

@media (max-width: 640px) {
  .podcast-teaser { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
}
</style>
