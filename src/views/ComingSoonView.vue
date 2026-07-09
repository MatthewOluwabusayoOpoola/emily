<template>
  <div class="coming-soon-page">
    <nav class="cs-nav" aria-label="Minimal navigation">
      <router-link to="/" class="cs-nav__wordmark" aria-label="Emily — Go to homepage">EMILY</router-link>
    </nav>

    <div class="cs-inner">
      <div class="cs-content" v-reveal>
        <div class="cs-eyebrow-wrap">
          <BaseLimeSquare />
          <span class="cs-eyebrow">Something Is Coming</span>
        </div>
        <h1 class="cs-h1">The Next Chapter<br>Is Almost Here.</h1>
        <p class="cs-sub">Something big is launching soon. Be the first to know.</p>

        <!-- Email opt-in -->
        <div class="cs-form">
          <Transition name="fade" mode="out-in">
            <div v-if="!success" key="form" class="cs-form__row">
              <input
                v-model="email"
                type="email"
                class="cs-form__input"
                placeholder="your@email.com"
                aria-label="Email address"
              />
              <BaseButton variant="primary" @click="handleSubmit" :loading="loading">Notify Me</BaseButton>
            </div>
            <p v-else key="success" class="cs-form__success">You're on the list. We'll be in touch.</p>
          </Transition>
        </div>

        <!-- Countdown -->
        <div class="cs-countdown" aria-label="Countdown timer">
          <div v-for="unit in countdown" :key="unit.label" class="cs-countdown__unit">
            <span class="cs-countdown__num">{{ String(unit.value).padStart(2, '0') }}</span>
            <span class="cs-countdown__label">{{ unit.label }}</span>
          </div>
        </div>
      </div>

      <div class="cs-image" v-reveal="{ delay: 80 }" aria-hidden="true">
        <div class="cs-image__placeholder"></div>
      </div>
    </div>

    <!-- Social links -->
    <div class="cs-socials">
      <a href="#" class="cs-social" aria-label="Instagram">IG</a>
      <a href="#" class="cs-social" aria-label="Podcast">POD</a>
      <a href="/emily-course" class="cs-social" aria-label="The Emily Course">COURSE</a>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseButton from '../components/base/BaseButton.vue'
import { site } from '../config/site.js'

const email = ref('')
const loading = ref(false)
const success = ref(false)

async function handleSubmit() {
  if (!email.value) return
  loading.value = true
  // BACKEND HOOK: POST to /api/notify with email
  await new Promise((r) => setTimeout(r, 600))
  success.value = true
  loading.value = false
}

const countdown = reactive([
  { label: 'Days', value: 0 },
  { label: 'Hours', value: 0 },
  { label: 'Minutes', value: 0 },
  { label: 'Seconds', value: 0 },
])

let timer = null

function updateCountdown() {
  const target = site.comingSoonDate
  const now = new Date()
  const diff = target - now
  if (diff <= 0) {
    countdown[0].value = 0
    countdown[1].value = 0
    countdown[2].value = 0
    countdown[3].value = 0
    return
  }
  countdown[0].value = Math.floor(diff / (1000 * 60 * 60 * 24))
  countdown[1].value = Math.floor((diff / (1000 * 60 * 60)) % 24)
  countdown[2].value = Math.floor((diff / (1000 * 60)) % 60)
  countdown[3].value = Math.floor((diff / 1000) % 60)
}

onMounted(() => {
  updateCountdown()
  timer = setInterval(updateCountdown, 1000)
})

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.coming-soon-page { min-height: 100vh; background: var(--colors-void); display: flex; flex-direction: column; position: relative; overflow: hidden; padding: 80px var(--spacing-margin-desktop); }
.cs-nav { position: fixed; top: 0; left: 0; right: 0; padding: 28px var(--spacing-margin-desktop); z-index: 10; }
.cs-nav__wordmark { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 20px; letter-spacing: 0.1em; color: var(--colors-off-white); text-decoration: none; }

.cs-inner { flex: 1; display: grid; grid-template-columns: 1fr 40%; gap: 80px; align-items: center; max-width: var(--spacing-content-max-width); margin: 0 auto; width: 100%; }
.cs-content { display: flex; flex-direction: column; gap: 32px; }
.cs-eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.cs-eyebrow { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-pewter); }
.cs-h1 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h1); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); line-height: var(--typography-line-height-display); }
.cs-sub { font-family: var(--typography-font-body); font-style: italic; font-weight: var(--typography-weight-light); font-size: 18px; color: var(--colors-pewter); }

.cs-form__row { display: flex; gap: 12px; align-items: stretch; }
.cs-form__input { flex: 1; background: transparent; border: none; border-bottom: 1px solid var(--colors-pewter); padding: 12px 0; font-family: var(--typography-font-body); font-size: 16px; color: var(--colors-off-white); outline: none; transition: border-color 0.2s ease; }
.cs-form__input:focus { border-bottom-color: var(--colors-lime); }
.cs-form__input::placeholder { color: var(--colors-pewter); }
.cs-form__success { font-family: var(--typography-font-body); font-size: 16px; color: var(--colors-lime); }

.cs-countdown { display: flex; gap: 32px; }
.cs-countdown__unit { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.cs-countdown__num { font-family: var(--typography-font-mono); font-weight: var(--typography-weight-bold); font-size: clamp(36px, 5vw, 60px); color: var(--colors-lime); line-height: 1; }
.cs-countdown__label { font-family: var(--typography-font-body); font-size: 11px; font-weight: var(--typography-weight-medium); letter-spacing: 0.12em; text-transform: uppercase; color: var(--colors-pewter); }

.cs-image { overflow: hidden; height: 500px; }
.cs-image__placeholder { width: 100%; height: 100%; background: linear-gradient(135deg, var(--colors-graphite) 0%, #252525 100%); }

.cs-socials { position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%); display: flex; gap: 24px; z-index: 10; }
.cs-social { font-family: var(--typography-font-mono); font-size: 12px; letter-spacing: 0.1em; color: var(--colors-off-white); text-decoration: none; transition: color 0.2s ease; }
.cs-social:hover { color: var(--colors-lime); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 1024px) {
  .coming-soon-page { padding: 80px var(--spacing-margin-tablet); }
  .cs-inner { grid-template-columns: 1fr; gap: 48px; }
  .cs-image { height: 280px; }
}
@media (max-width: 640px) {
  .coming-soon-page { padding: 80px var(--spacing-margin-mobile) 120px; }
  .cs-form__row { flex-direction: column; }
  .cs-countdown { gap: 16px; }
}
</style>
