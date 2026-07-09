<template>
  <div class="layout">
    <!-- Skip to main content for keyboard users -->
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <AppNav />
    <BaseCursor />

    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>

    <AppFooter v-if="!hideFooter" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppNav from './AppNav.vue'
import AppFooter from './AppFooter.vue'
import BaseCursor from '../base/BaseCursor.vue'
import { provideCursor } from '../../composables/useCursor.js'

provideCursor()

const route = useRoute()
const footerlessRoutes = ['/thank-you', '/coming-soon', '/freebie', '/links', '/404']
const hideFooter = computed(() => footerlessRoutes.includes(route.path))
</script>

<style>
/* Page transitions */
.page-enter-active {
  transition: opacity 350ms ease, transform 350ms ease;
  transition-delay: 100ms;
}
.page-leave-active {
  transition: opacity 250ms ease, transform 250ms ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.layout {
  min-height: 100vh;
  background: var(--colors-void);
}

/* Skip link for accessibility */
.skip-link {
  position: fixed;
  top: -100px;
  left: 16px;
  background: var(--colors-lime);
  color: var(--colors-void);
  padding: 10px 20px;
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-semibold);
  font-size: 14px;
  text-decoration: none;
  z-index: 9999;
  transition: top 0.2s ease;
  border-radius: 0 0 4px 4px;
}
.skip-link:focus {
  top: 0;
  outline: 2px solid var(--colors-void);
  outline-offset: 2px;
}

/* Pad all main page content below fixed nav */
.layout > *:not(.skip-link) + * {
  /* Views manage their own padding-top in view CSS */
}
</style>
