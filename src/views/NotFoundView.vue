<template>
  <div class="not-found-page">
    <div class="not-found-bg" aria-hidden="true">
      <span class="not-found-bg__num">404</span>
    </div>
    <nav class="not-found-nav" aria-label="Minimal navigation">
      <router-link to="/" class="not-found-nav__wordmark">EMILY</router-link>
    </nav>
    <div class="not-found-content" v-reveal>
      <div class="not-found-eyebrow-wrap">
        <BaseLimeSquare />
        <span class="not-found-eyebrow">404</span>
      </div>
      <h1 class="not-found-h1">Lost?</h1>
      <p class="not-found-body">That page doesn't exist — but the right one is just a click away.</p>
      <div class="not-found-btns">
        <BaseButton variant="primary" to="/">Take Me Home</BaseButton>
        <BaseButton variant="ghost" to="/contact">Contact Us</BaseButton>
      </div>
      <nav class="not-found-links" aria-label="Helpful links">
        <router-link to="/" class="not-found-link">Home</router-link>
        <router-link to="/about" class="not-found-link">About</router-link>
        <router-link to="/services" class="not-found-link">Services</router-link>
        <router-link to="/blog" class="not-found-link">Blog</router-link>
      </nav>
    </div>
  </div>
</template>

<script setup>
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseButton from '../components/base/BaseButton.vue'
</script>

<style scoped>
.not-found-page { min-height: 100vh; background: var(--colors-void); display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; overflow: hidden; padding: 80px var(--spacing-margin-desktop); }
.not-found-bg { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.not-found-bg__num { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: 40vw; color: var(--colors-off-white); opacity: 0.03; user-select: none; }
.not-found-nav { position: fixed; top: 0; left: 0; right: 0; padding: 28px var(--spacing-margin-desktop); z-index: 10; }
.not-found-nav__wordmark { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 20px; letter-spacing: 0.1em; color: var(--colors-off-white); text-decoration: none; }
.not-found-content { position: relative; z-index: 1; max-width: 560px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 28px; }
.not-found-eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.not-found-eyebrow { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-pewter); }
.not-found-h1 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h1); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); line-height: 1; }
.not-found-body { font-family: var(--typography-font-body); font-size: 16px; color: var(--colors-pewter); line-height: var(--typography-line-height-body); }
.not-found-btns { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; }
.not-found-links { display: flex; gap: 24px; flex-wrap: wrap; justify-content: center; }
.not-found-link { font-family: var(--typography-font-body); font-size: 14px; color: var(--colors-pewter); text-decoration: none; position: relative; }
.not-found-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: var(--colors-lime); transition: width 0.2s ease; }
.not-found-link:hover::after { width: 100%; }
@media (prefers-reduced-motion: reduce) { .not-found-bg { display: none; } }
</style>
