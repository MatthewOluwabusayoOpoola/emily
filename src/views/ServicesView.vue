<template>
  <div class="services-page">
    <section class="services-hero">
      <div class="services-hero__inner">
        <div class="services-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="services-hero__eyebrow">Work With Me</span>
        </div>
        <h1 class="services-hero__h1" v-reveal="{ delay: 60 }">Services</h1>
        <p class="services-hero__sub" v-reveal="{ delay: 120 }">Three ways to work together. One mission.</p>
      </div>
    </section>

    <SectionServiceRows :services="services" />
    <SectionMarqueeInterrupt text="Strategy. Clarity. Growth." />
    <SectionStatRow
      :stats="[
        { value: 180, suffix: '+', label: 'Women Coached' },
        { value: 94, suffix: '%', label: 'Client Retention' },
        { value: 3, suffix: 'x', label: 'Avg Revenue Growth' },
      ]"
    />
    <SectionClosingCTA
      headline="Not sure which is right for you?"
      subheading="Apply anyway. We'll figure it out together."
    />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import SectionServiceRows from '../components/sections/SectionServiceRows.vue'
import SectionStatRow from '../components/sections/SectionStatRow.vue'
import SectionClosingCTA from '../components/sections/SectionClosingCTA.vue'
import SectionMarqueeInterrupt from '../components/sections/SectionMarqueeInterrupt.vue'
import { useServices } from '../composables/useServices.js'

const { services, fetchServices } = useServices()
onMounted(() => fetchServices())
</script>

<style scoped>
.services-hero {
  padding: 80px var(--spacing-margin-desktop);
  background: var(--colors-void);
  min-height: 40vh;
  display: flex;
  align-items: flex-end;
}
.services-hero__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.services-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.services-hero__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}
.services-hero__h1 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h1);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  line-height: var(--typography-line-height-display);
}
.services-hero__sub {
  font-family: var(--typography-font-body);
  font-style: italic;
  font-size: 18px;
  color: var(--colors-pewter);
}
@media (max-width: 1024px) { .services-hero { padding: 60px var(--spacing-margin-tablet); } }
@media (max-width: 640px) { .services-hero { padding: 48px var(--spacing-margin-mobile); } }
</style>
