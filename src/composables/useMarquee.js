import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

export function useMarquee(speed = 40) {
  const trackRef = ref(null)
  const tweenRef = ref(null)
  const prefersReduced = ref(false)

  onMounted(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReduced.value = mq.matches

    if (prefersReduced.value || !trackRef.value) return

    const el = trackRef.value
    const clone = el.children[0]
    if (!clone) return

    gsap.set(el, { display: 'flex', flexWrap: 'nowrap' })

    const width = clone.offsetWidth
    tweenRef.value = gsap.to(el, {
      x: `-=${width}`,
      duration: speed,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % width),
      },
    })
  })

  onUnmounted(() => {
    if (tweenRef.value) {
      tweenRef.value.kill()
      tweenRef.value = null
    }
  })

  return { trackRef, tween: tweenRef, prefersReduced }
}
