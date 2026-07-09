import { gsap } from 'gsap'

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const revealDirective = {
  mounted(el, binding) {
    const opts = binding.value || {}
    const delay = opts.delay || 0
    const reduced = prefersReduced()

    if (!reduced) {
      gsap.set(el, { opacity: 0, y: 20 })
    } else {
      gsap.set(el, { opacity: 0 })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!reduced) {
              gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 0.45,
                delay: delay / 1000,
                ease: 'power2.out',
                onComplete: () => console.log('[v-reveal] triggered', el.tagName),
              })
            } else {
              gsap.to(el, { opacity: 1, duration: 0.45, delay: delay / 1000 })
            }
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    el._revealObserver = observer
  },
  unmounted(el) {
    if (el._revealObserver) {
      el._revealObserver.disconnect()
      delete el._revealObserver
    }
  },
}
