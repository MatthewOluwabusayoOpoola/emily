import { ref, readonly } from 'vue'

const MOCK_RESOURCES = [
  {
    id: 'r1',
    title: 'The Offer Suite Blueprint',
    slug: 'offer-suite-blueprint',
    category: 'Templates',
    description: 'Map out your complete offer ecosystem — from entry-level to premium — with this structured planning template.',
    price: null,
    free: true,
    image: null,
    includes: ['4-offer tier framework', 'Pricing calculator', 'Client journey map', 'Launch checklist'],
    downloadLink: '/resources/offer-suite-blueprint',
    featured: true,
  },
  {
    id: 'r2',
    title: 'Content Strategy Workbook',
    slug: 'content-strategy-workbook',
    category: 'Freebies',
    description: 'A 30-day content planning workbook built around your specific offers and audience.',
    price: null,
    free: true,
    image: null,
    includes: ['30-day content calendar', 'Content pillars guide', 'Caption templates', 'Analytics tracker'],
    downloadLink: '/resources/content-strategy-workbook',
    featured: false,
  },
  {
    id: 'r3',
    title: 'Discovery Call Script',
    slug: 'discovery-call-script',
    category: 'Templates',
    description: 'The exact script Emily uses to convert discovery calls — with notes on delivery and handling objections.',
    price: '$27',
    free: false,
    image: null,
    includes: ['Full call script', 'Objection handling guide', 'Follow-up email templates'],
    downloadLink: '/resources/discovery-call-script',
    featured: false,
  },
  {
    id: 'r4',
    title: 'Revenue Goal Calculator',
    slug: 'revenue-goal-calculator',
    category: 'Tools',
    description: 'Plug in your income goal and work backwards to exactly how many clients and offers you need.',
    price: null,
    free: true,
    image: null,
    includes: ['Interactive Excel/Sheets template', 'Video walkthrough', 'Pricing guidance notes'],
    downloadLink: '/resources/revenue-goal-calculator',
    featured: false,
  },
  {
    id: 'r5',
    title: 'The CEO Morning Routine Guide',
    slug: 'ceo-morning-routine',
    category: 'Guides',
    description: 'How to protect your best hours, set clear intentions, and start every day like the CEO you are.',
    price: null,
    free: true,
    image: null,
    includes: ['Morning routine framework', 'Daily planning template', 'Habit tracker', 'Mindset prompts'],
    downloadLink: '/resources/ceo-morning-routine',
    featured: false,
  },
]

export function useResources() {
  const resources = ref([])
  const featuredResource = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchResources() {
    loading.value = true
    error.value = null
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch('/api/resources')
      // const data = await res.json()
      resources.value = MOCK_RESOURCES
      featuredResource.value = MOCK_RESOURCES.find((r) => r.featured) || MOCK_RESOURCES[0]
    } catch (e) {
      error.value = e
    } finally {
      loading.value = false
    }
  }

  return {
    resources: readonly(resources),
    featuredResource: readonly(featuredResource),
    loading: readonly(loading),
    error: readonly(error),
    fetchResources,
  }
}
