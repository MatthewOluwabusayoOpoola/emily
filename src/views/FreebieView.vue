<template>
  <div class="freebie-page">
    <nav class="freebie-nav" aria-label="Minimal navigation">
      <router-link to="/" class="freebie-nav__wordmark">EMILY</router-link>
    </nav>

    <!-- Hero split -->
    <section class="freebie-hero">
      <div class="freebie-hero__mockup">
        <div class="freebie-hero__mockup-placeholder" aria-label="Freebie preview" role="img"></div>
      </div>
      <div class="freebie-hero__content">
        <div class="freebie-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="freebie-hero__eyebrow">Free Download</span>
        </div>
        <h1 class="freebie-hero__h1" v-reveal="{ delay: 60 }">The Offer Suite Blueprint</h1>
        <p class="freebie-hero__sub" v-reveal="{ delay: 100 }">Map your complete offer ecosystem — from entry-level to premium — so your business has multiple income streams that actually work together.</p>
        <p class="freebie-hero__social-proof" v-reveal="{ delay: 130 }">Downloaded by 2,000+ women.</p>
      </div>
    </section>

    <!-- What's inside -->
    <section class="freebie-inside">
      <div class="freebie-inside__inner">
        <h2 class="freebie-inside__h2" v-reveal>What's Inside</h2>
        <div class="freebie-inside__list">
          <div
            v-for="(item, i) in includes"
            :key="i"
            class="freebie-inside__item"
            v-reveal="{ delay: i * 50 }"
          >
            <BaseLimeSquare />
            <div>
              <p class="freebie-inside__item-title">{{ item.title }}</p>
              <p class="freebie-inside__item-desc">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Opt-in form -->
    <section class="freebie-form-section">
      <div class="freebie-form-wrap" v-reveal>
        <Transition name="fade" mode="out-in">
          <div v-if="!form.success.value" key="form" class="freebie-form">
            <div class="freebie-form__field">
              <input v-model="form.fields.firstName" type="text" class="freebie-form__input" placeholder="First name" aria-label="First name" />
              <div class="freebie-form__underline"></div>
            </div>
            <div class="freebie-form__field">
              <input v-model="form.fields.email" type="email" class="freebie-form__input" placeholder="Email address" aria-label="Email address" />
              <div class="freebie-form__underline"></div>
            </div>
            <button class="freebie-form__submit" @click="handleSubmit" :disabled="form.loading.value">
              {{ form.loading.value ? 'Sending…' : 'Send Me the Freebie' }}
            </button>
            <p class="freebie-form__reassurance">No spam. Unsubscribe any time.</p>
          </div>
          <div v-else key="success" class="freebie-success">
            <p>Check your inbox — it's on its way.</p>
          </div>
        </Transition>
      </div>
    </section>

    <!-- About teaser -->
    <section class="freebie-about">
      <div class="freebie-about__inner">
        <div class="freebie-about__image" v-reveal>
          <div class="freebie-about__image-placeholder" aria-hidden="true"></div>
        </div>
        <div class="freebie-about__content" v-reveal="{ delay: 80 }">
          <h3 class="freebie-about__name">Emily</h3>
          <p class="freebie-about__bio">I'm a business coach who's helped over 180 women build profitable, sustainable businesses on their own terms. This blueprint is something I give every new client on day one — because clarity about your offer structure changes everything.</p>
          <router-link to="/about" class="freebie-about__link">Learn More →</router-link>
        </div>
      </div>
    </section>

    <footer class="freebie-footer">
      <router-link to="/about" class="freebie-footer__link">Privacy Policy</router-link>
      <span class="freebie-footer__copy">© {{ year }} Emily</span>
    </footer>
  </div>
</template>

<script setup>
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import { useForm } from '../composables/useForm.js'

// BACKEND HOOK: pass real endpoint → useForm('/api/freebie-optin')
const form = useForm(null)
const year = new Date().getFullYear()

const includes = [
  { title: '4-Offer Tier Framework', description: 'Map your offers from entry-level all the way to premium in a way that makes sense for your business.' },
  { title: 'Pricing Calculator', description: 'Work backwards from your income goal to know exactly what you need to charge — and sell.' },
  { title: 'Client Journey Map', description: 'See how clients move from discovering you to becoming long-term buyers.' },
  { title: 'Launch Checklist', description: '42-point checklist for launching any new offer without missing a step.' },
]

async function handleSubmit() {
  if (!form.fields.email) return
  await form.submit()
}
</script>

<style scoped>
.freebie-page { background: var(--colors-void); min-height: 100vh; }
.freebie-nav { padding: 28px var(--spacing-margin-desktop); }
.freebie-nav__wordmark { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 20px; letter-spacing: 0.1em; color: var(--colors-off-white); text-decoration: none; }

