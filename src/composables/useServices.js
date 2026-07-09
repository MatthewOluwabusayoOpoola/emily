import { ref, readonly } from "vue";

const MOCK_SERVICES = [
  {
    id: "coaching",
    index: "01",
    type: "one-on-one",
    title: "Coaching",
    slug: "coaching",
    tagline:
      "Personalized strategy and accountability for women ready to scale.",
    description:
      "Six months of focused 1:1 work. We build your strategy, fix what's broken, and move fast — with direct access to Emily throughout.",
    price: "From $3,500",
    paymentOptions: [
      "Pay in full",
      "3-month payment plan",
      "6-month payment plan",
    ],
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    features: [
      {
        title: "Bi-weekly 60-min sessions",
        description:
          "Deep strategy sessions every two weeks, recorded for your reference.",
      },
      {
        title: "Direct Voxer access",
        description:
          "Message Emily directly between sessions when decisions can't wait.",
      },
      {
        title: "Custom strategy roadmap",
        description:
          "A living document built around your specific goals and timelines.",
      },
      {
        title: "Revenue model review",
        description:
          "We audit your offers, pricing, and positioning from day one.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Application",
        description:
          "Apply and tell us where you are and where you want to go.",
      },
      {
        step: "02",
        title: "Discovery call",
        description: "A 30-minute conversation to confirm the fit is right.",
      },
      {
        step: "03",
        title: "Kickoff session",
        description: "We map your current state and build your 90-day roadmap.",
      },
      {
        step: "04",
        title: "Implementation",
        description:
          "Bi-weekly sessions, async support, real-time accountability.",
      },
    ],
    stats: [
      { value: 2.8, suffix: "x", label: "Avg. revenue growth" },
      { value: 94, suffix: "%", label: "Client retention rate" },
      { value: 180, suffix: "+", label: "Women coached" },
    ],
    testimonials: ["t1", "t2"],
  },
  {
    id: "emily-course",
    index: "02",
    type: "self-study course",
    title: "The Emily Course",
    slug: "emily-course",
    tagline: "The complete business course built for ambitious women.",
    description:
      "Eight modules covering every phase of building a profitable, sustainable business — from offer design to marketing to scaling.",
    price: "$997",
    paymentOptions: ["Pay in full ($997)", "3 payments of $365"],
    image:
      "https://plus.unsplash.com/premium_photo-1664372145617-e81a4374c3df?q=80&w=397&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    features: [
      {
        title: "8 core modules",
        description:
          "Comprehensive curriculum covering strategy, offers, marketing, and operations.",
      },
      {
        title: "Workbooks + templates",
        description:
          "Every module includes a downloadable workbook and implementation template.",
      },
      {
        title: "Private community",
        description:
          "Access to a members-only community of ambitious women building real businesses.",
      },
      {
        title: "Lifetime access",
        description:
          "All updates and additions included at no extra cost, forever.",
      },
    ],
    process: [],
    stats: [
      { value: 2000, suffix: "+", label: "Students enrolled" },
      { value: 4.9, suffix: "/5", label: "Course rating" },
      { value: 8, suffix: "", label: "Core modules" },
    ],
    testimonials: ["t3"],
    modules: [
      {
        number: "01",
        title: "Foundation & Clarity",
        lessons: [
          "Defining your vision",
          "Identifying your ideal client",
          "Building your business model",
        ],
      },
      {
        number: "02",
        title: "Offer Design",
        lessons: [
          "Creating irresistible offers",
          "Pricing for profit",
          "The offer suite framework",
        ],
      },
      {
        number: "03",
        title: "Brand & Positioning",
        lessons: [
          "Owning your niche",
          "Brand voice and identity",
          "Standing out in a crowded market",
        ],
      },
      {
        number: "04",
        title: "Marketing That Works",
        lessons: [
          "Content strategy basics",
          "Building an audience",
          "Email marketing fundamentals",
        ],
      },
      {
        number: "05",
        title: "Sales Without the Ick",
        lessons: [
          "The sales conversation framework",
          "Handling objections",
          "Converting discovery calls",
        ],
      },
      {
        number: "06",
        title: "Client Experience",
        lessons: [
          "Onboarding systems",
          "Delivery and communication",
          "Getting testimonials that convert",
        ],
      },
      {
        number: "07",
        title: "Revenue & Operations",
        lessons: [
          "Cash flow basics",
          "Setting revenue goals",
          "Building simple systems",
        ],
      },
      {
        number: "08",
        title: "Scale & Sustain",
        lessons: [
          "When to hire",
          "Protecting your energy",
          "Building for long-term growth",
        ],
      },
    ],
  },
  {
    id: "masterclass",
    index: "03",
    type: "group intensive",
    title: "Masterclass",
    slug: "masterclass",
    tagline:
      "A focused half-day intensive to unlock your next stage of growth.",
    description:
      "Quarterly group intensives limited to 12 women. Each masterclass is built around a single high-leverage topic.",
    price: "From $497",
    paymentOptions: ["Pay in full"],
    image:
      "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    features: [
      {
        title: "Half-day virtual format",
        description:
          "Four focused hours. No filler, no padding. Just the work.",
      },
      {
        title: "Limited to 12 seats",
        description:
          "Small group means real attention. Not a webinar. Not a workshop.",
      },
      {
        title: "Hot seat sessions",
        description:
          "Real-time feedback on your specific situation from Emily.",
      },
      {
        title: "Recording + workbook",
        description:
          "Full recording and a workbook to implement immediately after.",
      },
    ],
    process: [],
    stats: [
      { value: 12, suffix: "", label: "Max seats per cohort" },
      { value: 4, suffix: "", label: "Hours of deep work" },
      { value: 100, suffix: "%", label: "Sell-out rate" },
    ],
    testimonials: [],
  },
];

export function useServices() {
  const services = ref([]);
  const currentService = ref(null);
  const loading = ref(false);
  const error = ref(null);

  async function fetchServices() {
    loading.value = true;
    error.value = null;
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch('/api/services')
      // services.value = await res.json()
      services.value = MOCK_SERVICES;
    } catch (e) {
      error.value = e;
    } finally {
      loading.value = false;
    }
  }

  async function fetchServiceBySlug(slug) {
    loading.value = true;
    error.value = null;
    try {
      // BACKEND HOOK: replace mock with →
      // const res = await fetch(`/api/services/${slug}`)
      // currentService.value = await res.json()
      currentService.value = MOCK_SERVICES.find((s) => s.slug === slug) || null;
    } catch (e) {
      error.value = e;
    } finally {
      loading.value = false;
    }
  }

  return {
    services: readonly(services),
    currentService: readonly(currentService),
    loading: readonly(loading),
    error: readonly(error),
    fetchServices,
    fetchServiceBySlug,
  };
}
