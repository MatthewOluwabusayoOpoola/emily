<template>
  <section class="hero" aria-label="Hero">
    <div class="hero__image-half">
      <div class="hero__portrait-wrap">
        <img
          v-if="heroData.image"
          :src="heroData.image"
          :alt="heroData.imageAlt || 'Emily — Business Coach'"
          class="hero__portrait"
          loading="eager"
        />
        <div v-else class="hero__portrait-placeholder" aria-hidden="true"></div>
      </div>
    </div>

    <div class="hero__content-half">
      <div class="hero__content-inner">
        <div class="hero__eyebrow-wrap">
          <BaseLimeSquare />
          <span class="hero__eyebrow">{{ heroData.eyebrow }}</span>
        </div>
        <h1 class="hero__h1" ref="h1Ref">{{ heroData.headline }}</h1>
        <p class="hero__sub">{{ heroData.subheading }}</p>
        <div class="hero__arrow-wrap">
          <a href="#breakthrough" class="hero__arrow" aria-label="Scroll to next section">
            ↓ Discover More
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import BaseLimeSquare from '../base/BaseLimeSquare.vue'

const props = defineProps({
  heroData: {
    type: Object,
    required: true,
    // Shape: { eyebrow, headline, subheading, image, imageAlt }
  },
})

const h1Ref = ref(null)

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return

  gsap.fromTo(
    h1Ref.value,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.2 }
  )
})
</script>

<style scoped>
.hero {
  display: flex;
  height: 90vh;
  min-height: 600px;
  position: relative;
}

.hero__image-half {
  width: 50%;
  flex-shrink: 0;
  overflow: hidden;
  position: relative;
}

.hero__portrait-wrap {
  position: absolute;
  inset: 0;
}

.hero__portrait {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.hero__portrait-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--colors-graphite) 0%, var(--colors-deep-graphite) 100%);
}

.hero__content-half {
  width: 50%;
  background: var(--colors-void);
  display: flex;
  align-items: center;
  padding: 80px var(--spacing-margin-desktop) 80px 80px;
  position: relative;
}

.hero__content-inner {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 560px;
}

.hero__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hero__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.hero__h1 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: clamp(48px, 6vw, 80px);
  line-height: var(--typography-line-height-display);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}

.hero__sub {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
  font-style: italic;
  font-size: 18px;
  line-height: var(--typography-line-height-body);
  color: var(--colors-pewter);
}

.hero__arrow-wrap {
  margin-top: auto;
  padding-top: 40px;
}

.hero__arrow {
  font-family: var(--typography-font-body);
  font-size: 13px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.05em;
  color: var(--colors-pewter);
  text-decoration: none;
  transition: color var(--motion-duration-fast) ease;
}
.hero__arrow:hover {
  color: var(--colors-lime);
}

@media (max-width: 1024px) {
  .hero__content-half {
    padding: 60px var(--spacing-margin-tablet);
  }
}

@media (max-width: 640px) {
  .hero {
    flex-direction: column;
    height: auto;
  }
  .hero__image-half {
    width: 100%;
    height: 50vh;
    position: relative;
  }
  .hero__portrait-wrap {
    position: relative;
    height: 100%;
  }
  .hero__content-half {
    width: 100%;
    padding: 48px var(--spacing-margin-mobile);
  }
}
</style>
