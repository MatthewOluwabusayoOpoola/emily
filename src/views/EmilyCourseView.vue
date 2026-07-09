<template>
  <div class="course-page" v-if="courseService">
    <!-- Split Hero -->
    <section class="course-hero">
      <div class="course-hero__content">
        <div class="course-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="course-hero__eyebrow">The Emily Course</span>
        </div>
        <h1 class="course-hero__h1" v-reveal="{ delay: 60 }">Build. Scale.<br>Thrive.</h1>
        <p class="course-hero__sub" v-reveal="{ delay: 100 }">The complete business course for ambitious women ready to stop winging it and start winning.</p>
        <div class="course-hero__pricing" v-reveal="{ delay: 140 }">
          <span class="course-hero__price">{{ courseService.price }}</span>
          <span class="course-hero__payment">or 3 payments of $365</span>
        </div>
        <BaseButton variant="primary" href="#enrol" v-reveal="{ delay: 180 }">Enrol Now</BaseButton>
      </div>
      <div class="course-hero__image">
        <div class="course-hero__image-placeholder" aria-hidden="true"></div>
      </div>
    </section>

    <!-- Who it's for -->
    <section class="course-who">
      <div class="course-who__inner">
        <h2 class="course-who__h2" v-reveal>Who This Is For</h2>
        <div class="course-who__cols">
          <div class="course-who__list">
            <div
              v-for="(item, i) in whoItems"
              :key="i"
              class="course-who__item"
              v-reveal="{ delay: i * 50 }"
            >
              <span class="course-who__num">{{ String(i + 1).padStart(2, '0') }}</span>
              <p class="course-who__desc">{{ item }}</p>
            </div>
          </div>
          <div class="course-who__image" v-reveal="{ delay: 80 }">
            <div class="course-who__image-placeholder" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </section>

    <SectionCurriculumAccordion :modules="courseService.modules" />
    <SectionFeatureBlocks :features="courseService.features" />
    <SectionStatRow :stats="courseService.stats" />
    <SectionTestimonials :testimonials="testimonials" />

    <!-- FAQs -->
    <section class="course-faq">
      <div class="course-faq__inner">
        <h2 class="course-faq__h2" v-reveal>Frequently Asked Questions</h2>
        <BaseAccordion :items="faqs" />
      </div>
    </section>

    <!-- Final CTA -->
    <section id="enrol" class="course-enrol">
      <div class="course-enrol__inner" v-reveal>
        <h2 class="course-enrol__h2">Ready to Start?</h2>
        <div class="course-enrol__pricing">
          <span class="course-enrol__price">{{ courseService.price }}</span>
          <span class="course-enrol__payment">or 3 payments of $365</span>
        </div>
        <BaseButton variant="primary">Enrol Now — {{ courseService.price }}</BaseButton>
      </div>
    </section>

    <!-- Mobile sticky bar -->
    <div class="course-sticky" :class="{ 'course-sticky--visible': showSticky }" aria-hidden="true">
      <BaseButton variant="primary" class="course-sticky__btn">Enrol Now — {{ courseService.price }}</BaseButton>
    </div>
  </div>

  <div v-else class="loading-state">Loading...</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import BaseButton from '../components/base/BaseButton.vue'
import BaseAccordion from '../components/base/BaseAccordion.vue'
import SectionCurriculumAccordion from '../components/sections/SectionCurriculumAccordion.vue'
import SectionFeatureBlocks from '../components/sections/SectionFeatureBlocks.vue'
import SectionStatRow from '../components/sections/SectionStatRow.vue'
import SectionTestimonials from '../components/sections/SectionTestimonials.vue'
import { useServices } from '../composables/useServices.js'
import { useTestimonials } from '../composables/useTestimonials.js'

const { currentService: courseService, fetchServiceBySlug } = useServices()
const { testimonials, fetchTestimonials } = useTestimonials()

const showSticky = ref(false)

const whoItems = [
  'You have a business idea (or an existing one) but no clear strategy for growth.',
  'You\'ve been winging it and it\'s working — but you know you\'re leaving money on the table.',
  'You\'re tired of generic advice that doesn\'t account for your actual life and goals.',
  'You want a framework you can own, not a program you just complete.',
]

