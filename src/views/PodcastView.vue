<template>
  <div class="podcast-page">
    <!-- Hero -->
    <section class="podcast-hero">
      <div class="podcast-hero__marquee-bg" aria-hidden="true">
        <BaseMarquee text="NOW LISTENING" :speed="60" :opacity="0.04" size="clamp(80px,15vw,200px)" :subliminal="true" />
      </div>
      <div class="podcast-hero__inner">
        <div class="podcast-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="podcast-hero__eyebrow">Listen & Learn</span>
        </div>
        <h1 class="podcast-hero__h1" v-reveal="{ delay: 60 }">The Emily Podcast</h1>
        <p class="podcast-hero__sub" v-reveal="{ delay: 100 }">Real conversations on business, mindset, and building a life you love.</p>
        <div class="podcast-hero__portrait-wrap" v-reveal="{ delay: 140 }">
          <div class="podcast-hero__portrait-placeholder" aria-hidden="true"></div>
        </div>
        <a href="#" class="podcast-hero__cta" v-reveal="{ delay: 180 }">Start Listening →</a>
      </div>
    </section>

    <SectionEpisodeStrip v-if="episodes.length" :episodes="episodes" />

    <!-- Featured Episode -->
    <section class="podcast-featured" v-if="featuredEpisode">
      <div class="podcast-featured__inner">
        <div class="podcast-featured__image" v-reveal>
          <div class="podcast-featured__image-placeholder" aria-hidden="true"></div>
        </div>
        <div class="podcast-featured__content" v-reveal="{ delay: 80 }">
          <div class="podcast-featured__eyebrow-wrap">
            <BaseLimeSquare />
            <span class="podcast-featured__eyebrow">Featured Episode</span>
          </div>
          <h2 class="podcast-featured__title">{{ featuredEpisode.title }}</h2>
          <p class="podcast-featured__desc">{{ featuredEpisode.description }}</p>
          <p v-if="featuredEpisode.guest" class="podcast-featured__guest">With {{ featuredEpisode.guest }}</p>
          <BaseButton variant="ghost" :href="featuredEpisode.link" aria-label="Listen to featured episode">Listen Now</BaseButton>
        </div>
      </div>
    </section>

    <!-- All episodes grid -->
    <section class="podcast-grid">
      <div class="podcast-grid__inner">
        <h2 class="podcast-grid__h2" v-reveal>All Episodes</h2>
        <div class="podcast-grid__cards">
          <div v-for="(ep, i) in episodes" :key="ep.id" v-reveal="{ delay: i * 50 }">
            <CardEpisode :episode="ep" />
          </div>
        </div>
      </div>
    </section>

    <!-- Subscribe strip -->
    <section class="podcast-subscribe">
      <div class="podcast-subscribe__inner" v-reveal>
        <h2 class="podcast-subscribe__h2">Never miss an episode.</h2>
        <div class="podcast-subscribe__platforms">
          <BasePill v-for="platform in platforms" :key="platform.label" :href="platform.href">{{ platform.label }}</BasePill>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseButton from '../components/base/BaseButton.vue'
import BasePill from '../components/base/BasePill.vue'
import BaseMarquee from '../components/base/BaseMarquee.vue'
import SectionEpisodeStrip from '../components/sections/SectionEpisodeStrip.vue'
import CardEpisode from '../components/cards/CardEpisode.vue'
import { useEpisodes } from '../composables/useEpisodes.js'

const { episodes, featuredEpisode, fetchEpisodes } = useEpisodes()
onMounted(() => fetchEpisodes())

const platforms = [
  { label: 'Spotify', href: '#' },
  { label: 'Apple Podcasts', href: '#' },
  { label: 'Google Podcasts', href: '#' },
  { label: 'Overcast', href: '#' },
]
</script>

<style scoped>
.podcast-hero {
  background: var(--colors-void);
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  text-align: center;
}
.podcast-hero__marquee-bg {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  pointer-events: none;
}
.podcast-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  padding: 80px var(--spacing-margin-desktop);
  max-width: 700px;
}
.podcast-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; justify-content: center; }
.podcast-hero__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}
.podcast-hero__h1 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h1);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  line-height: var(--typography-line-height-display);
}
.podcast-hero__sub {
  font-family: var(--typography-font-body);
  font-style: italic;
  font-weight: var(--typography-weight-light);
  font-size: 18px;
  color: var(--colors-pewter);
}
.podcast-hero__portrait-wrap {
  width: 240px;
  height: 240px;
}
.podcast-hero__portrait-placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-graphite);
}
.podcast-hero__cta {
  font-family: var(--typography-font-body);
  font-size: 14px;
  font-weight: var(--typography-weight-medium);
  color: var(--colors-off-white);
  text-decoration: none;
  letter-spacing: 0.05em;
  position: relative;
}
.podcast-hero__cta::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--colors-lime);
  transition: width 0.2s ease;
}
.podcast-hero__cta:hover::after { width: 100%; }

.podcast-featured {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-graphite);
}
.podcast-featured__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}
.podcast-featured__image { aspect-ratio: 1; overflow: hidden; }
.podcast-featured__image-placeholder { width: 100%; height: 100%; background: var(--colors-deep-graphite); }
.podcast-featured__content { display: flex; flex-direction: column; gap: 24px; }
.podcast-featured__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.podcast-featured__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}
.podcast-featured__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}
.podcast-featured__desc {
  font-family: var(--typography-font-body);
  font-size: 16px;
  line-height: var(--typography-line-height-body);
  color: var(--colors-pewter);
}
.podcast-featured__guest {
  font-family: var(--typography-font-body);
  font-size: 13px;
  font-variant: small-caps;
  color: var(--colors-pewter);
  letter-spacing: 0.1em;
}

.podcast-grid {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}
.podcast-grid__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
}
.podcast-grid__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}
.podcast-grid__cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.podcast-subscribe {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}
.podcast-subscribe__inner {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: center;
}
.podcast-subscribe__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}
.podcast-subscribe__platforms { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }

@media (max-width: 1024px) {
  .podcast-featured { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
  .podcast-featured__inner { grid-template-columns: 1fr; gap: 40px; }
  .podcast-grid { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
  .podcast-grid__cards { grid-template-columns: 1fr 1fr; }
  .podcast-subscribe { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
}
@media (max-width: 640px) {
  .podcast-hero__inner { padding: 48px var(--spacing-margin-mobile); }
  .podcast-grid { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
  .podcast-grid__cards { grid-template-columns: 1fr; }
  .podcast-subscribe { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
}
</style>
