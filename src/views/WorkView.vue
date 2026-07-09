<template>
  <div class="work-page">
    <section class="work-hero">
      <div class="work-hero__inner">
        <div class="work-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="work-hero__eyebrow">Client Results</span>
        </div>
        <h1 class="work-hero__h1" v-reveal="{ delay: 60 }">Work</h1>
        <p class="work-hero__sub" v-reveal="{ delay: 100 }">Real transformations from real women building real businesses.</p>
      </div>
    </section>

    <!-- Filter -->
    <div class="work-filter">
      <div class="work-filter__inner">
        <button
          v-for="tag in filterTags"
          :key="tag"
          class="work-filter__tab"
          :class="{ 'work-filter__tab--active': activeFilter === tag }"
          @click="activeFilter = tag"
        >{{ tag }}</button>
      </div>
    </div>

    <!-- Grid -->
    <section class="work-grid-section">
      <div class="work-grid-section__inner">
        <TransitionGroup name="work-list" tag="div" class="work-grid">
          <div
            v-for="(item, i) in filteredWork"
            :key="item.id"
            v-reveal="{ delay: i * 50 }"
          >
            <CardWork :work="item" />
          </div>
        </TransitionGroup>
      </div>
    </section>

    <SectionClosingCTA
      headline="Want results like these?"
      subheading="Applications reviewed within 48 hours."
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import CardWork from '../components/cards/CardWork.vue'
import SectionClosingCTA from '../components/sections/SectionClosingCTA.vue'
import { useWork } from '../composables/useWork.js'

const { work, fetchWork } = useWork()
const activeFilter = ref('All')
const filterTags = ['All', 'Strategy', 'Launch', 'Operations', 'Marketing']

const filteredWork = computed(() => {
  if (activeFilter.value === 'All') return work.value
  return work.value.filter((w) => w.tags?.includes(activeFilter.value))
})

onMounted(() => fetchWork())
</script>

<style scoped>
.work-hero { padding: 80px var(--spacing-margin-desktop); background: var(--colors-void); min-height: 35vh; display: flex; align-items: flex-end; }
.work-hero__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; width: 100%; display: flex; flex-direction: column; gap: 20px; }
.work-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.work-hero__eyebrow { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-pewter); }
.work-hero__h1 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h1); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); line-height: var(--typography-line-height-display); }
.work-hero__sub { font-family: var(--typography-font-body); font-style: italic; font-size: 18px; color: var(--colors-pewter); }

.work-filter { padding: 24px var(--spacing-margin-desktop); background: var(--colors-void); border-bottom: 1px solid rgba(240,237,232,0.08); }
.work-filter__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; display: flex; gap: 0; flex-wrap: wrap; }
.work-filter__tab { font-family: var(--typography-font-body); font-size: 14px; font-weight: var(--typography-weight-medium); color: var(--colors-pewter); background: transparent; border: none; padding: 8px 20px; cursor: pointer; position: relative; transition: color 0.2s ease; }
.work-filter__tab--active { color: var(--colors-off-white); }
.work-filter__tab::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--colors-lime); transform: scaleX(0); transition: transform 0.2s ease; }
.work-filter__tab--active::after { transform: scaleX(1); }

.work-grid-section { padding: var(--spacing-section-y) var(--spacing-margin-desktop); background: var(--colors-void); }
.work-grid-section__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; }
.work-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }

.work-list-enter-active, .work-list-leave-active { transition: all 0.2s ease; }
.work-list-enter-from, .work-list-leave-to { opacity: 0; transform: scale(0.96); }

@media (max-width: 1024px) {
  .work-hero, .work-filter, .work-grid-section { padding-left: var(--spacing-margin-tablet); padding-right: var(--spacing-margin-tablet); }
  .work-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .work-hero, .work-filter, .work-grid-section { padding-left: var(--spacing-margin-mobile); padding-right: var(--spacing-margin-mobile); }
  .work-grid { grid-template-columns: 1fr; }
}
</style>
