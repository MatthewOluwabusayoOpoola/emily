<template>
  <header class="nav" role="banner">
    <!-- Scroll progress bar -->
    <div
      class="nav__progress"
      :style="{ height: `${progress * 100}%` }"
      aria-hidden="true"
      role="presentation"
    ></div>

    <div class="nav__inner">
      <router-link to="/" class="nav__wordmark" aria-label="Emily — Return to homepage">EMILY</router-link>

      <nav class="nav__links" aria-label="Main navigation">
        <router-link
          v-for="item in mainNav"
          :key="item.path"
          :to="item.path"
          class="nav__link"
          :class="{ 'nav__link--active': isActive(item.path) }"
          :aria-current="isActive(item.path) ? 'page' : undefined"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <router-link
        to="/contact"
        class="nav__cta"
        aria-label="Apply to work with Emily"
      >Let's Talk</router-link>

      <button
        class="nav__hamburger"
        :class="{ 'nav__hamburger--open': menuOpen }"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu"
        @click="toggleMenu"
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>
    </div>

    <!-- Mobile menu overlay -->
    <div
      id="mobile-menu"
      class="nav__mobile"
      :class="{ 'nav__mobile--open': menuOpen }"
      :aria-hidden="!menuOpen"
      role="dialog"
      aria-label="Navigation menu"
      aria-modal="true"
    >
      <nav class="nav__mobile-links" aria-label="Mobile navigation">
        <router-link
          v-for="item in mainNav"
          :key="item.path"
          :to="item.path"
          class="nav__mobile-link"
          :aria-current="isActive(item.path) ? 'page' : undefined"
          @click="closeMenu"
        >
          {{ item.label }}
        </router-link>
        <router-link
          to="/contact"
          class="nav__mobile-link nav__mobile-link--cta"
          @click="closeMenu"
          aria-label="Apply to work with Emily"
        >
          Let's Talk
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { onKeyStroke } from '@vueuse/core'
import { mainNav } from '../../config/nav.js'
import { useScrollProgress } from '../../composables/useScrollProgress.js'

const { progress } = useScrollProgress()
const menuOpen = ref(false)
const route = useRoute()

function toggleMenu() { menuOpen.value = !menuOpen.value }
function closeMenu() { menuOpen.value = false }
function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

onKeyStroke('Escape', closeMenu)
</script>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: var(--colors-void);
}

.nav__progress {
  position: fixed;
  right: 0;
  top: 0;
  width: 2px;
  background: var(--colors-lime);
  transition: height 0.1s linear;
  z-index: 1001;
  transform-origin: top;
}

.nav__inner {
  display: flex;
  align-items: center;
  padding: 0 var(--spacing-margin-desktop);
  height: 72px;
  gap: 48px;
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
}

.nav__wordmark {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: 20px;
  color: var(--colors-off-white);
  text-decoration: none;
  letter-spacing: 0.1em;
  flex-shrink: 0;
}

.nav__links {
  display: flex;
  gap: 36px;
  margin-left: auto;
}

.nav__link {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-medium);
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--colors-pewter);
  text-decoration: none;
  position: relative;
  transition: color var(--motion-duration-fast) ease;
  padding: 4px 0;
}
.nav__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--colors-lime);
  transition: width var(--motion-duration-fast) ease;
}
.nav__link:hover,
.nav__link--active {
  color: var(--colors-off-white);
}
.nav__link:hover::after,
.nav__link--active::after {
  width: 100%;
}

.nav__cta {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: var(--colors-lime);
  color: var(--colors-void);
  text-decoration: none;
  padding: 10px 20px;
  flex-shrink: 0;
  transition: background var(--motion-duration-base) ease, color var(--motion-duration-base) ease;
}
.nav__cta:hover {
  background: var(--colors-off-white);
  color: var(--colors-void);
}

.nav__hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px;
  margin-left: auto;
}
.nav__hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--colors-off-white);
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.nav__hamburger--open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav__hamburger--open span:nth-child(2) { opacity: 0; }
.nav__hamburger--open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

.nav__mobile {
  position: fixed;
  inset: 0;
  background: var(--colors-void);
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateY(-100%);
  transition: transform var(--motion-duration-slow) var(--motion-easing-spring);
  pointer-events: none;
}
.nav__mobile--open {
  transform: translateY(0);
  pointer-events: all;
}

.nav__mobile-links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}

.nav__mobile-link {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: 40px;
  color: var(--colors-off-white);
  text-decoration: none;
  position: relative;
  transition: color var(--motion-duration-fast) ease;
}
.nav__mobile-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--colors-lime);
  transition: width var(--motion-duration-fast) ease;
}
.nav__mobile-link:hover::after { width: 100%; }
.nav__mobile-link--cta { color: var(--colors-lime); }

@media (max-width: 1024px) {
  .nav__inner { padding: 0 var(--spacing-margin-tablet); }
  .nav__links { display: none; }
  .nav__cta { display: none; }
  .nav__hamburger { display: flex; }
}

@media (max-width: 640px) {
  .nav__inner { padding: 0 var(--spacing-margin-mobile); }
  .nav__mobile-link { font-size: 32px; }
}
</style>
