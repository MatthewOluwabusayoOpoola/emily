import { ref, readonly } from "vue";

const MOCK_WORK = [
  {
    id: "w1",
    slug: "brand-studio-rebrand",
    title: "The Brand Studio",
    category: "Brand Strategy",
    tagline: "From invisible to industry leader in 6 months.",
    description:
      "A complete business transformation for a creative studio owner who had the talent but not the strategy to scale.",
    image:
      "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    result: "3× revenue in 6 months",
    tags: ["Strategy", "Positioning", "Revenue"],
    featured: true,
  },
  {
    id: "w2",
    slug: "digital-agency-scale",
    title: "Meridian Digital",
    category: "Business Coaching",
    tagline: "Built the team. Raised the rates. Reclaimed her time.",
    description:
      "An agency owner drowning in client work who needed systems, team structure, and the confidence to lead.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    result: "$40k month achieved",
    tags: ["Operations", "Team Building", "Pricing"],
    featured: true,
  },
  {
    id: "w3",
    slug: "wellness-brand-launch",
    title: "Sōl Wellness",
    category: "Launch Strategy",
    tagline: "From idea to $80k launch in 90 days.",
    description:
      "A first-time entrepreneur who wanted to launch a wellness brand but had no roadmap and no audience.",
    image:
      "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    result: "$80k in 90 days",
    tags: ["Launch", "Marketing", "Audience Building"],
    featured: false,
  },
];

export function useWork() {
  const work = ref([]);
  const currentProject = ref(null);
  const loading = ref(false);
  const error = ref(null);

  async function fetchWork() {
    loading.value = true;
    error.value = null;
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch('/api/work')
      // work.value = await res.json()
      work.value = MOCK_WORK;
    } catch (e) {
      error.value = e;
    } finally {
      loading.value = false;
    }
  }

  async function fetchWorkBySlug(slug) {
    loading.value = true;
    error.value = null;
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch(`/api/work/${slug}`)
      // currentProject.value = await res.json()
      currentProject.value = MOCK_WORK.find((w) => w.slug === slug) || null;
    } catch (e) {
      error.value = e;
    } finally {
      loading.value = false;
    }
  }

  return {
    work: readonly(work),
    currentProject: readonly(currentProject),
    loading: readonly(loading),
    error: readonly(error),
    fetchWork,
    fetchWorkBySlug,
  };
}
