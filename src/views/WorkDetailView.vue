<template>
  <div class="work-detail-page" v-if="project">
    <section class="work-detail-hero">
      <div class="work-detail-hero__bg" aria-hidden="true">
        <div class="work-detail-hero__placeholder"></div>
        <div class="work-detail-hero__overlay"></div>
      </div>
      <div class="work-detail-hero__inner">
        <span class="work-detail-hero__category">{{ project.category }}</span>
        <h1 class="work-detail-hero__title">{{ project.title }}</h1>
        <p class="work-detail-hero__result">{{ project.result }}</p>
      </div>
    </section>

    <section class="work-detail-body">
      <div class="work-detail-body__inner">
        <div class="work-detail-meta" v-reveal>
          <div class="work-detail-meta__item" v-for="tag in project.tags" :key="tag">
            <span class="work-detail-meta__tag">{{ tag }}</span>
          </div>
        </div>
        <div class="work-detail-narrative" v-reveal="{ delay: 80 }">
          <p class="work-detail-narrative__text">{{ project.description }}</p>
          <p class="work-detail-narrative__text">The work began with a deep audit of everything — offers, pricing, positioning, marketing, and mindset. What emerged was a clear picture of where the business was leaking and where the biggest opportunities were hiding.</p>
          <p class="work-detail-narrative__text">Within six months, the results spoke for themselves. Revenue tripled. Client quality improved. And most importantly, the business started to feel sustainable — not like something that required constant hustle to maintain.</p>
        </div>
      </div>
    </section>

    <!-- Gallery placeholders -->
    <section class="work-detail-gallery">
      <div class="work-detail-gallery__full" v-reveal>
        <div class="work-detail-gallery__placeholder"></div>
      </div>
      <div class="work-detail-gallery__pair">
        <div class="work-detail-gallery__half" v-reveal><div class="work-detail-gallery__placeholder"></div></div>
        <div class="work-detail-gallery__half" v-reveal="{ delay: 80 }"><div class="work-detail-gallery__placeholder work-detail-gallery__placeholder--alt"></div></div>
      </div>
    </section>

    <!-- Next project -->
    <router-link
      v-if="nextProject"
      :to="`/work/${nextProject.slug}`"
      class="work-detail-next"
      aria-label="Next project: {{ nextProject.title }}"
    >
      <div class="work-detail-next__bg" aria-hidden="true">
        <div class="work-detail-next__placeholder"></div>
        <div class="work-detail-next__overlay"></div>
      </div>
      <div class="work-detail-next__inner">
        <span class="work-detail-next__label">Next Project</span>
        <h2 class="work-detail-next__title">{{ nextProject.title }}</h2>
        <span class="work-detail-next__arrow" aria-hidden="true">→</span>
      </div>
    </router-link>
  </div>
  <div v-else class="loading-state">Loading…</div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useWork } from '../composables/useWork.js'

const route = useRoute()
const { currentProject: project, work, fetchWorkBySlug, fetchWork } = useWork()

const nextProject = computed(() => {
  if (!work.value.length || !project.value) return null
  const idx = work.value.findIndex((w) => w.slug === project.value.slug)
  return work.value[(idx + 1) % work.value.length] || null
})

onMounted(async () => {
  await Promise.all([fetchWorkBySlug(route.params.slug), fetchWork()])
})
</script>

<style scoped>
.work-detail-hero { position: relative; min-height: 90vh; display: flex; align-items: flex-end; }
.work-detail-hero__bg { position: absolute; inset: 0; overflow: hidden; }
.work-detail-hero__placeholder { width: 100%; height: 100%; background: linear-gradient(135deg, var(--colors-graphite) 0%, var(--colors-deep-graphite) 100%); }
.work-detail-hero__overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, transparent 100%); }
.work-detail-hero__inner { position: relative; z-index: 1; padding: 60px var(--spacing-margin-desktop); display: flex; flex-direction: column; gap: 16px; max-width: var(--spacing-content-max-width); margin: 0 auto; width: 100%; }
.work-detail-hero__category { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-lime); }
.work-detail-hero__title { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h1); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); line-height: var(--typography-line-height-display); }
.work-detail-hero__result { font-family: var(--typography-font-mono); font-size: 20px; color: var(--colors-lime); }

.work-detail-body { padding: var(--spacing-section-y) var(--spacing-margin-desktop); background: var(--colors-void); }
.work-detail-body__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; display: grid; grid-template-columns: 240px 1fr; gap: 80px; }
.work-detail-meta { display: flex; flex-direction: column; gap: 12px; padding-top: 8px; }
.work-detail-meta__tag { font-family: var(--typography-font-body); font-size: 12px; font-weight: var(--typography-weight-medium); letter-spacing: 0.1em; text-transform: uppercase; color: var(--colors-pewter); display: block; padding: 8px 0; border-bottom: 1px solid rgba(240,237,232,0.08); }
.work-detail-narrative { display: flex; flex-direction: column; gap: 24px; }
.work-detail-narrative__text { font-family: var(--typography-font-body); font-size: 18px; line-height: 1.75; color: var(--colors-off-white); }

.work-detail-gallery { background: var(--colors-void); display: flex; flex-direction: column; gap: 4px; }
.work-detail-gallery__full { height: 60vh; overflow: hidden; }
.work-detail-gallery__pair { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; height: 40vh; }
.work-detail-gallery__half { overflow: hidden; }
.work-detail-gallery__placeholder { width: 100%; height: 100%; background: var(--colors-graphite); }
.work-detail-gallery__placeholder--alt { background: var(--colors-deep-graphite); }

.work-detail-next { display: block; position: relative; height: 300px; text-decoration: none; overflow: hidden; }
.work-detail-next__bg { position: absolute; inset: 0; }
.work-detail-next__placeholder { width: 100%; height: 100%; background: var(--colors-graphite); transition: transform 0.4s ease; }
.work-detail-next:hover .work-detail-next__placeholder { transform: scale(1.03); }
.work-detail-next__overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.6); transition: background 0.3s ease; }
.work-detail-next:hover .work-detail-next__overlay { background: rgba(0,0,0,0.4); }
.work-detail-next__inner { position: relative; z-index: 1; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; text-align: center; }
.work-detail-next__label { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-pewter); }
.work-detail-next__title { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: clamp(32px, 5vw, 56px); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); }
.work-detail-next__arrow { font-size: 28px; color: var(--colors-lime); transition: transform 0.2s ease; }
.work-detail-next:hover .work-detail-next__arrow { transform: translateX(8px); }

.loading-state { min-height: 60vh; display: flex; align-items: center; justify-content: center; font-family: var(--typography-font-body); color: var(--colors-pewter); }

@media (max-width: 1024px) {
  .work-detail-hero__inner, .work-detail-body { padding-left: var(--spacing-margin-tablet); padding-right: var(--spacing-margin-tablet); }
  .work-detail-body__inner { grid-template-columns: 1fr; gap: 40px; }
  .work-detail-meta { flex-direction: row; flex-wrap: wrap; gap: 8px; }
  .work-detail-meta__tag { border: 1px solid rgba(240,237,232,0.12); padding: 6px 12px; border-bottom: 1px solid rgba(240,237,232,0.12); }
}
@media (max-width: 640px) {
  .work-detail-hero__inner, .work-detail-body { padding-left: var(--spacing-margin-mobile); padding-right: var(--spacing-margin-mobile); }
  .work-detail-gallery__pair { grid-template-columns: 1fr; }
}
</style>
