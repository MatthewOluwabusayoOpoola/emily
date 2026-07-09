<template>
  <span ref="el" class="counter">{{ prefix }}{{ current }}{{ suffix }}</span>
</template>

<script setup>
import { useCountUp } from '../../composables/useCountUp.js'

const props = defineProps({
  target: { type: Number, required: true },
  duration: { type: Number, default: 1200 },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
})

const { current, el } = useCountUp(props.target, props.duration)
</script>

<style scoped>
.counter {
  font-family: var(--typography-font-mono);
  font-weight: var(--typography-weight-bold);
  color: var(--colors-lime);
}
</style>
