<template>
  <router-link
    :to="`/blog/${post.slug}`"
    class="card-post"
    :class="`card-post--${size}`"
    :aria-label="`Read: ${post.title}`"
    @mouseenter="cursor.activate('Read')"
    @mouseleave="cursor.deactivate()"
  >
    <div class="card-post__media">
      <img v-if="post.image" :src="post.image" :alt="post.title" loading="lazy" class="card-post__img" />
      <div v-else class="card-post__placeholder" aria-hidden="true"></div>
      <span class="card-post__date">{{ post.date }}</span>
    </div>
    <div class="card-post__body">
      <div class="card-post__eyebrow-wrap">
        <BaseLimeSquare />
        <span class="card-post__category">{{ post.category }}</span>
      </div>
      <h3 class="card-post__title">{{ post.title }}</h3>
      <p v-if="showExcerpt" class="card-post__excerpt">{{ post.excerpt }}</p>
    </div>
  </router-link>
</template>

<script setup>
import BaseLimeSquare from '../base/BaseLimeSquare.vue'
import { useCursor } from '../../composables/useCursor.js'

const cursor = useCursor()

defineProps({
  post: {
    type: Object,
    required: true,
    // Shape: { slug, title, category, date, image, excerpt }
  },
  size: { type: String, default: 'medium' }, // 'large' | 'medium'
  showExcerpt: { type: Boolean, default: false },
})
</script>

<style scoped>
.card-post {
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-decoration: none;
  group: true;
}

.card-post__media {
  position: relative;
  overflow: hidden;
}

.card-post--large .card-post__media { height: 380px; }
.card-post--medium .card-post__media { height: 240px; }

.card-post__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.card-post:hover .card-post__img {
  transform: scale(1.03);
}

.card-post__placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-graphite);
  transition: transform 0.4s ease;
}
.card-post:hover .card-post__placeholder {
  transform: scale(1.03);
}

.card-post__date {
  position: absolute;
  top: 16px;
  left: 16px;
  font-family: var(--typography-font-mono);
  font-size: 11px;
  color: var(--colors-off-white);
  opacity: 0.7;
}

.card-post__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-post__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-post__category {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.card-post__title {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-regular);
  font-style: italic;
  font-size: 18px;
  line-height: 1.4;
  color: var(--colors-off-white);
  transition: color var(--motion-duration-fast) ease;
}
.card-post:hover .card-post__title {
  color: var(--colors-lime);
}

.card-post__excerpt {
  font-family: var(--typography-font-body);
  font-size: 14px;
  line-height: 1.6;
  color: var(--colors-pewter);
}
</style>