const faqs = [
  { question: 'How long do I have access to the course?', answer: 'Lifetime access, including all future updates. You pay once and get everything, forever.' },
  { question: 'Is this for beginners or experienced business owners?', answer: 'Both. The course is designed to meet you where you are. Beginners get a clear foundation. Established owners get fresh frameworks to refine what\'s already working.' },
  { question: 'What if I need more than the course?', answer: 'The course is designed to be self-sufficient, but if you want 1:1 support alongside it, that\'s what our coaching program is for. You can apply at any time.' },
  { question: 'Is there a refund policy?', answer: 'Yes — if you complete the first two modules and don\'t feel it\'s right for you, reach out within 14 days for a full refund. No questions asked.' },
]

function handleScroll() {
  showSticky.value = window.scrollY > window.innerHeight
}

onMounted(async () => {
  await Promise.all([fetchServiceBySlug('emily-course'), fetchTestimonials()])
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.course-hero {
  display: grid;
  grid-template-columns: 55% 45%;
  min-height: 90vh;
}

.course-hero__content {
  background: var(--colors-void);
  padding: 80px var(--spacing-margin-desktop);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
}

.course-hero__eyebrow-wrap { display: flex; align-items: center; gap: 10px; }
.course-hero__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.course-hero__h1 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h1);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  line-height: var(--typography-line-height-display);
}

.course-hero__sub {
  font-family: var(--typography-font-body);
  font-style: italic;
  font-weight: var(--typography-weight-light);
  font-size: 18px;
  color: var(--colors-pewter);
  line-height: var(--typography-line-height-body);
}

.course-hero__pricing { display: flex; flex-direction: column; gap: 4px; }
.course-hero__price {
  font-family: var(--typography-font-mono);
  font-size: 28px;
  font-weight: var(--typography-weight-bold);
  color: var(--colors-lime);
}
.course-hero__payment {
  font-family: var(--typography-font-body);
  font-size: 14px;
  color: var(--colors-pewter);
}

.course-hero__image {
  overflow: hidden;
}
.course-hero__image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--colors-graphite) 0%, #252525 100%);
}

.course-who {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-graphite);
}
.course-who__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 56px;
}
.course-who__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  text-align: center;
}
.course-who__cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}
.course-who__list { display: flex; flex-direction: column; gap: 32px; }
.course-who__item { display: flex; gap: 20px; align-items: flex-start; }
.course-who__num {
  font-family: var(--typography-font-mono);
  font-size: 14px;
  color: var(--colors-lime);
  flex-shrink: 0;
  padding-top: 2px;
}
.course-who__desc {
  font-family: var(--typography-font-body);
  font-size: 16px;
  color: var(--colors-off-white);
  line-height: var(--typography-line-height-body);
}
.course-who__image { height: 400px; }
.course-who__image-placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-deep-graphite);
}

.course-faq {
  padding: var(--spacing-section-y) var(--spacing-margin-desktop);
  background: var(--colors-void);
}
.course-faq__inner {
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
}
.course-faq__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  text-align: center;
}

.course-enrol {
  padding: 80px var(--spacing-margin-desktop);
  background: var(--colors-graphite);
  text-align: center;
}
.course-enrol__inner {
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}
.course-enrol__h2 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h2);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
}
.course-enrol__pricing { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.course-enrol__price {
  font-family: var(--typography-font-mono);
  font-size: 32px;
  color: var(--colors-lime);
}
.course-enrol__payment { font-family: var(--typography-font-body); font-size: 14px; color: var(--colors-pewter); }

.course-sticky {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--colors-void);
  padding: 16px var(--spacing-margin-mobile);
  z-index: 900;
  transform: translateY(100%);
  transition: transform 0.3s ease;
  display: none;
}
.course-sticky--visible { transform: translateY(0); }
.course-sticky__btn { width: 100%; justify-content: center; }

.loading-state {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--typography-font-body);
  color: var(--colors-pewter);
}

@media (max-width: 1024px) {
  .course-hero { grid-template-columns: 1fr; }
  .course-hero__content { padding: 60px var(--spacing-margin-tablet); }
  .course-hero__image { height: 320px; }
  .course-who { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
  .course-who__cols { grid-template-columns: 1fr; gap: 40px; }
  .course-who__image { display: none; }
  .course-faq { padding: var(--spacing-section-y) var(--spacing-margin-tablet); }
  .course-enrol { padding: 64px var(--spacing-margin-tablet); }
}

@media (max-width: 640px) {
  .course-hero__content { padding: 48px var(--spacing-margin-mobile); }
  .course-who { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
  .course-faq { padding: var(--spacing-section-y-mobile) var(--spacing-margin-mobile); }
  .course-enrol { padding: 48px var(--spacing-margin-mobile); }
  .course-sticky { display: block; }
}
</style>
