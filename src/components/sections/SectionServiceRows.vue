<template>
  <section class="service-rows" aria-label="Services">
    <div class="service-rows__inner">
      <div
        v-for="(service, i) in services"
        :key="service.id"
        class="service-rows__row"
        @mouseenter="activeIndex = i"
        @mouseleave="activeIndex = null"
      >
        <router-link
          :to="`/services/${service.slug}`"
          class="service-rows__link"
          :aria-label="`${service.title} — ${service.description}`"
        >
          <span class="service-rows__index">{{ service.index }}</span>
          <h2 class="service-rows__title">{{ service.title }}</h2>
          <p class="service-rows__desc">{{ service.tagline }}</p>
          <span class="service-rows__arrow" aria-hidden="true">→</span>
        </router-link>
        <div
          class="service-rows__thumbnail"
          :class="{ 'service-rows__thumbnail--visible': activeIndex === i }"
          aria-hidden="true"
        >
          <img v-if="service.image" :src="service.image" :alt="service.title" />
          <div v-else class="service-rows__thumb-placeholder"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  services: { type: Array, required: true },
})

const activeIndex = ref(null)
</script>

<style scoped>
.service-rows {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}

.service-rows__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
}

.service-rows__row {
  position: relative;
  border-bottom: 1px solid rgba(240, 237, 232, 0.08);
  overflow: hidden;
}

.service-rows__row:first-child {
  border-top: 1px solid rgba(240, 237, 232, 0.08);
}

.service-rows__link {
  display: flex;
  align-items: center;
  gap: 40px;
  padding: 36px 0;
  text-decoration: none;
  position: relative;
  transition: padding-left var(--motion-duration-base) ease;
  border-left: 4px solid transparent;
  padding-left: 0;
}

.service-rows__row:hover .service-rows__link {
  padding-left: 6px;
  border-left-color: var(--colors-lime);
}

.service-rows__index {
  font-family: var(--typography-font-mono);
  font-size: 14px;
  color: var(--colors-lime);
  flex-shrink: 0;
  width: 32px;
}

.service-rows__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: clamp(28px, 4vw, 48px);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  flex: 1;
  transition: color var(--motion-duration-fast) ease;
}

.service-rows__row:hover .service-rows__title {
  color: var(--colors-lime);
}

.service-rows__desc {
  font-family: var(--typography-font-body);
  font-size: 15px;
  color: var(--colors-pewter);
  max-width: 320px;
  line-height: 1.5;
}

.service-rows__arrow {
  font-size: 24px;
  color: var(--colors-lime);
  flex-shrink: 0;
  transition: transform var(--motion-duration-fast) ease;
}

.service-rows__row:hover .service-rows__arrow {
  transform: translateX(6px);
}

.service-rows__thumbnail {
  position: absolute;
  right: 80px;
  top: 50%;
  transform: translateY(-50%) translateX(20px);
  width: 160px;
  height: 100px;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.service-rows__thumbnail--visible {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}

.service-rows__thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.service-rows__thumb-placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-graphite);
}

@media (max-width: 1024px) {
  .service-rows { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
  .service-rows__thumbnail { display: none; }
}

@media (max-width: 640px) {
  .service-rows { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
  .service-rows__link { gap: 20px; flex-wrap: wrap; }
  .service-rows__desc { display: none; }
}
</style>
