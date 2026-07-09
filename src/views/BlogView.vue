<template>
  <div class="blog-page">
    <!-- Hero -->
    <section class="blog-hero">
      <div class="blog-hero__inner">
        <div class="blog-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="blog-hero__eyebrow">The Blog</span>
        </div>
        <div class="blog-hero__title-row" v-reveal="{ delay: 60 }">
          <h1 class="blog-hero__h1">From Stuck to Scaling</h1>
          <BaseButton variant="ghost" to="/blog">Read the Latest</BaseButton>
        </div>
      </div>
    </section>

    <!-- Filter -->
    <div class="blog-filter">
      <div class="blog-filter__inner">
        <button
          v-for="cat in categories"
          :key="cat"
          class="blog-filter__tab"
          :class="{ 'blog-filter__tab--active': activeCategory === cat }"
          @click="activeCategory = cat"
        >{{ cat }}</button>
      </div>
    </div>

    <!-- Featured post -->
    <section class="blog-featured" v-if="featuredPost">
      <div class="blog-featured__inner">
        <div
          class="blog-featured__image"
          v-reveal
          @mouseenter="cursor.activate('Read')"
          @mouseleave="cursor.deactivate()"
        >
          <router-link :to="`/blog/${featuredPost.slug}`" aria-label="Read: {{ featuredPost.title }}">
            <div class="blog-featured__image-placeholder" aria-hidden="true"></div>
          </router-link>
        </div>
        <div class="blog-featured__content" v-reveal="{ delay: 80 }">
          <div class="blog-featured__eyebrow-wrap">
            <BaseLimeSquare />
            <span class="blog-featured__category">{{ featuredPost.category }}</span>
          </div>
          <h2 class="blog-featured__title">
            <router-link :to="`/blog/${featuredPost.slug}`">{{ featuredPost.title }}</router-link>
          </h2>
          <p class="blog-featured__excerpt">{{ featuredPost.excerpt }}</p>
          <span class="blog-featured__date">{{ featuredPost.date }}</span>
          <router-link :to="`/blog/${featuredPost.slug}`" class="blog-featured__read-more">Read More →</router-link>
        </div>
      </div>
    </section>

    <!-- Post grid -->
    <section class="blog-grid-section">
      <div class="blog-grid-section__inner">
        <TransitionGroup name="post-list" tag="div" class="blog-grid">
          <div
            v-for="(post, i) in filteredPosts"
            :key="post.id"
            v-reveal="{ delay: i * 50 }"
          >
            <CardPost :post="post" size="medium" />
          </div>
        </TransitionGroup>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseButton from '../components/base/BaseButton.vue'
import CardPost from '../components/cards/CardPost.vue'
import { usePosts } from '../composables/usePosts.js'
import { useCursor } from '../composables/useCursor.js'

const { posts, fetchPosts } = usePosts()
const cursor = useCursor()
const activeCategory = ref('All')
const categories = ['All', 'Business', 'Strategy', 'Mindset']

const featuredPost = computed(() => posts.value.find((p) => p.featured))
const filteredPosts = computed(() => {
  const list = posts.value.filter((p) => !p.featured)
  if (activeCategory.value === 'All') return list
  return list.filter((p) => p.category === activeCategory.value)
})

onMounted(() => fetchPosts())
</script>

<style scoped>
.blog-hero {
  padding: 80px var(--spacing-margin-desktop);
  background: var(--colors-pale-ivory);
  min-height: 35vh;
  display: flex;
  align-items: flex-end;
}
.blog-hero__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; width: 100%; display: flex; flex-direction: column; gap: 20px; }
.blog-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.blog-hero__eyebrow { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-void); opacity: 0.5; }
.blog-hero__title-row { display: flex; align-items: baseline; justify-content: space-between; gap: 24px; }
.blog-hero__h1 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h1); letter-spacing: var(--typography-tracking-display); color: var(--colors-void); line-height: var(--typography-line-height-display); }

.blog-filter { padding: 24px var(--spacing-margin-desktop); background: var(--colors-pale-ivory); border-bottom: 1px solid rgba(0,0,0,0.08); }
.blog-filter__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; display: flex; gap: 0; }
.blog-filter__tab { font-family: var(--typography-font-body); font-size: 14px; font-weight: var(--typography-weight-medium); color: rgba(0,0,0,0.4); background: transparent; border: none; padding: 8px 20px; cursor: pointer; position: relative; transition: color 0.2s ease; }
.blog-filter__tab--active { color: var(--colors-void); }
.blog-filter__tab::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--colors-lime); transform: scaleX(0); transition: transform 0.2s ease; }
.blog-filter__tab--active::after { transform: scaleX(1); }

.blog-featured { padding: var(--spacing-section-y) var(--spacing-margin-desktop); background: var(--colors-void); }
.blog-featured__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; display: grid; grid-template-columns: 55% 45%; gap: 64px; align-items: center; }
.blog-featured__image { overflow: hidden; cursor: pointer; }
.blog-featured__image a { display: block; }
.blog-featured__image-placeholder { height: 420px; background: var(--colors-graphite); transition: transform 0.4s ease; }
.blog-featured__image:hover .blog-featured__image-placeholder { transform: scale(1.03); }
.blog-featured__content { display: flex; flex-direction: column; gap: 20px; }
.blog-featured__eyebrow-wrap { display: flex; align-items: center; gap: 8px; }
.blog-featured__category { font-family: var(--typography-font-body); font-size: var(--typography-scale-eyebrow); font-weight: var(--typography-weight-medium); letter-spacing: var(--typography-tracking-eyebrow); text-transform: uppercase; color: var(--colors-pewter); }
.blog-featured__title { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: clamp(24px, 3vw, 40px); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); line-height: 1.2; }
.blog-featured__title a { text-decoration: none; color: inherit; transition: color 0.2s ease; }
.blog-featured__title a:hover { color: var(--colors-lime); }
.blog-featured__excerpt { font-family: var(--typography-font-body); font-size: 16px; line-height: var(--typography-line-height-body); color: var(--colors-pewter); }
.blog-featured__date { font-family: var(--typography-font-mono); font-size: 12px; color: var(--colors-pewter); }
.blog-featured__read-more { font-family: var(--typography-font-body); font-size: 14px; font-weight: var(--typography-weight-medium); color: var(--colors-lime); text-decoration: none; position: relative; display: inline-block; }
.blog-featured__read-more::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: var(--colors-lime); transition: width 0.2s ease; }
.blog-featured__read-more:hover::after { width: 100%; }

.blog-grid-section { padding: var(--spacing-section-y) var(--spacing-margin-desktop); background: var(--colors-void); }
.blog-grid-section__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; }
.blog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }

.post-list-enter-active, .post-list-leave-active { transition: all 0.2s ease; }
.post-list-enter-from, .post-list-leave-to { opacity: 0; transform: scale(0.96); }

@media (max-width: 1024px) {
  .blog-hero, .blog-filter, .blog-featured, .blog-grid-section { padding-left: var(--spacing-margin-tablet); padding-right: var(--spacing-margin-tablet); }
  .blog-featured__inner { grid-template-columns: 1fr; gap: 40px; }
  .blog-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .blog-hero, .blog-filter, .blog-featured, .blog-grid-section { padding-left: var(--spacing-margin-mobile); padding-right: var(--spacing-margin-mobile); }
  .blog-hero__title-row { flex-direction: column; align-items: flex-start; }
  .blog-grid { grid-template-columns: 1fr; }
}
</style>
