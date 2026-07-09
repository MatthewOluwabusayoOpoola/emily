import { ref, onMounted, onUnmounted } from 'vue'

export function useReveal(options = {}) {
  const el = ref(null)
  const isVisible = ref(false)
  let observer = null

  const { threshold = 0.12, once = true } = options

  onMounted(() => {
    if (!el.value) return
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisible.value = true
            if (once && observer) {
              observer.unobserve(entry.target)
            }
          } else if (!once) {
            isVisible.value = false
          }
        })
      },
      { threshold }
    )
    observer.observe(el.value)
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })

  return { el, isVisible }
}
