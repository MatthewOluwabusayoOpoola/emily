<template>
  <section
    class="breakthrough"
    id="breakthrough"
    aria-label="Breakthrough statement"
  >
    <div class="breakthrough__inner">
      <div class="breakthrough__text-col">
        <h2 class="breakthrough__headline" ref="headlineRef">
          <span
            v-for="(word, i) in words"
            :key="i"
            :class="[
              'breakthrough__word',
              { 'breakthrough__word--italic': word.italic },
            ]"
            >{{ word.text }} {{ " " }}
          </span>
        </h2>
      </div>
      <div class="breakthrough__image-col" v-reveal="{ delay: 200 }">
        <div class="breakthrough__image-wrap">
          <img
            v-if="image"
            :src="image"
            :alt="imageAlt"
            class="breakthrough__image"
            loading="lazy"
          />
          <div
            v-else
            class="breakthrough__image-placeholder"
            aria-hidden="true"
          ></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";

const props = defineProps({
  headline: { type: String, required: true },
  pivotWord: { type: String, default: null },
  image: { type: String, default: null },
  imageAlt: { type: String, default: "" },
});

const headlineRef = ref(null);
let observer = null;

const words = computed(() => {
  return props.headline.split(" ").map((text) => ({
    text,
    italic:
      props.pivotWord && text.toLowerCase() === props.pivotWord.toLowerCase(),
  }));
});

onMounted(() => {
  if (!headlineRef.value) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const spans = headlineRef.value.querySelectorAll(".breakthrough__word");
  if (!reduced) {
    gsap.set(spans, { opacity: 0, y: 16 });
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        if (!reduced) {
          gsap.to(spans, {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.04,
            ease: "power2.out",
          });
        } else {
          gsap.to(spans, { opacity: 1, duration: 0.45 });
        }
        observer.disconnect();
      }
    },
    { threshold: 0.2 },
  );
  observer.observe(headlineRef.value);
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<style scoped>
.breakthrough {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
  overflow: hidden;
}

.breakthrough__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 80px;
  align-items: center;
}

.breakthrough__headline {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  line-height: 1.1;
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}

.breakthrough__word {
  display: inline;
}

.breakthrough__word--italic {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
  font-style: italic;
  font-size: 0.85em;
}

.breakthrough__image-col {
  position: relative;
}

.breakthrough__image-wrap {
  width: 220px;
  height: 280px;
  overflow: hidden;
}

.breakthrough__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.breakthrough__image-placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-graphite);
}

@media (max-width: 1024px) {
  .breakthrough {
    padding: var(--spacing-section-y) var(--spacing-margin-tablet);
  }
  .breakthrough__inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .breakthrough__image-col {
    display: none;
  }
}

@media (max-width: 640px) {
  .breakthrough {
    padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile);
  }
}
</style>
