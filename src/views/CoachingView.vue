<template>
  <div class="coaching-page" v-if="service">
    <section class="coaching-hero">
      <div class="coaching-hero__content">
        <div class="coaching-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="coaching-hero__eyebrow">{{ service.type }}</span>
        </div>
        <h1 class="coaching-hero__h1" v-reveal="{ delay: 60 }">{{ service.title }}</h1>
        <p class="coaching-hero__sub" v-reveal="{ delay: 100 }">{{ service.description }}</p>
        <div class="coaching-hero__price" v-reveal="{ delay: 140 }">
          <span class="coaching-hero__price-num">{{ service.price }}</span>
        </div>
        <BaseButton variant="primary" to="/contact" v-reveal="{ delay: 180 }">Apply Now</BaseButton>
      </div>
      <div class="coaching-hero__image">
        <div class="coaching-hero__image-placeholder" aria-hidden="true"></div>
      </div>
    </section>

    <SectionFeatureBlocks :features="service.features" />
    <SectionStatRow :stats="service.stats" />

    <section class="coaching-process">
      <div class="coaching-process__inner">
        <h2 class="coaching-process__h2" v-reveal>How It Works</h2>
        <div class="coaching-process__steps">
          <div
            v-for="(step, i) in service.process"
            :key="i"
            class="coaching-process__step"
            v-reveal="{ delay: i * 60 }"
          >
            <span class="coaching-process__num">{{ step.step }}</span>
            <h3 class="coaching-process__step-title">{{ step.title }}</h3>
            <p class="coaching-process__step-desc">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <SectionTestimonials :testimonials="testimonials" />
    <SectionClosingCTA headline="Ready to apply?" subheading="Spots are limited. Applications reviewed within 48 hours." />
  </div>
  <div v-else class="loading-state">Loading…</div>
</template>

<script setup>
import { onMounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseButton from '../components/base/BaseButton.vue'
import SectionFeatureBlocks from '../components/sections/SectionFeatureBlocks.vue'
import SectionStatRow from '../components/sections/SectionStatRow.vue'
import SectionTestimonials from '../components/sections/SectionTestimonials.vue'
import SectionClosingCTA from '../components/sections/SectionClosingCTA.vue'
import { useServices } from '../composables/useServices.js'
import { useTestimonials } from '../composables/useTestimonials.js'

const { currentService: service, fetchServiceBySlug } = useServices()
const { testimonials, fetchTestimonials } = useTestimonials()

onMounted(async () => {
  await Promise.all([fetchServiceBySlug('coaching'), fetchTestimonials()])
})
</script>

<style scoped>
.coaching-hero {
  display: grid;
  grid-template-columns: 55% 45%;
  min-height: 80vh;
}
.coaching-hero__content {
  background: var(--colors-void);
  padding: 80px var(--spacing-margin-desktop);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
}
.coaching-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.coaching-hero__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}
.coaching-hero__h1 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h1);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  line-height: var(--typography-line-height-display);
}
.coaching-hero__sub {
  font-family: var(--typography-font-body);
  font-style: italic;
  font-weight: var(--typography-weight-light);
  font-size: 18px;
  color: var(--colors-pewter);
  line-height: var(--typography-line-height-body);
}
.coaching-hero__price-num {
  font-family: var(--typography-font-mono);
  font-size: 28px;
  color: var(--colors-lime);
}
.coaching-hero__image { overflow: hidden; }
.coaching-hero__image-placeholder { width: 100%; height: 100%; background: linear-gradient(135deg, var(--colors-graphite) 0%, #252525 100%); }

.coaching-process {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}
.coaching-process__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 56px;
}
.coaching-process__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  text-align: center;
}
.coaching-process__steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
}
.coaching-process__step { display: flex; flex-direction: column; gap: 16px; }
.coaching-process__num {
  font-family: var(--typography-font-mono);
  font-size: 14px;
  color: var(--colors-lime);
}
.coaching-process__step-title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-semibold);
  font-size: 20px;
  color: var(--colors-off-white);
  letter-spacing: var(--typography-tracking-display);
}
.coaching-process__step-desc {
  font-family: var(--typography-font-body);
  font-size: 15px;
  color: var(--colors-pewter);
  line-height: 1.6;
}

.loading-state {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--typography-font-body);
  color: var(--colors-pewter);
}

@media (max-width: 1024px) {
  .coaching-hero { grid-template-columns: 1fr; }
  .coaching-hero__content { padding: 60px var(--spacing-margin-tablet); }
  .coaching-hero__image { height: 320px; }
  .coaching-process { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
  .coaching-process__steps { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .coaching-hero__content { padding: 48px var(--spacing-margin-mobile); }
  .coaching-process { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
  .coaching-process__steps { grid-template-columns: 1fr; }
}
</style>
