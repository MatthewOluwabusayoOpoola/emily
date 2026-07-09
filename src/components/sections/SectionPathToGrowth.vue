<template>
  <section class="path" aria-label="Your Path to Growth">
    <div class="path__bg" aria-hidden="true">
      <img v-if="backgroundImage" :src="backgroundImage" alt="" loading="lazy" />
      <div v-else class="path__bg-placeholder"></div>
      <div class="path__overlay"></div>
    </div>

    <div class="path__inner">
      <h2 class="path__h2" v-reveal>Your Path To Growth</h2>

      <div class="path__tabs" role="tablist" aria-label="Path to growth sections">
        <button
          v-for="(tab, i) in tabs"
          :key="i"
          class="path__tab"
          :class="{ 'path__tab--active': activeTab === i }"
          role="tab"
          :aria-selected="activeTab === i"
          :aria-controls="`path-panel-${i}`"
          @click="setTab(i)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="path__panel-wrap">
        <Transition name="tab">
          <div
            :key="activeTab"
            class="path__panel"
            :id="`path-panel-${activeTab}`"
            role="tabpanel"
          >
            <p class="path__panel-text">{{ tabs[activeTab]?.content }}</p>
          </div>
        </Transition>
      </div>

      <BaseButton variant="ghost" to="/services" v-reveal="{ delay: 100 }">Learn More</BaseButton>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import BaseButton from '../base/BaseButton.vue'

defineProps({
  backgroundImage: { type: String, default: null },
  tabs: {
    type: Array,
    default: () => [
      { label: 'Tailored Strategies', content: 'Every plan is built around your business, your goals, and your season of life. No templates. No one-size-fits-all playbooks. Just clear strategy made specifically for you.' },
      { label: 'Direct Access', content: 'You get direct access to Emily — not a team, not a portal. Real-time support when decisions need to be made and momentum matters most.' },
      { label: 'Actionable Insights', content: 'No fluff, no theory. Every session ends with a clear next step. Because insight without action is just information, and you came here to move.' },
    ],
  },
})

const activeTab = ref(0)
function setTab(i) { activeTab.value = i }
</script>

<style scoped>
.path {
  position: relative;
  min-height: 70vh;
  display: flex;
  align-items: center;
}

.path__bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.path__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.path__bg-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%);
}

.path__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
}

.path__inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.path__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  text-transform: uppercase;
  color: var(--colors-off-white);
  text-align: center;
}

.path__tabs {
  display: flex;
  gap: 0;
  justify-content: center;
  border-bottom: 1px solid rgba(240, 237, 232, 0.15);
}

.path__tab {
  font-family: var(--typography-font-body);
  font-size: 14px;
  font-weight: var(--typography-weight-medium);
  color: var(--colors-pewter);
  background: transparent;
  border: none;
  padding: 16px 32px;
  cursor: pointer;
  position: relative;
  transition: color var(--motion-duration-fast) ease;
}

.path__tab::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--colors-lime);
  transform: scaleX(0);
  transition: transform var(--motion-duration-base) ease;
}

.path__tab--active {
  color: var(--colors-off-white);
}

.path__tab--active::after {
  transform: scaleX(1);
}

.path__panel-wrap {
  min-height: 80px;
  max-width: 640px;
  margin: 0 auto;
  text-align: center;
  position: relative;
}

.path__panel-text {
  font-family: var(--typography-font-body);
  font-size: 16px;
  line-height: var(--typography-line-height-body);
  color: var(--colors-off-white);
}

.tab-enter-active { transition: opacity 0.2s ease; }
.tab-leave-active { transition: opacity 0.15s ease; }
.tab-enter-from, .tab-leave-to { opacity: 0; }

@media (max-width: 1024px) {
  .path__inner { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
}

@media (max-width: 640px) {
  .path__inner { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
  .path__tabs { flex-direction: column; align-items: center; }
  .path__tab { padding: 12px 20px; }
}
</style>
