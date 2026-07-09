import { ref, readonly } from 'vue'

const MOCK_EPISODES = [
  {
    id: 'e1',
    number: '001',
    title: 'Why Most Business Plans Fail Women',
    description: 'The conventional business advice wasn\'t built for women — and it shows. This episode breaks down what actually works and why the traditional roadmap keeps ambitious women stuck.',
    duration: '42 min',
    date: '2024-11-20',
    guest: null,
    category: 'Strategy',
    image: null,
    link: 'https://spotify.com',
    featured: true,
  },
  {
    id: 'e2',
    number: '002',
    title: 'How Sarah Built a $200k Business in 18 Months',
    description: 'A conversation with Sarah Kim about the exact decisions, pivots, and mindset shifts that took her from burnout freelancer to thriving studio owner.',
    duration: '55 min',
    date: '2024-11-13',
    guest: 'Sarah Kim',
    category: 'Success Stories',
    image: null,
    link: 'https://spotify.com',
    featured: false,
  },
  {
    id: 'e3',
    number: '003',
    title: 'Pricing Without Apology',
    description: 'The real reason you\'re undercharging — and a framework to fix it without the guilt spiral.',
    duration: '38 min',
    date: '2024-11-06',
    guest: null,
    category: 'Money',
    image: null,
    link: 'https://spotify.com',
    featured: false,
  },
  {
    id: 'e4',
    number: '004',
    title: 'The Mindset Shift That Changes Everything',
    description: 'Why your business problems are almost never actually about strategy — and the one shift that unlocks everything else.',
    duration: '31 min',
    date: '2024-10-30',
    guest: null,
    category: 'Mindset',
    image: null,
    link: 'https://spotify.com',
    featured: false,
  },
  {
    id: 'e5',
    number: '005',
    title: 'Building a Business That Doesn\'t Burn You Out',
    description: 'Sustainable growth isn\'t a compromise — it\'s the strategy. A deep dive into designing a business model around your actual life.',
    duration: '46 min',
    date: '2024-10-23',
    guest: null,
    category: 'Strategy',
    image: null,
    link: 'https://spotify.com',
    featured: false,
  },
]

export function useEpisodes() {
  const episodes = ref([])
  const featuredEpisode = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchEpisodes() {
    loading.value = true
    error.value = null
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch('/api/episodes')
      // const data = await res.json()
      episodes.value = MOCK_EPISODES
      featuredEpisode.value = MOCK_EPISODES.find((e) => e.featured) || MOCK_EPISODES[0]
    } catch (e) {
      error.value = e
    } finally {
      loading.value = false
    }
  }

  return {
    episodes: readonly(episodes),
    featuredEpisode: readonly(featuredEpisode),
    loading: readonly(loading),
    error: readonly(error),
    fetchEpisodes,
  }
}
