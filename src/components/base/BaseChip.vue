<template>
  <div class="base-chips" role="group" :aria-label="ariaLabel">
    <button
      v-for="opt in options"
      :key="opt.value || opt"
      :class="['chip', { 'chip--selected': isSelected(opt) }]"
      :aria-pressed="isSelected(opt)"
      type="button"
      @click="toggle(opt)"
      @keydown.enter="toggle(opt)"
      @keydown.space.prevent="toggle(opt)"
    >
      {{ opt.label || opt }}
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  options: { type: Array, required: true },
  modelValue: { type: [String, Number, null], default: null },
  ariaLabel: { type: String, default: 'Select an option' },
})
const emit = defineEmits(['update:modelValue'])

function isSelected(opt) {
  const val = opt.value !== undefined ? opt.value : opt
  return props.modelValue === val
}

function toggle(opt) {
  const val = opt.value !== undefined ? opt.value : opt
  emit('update:modelValue', props.modelValue === val ? null : val)
}
</script>

<style scoped>
.base-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.chip {
  padding: 10px 20px;
  border: 1px solid var(--colors-pewter);
  background: transparent;
  color: var(--colors-pewter);
  font-family: var(--typography-font-body);
  font-size: 13px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all var(--motion-duration-fast) ease;
  border-radius: 2px;
}
.chip:hover {
  color: var(--colors-off-white);
  border-color: var(--colors-off-white);
}
.chip--selected {
  border-color: var(--colors-lime);
  color: var(--colors-lime);
}
</style>
