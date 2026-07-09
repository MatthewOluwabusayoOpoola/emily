<template>
  <section class="blog-preview" aria-label="Latest blog posts">
    <div class="blog-preview__inner">
      <div class="blog-preview__header" v-reveal>
        <h2 class="blog-preview__h2">From Stuck to Scaling</h2>
        <BaseButton variant="ghost" to="/blog">Read the Latest</BaseButton>
      </div>

      <div class="blog-preview__grid">
        <div class="blog-preview__col-left" v-reveal="{ delay: 50 }">
          <CardPost v-if="posts[0]" :post="posts[0]" size="large" :showExcerpt="true" />
        </div>
        <div class="blog-preview__col-right">
          <div v-reveal="{ delay: 100 }">
            <CardPost v-if="posts[1]" :post="posts[1]" size="medium" />
          </div>
          <div v-reveal="{ delay: 150 }">
            <CardPost v-if="posts[2]" :post="posts[2]" size="medium" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import CardPost from '../cards/CardPost.vue'
import BaseButton from '../base/BaseButton.vue'

defineProps({
  posts: { type: Array, required: true },
})
</script>

<style scoped>
.blog-preview {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-pale-ivory);
}

.blog-preview__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
}

.blog-preview__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 56px;
  gap: 24px;
}

.blog-preview__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-void);
}

.blog-preview__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.blog-preview__col-right {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Override card styles for pale ivory background */
:deep(.card-post__placeholder) {
  background: #ddd9d3;
}
:deep(.card-post__title) {
  color: var(--colors-void);
}
:deep(.card-post:hover .card-post__title) {
  color: #555;
}

@media (max-width: 1024px) {
  .blog-preview {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
  }
  .blog-preview__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .blog-preview {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
  .blog-preview__header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
}
</style>
