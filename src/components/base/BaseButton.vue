<template>
  <RouterLink
    v-if="props.to"
    :to="props.to"
    :aria-label="props.ariaLabel"
    :class="[
      'base-btn',
      `base-btn--${props.variant}`,
      { 'base-btn--disabled': props.disabled || props.loading },
    ]"
    @click="handleClick"
  >
    <span class="base-btn__text"><slot /></span>
  </RouterLink>

  <a
    v-else-if="props.href"
    :href="props.href"
    :aria-label="props.ariaLabel"
    :class="[
      'base-btn',
      `base-btn--${props.variant}`,
      { 'base-btn--disabled': props.disabled || props.loading },
    ]"
    @click="handleClick"
  >
    <span class="base-btn__text"><slot /></span>
  </a>

  <button
    v-else
    type="button"
    :disabled="props.disabled || props.loading"
    :aria-label="props.ariaLabel"
    :class="[
      'base-btn',
      `base-btn--${props.variant}`,
      { 'base-btn--disabled': props.disabled || props.loading },
    ]"
    @click="handleClick"
  >
    <span class="base-btn__text"><slot /></span>
  </button>
</template>

<script setup>
import { RouterLink } from "vue-router";

const props = defineProps({
  variant: { type: String, default: "primary" }, // 'primary' | 'ghost' | 'text'
  href: { type: String, default: null },
  to: { type: String, default: null },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  ariaLabel: { type: String, default: null },
});

const emit = defineEmits(["click"]);

function handleClick(event) {
  if (props.disabled || props.loading) {
    event.preventDefault();
    event.stopImmediatePropagation();
    return;
  }
  emit("click", event);
}
</script>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  border: none;
  padding: 14px 32px;
  transition:
    background var(--motion-duration-base) var(--motion-easing-base),
    color var(--motion-duration-base) var(--motion-easing-base);
  position: relative;
  white-space: nowrap;
}

.base-btn--primary {
  background: var(--colors-lime);
  color: var(--colors-void);
}
.base-btn--primary:hover:not(.base-btn--disabled) {
  background: var(--colors-off-white);
  color: var(--colors-void);
}

.base-btn--ghost {
  background: transparent;
  color: var(--colors-lime);
  border: 1px solid var(--colors-lime);
}
.base-btn--ghost:hover:not(.base-btn--disabled) {
  background: var(--colors-lime);
  color: var(--colors-void);
}

.base-btn--text {
  background: transparent;
  color: var(--colors-off-white);
  padding: 0;
  border: none;
  position: relative;
}
.base-btn--text::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--colors-lime);
  transition: width var(--motion-duration-fast) var(--motion-easing-base);
}
.base-btn--text:hover::after {
  width: 100%;
}

.base-btn--disabled {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
</style>
