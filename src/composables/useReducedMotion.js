import { ref, onMounted, onUnmounted } from 'vue'

export function useReducedMotion() {
  const prefersReduced = ref(false)

  let mq = null

  function update(e) {
    prefersReduced.value = e.matches
  }

  onMounted(() => {
    mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReduced.value = mq.matches
    mq.addEventListener('change', update)
  })

  onUnmounted(() => {
    if (mq) mq.removeEventListener('change', update)
  })

  return { prefersReduced }
}
