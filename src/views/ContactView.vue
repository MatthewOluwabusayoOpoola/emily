<template>
  <div class="contact-page">
    <section class="contact-hero">
      <div class="contact-hero__inner">
        <div class="contact-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="contact-hero__eyebrow">Start Your Application</span>
        </div>
        <h1 class="contact-hero__h1" v-reveal="{ delay: 60 }">Let's Build Something.</h1>
        <p class="contact-hero__sub" v-reveal="{ delay: 100 }">Tell us where you are and where you want to go.</p>
      </div>
    </section>

    <div class="contact-body">
      <div class="contact-body__inner">
        <!-- Form column -->
        <div class="contact-form-col">
          <Transition name="fade" mode="out-in">
            <div v-if="!form.success.value" key="form" class="contact-form">
              <!-- Cluster 1 -->
              <div class="form-cluster" v-reveal>
                <div class="form-field">
                  <label class="form-field__label" :class="{ 'form-field__label--float': form.fields.name }">Name</label>
                  <input
                    v-model="form.fields.name"
                    type="text"
                    class="form-field__input"
                    aria-label="Your name"
                    required
                    @blur="touched.name = true"
                  />
                  <div class="form-field__underline" :class="{ 'form-field__underline--error': touched.name && !form.fields.name }"></div>
                  <span v-if="touched.name && !form.fields.name" class="form-field__error">Name is required</span>
                </div>
                <div class="form-field">
                  <label class="form-field__label" :class="{ 'form-field__label--float': form.fields.email }">Email</label>
                  <input
                    v-model="form.fields.email"
                    type="email"
                    class="form-field__input"
                    aria-label="Your email address"
                    required
                    @blur="touched.email = true"
                  />
                  <div class="form-field__underline" :class="{ 'form-field__underline--error': touched.email && !form.fields.email }"></div>
                  <span v-if="touched.email && !form.fields.email" class="form-field__error">Email is required</span>
                </div>
              </div>

              <!-- Cluster 2 — appears after cluster 1 has values -->
              <Transition name="cluster">
                <div v-if="showCluster2" class="form-cluster" v-reveal>
                  <label class="form-cluster__label">Which service interests you?</label>
                  <BaseChip
                    :options="serviceOptions"
                    v-model="form.fields.service"
                    aria-label="Service interest"
                  />
                </div>
              </Transition>

              <!-- Cluster 3 -->
              <Transition name="cluster">
                <div v-if="showCluster3" class="form-cluster" v-reveal>
                  <label class="form-cluster__label">What's your timeline?</label>
                  <BaseChip
                    :options="timelineOptions"
                    v-model="form.fields.timeline"
                    aria-label="Timeline"
                  />
                </div>
              </Transition>

              <!-- Cluster 4 -->
              <Transition name="cluster">
                <div v-if="showCluster4" class="form-cluster" v-reveal>
                  <label class="form-cluster__label">What's your investment range?</label>
                  <BaseChip
                    :options="investmentOptions"
                    v-model="form.fields.investment"
                    aria-label="Investment range"
                  />
                </div>
              </Transition>

              <!-- Cluster 5 -->
              <Transition name="cluster">
                <div v-if="showCluster5" class="form-cluster" v-reveal>
                  <div class="form-field">
                    <label class="form-field__label" :class="{ 'form-field__label--float': form.fields.message }">Tell us more about where you are and what you need</label>
                    <textarea
                      v-model="form.fields.message"
                      class="form-field__input form-field__input--textarea"
                      aria-label="Your message"
                      rows="3"
                    ></textarea>
                    <div class="form-field__underline"></div>
                  </div>
                  <div class="form-field">
                    <label class="form-field__label" :class="{ 'form-field__label--float': form.fields.referral }">How did you hear about us?</label>
                    <input
                      v-model="form.fields.referral"
                      type="text"
                      class="form-field__input"
                      aria-label="How you heard about Emily"
                    />
                    <div class="form-field__underline"></div>
                  </div>
                </div>
              </Transition>

              <button
                class="contact-form__submit"
                :class="{ 'contact-form__submit--disabled': !canSubmit }"
                :disabled="!canSubmit || form.loading.value"
                @click="handleSubmit"
                aria-label="Submit your application"
              >
                {{ form.loading.value ? 'Submitting…' : 'Submit Application' }}
              </button>

              <p v-if="form.error.value" class="contact-form__error-msg" role="alert">{{ form.error.value }}</p>
            </div>

            <div v-else key="success" class="contact-success">
              <p class="contact-success__msg">We read every application personally — you'll hear from us within a few days.</p>
            </div>
          </Transition>
        </div>

        <!-- FAQ column -->
        <div class="contact-faq-col" v-reveal="{ delay: 80 }">
          <h2 class="contact-faq-col__h2">Common Questions</h2>
          <BaseAccordion :items="faqs" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, watch } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseChip from '../components/base/BaseChip.vue'
import BaseAccordion from '../components/base/BaseAccordion.vue'
import { useForm } from '../composables/useForm.js'

// BACKEND HOOK: pass real endpoint → useForm('/api/contact')
const form = useForm(null)
const touched = reactive({ name: false, email: false })

