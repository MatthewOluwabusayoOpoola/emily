import { ref, onMounted, onUnmounted } from 'vue'

export function useCountUp(target, duration = 1200) {
  const current = ref(0)
  const el = ref(null)
  let observer = null
  let hasRun = false

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4)
  }

  function animate() {
    const start = performance.now()
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      current.value = target
      return
    }
    function step(now) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      current.value = Math.round(easeOutQuart(progress) * target)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  onMounted(() => {
    if (!el.value) return
    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRun) {
          hasRun = true
          animate()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el.value)
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })

  return { current, el }
}
