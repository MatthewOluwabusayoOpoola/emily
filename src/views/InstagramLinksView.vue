<template>
  <div class="links-page">
    <div class="links-inner">
      <header class="links-header">
        <router-link to="/" class="links-wordmark" aria-label="Emily — Go to homepage">EMILY</router-link>
        <div class="links-avatar" aria-hidden="true"><span>E</span></div>
        <p class="links-name">Emily</p>
        <p class="links-tagline">Business Coach For Ambitious Women</p>
        <div class="links-divider" aria-hidden="true"></div>
      </header>

      <nav class="links-stack" aria-label="Links">
        <a
          v-for="(link, i) in links"
          :key="i"
          :href="link.href"
          class="link-pill"
          :class="`link-pill--${link.type}`"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener' : undefined"
          v-reveal="{ delay: i * 50 }"
        >
          <span class="link-pill__title">{{ link.title }}</span>
          <span class="link-pill__desc">{{ link.description }}</span>
        </a>
      </nav>

      <div class="links-socials" v-reveal="{ delay: 200 }">
        <a href="#" class="links-social" aria-label="Instagram">
          <span>IG</span>
        </a>
        <a href="#" class="links-social" aria-label="Spotify">
          <span>SP</span>
        </a>
        <a href="#" class="links-social" aria-label="TikTok">
          <span>TT</span>
        </a>
        <a href="#" class="links-social" aria-label="Pinterest">
          <span>PT</span>
        </a>
        <a href="#" class="links-social" aria-label="YouTube">
          <span>YT</span>
        </a>
      </div>

      <footer class="links-footer">
        <span>© {{ year }} Emily</span>
        <a href="/about" class="links-footer__privacy">About</a>
      </footer>
    </div>
  </div>
</template>

<script setup>
const year = new Date().getFullYear()

const links = [
  { title: 'The Emily Course', description: 'The complete business course for ambitious women', href: '/emily-course', type: 'primary', external: false },
  { title: 'Apply for 1:1 Coaching', description: 'Limited spots — applications open now', href: '/contact', type: 'primary', external: false },
  { title: 'Listen to the Podcast', description: 'New episodes every week', href: '/podcast', type: 'secondary', external: false },
  { title: 'Free Resources', description: 'Templates, guides, and tools', href: '/resources', type: 'secondary', external: false },
  { title: 'Read the Blog', description: 'From Stuck to Scaling', href: '/blog', type: 'secondary', external: false },
  { title: 'The Masterclass', description: 'Next cohort coming soon', href: '/services/masterclass', type: 'secondary', external: false },
]
</script>

<style scoped>
.links-page { min-height: 100vh; background: var(--colors-void); display: flex; justify-content: center; padding: 40px var(--spacing-margin-mobile) 80px; }
.links-inner { width: 100%; max-width: 480px; display: flex; flex-direction: column; gap: 24px; }

.links-header { display: flex; flex-direction: column; align-items: center; gap: 12px; padding-bottom: 8px; }
.links-wordmark { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 16px; letter-spacing: 0.1em; color: var(--colors-off-white); text-decoration: none; margin-bottom: 8px; }
.links-avatar { width: 72px; height: 72px; border-radius: 50%; background: var(--colors-graphite); display: flex; align-items: center; justify-content: center; font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 28px; color: var(--colors-off-white); }
.links-name { font-family: var(--typography-font-display); font-weight: var(--typography-weight-bold); font-size: 20px; color: var(--colors-off-white); }
.links-tagline { font-family: var(--typography-font-body); font-size: 13px; color: var(--colors-pewter); text-align: center; }
.links-divider { width: 40px; height: 1px; background: rgba(240,237,232,0.15); margin-top: 4px; }

.links-stack { display: flex; flex-direction: column; gap: 12px; }

.link-pill { display: flex; flex-direction: column; gap: 4px; padding: 16px 24px; border-radius: 999px; text-decoration: none; transition: all 0.25s ease; }
.link-pill--primary { background: var(--colors-lime); }
.link-pill--primary:hover { background: var(--colors-off-white); }
.link-pill--secondary { background: transparent; border: 1px solid var(--colors-lime); }
.link-pill--secondary:hover { background: var(--colors-lime); }

.link-pill__title { font-family: var(--typography-font-display); font-weight: var(--typography-weight-semibold); font-size: 16px; }
.link-pill--primary .link-pill__title { color: var(--colors-void); }
.link-pill--secondary .link-pill__title { color: var(--colors-lime); }
.link-pill--secondary:hover .link-pill__title { color: var(--colors-void); }

.link-pill__desc { font-family: var(--typography-font-body); font-size: 12px; }
.link-pill--primary .link-pill__desc { color: rgba(10,10,10,0.6); }
.link-pill--secondary .link-pill__desc { color: var(--colors-pewter); }
.link-pill--secondary:hover .link-pill__desc { color: rgba(10,10,10,0.6); }

.links-socials { display: flex; justify-content: center; gap: 16px; padding: 8px 0; }
.links-social { width: 48px; height: 48px; border-radius: 50%; background: var(--colors-void); display: flex; align-items: center; justify-content: center; text-decoration: none; transition: all 0.2s ease; }
.links-social span { font-family: var(--typography-font-mono); font-size: 11px; color: var(--colors-off-white); transition: color 0.2s ease; }
.links-social:hover { background: var(--colors-lime); }
.links-social:hover span { color: var(--colors-void); }

.links-footer { display: flex; justify-content: center; gap: 20px; padding-top: 16px; }
.links-footer span, .links-footer__privacy { font-family: var(--typography-font-body); font-size: 11px; color: var(--colors-pewter); text-decoration: none; }
.links-footer__privacy:hover { color: var(--colors-off-white); }
</style>
