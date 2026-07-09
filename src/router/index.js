import { createRouter, createWebHistory } from 'vue-router'
import { site } from '../config/site.js'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
    meta: {
      title: site.seo.defaultTitle,
      description: site.seo.defaultDescription,
      ogImage: site.seo.ogImage,
    },
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutView.vue'),
    meta: {
      title: 'About Emily | Business Coach For Ambitious Women',
      description: 'Meet Emily — business coach helping ambitious women build profit, purpose, and freedom on their own terms.',
    },
  },
  {
    path: '/services',
    name: 'Services',
    component: () => import('../views/ServicesView.vue'),
    meta: {
      title: 'Services | Emily',
      description: 'Coaching, courses, and masterclasses designed for ambitious women ready to scale their business.',
    },
  },
  {
    path: '/services/coaching',
    name: 'Coaching',
    component: () => import('../views/CoachingView.vue'),
    meta: {
      title: '1:1 Coaching | Emily',
      description: 'Personalized 1:1 business coaching for women building something real. Apply to work with Emily.',
    },
  },
  {
    path: '/services/masterclass',
    name: 'Masterclass',
    component: () => import('../views/MasterclassView.vue'),
    meta: {
      title: 'Masterclass | Emily',
      description: 'Intensive group masterclasses to accelerate your business growth. Limited to 12 seats per cohort.',
    },
  },
  {
    path: '/emily-course',
    name: 'EmilyCourse',
    component: () => import('../views/EmilyCourseView.vue'),
    meta: {
      title: 'The Emily Course | Emily',
      description: 'The complete business course for ambitious women. 8 modules covering strategy, offers, marketing, and scaling.',
    },
  },
  {
    path: '/podcast',
    name: 'Podcast',
    component: () => import('../views/PodcastView.vue'),
    meta: {
      title: 'Podcast | Emily',
      description: 'Listen to real conversations on business, mindset, and building a life you love.',
    },
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../views/BlogView.vue'),
    meta: {
      title: 'Blog — From Stuck to Scaling | Emily',
      description: 'Practical insights on business strategy, mindset, and growth for ambitious women.',
    },
  },
  {
    path: '/blog/:slug',
    name: 'BlogPost',
    component: () => import('../views/BlogPostView.vue'),
    meta: {
      title: 'Blog | Emily',
      description: site.seo.defaultDescription,
    },
  },
  {
    path: '/work',
    name: 'Work',
    component: () => import('../views/WorkView.vue'),
    meta: {
      title: 'Client Work | Emily',
      description: 'Real transformations from real women. Client results and case studies.',
    },
  },
  {
    path: '/work/:slug',
    name: 'WorkDetail',
    component: () => import('../views/WorkDetailView.vue'),
    meta: {
      title: 'Work | Emily',
      description: 'A client transformation story from Emily\'s coaching practice.',
    },
  },
  {
    path: '/resources',
    name: 'Resources',
    component: () => import('../views/ResourcesView.vue'),
    meta: {
      title: 'Free Resources | Emily',
      description: 'Free downloads, guides, templates, and tools to grow your business.',
    },
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/ContactView.vue'),
    meta: {
      title: 'Apply to Work Together | Emily',
      description: 'Apply to work with Emily. Tell us where you are and where you want to go.',
    },
  },
  {
    path: '/thank-you',
    name: 'ThankYou',
    component: () => import('../views/ThankYouView.vue'),
    meta: { title: "You're In | Emily", description: '' },
  },
  {
    path: '/coming-soon',
    name: 'ComingSoon',
    component: () => import('../views/ComingSoonView.vue'),
    meta: { title: 'Coming Soon | Emily', description: 'Something big is launching soon.' },
  },
  {
    path: '/links',
    name: 'InstagramLinks',
    component: () => import('../views/InstagramLinksView.vue'),
    meta: { title: 'Emily | Links', description: 'Links from Instagram — courses, podcast, and free resources.' },
  },
  {
    path: '/freebie',
    name: 'Freebie',
    component: () => import('../views/FreebieView.vue'),
    meta: {
      title: 'Free Download — The Offer Suite Blueprint | Emily',
      description: 'Download the free Offer Suite Blueprint — map your complete offer ecosystem in one session.',
    },
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: '404 — Page Not Found | Emily', description: '' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

// Meta tag management
function setMeta(name, content, attr = 'name') {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

router.afterEach((to) => {
  const title = to.meta?.title || site.seo.defaultTitle
  const description = to.meta?.description || site.seo.defaultDescription
  const ogImage = to.meta?.ogImage || site.seo.ogImage

  document.title = title

  setMeta('description', description)
  setMeta('og:title', title, 'property')
  setMeta('og:description', description, 'property')
  setMeta('og:image', ogImage, 'property')
  setMeta('og:type', 'website', 'property')
  setMeta('twitter:card', 'summary_large_image')
  setMeta('twitter:title', title)
  setMeta('twitter:description', description)
})

export default router
