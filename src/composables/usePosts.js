import { ref, readonly } from 'vue'

const MOCK_POSTS = [
  {
    id: 'p1',
    slug: 'how-i-hit-100k-year',
    title: 'How I Hit Six Figures Without Burning Out',
    category: 'Business',
    excerpt: 'The exact decisions, shifts, and mindset changes that took me from $3k months to consistent $10k months — without the hustle spiral.',
    date: '2024-11-15',
    readTime: '8 min read',
    image: null,
    featured: true,
    body: [],
  },
  {
    id: 'p2',
    slug: 'pricing-your-worth',
    title: 'Pricing Your Worth When You\'re Still Figuring It Out',
    category: 'Strategy',
    excerpt: 'A framework for setting rates that respect your expertise, attract aligned clients, and actually sustain your business.',
    date: '2024-11-08',
    readTime: '6 min read',
    image: null,
    featured: false,
    body: [],
  },
  {
    id: 'p3',
    slug: 'client-boundaries-that-work',
    title: 'Client Boundaries That Actually Work',
    category: 'Mindset',
    excerpt: 'Setting boundaries isn\'t about saying no more. It\'s about designing a client experience you\'re proud of.',
    date: '2024-10-29',
    readTime: '5 min read',
    image: null,
    featured: false,
    body: [],
  },
  {
    id: 'p4',
    slug: 'building-your-offer-suite',
    title: 'Building an Offer Suite That Sells While You Sleep',
    category: 'Strategy',
    excerpt: 'How to structure 1:1, group, and digital offers so your business has multiple income streams that actually complement each other.',
    date: '2024-10-15',
    readTime: '10 min read',
    image: null,
    featured: false,
    body: [],
  },
]

export function usePosts() {
  const posts = ref([])
  const currentPost = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchPosts() {
    loading.value = true
    error.value = null
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch('/api/posts')
      // posts.value = await res.json()
      posts.value = MOCK_POSTS
    } catch (e) {
      error.value = e
    } finally {
      loading.value = false
    }
  }

  async function fetchPostBySlug(slug) {
    loading.value = true
    error.value = null
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch(`/api/posts/${slug}`)
      // currentPost.value = await res.json()
      currentPost.value = MOCK_POSTS.find((p) => p.slug === slug) || null
    } catch (e) {
      error.value = e
    } finally {
      loading.value = false
    }
  }

  return {
    posts: readonly(posts),
    currentPost: readonly(currentPost),
    loading: readonly(loading),
    error: readonly(error),
    fetchPosts,
    fetchPostBySlug,
  }
}
