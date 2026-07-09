<template>
  <section class="email-capture" :class="`email-capture--${theme}`" aria-label="Email opt-in">
    <div class="email-capture__inner" v-reveal>
      <h2 class="email-capture__h2">{{ headline }}</h2>
      <p v-if="subheading" class="email-capture__sub">{{ subheading }}</p>

      <Transition name="fade" mode="out-in">
        <div v-if="!success" key="form" class="email-capture__form">
          <div class="email-capture__field-wrap">
            <input
              v-model="form.fields.email"
              type="email"
              class="email-capture__input"
              placeholder="your@email.com"
              :aria-label="inputLabel"
              required
            />
          </div>
          <BaseButton
            variant="primary"
            :loading="form.loading.value"
            @click="handleSubmit"
          >{{ ctaLabel }}</BaseButton>
        </div>
        <div v-else key="success" class="email-capture__success">
          <p>{{ successMessage }}</p>
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { useForm } from '../../composables/useForm.js'
import BaseButton from '../base/BaseButton.vue'

const props = defineProps({
  headline: { type: String, required: true },
  subheading: { type: String, default: null },
  ctaLabel: { type: String, default: 'Send It' },
  inputLabel: { type: String, default: 'Email address' },
  successMessage: { type: String, default: 'Check your inbox — you\'re in!' },
  theme: { type: String, default: 'light' }, // 'light' | 'dark' | 'graphite'
  endpoint: { type: String, default: null }, // BACKEND HOOK: pass real endpoint
})

const form = useForm(props.endpoint)

async function handleSubmit() {
  if (!form.fields.email) return
  await form.submit()
}

const { success } = form
</script>

<style scoped>
.email-capture {
  padding: 80px var(--spacing-margin-desktop);
}

.email-capture--light { background: var(--colors-pale-ivory); }
.email-capture--dark { background: var(--colors-void); }
.email-capture--graphite { background: var(--colors-graphite); }

.email-capture__inner {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.email-capture__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: clamp(28px, 4vw, 48px);
  letter-spacing: var(--typography-tracking-display);
}

.email-capture--light .email-capture__h2 { color: var(--colors-void); }
.email-capture--dark .email-capture__h2,
.email-capture--graphite .email-capture__h2 { color: var(--colors-off-white); }

.email-capture__sub {
  font-family: var(--typography-font-body);
  font-size: 16px;
  line-height: var(--typography-line-height-body);
  color: var(--colors-pewter);
}

.email-capture__form {
  display: flex;
  gap: 12px;
  align-items: stretch;
}

.email-capture__field-wrap {
  flex: 1;
}

.email-capture__input {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--colors-pewter);
  padding: 12px 0;
  font-family: var(--typography-font-body);
  font-size: 16px;
  color: var(--colors-off-white);
  outline: none;
  transition: border-color var(--motion-duration-fast) ease;
}

.email-capture--light .email-capture__input {
  color: var(--colors-void);
  border-bottom-color: var(--colors-void);
  opacity: 0.5;
}

.email-capture__input:focus {
  border-bottom-color: var(--colors-lime);
  opacity: 1;
}

.email-capture__input::placeholder {
  color: var(--colors-pewter);
}

.email-capture__success p {
  font-family: var(--typography-font-body);
  font-size: 18px;
  color: var(--colors-lime);
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 1024px) {
  .email-capture { padding: 64px var(--spacing-margin-tablet); }
}

@media (max-width: 640px) {
  .email-capture { padding: 48px var(--spacing-margin-mobile); }
  .email-capture__form { flex-direction: column; }
}
</style>
