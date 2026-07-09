<template>
  <div class="masterclass-page" v-if="service">
    <section class="masterclass-hero">
      <div class="masterclass-hero__inner">
        <div class="masterclass-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="masterclass-hero__eyebrow">{{ service.type }}</span>
        </div>
        <h1 class="masterclass-hero__h1" v-reveal="{ delay: 60 }">{{ service.title }}</h1>
        <p class="masterclass-hero__sub" v-reveal="{ delay: 100 }">{{ service.tagline }}</p>
        <p class="masterclass-hero__desc" v-reveal="{ delay: 130 }">{{ service.description }}</p>
        <BaseButton variant="primary" to="/contact" v-reveal="{ delay: 160 }">Reserve My Spot</BaseButton>
      </div>
    </section>

    <SectionFeatureBlocks :features="service.features" />
    <SectionStatRow :stats="service.stats" />
    <SectionClosingCTA headline="Seats fill fast." subheading="Limited to 12 per cohort. Next cohort dates announced by email." />
  </div>
  <div v-else class="loading-state">Loading…</div>
</template>

<script setup>
import { onMounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseButton from '../components/base/BaseButton.vue'
import SectionFeatureBlocks from '../components/sections/SectionFeatureBlocks.vue'
import SectionStatRow from '../components/sections/SectionStatRow.vue'
import SectionClosingCTA from '../components/sections/SectionClosingCTA.vue'
import { useServices } from '../composables/useServices.js'

const { currentService: service, fetchServiceBySlug } = useServices()
onMounted(() => fetchServiceBySlug('masterclass'))
</script>

<style scoped>
.masterclass-hero {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
  min-height: 60vh;
  display: flex;
  align-items: center;
}
.masterclass-hero__inner {
  max-width: 760px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.masterclass-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.masterclass-hero__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}
.masterclass-hero__h1 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h1);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  line-height: var(--typography-line-height-display);
}
.masterclass-hero__sub {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-regular);
  font-size: clamp(20px, 3vw, 28px);
  color: var(--colors-lime);
  letter-spacing: var(--typography-tracking-display);
}
.masterclass-hero__desc {
  font-family: var(--typography-font-body);
  font-style: italic;
  font-weight: var(--typography-weight-light);
  font-size: 18px;
  color: var(--colors-pewter);
  line-height: var(--typography-line-height-body);
}
.loading-state {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--typography-font-body);
  color: var(--colors-pewter);
}
@media (max-width: 1024px) { .masterclass-hero { padding: var(--spacing-section-y) var(--spacing-margin-tablet); } }
@media (max-width: 640px) { .masterclass-hero { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); } }
</style>
