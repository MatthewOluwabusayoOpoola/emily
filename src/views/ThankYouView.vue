<template>
  <div class="thankyou-page">
    <div class="thankyou-bg" aria-hidden="true">
      <span class="thankyou-bg__word">WELCOME</span>
    </div>
    <nav class="thankyou-nav" aria-label="Minimal navigation">
      <router-link to="/" class="thankyou-nav__wordmark" aria-label="Emily — Go to homepage">EMILY</router-link>
    </nav>
    <div class="thankyou-content" v-reveal>
      <div class="thankyou-eyebrow-wrap">
        <BaseLimeSquare />
        <span class="thankyou-eyebrow">You're In</span>
      </div>
      <h1 class="thankyou-h1">We'll be<br>in touch soon.</h1>
      <p class="thankyou-sub">We read every application personally. Give us a few days.</p>
      <div class="thankyou-links">
        <router-link to="/" class="thankyou-link">Back to Home</router-link>
        <router-link to="/blog" class="thankyou-link">Read the Blog</router-link>
      </div>
    </div>
    <div class="thankyou-bottom">
      <span class="thankyou-copy">© {{ year }} Emily</span>
    </div>
  </div>
</template>

<script setup>
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
const year = new Date().getFullYear()
</script>

<style scoped>
.thankyou-page {
  min-height: 100vh;
  background: var(--colors-void);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 80px var(--spacing-margin-desktop);
}
.thankyou-bg { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.thankyou-bg__word { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: 40vw; color: var(--colors-off-white); opacity: 0.03; white-space: nowrap; user-select: none; }
.thankyou-nav { position: fixed; top: 0; left: 0; right: 0; padding: 28px var(--spacing-margin-desktop); z-index: 10; }
.thankyou-nav__wordmark { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 20px; letter-spacing: 0.1em; color: var(--colors-off-white); text-decoration: none; }
.thankyou-content { position: relative; z-index: 1; max-width: 600px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 28px; }
.thankyou-eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.thankyou-eyebrow { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-pewter); }
.thankyou-h1 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h1); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); line-height: var(--typography-line-height-display); }
.thankyou-sub { font-family: var(--typography-font-body); font-weight: var(--typography-weight-light); font-style: italic; font-size: 18px; color: var(--colors-pewter); }
.thankyou-links { display: flex; gap: 40px; }
.thankyou-link { font-family: var(--typography-font-body); font-size: 14px; font-weight: var(--typography-weight-medium); color: var(--colors-off-white); text-decoration: none; position: relative; letter-spacing: 0.05em; }
.thankyou-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: var(--colors-lime); transition: width 0.2s ease; }
.thankyou-link:hover::after { width: 100%; }
.thankyou-bottom { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); }
.thankyou-copy { font-family: var(--typography-font-body); font-size: 11px; color: var(--colors-pewter); }

@media (prefers-reduced-motion: reduce) { .thankyou-bg { display: none; } }
</style>
