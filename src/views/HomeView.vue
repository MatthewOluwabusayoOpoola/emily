<template>
  <main class="home" id="main-content">
    <SectionHero :heroData="heroData" />
    <SectionScrollTriggerLine />
    <SectionBreakthrough
      headline="You didn't come this far to stay comfortable and play small."
      pivotWord="and"
    />
    <SectionMarqueeInterrupt text="Purpose. Profit. Freedom." />
    <SectionMeet
      :name="site.name"
      eyebrow="Your Coach"
      :paragraphs="meetParagraphs"
    />
    <SectionSignatureServices :services="previewServices" />
    <SectionPurposeStatement
      headline="Purpose Profit and Freedom — on your terms."
      pivotWord="and"
    />
    <SectionPathToGrowth />
    <SectionLevelUp :body="levelUpBody" />
    <SectionPodcastTeaser :podcastName="`The ${site.name} Podcast`" />
    <SectionBlogPreview :posts="recentPosts" />
    <SectionTestimonials :testimonials="clientTestimonials" />
    <SectionClosingCTA
      headline="Ready to build something real?"
      pivotWord="something"
      subheading="Let's create the business — and life — you've been working toward."
    />
  </main>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { site } from "../config/site.js";
import { usePosts } from "../composables/usePosts.js";
import { useTestimonials } from "../composables/useTestimonials.js";

import SectionHero from "../components/sections/SectionHero.vue";
import SectionScrollTriggerLine from "../components/sections/SectionScrollTriggerLine.vue";
import SectionBreakthrough from "../components/sections/SectionBreakthrough.vue";
import SectionMeet from "../components/sections/SectionMeet.vue";
import SectionSignatureServices from "../components/sections/SectionSignatureServices.vue";
import SectionPurposeStatement from "../components/sections/SectionPurposeStatement.vue";
import SectionPathToGrowth from "../components/sections/SectionPathToGrowth.vue";
import SectionLevelUp from "../components/sections/SectionLevelUp.vue";
import SectionPodcastTeaser from "../components/sections/SectionPodcastTeaser.vue";
import SectionBlogPreview from "../components/sections/SectionBlogPreview.vue";
import SectionTestimonials from "../components/sections/SectionTestimonials.vue";
import SectionClosingCTA from "../components/sections/SectionClosingCTA.vue";
import SectionMarqueeInterrupt from "../components/sections/SectionMarqueeInterrupt.vue";

const heroData = {
  eyebrow: "Business Coach For Ambitious Women",
  headline: "Build the business you actually want.",
  subheading: "Strategy, clarity, and the courage to do it your way.",
  image:
    "https://plus.unsplash.com/premium_photo-1726862702421-deae8b4d75f4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  imageAlt: "Emily — Business Coach",
};

const meetParagraphs = [
  "I'm Emily — a business coach for ambitious women who are done playing small and ready to build something that actually reflects who they are. I work with entrepreneurs, creatives, and service providers who have the talent, the drive, and the vision — but need the strategy and support to make it real.",
  "My approach is direct, personalized, and built around your specific goals. No cookie-cutter frameworks. No one-size-fits-all playbooks. Just clear thinking, honest conversation, and a plan that works for your life.",
];

const previewServices = [
  {
    id: "s1",
    index: "01",
    type: "one-on-one",
    title: "Coaching",
    slug: "coaching",
    tagline:
      "Personalized strategy and accountability for women ready to scale.",
    image: null,
  },
  {
    id: "s2",
    index: "02",
    type: "group program",
    title: "The Emily Course",
    slug: "../emily-course",
    tagline: "The complete business course built for ambitious women.",
    image: null,
  },
  {
    id: "s3",
    index: "03",
    type: "intensive",
    title: "Masterclass",
    slug: "masterclass",
    tagline: "Focused intensives to unlock your next stage of growth.",
    image:
      "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const levelUpBody =
  "You've been waiting for the right moment. The right plan. The right permission. This is it. Let's build the business that's been living in your head and make it real.";

const { posts, fetchPosts } = usePosts();
const { testimonials: clientTestimonials, fetchTestimonials } =
  useTestimonials();
const recentPosts = ref([]);

onMounted(async () => {
  await Promise.all([fetchPosts(), fetchTestimonials()]);
  recentPosts.value = posts.value.slice(0, 3);
});
</script>

<style scoped>
.home {
  background: var(--colors-void);
}
</style>
