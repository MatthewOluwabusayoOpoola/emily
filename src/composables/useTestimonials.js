import { ref, readonly } from 'vue'

const MOCK_TESTIMONIALS = [
  {
    id: 't1',
    quote: 'Working with Emily completely changed how I think about my business. Within three months I had doubled my revenue and finally felt like the CEO I always wanted to be.',
    name: 'Sarah K.',
    title: 'Founder, The Brand Studio',
    avatar: null,
  },
  {
    id: 't2',
    quote: 'I came in stuck at $5k months and left with a clear offer suite, a waitlist, and the confidence to charge what I\'m worth. Emily sees what you can\'t see in yourself.',
    name: 'Maya T.',
    title: 'Business Strategist',
    avatar: null,
  },
  {
    id: 't3',
    quote: 'The Emily Course gave me the framework I\'d been missing for years. Clear, actionable, and actually built for women who want to build real businesses.',
    name: 'Jordan R.',
    title: 'Creative Director & CEO',
    avatar: null,
  },
]

export function useTestimonials() {
  const testimonials = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchTestimonials() {
    loading.value = true
    error.value = null
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch('/api/testimonials')
      // testimonials.value = await res.json()
      testimonials.value = MOCK_TESTIMONIALS
    } catch (e) {
      error.value = e
    } finally {
      loading.value = false
    }
  }

  return {
    testimonials: readonly(testimonials),
    loading: readonly(loading),
    error: readonly(error),
    fetchTestimonials,
  }
}
