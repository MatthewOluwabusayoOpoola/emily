<template>
  <div class="about-page">
    <!-- Hero -->
    <section class="about-hero">
      <div class="about-hero__inner">
        <div class="about-hero__eyebrow-wrap" v-reveal>
          <BaseLimeSquare />
          <span class="about-hero__eyebrow">The Story</span>
        </div>
        <h1 class="about-hero__h1" v-reveal="{ delay: 60 }">About Emily</h1>
        <p class="about-hero__sub" v-reveal="{ delay: 120 }">Business coach for ambitious women.</p>
      </div>
    </section>

    <SectionFounderStory
      :paragraphsBefore="storyBefore"
      pullQuote="I didn't find my path by following a map. I found it by being willing to walk into the unknown and trust that I could figure it out."
      :paragraphsAfter="storyAfter"
    />

    <SectionValuesGrid :values="values" />

    <SectionJourneyTimeline :steps="timelineSteps" />

    <SectionStatRow
      :stats="[
        { value: 180, suffix: '+', label: 'Women Coached' },
        { value: 94, suffix: '%', label: 'Client Retention' },
        { value: 3, suffix: 'x', label: 'Avg Revenue Growth' },
        { value: 5, suffix: '', label: 'Years Coaching' },
      ]"
    />

    <SectionClosingCTA
      headline="Ready to work together?"
      subheading="Applications open year-round. Spots are limited."
    />
  </div>
</template>

<script setup>
import BaseLimeSquare from '../components/base/BaseLimeSquare.vue'
import SectionFounderStory from '../components/sections/SectionFounderStory.vue'
import SectionValuesGrid from '../components/sections/SectionValuesGrid.vue'
import SectionJourneyTimeline from '../components/sections/SectionJourneyTimeline.vue'
import SectionStatRow from '../components/sections/SectionStatRow.vue'
import SectionClosingCTA from '../components/sections/SectionClosingCTA.vue'

const storyBefore = [
  "I started my first business at 26 with a laptop, a credit card, and a completely unrealistic idea of what building something from scratch actually looked like. I made every mistake you can imagine. I undercharged. I overdelivered. I burned out twice before I was 30.",
  "But somewhere in the middle of all of that, I found something that works. A way of building that doesn't require you to sacrifice your health, your relationships, or your sense of self. And I became obsessed with sharing it.",
]

const storyAfter = [
  "For the past five years, I've coached over 180 women through every phase of building — from the terrifying first offer to the messy middle to the moment things finally click. I've seen the patterns. I know what separates the women who scale from the ones who stay stuck.",
  "It's not talent. It's not luck. It's strategy, support, and the willingness to do the thing even when it's uncomfortable. That's what I'm here to help you with.",
]

const values = [
  {
    eyebrow: '01',
    title: 'Clarity Over Hustle',
    body: 'Most business problems are actually clarity problems in disguise. Before we talk tactics, we figure out exactly where you\'re going and why. Then everything else gets easier.',
  },
  {
    eyebrow: '02',
    title: 'Personalized, Always',
    body: 'Your business is not like anyone else\'s. Your goals are not like anyone else\'s. I don\'t believe in frameworks that ignore who you actually are and what you actually want.',
  },
  {
    eyebrow: '03',
    title: 'Results That Last',
    body: 'Quick wins feel good, but I\'m more interested in building something sustainable. We work on the foundations — mindset, offers, systems — so growth sticks.',
  },
]

const timelineSteps = [
  { number: '01', title: 'Foundation', description: 'We get clear on your vision, your values, and your non-negotiables before anything else.' },
  { number: '02', title: 'Strategy', description: 'We build the roadmap — offers, pricing, marketing, and operations — specific to your goals.' },
  { number: '03', title: 'Implementation', description: 'This is where most coaches disappear. I stay in it with you, adjusting as you go.' },
  { number: '04', title: 'Scale', description: 'Once the foundations are solid, we build the systems that let you grow without burning out.' },
]
</script>

<style scoped>
.about-hero {
  padding: 80px var(--spacing-margin-desktop) 80px;
  background: var(--colors-void);
  min-height: 40vh;
  display: flex;
  align-items: flex-end;
}

.about-hero__inner {
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.about-hero__eyebrow-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.about-hero__eyebrow {
  font-family: var(--typography-font-body);
  font-size: var(--typography-scale-eyebrow);
  font-weight: var(--typography-weight-medium);
  letter-spacing: var(--typography-tracking-eyebrow);
  text-transform: uppercase;
  color: var(--colors-pewter);
}

.about-hero__h1 {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-black);
  font-size: var(--typography-scale-h1);
  letter-spacing: var(--typography-tracking-display);
  color: var(--colors-off-white);
  line-height: var(--typography-line-height-display);
}

.about-hero__sub {
  font-family: var(--typography-font-body);
  font-weight: var(--typography-weight-light);
  font-style: italic;
  font-size: 20px;
  color: var(--colors-pewter);
  align-self: flex-end;
}

@media (max-width: 1024px) {
  .about-hero { padding: 60px var(--spacing-margin-tablet); }
}
@media (max-width: 640px) {
  .about-hero { padding: 48px var(--spacing-margin-mobile); }
  .about-hero__sub { align-self: flex-start; }
}
</style>