const showCluster2 = computed(() => !!(form.fields.name && form.fields.email))
const showCluster3 = computed(() => showCluster2.value && !!form.fields.service)
const showCluster4 = computed(() => showCluster3.value && !!form.fields.timeline)
const showCluster5 = computed(() => showCluster4.value && !!form.fields.investment)
const canSubmit = computed(() => !!(form.fields.name && form.fields.email && form.fields.service))

const serviceOptions = ['1:1 Coaching', 'The Emily Course', 'Masterclass', 'Not sure yet']
const timelineOptions = ['ASAP', 'Next 3 months', 'Just exploring']
const investmentOptions = ['$1–5k', '$5–10k', '$10k+', "Let's discuss"]

const faqs = [
  { question: 'How do I know which service is right for me?', answer: 'Apply and tell us where you are. We\'ll recommend the right fit during a discovery call — no pressure, just an honest conversation.' },
  { question: 'How quickly will I hear back?', answer: 'We review all applications within 48 hours. If it\'s a potential fit, we\'ll reach out to schedule a discovery call.' },
  { question: 'Do you work with beginners?', answer: 'Yes — with the right expectations. If you\'re pre-revenue, The Emily Course is usually the best first step. Coaching is best for women who already have some traction.' },
  { question: 'What if I\'ve tried coaching before and it didn\'t work?', answer: 'That\'s actually one of the most common things we hear. Most business coaching is too generic. What I do is specific to your business, your goals, and your life. Apply and let\'s see if it\'s a fit.' },
]

async function handleSubmit() {
  if (!canSubmit.value) return
  await form.submit()
}
</script>

<style scoped>
.contact-hero { padding: 80px var(--spacing-margin-desktop); background: var(--colors-void); min-height: 35vh; display: flex; align-items: flex-end; }
.contact-hero__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; width: 100%; display: flex; flex-direction: column; gap: 20px; }
.contact-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.contact-hero__eyebrow { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-pewter); }
.contact-hero__h1 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h1); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); line-height: var(--typography-line-height-display); }
.contact-hero__sub { font-family: var(--typography-font-body); font-style: italic; font-size: 18px; color: var(--colors-pewter); }

.contact-body { padding: var(--spacing-section-y) var(--spacing-margin-desktop); background: var(--colors-void); }
.contact-body__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; display: grid; grid-template-columns: 55% 40%; gap: 80px; align-items: start; }

.contact-form { display: flex; flex-direction: column; gap: 40px; }
.form-cluster { display: flex; flex-direction: column; gap: 24px; }
.form-cluster__label { font-family: var(--typography-font-body); font-size: 14px; font-weight: var(--typography-weight-medium); color: var(--colors-pewter); letter-spacing: 0.05em; }

.form-field { position: relative; padding-top: 20px; }
.form-field__label {
  position: absolute;
  top: 20px;
  left: 0;
  font-family: var(--typography-font-body);
  font-size: 16px;
  color: var(--colors-pewter);
  pointer-events: none;
  transition: all var(--motion-duration-fast) ease;
  transform-origin: left top;
}
.form-field__label--float {
  top: 0;
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--colors-pewter);
  transform: scale(0.85);
}
.form-field__input {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--colors-pewter);
  padding: 8px 0;
  font-family: var(--typography-font-body);
  font-size: 16px;
  color: var(--colors-off-white);
  outline: none;
  resize: none;
}
.form-field__input:focus ~ .form-field__underline,
.form-field__input:focus + .form-field__underline {
  transform: scaleX(1);
  background: var(--colors-lime);
}
.form-field__input:focus { border-bottom-color: var(--colors-lime); }
.form-field__input--textarea { display: block; line-height: 1.6; }
.form-field__underline { height: 2px; background: var(--colors-lime); transform: scaleX(0); transition: transform 0.2s ease; transform-origin: left; }
.form-field__underline--error { transform: scaleX(1); background: var(--colors-error-red); }
.form-field__error { font-family: var(--typography-font-body); font-size: 11px; color: var(--colors-pewter); margin-top: 4px; display: block; }

.contact-form__submit {
  width: 100%;
  padding: 18px 32px;
  background: var(--colors-lime);
  color: var(--colors-void);
  border: none;
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: 14px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background var(--motion-duration-base) ease, color var(--motion-duration-base) ease;
}
.contact-form__submit:hover:not(.contact-form__submit--disabled) { background: var(--colors-off-white); color: var(--colors-void); }
.contact-form__submit--disabled { opacity: 0.4; cursor: not-allowed; }
.contact-form__error-msg { font-family: var(--typography-font-body); font-size: 14px; color: var(--colors-error-red); }

.contact-success { padding: 48px 0; }
.contact-success__msg { font-family: var(--typography-font-body); font-size: 18px; line-height: var(--typography-line-height-body); color: var(--colors-lime); }

.contact-faq-col { display: flex; flex-direction: column; gap: 32px; padding-top: 16px; }
.contact-faq-col__h2 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: clamp(22px, 3vw, 32px); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); }

.cluster-enter-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.cluster-enter-from { opacity: 0; transform: translateY(12px); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 1024px) {
  .contact-hero, .contact-body { padding-left: var(--spacing-margin-tablet); padding-right: var(--spacing-margin-tablet); }
  .contact-body__inner { grid-template-columns: 1fr; gap: 64px; }
}
@media (max-width: 640px) {
  .contact-hero, .contact-body { padding-left: var(--spacing-margin-mobile); padding-right: var(--spacing-margin-mobile); }
}
</style>
