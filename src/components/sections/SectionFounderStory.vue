<template>
  <section class="founder-story" aria-label="Founder story">
    <div class="founder-story__inner">
      <div class="founder-story__body" v-reveal>
        <p v-for="(para, i) in paragraphsBefore" :key="`b${i}`" class="founder-story__p">{{ para }}</p>
      </div>

      <blockquote class="founder-story__pullquote" v-reveal="{ delay: 80 }">
        <p>{{ pullQuote }}</p>
      </blockquote>

      <div class="founder-story__body" v-reveal="{ delay: 40 }">
        <p v-for="(para, i) in paragraphsAfter" :key="`a${i}`" class="founder-story__p">{{ para }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  paragraphsBefore: { type: Array, required: true },
  pullQuote: { type: String, required: true },
  paragraphsAfter: { type: Array, required: true },
})
</script>

<style scoped>
.founder-story {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}

.founder-story__inner {
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.founder-story__body {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.founder-story__p {
  font-family: var(--typography-font-body);
  font-size: 18px;
  line-height: 1.7;
  color: var(--colors-off-white);
}

.founder-story__pullquote {
  width: 100vw;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  padding: 64px var(--spacing-margin-desktop);
  text-align: center;
  background: var(--colors-void);
}

.founder-story__pullquote p {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: 36px;
  line-height: 1.2;
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  max-width: 900px;
  margin: 0 auto;
}

@media (max-width: 1024px) {
  .founder-story {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
  }
  .founder-story__pullquote {
    padding: 48px var(--spacing-margin-tablet);
  }
  .founder-story__pullquote p {
    font-size: clamp(24px, 4vw, 36px);
  }
}

@media (max-width: 640px) {
  .founder-story {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
  .founder-story__pullquote {
    padding: 40px var(--spacing-margin-mobile);
  }
}
</style>
