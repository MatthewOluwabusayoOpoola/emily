# Backend Wiring Guide

When a backend is built, the following is **all that changes**. No component templates need to be touched.

---

## Quick Reference

| What | Where | Change |
|---|---|---|
| API base URL | `/src/config/site.js` → `api.baseUrl` | Set the value, import in composables |
| Services data | `/src/composables/useServices.js` | Uncomment `fetch()` call, delete `MOCK_SERVICES` |
| Blog posts | `/src/composables/usePosts.js` | Uncomment `fetch()` call, delete `MOCK_POSTS` |
| Podcast episodes | `/src/composables/useEpisodes.js` | Uncomment `fetch()` call, delete `MOCK_EPISODES` |
| Testimonials | `/src/composables/useTestimonials.js` | Uncomment `fetch()` call, delete `MOCK_TESTIMONIALS` |
| Resources | `/src/composables/useResources.js` | Uncomment `fetch()` call, delete `MOCK_RESOURCES` |
| Work/portfolio | `/src/composables/useWork.js` | Uncomment `fetch()` call, delete `MOCK_WORK` |
| Contact form | `/src/views/ContactView.vue` | Pass real endpoint to `useForm('/api/contact')` |
| Email opt-in forms | All `SectionEmailCapture` usages | Pass `endpoint` prop with real URL |
| Freebie opt-in | `/src/views/FreebieView.vue` | Pass real endpoint to `useForm('/api/freebie-optin')` |
| Coming Soon notify | `/src/views/ComingSoonView.vue` | Replace `setTimeout` mock with `fetch('/api/notify')` |
| Auth tokens (future) | `/src/stores/auth.js` (create when needed) | Pinia store, token in httpOnly cookie via backend |
| Image URLs | `BaseImage.vue` | Already accepts `src` prop — pass API-returned URLs |
| SEO/meta per page | Each view's `route.meta` in `/src/router/index.js` | Pull from API in a `useSEO(slug)` composable |

---

## Composable Swap Pattern

Every composable follows the same pattern. Here is the exact change needed:

```js
// BEFORE (mock)
async function fetchServices() {
  loading.value = true
  try {
    services.value = MOCK_SERVICES          // ← delete this line
  } catch(e) { error.value = e }
  finally { loading.value = false }
}

// AFTER (real)
async function fetchServices() {
  loading.value = true
  try {
    const res = await fetch(`${site.api.baseUrl}/services`)  // ← uncomment
    if (!res.ok) throw new Error('Failed to fetch services')
    services.value = await res.json()                         // ← uncomment
  } catch(e) { error.value = e }
  finally { loading.value = false }
}
```

---

## Expected API Response Shapes

Each composable's MOCK constant defines the exact shape the API must return.

### GET /api/services
Returns `Service[]`. Each service:
```json
{
  "id": "coaching",
  "index": "01",
  "type": "one-on-one",
  "title": "Coaching",
  "slug": "coaching",
  "tagline": "...",
  "description": "...",
  "price": "From $3,500",
  "paymentOptions": ["Pay in full"],
  "image": "https://cdn.example.com/services/coaching.jpg",
  "features": [{ "title": "...", "description": "..." }],
  "process": [{ "step": "01", "title": "...", "description": "..." }],
  "stats": [{ "value": 180, "suffix": "+", "label": "Women Coached" }],
  "testimonials": ["testimonial-id-1"],
  "modules": []
}
```

### GET /api/posts and GET /api/posts/:slug
Returns `Post[]` or single `Post`:
```json
{
  "id": "p1",
  "slug": "how-i-hit-100k-year",
  "title": "...",
  "category": "Business",
  "excerpt": "...",
  "date": "2024-11-15",
  "readTime": "8 min read",
  "image": "https://cdn.example.com/blog/post.jpg",
  "featured": true,
  "body": [
    { "type": "paragraph", "content": "..." },
    { "type": "heading", "level": 2, "content": "..." },
    { "type": "pullquote", "content": "..." },
    { "type": "image", "src": "...", "alt": "..." }
  ]
}
```

### GET /api/episodes
Returns `Episode[]`:
```json
{
  "id": "e1",
  "number": "001",
  "title": "...",
  "description": "...",
  "duration": "42 min",
  "date": "2024-11-20",
  "guest": null,
  "category": "Strategy",
  "image": "https://cdn.example.com/podcast/ep1.jpg",
  "link": "https://open.spotify.com/episode/...",
  "featured": true
}
```

### GET /api/testimonials
Returns `Testimonial[]`:
```json
{
  "id": "t1",
  "quote": "...",
  "name": "Sarah K.",
  "title": "Founder, The Brand Studio",
  "avatar": "https://cdn.example.com/avatars/sarah.jpg"
}
```

### GET /api/resources and GET /api/resources/:slug
Returns `Resource[]` or single `Resource`:
```json
{
  "id": "r1",
  "title": "The Offer Suite Blueprint",
  "slug": "offer-suite-blueprint",
  "category": "Templates",
  "description": "...",
  "price": null,
  "free": true,
  "image": "https://cdn.example.com/resources/blueprint.jpg",
  "includes": ["Item 1", "Item 2"],
  "downloadLink": "https://cdn.example.com/downloads/blueprint.pdf",
  "featured": true
}
```

### GET /api/work and GET /api/work/:slug
Returns `WorkProject[]` or single `WorkProject`:
```json
{
  "id": "w1",
  "slug": "brand-studio-rebrand",
  "title": "The Brand Studio",
  "category": "Brand Strategy",
  "tagline": "...",
  "description": "...",
  "image": "https://cdn.example.com/work/brand-studio.jpg",
  "result": "3× revenue in 6 months",
  "tags": ["Strategy", "Positioning"],
  "featured": true
}
```

---

## Form Endpoints

| Form | Current | Production |
|---|---|---|
| Contact/Application | `null` (logs to console) | `POST /api/contact` |
| Email opt-in (resources, blog) | `null` | `POST /api/subscribe` |
| Freebie download | `null` | `POST /api/freebie-optin` |
| Coming soon notify | `setTimeout` mock | `POST /api/notify` |

### Expected request body for POST /api/contact
```json
{
  "name": "Sarah",
  "email": "sarah@example.com",
  "service": "1:1 Coaching",
  "timeline": "ASAP",
  "investment": "$5–10k",
  "message": "...",
  "referral": "Instagram"
}
```

### Expected response (all forms)
```json
{ "success": true }
```
On error, return a non-2xx status with:
```json
{ "error": "Human-readable message" }
```

---

## Image CDN

Replace all `null` image values with CDN URLs. `BaseImage.vue` already handles:
- `loading="lazy"` for below-fold images
- `loading="eager"` for above-fold (pass `:aboveFold="true"`)
- Fade-in on load

No changes to component templates required.

---

## SEO / Meta

Currently set statically in `/src/router/index.js` per route. To pull from API:

1. Create `/src/composables/useSEO.js`
2. Fetch meta by slug from `/api/seo/:slug`
3. Call `router.afterEach` or use `onMounted` in each view

---

## Auth (if needed in future)

1. Create `/src/stores/auth.js` (Pinia)
2. Store JWT in httpOnly cookie (backend sets it)
3. Add `Authorization: Bearer ${token}` header in composable `fetch()` calls
4. No component changes required

---

*Generated by the Emily site build system. Last updated: Sprint 5.*
