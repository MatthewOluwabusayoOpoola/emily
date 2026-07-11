<template>
  <main class="home" id="main-content">
    <SectionHero :heroData="heroData" />
    <SectionScrollTriggerLine />
    <SectionBreakthrough
      headline="You didn't come this far to stay comfortable and play small."
      pivotWord="and"
      image="https://plus.unsplash.com/premium_photo-1661284828052-ea25d6ea94cd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      imageAlt="Emily — Business Coach"
    />
    <SectionMarqueeInterrupt text="Purpose. Profit. Freedom." />
    <SectionMeet
      :name="site.name"
      eyebrow="Your Coach"
      portraitImage="https://media.licdn.com/dms/image/v2/D4D03AQHZao-P2hK9mQ/profile-displayphoto-scale_200_200/B4DZzDwfVLHcAY-/0/1772810796355?e=2147483647&v=beta&t=9b8e9K_fsMXx-3UrkemYQhRyJ7n1_c-RdY8hyBAwrXQ"
      lifestyleImage="https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      :paragraphs="meetParagraphs"
    />
    <SectionSignatureServices :services="previewServices" />
    <SectionPurposeStatement
      headline="Purpose Profit and Freedom — on your terms."
      pivotWord="and"
      bgLeft="https://images.unsplash.com/photo-1707902665498-a202981fb5ac?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      bgRight="https://images.unsplash.com/photo-1740818576458-df54a6996686?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    />
    <SectionPathToGrowth />
    <SectionLevelUp
      :body="levelUpBody"
      featureImage="https://images.unsplash.com/photo-1658669742598-2f70354c3326?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      featureImageAlt="level up"
      imageA="https://images.unsplash.com/photo-1597583611700-27594eea1465?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      imageB="https://images.unsplash.com/photo-1664728027232-8d8c5034c7dd?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    />
    <SectionPodcastTeaser
      :podcastName="`The ${site.name} Podcast`"
      portraitImage="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    />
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
import { useServices } from "../composables/useServices.js";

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

const levelUpBody =
  "You've been waiting for the right moment. The right plan. The right permission. This is it. Let's build the business that's been living in your head and make it real.";

const { posts, fetchPosts } = usePosts();
const { testimonials: clientTestimonials, fetchTestimonials } =
  useTestimonials();
const { services: previewServices, fetchServices } = useServices();
const recentPosts = ref([]);

onMounted(async () => {
  await Promise.all([fetchPosts(), fetchTestimonials(), fetchServices()]);
  recentPosts.value = posts.value.slice(0, 3);
});
</script>

<style scoped>
.home {
  background: var(--colors-void);
}
</style>
