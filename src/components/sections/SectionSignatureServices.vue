<template>
  <section class="services-section" aria-label="Signature Services">
    <div class="services-section__inner">
      <h2 class="services-section__h2" v-reveal>My Signature Services</h2>
      <div class="services-section__grid">
        <div class="services-section__col-left" v-reveal="{ delay: 100 }">
          <CardService v-if="services[0]" :service="services[0]" size="large" />
        </div>
        <div class="services-section__col-right">
          <div v-reveal="{ delay: 150 }">
            <CardService v-if="services[1]" :service="services[1]" size="medium" />
          </div>
          <div v-reveal="{ delay: 200 }">
            <CardService v-if="services[2]" :service="services[2]" size="medium" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import CardService from '../cards/CardService.vue'

defineProps({
  services: { type: Array, required: true },
})
</script>

<style scoped>
.services-section {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}

.services-section__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
}

.services-section__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  text-transform: uppercase;
  color: var(--colors-off-white);
  text-align: center;
  margin-bottom: 56px;
}

.services-section__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.services-section__col-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

@media (max-width: 1024px) {
  .services-section {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
  }
  .services-section__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .services-section {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
}
</style>