.freebie-hero { display: grid; grid-template-columns: 1fr 1fr; min-height: 60vh; }
.freebie-hero__mockup { background: var(--colors-pale-ivory); overflow: hidden; }
.freebie-hero__mockup-placeholder { width: 100%; height: 100%; background: linear-gradient(135deg, #e8e4df 0%, #d8d4cf 100%); }
.freebie-hero__content { background: var(--colors-void); padding: 80px var(--spacing-margin-desktop); display: flex; flex-direction: column; justify-content: center; gap: 24px; }
.freebie-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.freebie-hero__eyebrow { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-pewter); }
.freebie-hero__h1 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h1); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); line-height: var(--typography-line-height-display); }
.freebie-hero__sub { font-family: var(--typography-font-body); font-style: italic; font-weight: var(--typography-weight-light); font-size: 18px; color: var(--colors-pewter); line-height: var(--typography-line-height-body); }
.freebie-hero__social-proof { font-family: var(--typography-font-body); font-size: 13px; color: var(--colors-pewter); }

.freebie-inside { padding: var(--spacing-section-y) var(--spacing-margin-desktop); background: var(--colors-graphite); }
.freebie-inside__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; display: flex; flex-direction: column; gap: 48px; }
.freebie-inside__h2 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h2); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); }
.freebie-inside__list { display: flex; flex-direction: column; gap: 28px; }
.freebie-inside__item { display: flex; gap: 16px; align-items: flex-start; padding-top: 2px; }
.freebie-inside__item-title { font-family: var(--typography-font-body); font-weight: var(--typography-weight-medium); font-size: 17px; color: var(--colors-off-white); margin-bottom: 4px; }
.freebie-inside__item-desc { font-family: var(--typography-font-body); font-size: 15px; color: var(--colors-pewter); line-height: 1.6; }

.freebie-form-section { padding: var(--spacing-section-y) var(--spacing-margin-desktop); background: var(--colors-void); }
.freebie-form-wrap { max-width: 540px; margin: 0 auto; }
.freebie-form { display: flex; flex-direction: column; gap: 24px; }
.freebie-form__field { position: relative; }
.freebie-form__input { width: 100%; background: transparent; border: none; border-bottom: 1px solid var(--colors-pewter); padding: 12px 0; font-family: var(--typography-font-body); font-size: 16px; color: var(--colors-off-white); outline: none; }
.freebie-form__input:focus { border-bottom-color: var(--colors-lime); }
.freebie-form__input::placeholder { color: var(--colors-pewter); }
.freebie-form__underline { height: 2px; background: var(--colors-lime); transform: scaleX(0); transition: transform 0.2s ease; transform-origin: left; }
.freebie-form__input:focus ~ .freebie-form__underline { transform: scaleX(1); }
.freebie-form__submit { width: 100%; padding: 18px 32px; background: var(--colors-lime); color: var(--colors-void); border: none; font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; transition: background 0.3s ease; }
.freebie-form__submit:hover { background: var(--colors-off-white); }
.freebie-form__reassurance { font-family: var(--typography-font-body); font-size: 11px; color: var(--colors-pewter); text-align: center; }
.freebie-success p { font-family: var(--typography-font-body); font-size: 18px; color: var(--colors-lime); text-align: center; }

.freebie-about { padding: var(--spacing-section-y) var(--spacing-margin-desktop); background: var(--colors-graphite); }
.freebie-about__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; display: grid; grid-template-columns: 200px 1fr; gap: 64px; align-items: center; }
.freebie-about__image { width: 200px; height: 200px; border-radius: 50%; overflow: hidden; }
.freebie-about__image-placeholder { width: 100%; height: 100%; background: var(--colors-deep-graphite); }
.freebie-about__content { display: flex; flex-direction: column; gap: 16px; }
.freebie-about__name { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 24px; color: var(--colors-off-white); }
.freebie-about__bio { font-family: var(--typography-font-body); font-size: 16px; line-height: var(--typography-line-height-body); color: var(--colors-pewter); }
.freebie-about__link { font-family: var(--typography-font-body); font-size: 14px; color: var(--colors-lime); text-decoration: none; font-weight: var(--typography-weight-medium); }

.freebie-footer { padding: 24px var(--spacing-margin-desktop); display: flex; justify-content: center; gap: 24px; background: var(--colors-void); border-top: 1px solid rgba(240,237,232,0.06); }
.freebie-footer__link, .freebie-footer__copy { font-family: var(--typography-font-body); font-size: 11px; color: var(--colors-pewter); text-decoration: none; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 1024px) {
  .freebie-hero { grid-template-columns: 1fr; }
  .freebie-hero__mockup { height: 300px; }
  .freebie-hero__content, .freebie-inside, .freebie-form-section, .freebie-about { padding-left: var(--spacing-margin-tablet); padding-right: var(--spacing-margin-tablet); }
  .freebie-about__inner { grid-template-columns: 1fr; gap: 32px; }
  .freebie-about__image { width: 120px; height: 120px; }
}
@media (max-width: 640px) {
  .freebie-hero__content, .freebie-inside, .freebie-form-section, .freebie-about { padding-left: var(--spacing-margin-mobile); padding-right: var(--spacing-margin-mobile); }
}
</style>
