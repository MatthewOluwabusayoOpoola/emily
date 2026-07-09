<template>
  <span :class="['base-pill', { 'base-pill--active': active }]" @click="$emit('click')">
    <slot />
  </span>
</template>

<script setup>
defineProps({
  active: { type: Boolean, default: false },
})
defineEmits(['click'])
</script>

<style scoped>
.base-pill {
  display: inline-flex;
  align-items: center;
  padding: 8px 20px;
  border-radius: 999px;
  border: 1px solid var(--colors-lime);
  color: var(--colors-lime);
  font-family: var(--typography-font-body);
  font-size: 13px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background var(--motion-duration-fast) var(--motion-easing-base),
              color var(--motion-duration-fast) var(--motion-easing-base);
  white-space: nowrap;
}
.base-pill:hover,
.base-pill--active {
  background: var(--colors-lime);
  color: var(--colors-void);
}
</style>
