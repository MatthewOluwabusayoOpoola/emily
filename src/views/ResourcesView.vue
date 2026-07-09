<template>
  <div class="resources-page">
    <section class="resources-hero">
      <div class="resources-hero__inner">
        <div class="resources-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="resources-hero__eyebrow">Free Stuff</span>
        </div>
        <h1 class="resources-hero__h1" v-reveal="{ delay: 60 }">Resources</h1>
        <p class="resources-hero__sub" v-reveal="{ delay: 100 }">Tools, guides, and downloads to help you grow.</p>
      </div>
    </section>

    <!-- Filter tabs -->
    <section class="resources-filter">
      <div class="resources-filter__inner">
        <button
          v-for="cat in categories"
          :key="cat"
          class="resources-filter__tab"
          :class="{ 'resources-filter__tab--active': activeCategory === cat }"
          @click="activeCategory = cat"
        >{{ cat }}</button>
      </div>
    </section>

    <!-- Grid -->
    <section class="resources-grid-section">
      <div class="resources-grid-section__inner">
        <TransitionGroup name="resource-list" tag="div" class="resources-grid">
          <div
            v-for="(resource, i) in filteredResources"
            :key="resource.id"
            v-reveal="{ delay: i * 60 }"
          >
            <CardResource :resource="resource" />
          </div>
        </TransitionGroup>
      </div>
    </section>

    <!-- Featured Resource -->
    <section class="resources-featured" v-if="featuredResource">
      <div class="resources-featured__inner">
        <div class="resources-featured__image" v-reveal>
          <div class="resources-featured__image-placeholder" aria-hidden="true"></div>
        </div>
        <div class="resources-featured__content" v-reveal="{ delay: 80 }">
          <div class="resources-featured__eyebrow-wrap">
            <BaseLimeSquare />
            <span class="resources-featured__eyebrow">Featured Resource</span>
          </div>
          <h2 class="resources-featured__title">{{ featuredResource.title }}</h2>
          <p class="resources-featured__desc">{{ featuredResource.description }}</p>
          <ul class="resources-featured__includes">
            <li v-for="item in featuredResource.includes" :key="item">
              <BaseLimeSquare />
              <span>{{ item }}</span>
            </li>
          </ul>
          <BaseButton variant="primary">Download Free</BaseButton>
        </div>
      </div>
    </section>

    <SectionEmailCapture
      headline="Get new resources first."
      subheading="Join the list and get every new resource delivered to your inbox before anyone else."
      ctaLabel="Send It"
      theme="light"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseButton from '../components/base/BaseButton.vue'
import CardResource from '../components/cards/CardResource.vue'
import SectionEmailCapture from '../components/sections/SectionEmailCapture.vue'
import { useResources } from '../composables/useResources.js'

const { resources, featuredResource, fetchResources } = useResources()
const activeCategory = ref('All')
const categories = ['All', 'Freebies', 'Templates', 'Guides', 'Tools']

const filteredResources = computed(() => {
  if (activeCategory.value === 'All') return resources.value
  return resources.value.filter((r) => r.category === activeCategory.value)
})

onMounted(() => fetchResources())
</script>

<style scoped>
.resources-hero {
  padding: 80px var(--spacing-margin-desktop);
  background: var(--colors-void);
  min-height: 35vh;
  display: flex;
  align-items: flex-end;
}
.resources-hero__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.resources-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.resources-hero__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}
.resources-hero__h1 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h1);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  line-height: var(--typography-line-height-display);
}
.resources-hero__sub {
  font-family: var(--typography-font-body);
  font-style: italic;
  font-size: 18px;
  color: var(--colors-pewter);
}

.resources-filter {
  padding: 32px var(--spacing-margin-desktop);
  background: var(--colors-void);
  border-bottom: 1px solid rgba(240, 237, 232, 0.08);
}
.resources-filter__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  gap: 0;
}
.resources-filter__tab {
  font-family: var(--typography-font-body);
  font-size: 14px;
  font-weight: var(--typography-weight-medium);
  color: var(--colors-pewter);
  background: transparent;
  border: none;
  padding: 10px 24px;
  cursor: pointer;
  position: relative;
  transition: color 0.2s ease;
}
.resources-filter__tab::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--colors-lime);
  transform: scaleX(0);
  transition: transform 0.2s ease;
}
.resources-filter__tab--active {
  color: var(--colors-off-white);
}
.resources-filter__tab--active::after { transform: scaleX(1); }

.resources-grid-section {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}
.resources-grid-section__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
}
.resources-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.resource-list-enter-active, .resource-list-leave-active {
  transition: all 0.2s ease;
}
.resource-list-enter-from, .resource-list-leave-to {
  opacity: 0;
  transform: scale(0.96);
}

.resources-featured {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-graphite);
}
.resources-featured__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}
.resources-featured__image { aspect-ratio: 1; overflow: hidden; }
.resources-featured__image-placeholder { width: 100%; height: 100%; background: var(--colors-deep-graphite); }
.resources-featured__content { display: flex; flex-direction: column; gap: 24px; }
.resources-featured__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.resources-featured__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}
.resources-featured__title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}
.resources-featured__desc {
  font-family: var(--typography-font-body);
  font-size: 16px;
  line-height: var(--typography-line-height-body);
  color: var(--colors-pewter);
}
.resources-featured__includes {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.resources-featured__includes li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--typography-font-body);
  font-size: 15px;
  color: var(--colors-off-white);
}

@media (max-width: 1024px) {
  .resources-hero, .resources-filter, .resources-grid-section, .resources-featured {
    padding-left: var(--spacing-margin-tablet);
    padding-right: var(--spacing-margin-tablet);
  }
  .resources-grid { grid-template-columns: 1fr 1fr; }
  .resources-featured__inner { grid-template-columns: 1fr; gap: 40px; }
  .resources-featured__image { max-height: 320px; }
}
@media (max-width: 640px) {
  .resources-hero, .resources-filter, .resources-grid-section, .resources-featured {
    padding-left: var(--spacing-margin-mobile);
    padding-right: var(--spacing-margin-mobile);
  }
  .resources-grid { grid-template-columns: 1fr; }
  .resources-filter__inner { flex-wrap: wrap; gap: 4px; }
}
</style>
