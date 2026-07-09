<template>
  <div class="blog-post-page" v-if="post">
    <!-- Hero -->
    <section class="post-hero">
      <div class="post-hero__bg" aria-hidden="true">
        <div class="post-hero__placeholder"></div>
        <div class="post-hero__overlay"></div>
      </div>
      <div class="post-hero__meta-top">
        <span class="post-hero__category">{{ post.category }}</span>
        <span class="post-hero__date">{{ post.date }}</span>
      </div>
      <h1 class="post-hero__title">{{ post.title }}</h1>
    </section>

    <!-- Meta bar -->
    <div class="post-meta-bar">
      <div class="post-meta-bar__inner">
        <span class="post-meta-bar__item">Emily</span>
        <span class="post-meta-bar__sep" aria-hidden="true">·</span>
        <span class="post-meta-bar__item">{{ post.date }}</span>
        <span class="post-meta-bar__sep" aria-hidden="true">·</span>
        <span class="post-meta-bar__item">{{ post.readTime }}</span>
      </div>
    </div>

    <!-- Body -->
    <article class="post-body">
      <div class="post-body__inner">
        <p class="post-body__intro">{{ post.excerpt }}</p>

        <!-- Inline email capture mid-article -->
        <div class="post-body__capture">
          <SectionEmailCapture
            headline="Enjoying this? Get more."
            subheading="Join 5,000+ women getting weekly business strategy in their inbox."
            theme="graphite"
          />
        </div>

        <p class="post-body__p">Building a business that works for your life — not the other way around — starts with a fundamental shift in how you think about strategy. It's not about doing more. It's about doing the right things, in the right order, for the right reasons.</p>

        <blockquote class="post-body__pullquote">
          <p>Strategy without clarity is just busy work. And busy work is just a very expensive way to avoid the real work.</p>
        </blockquote>

        <p class="post-body__p">When I started working with clients who were stuck, I noticed a pattern. They weren't stuck because they lacked talent or drive. They were stuck because they were solving the wrong problems. They were optimizing their Instagram aesthetic when their offer wasn't converting. They were building an email list when they didn't have a product worth buying yet.</p>

        <h2 class="post-body__h2">The Clarity Framework</h2>
        <p class="post-body__p">Before you build anything, you need to answer three questions with absolute clarity. Not sort-of clarity. Not "I think so" clarity. Crystal-clear, write-it-on-a-sticky-note clarity.</p>
        <p class="post-body__p">What exactly are you selling? Who exactly is it for? And why would they choose you over every other option available to them? If you can't answer all three in one sentence each, you're not ready to market yet. You're not ready to scale. You're ready to get clear.</p>
      </div>
    </article>

    <!-- Related posts -->
    <section class="post-related" v-if="relatedPosts.length">
      <div class="post-related__inner">
        <h2 class="post-related__h2" v-reveal>Keep Reading</h2>
        <div class="post-related__grid">
          <div v-for="(rp, i) in relatedPosts" :key="rp.id" v-reveal="{ delay: i * 60 }">
            <CardPost :post="rp" size="medium" />
          </div>
        </div>
      </div>
    </section>
  </div>
  <div v-else class="loading-state">Loading…</div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import CardPost from '../components/cards/CardPost.vue'
import SectionEmailCapture from '../components/sections/SectionEmailCapture.vue'
import { usePosts } from '../composables/usePosts.js'

const route = useRoute()
const { currentPost: post, posts, fetchPostBySlug, fetchPosts } = usePosts()

const relatedPosts = computed(() =>
  posts.value.filter((p) => p.slug !== route.params.slug).slice(0, 3)
)

onMounted(async () => {
  await Promise.all([fetchPostBySlug(route.params.slug), fetchPosts()])
})
</script>

<style scoped>
.post-hero {
  position: relative;
  min-height: 50vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 60px var(--spacing-margin-desktop);
}
.post-hero__bg { position: absolute; inset: 0; overflow: hidden; }
.post-hero__placeholder { width: 100%; height: 100%; background: linear-gradient(135deg, var(--colors-graphite) 0%, var(--colors-deep-graphite) 100%); }
.post-hero__overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 100%); }
.post-hero__meta-top {
  position: absolute;
  top: 40px;
  right: var(--spacing-margin-desktop);
  display: flex;
  gap: 16px;
  z-index: 1;
}
.post-hero__category, .post-hero__date {
  font-family: var(--typography-font-body);
  font-size: 13px;
  color: var(--colors-pewter);
}
.post-hero__title {
  position: relative;
  z-index: 1;
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: clamp(32px, 5vw, 64px);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  max-width: 800px;
  line-height: 1.1;
}

.post-meta-bar {
  border-bottom: 1px solid rgba(240,237,232,0.12);
  padding: 20px var(--spacing-margin-desktop);
  background: var(--colors-void);
}
.post-meta-bar__inner {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  gap: 12px;
  align-items: center;
}
.post-meta-bar__item {
  font-family: var(--typography-font-body);
  font-size: 13px;
  color: var(--colors-pewter);
}
.post-meta-bar__sep { color: var(--colors-pewter); opacity: 0.4; }

.post-body {
  padding: 64px var(--spacing-margin-desktop);
  background: var(--colors-void);
}
.post-body__inner {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.post-body__intro {
  font-family: var(--typography-font-body);
  font-size: 20px;
  line-height: 1.7;
  color: var(--colors-off-white);
  font-style: italic;
}
.post-body__p {
  font-family: var(--typography-font-body);
  font-size: 18px;
  line-height: 1.75;
  color: var(--colors-off-white);
}
.post-body__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-semibold);
  font-size: clamp(22px, 3vw, 30px);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}
.post-body__pullquote {
  border-left: 3px solid var(--colors-lime);
  padding: 8px 0 8px 32px;
  margin: 16px 0;
}
.post-body__pullquote p {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-regular);
  font-style: italic;
  font-size: 28px;
  line-height: 1.4;
  color: var(--colors-off-white);
  letter-spacing: var(--typography-tracking-display);
}
.post-body__capture {
  margin: 16px -96px;
}

.post-related {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
  border-top: 1px solid rgba(240,237,232,0.08);
}
.post-related__inner { max-width: var(--spacing-content-max-width); margin: 0 auto; display: flex; flex-direction: column; gap: 48px; }
.post-related__h2 { font-family: var(--typography-font-display); font-weight: var(--typography-weight-black); font-size: var(--typography-scale-h2); letter-spacing: var(--typography-tracking-display); color: var(--colors-off-white); }
.post-related__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }

.loading-state { min-height: 60vh; display: flex; align-items: center; justify-content: center; font-family: var(--typography-font-body); color: var(--colors-pewter); }

@media (max-width: 1024px) {
  .post-hero, .post-meta-bar, .post-body, .post-related { padding-left: var(--spacing-margin-tablet); padding-right: var(--spacing-margin-tablet); }
  .post-body__capture { margin-left: -48px; margin-right: -48px; }
  .post-related__grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .post-hero, .post-meta-bar, .post-body, .post-related { padding-left: var(--spacing-margin-mobile); padding-right: var(--spacing-margin-mobile); }
  .post-body__capture { margin-left: -20px; margin-right: -20px; }
  .post-related__grid { grid-template-columns: 1fr; }
}
</style>
