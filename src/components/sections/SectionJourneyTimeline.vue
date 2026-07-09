<template>
  <section class="timeline" ref="sectionRef" aria-label="Journey timeline">
    <div class="timeline__inner">
      <h2 class="timeline__h2" v-reveal>The Journey</h2>
      <div class="timeline__track-wrap">
        <div class="timeline__track">
          <div class="timeline__fill" :style="{ width: fillWidth + '%' }"></div>
        </div>
        <div class="timeline__steps">
          <div
            v-for="(step, i) in steps"
            :key="i"
            class="timeline__step"
            :class="{ 'timeline__step--active': activeStep >= i }"
          >
            <div class="timeline__marker">
              <span class="timeline__num">{{ step.number }}</span>
            </div>
            <div class="timeline__content">
              <h3 class="timeline__step-title">{{ step.title }}</h3>
              <p class="timeline__step-desc">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  steps: {
    type: Array,
    required: true,
    // Shape: [{ number, title, description }]
  },
})

const sectionRef = ref(null)
const activeStep = ref(-1)
let observer = null

const fillWidth = computed(() => {
  if (activeStep.value < 0) return 0
  return ((activeStep.value + 1) / props.steps.length) * 100
})

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const thresholds = props.steps.map((_, i) => (i + 1) * (1 / (props.steps.length + 1)))

  if (reduced) {
    activeStep.value = props.steps.length - 1
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      const ratio = entries[0].intersectionRatio
      const step = Math.floor(ratio * (props.steps.length + 1)) - 1
      activeStep.value = Math.min(Math.max(step, -1), props.steps.length - 1)
    },
    { threshold: thresholds }
  )

  if (sectionRef.value) observer.observe(sectionRef.value)
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<style scoped>
.timeline {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}

.timeline__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 64px;
}

.timeline__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  text-align: center;
}

.timeline__track-wrap {
  position: relative;
}

.timeline__track {
  position: absolute;
  top: 24px;
  left: 0;
  right: 0;
  height: 1px;
  background: rgba(240, 237, 232, 0.2);
  overflow: visible;
}

.timeline__fill {
  height: 100%;
  background: var(--colors-lime);
  transition: width 0.6s ease;
}

.timeline__steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.timeline__step {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 0;
}

.timeline__marker {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(240, 237, 232, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--colors-void);
  transition: border-color 0.4s ease, background 0.4s ease;
}

.timeline__step--active .timeline__marker {
  border-color: var(--colors-lime);
  background: var(--colors-lime);
}

.timeline__num {
  font-family: var(--typography-font-mono);
  font-size: 14px;
  font-weight: var(--typography-weight-bold);
  color: var(--colors-pewter);
  transition: color 0.4s ease;
}

.timeline__step--active .timeline__num {
  color: var(--colors-void);
}

.timeline__content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 8px;
}

.timeline__step-title {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-semibold);
  font-size: 18px;
  color: var(--colors-pewter);
  transition: color 0.4s ease;
}

.timeline__step--active .timeline__step-title {
  color: var(--colors-off-white);
}

.timeline__step-desc {
  font-family: var(--typography-font-body);
  font-size: 14px;
  line-height: 1.6;
  color: var(--colors-pewter);
  opacity: 0;
  transition: opacity 0.4s ease 0.2s;
}

.timeline__step--active .timeline__step-desc {
  opacity: 1;
}

@media (max-width: 1024px) {
  .timeline { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
  .timeline__steps { grid-template-columns: 1fr 1fr; gap: 40px; }
  .timeline__track { display: none; }
}

@media (max-width: 640px) {
  .timeline { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
  .timeline__steps { grid-template-columns: 1fr; }
}
</style>
