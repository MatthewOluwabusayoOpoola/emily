<template>
  <section class="testimonials" aria-label="Success Stories">
    <div class="testimonials__inner">
      <h2 class="testimonials__h2" v-reveal>Success Stories</h2>

      <div class="testimonials__portraits" v-reveal="{ delay: 80 }">
        <div
          v-for="(t, i) in testimonials"
          :key="t.id"
          class="testimonials__avatar"
          :class="{ 'testimonials__avatar--pulse': i === 0 }"
        >
          <div class="testimonials__avatar-img" aria-hidden="true">
            <span>{{ t.name.charAt(0) }}</span>
          </div>
        </div>
      </div>

      <div class="testimonials__quotes">
        <div
          v-for="(t, i) in testimonials.slice(0, 2)"
          :key="t.id"
          class="testimonials__quote-col"
          v-reveal="{ delay: i * 80 }"
        >
          <blockquote class="testimonials__quote" :class="{ 'testimonials__quote--large': i === 0 }">
            <p>"{{ t.quote }}"</p>
          </blockquote>
          <cite class="testimonials__cite">
            <span class="testimonials__cite-name">{{ t.name }}</span>
            <span class="testimonials__cite-title">{{ t.title }}</span>
          </cite>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  testimonials: { type: Array, required: true },
})
</script>

<style scoped>
.testimonials {
  background: var(--colors-warm-sand);
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
}

.testimonials__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 56px;
}

.testimonials__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-void);
  text-align: center;
}

.testimonials__portraits {
  display: flex;
  align-items: center;
  gap: 0;
  position: relative;
}

.testimonials__portraits::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 40px;
  right: 40px;
  height: 1px;
  background: var(--colors-off-white);
  z-index: 0;
}

.testimonials__avatar {
  position: relative;
  z-index: 1;
  margin: 0 -4px;
}

.testimonials__avatar-img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--colors-deep-graphite);
  border: 3px solid var(--colors-warm-sand);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--typography-font-display);
  font-size: 24px;
  font-weight: var(--typography-weight-bold);
  color: var(--colors-off-white);
}

@keyframes pulseBorder {
  0%, 100% { border-color: var(--colors-warm-sand); }
  50% { border-color: var(--colors-lime); }
}

.testimonials__avatar--pulse .testimonials__avatar-img {
  animation: pulseBorder 2s ease 0.5s 1;
}

.testimonials__quotes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  width: 100%;
}

.testimonials__quote--large p {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
  font-style: italic;
  font-size: 22px;
  line-height: 1.6;
  color: var(--colors-void);
}

.testimonials__quote p {
  font-family: var(--typography-font-body);
  font-size: 16px;
  line-height: var(--typography-line-height-body);
  color: var(--colors-void);
}

.testimonials__cite {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 24px;
  font-style: normal;
}

.testimonials__cite-name {
  font-family: var(--typography-font-body);
  font-size: 13px;
  font-weight: var(--typography-weight-medium);
  font-variant: small-caps;
  letter-spacing: 0.08em;
  color: var(--colors-void);
}

.testimonials__cite-title {
  font-family: var(--typography-font-body);
  font-size: 12px;
  color: #6b6762;
}

@media (max-width: 1024px) {
  .testimonials {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
  }
}

@media (max-width: 640px) {
  .testimonials {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
  .testimonials__quotes {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>
