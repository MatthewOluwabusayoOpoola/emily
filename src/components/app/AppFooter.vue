<template>
  <footer class="footer" role="contentinfo">
    <div class="footer__border" aria-hidden="true"></div>

    <!-- Marquee -->
    <div class="footer__marquee-wrap">
      <BaseMarquee
        text="Success. Break The Rules."
        :speed="40"
        size="clamp(60px, 8vw, 120px)"
      />
    </div>

    <!-- Filmstrip -->
    <div class="footer__filmstrip" aria-hidden="true">
      <div v-for="n in 6" :key="n" class="footer__film-cell">
        <div class="footer__film-placeholder"></div>
      </div>
    </div>

    <!-- Grid -->
    <div class="footer__grid">
      <div class="footer__col footer__col--brand">
        <router-link to="/" class="footer__wordmark">EMILY</router-link>
        <p class="footer__tagline">{{ site.tagline }}</p>
        <p class="footer__location">{{ site.location }}</p>
      </div>

      <div class="footer__col">
        <p class="footer__col-title">Pages</p>
        <nav aria-label="Footer main navigation">
          <router-link
            v-for="item in footerNavMain"
            :key="item.path"
            :to="item.path"
            class="footer__link"
            >{{ item.label }}</router-link
          >
        </nav>
      </div>

      <div class="footer__col">
        <p class="footer__col-title">More</p>
        <nav aria-label="Footer bonus navigation">
          <router-link
            v-for="item in footerNavBonus"
            :key="item.path"
            :to="item.path"
            class="footer__link"
            >{{ item.label }}</router-link
          >
        </nav>
      </div>

      <div class="footer__col">
        <p class="footer__col-title">Follow</p>
        <div class="footer__socials">
          <a
            :href="site.socials.instagram"
            class="footer__social"
            aria-label="Instagram"
            target="_blank"
            rel="noopener"
            >IG</a
          >
          <a
            :href="site.socials.spotify"
            class="footer__social"
            aria-label="Spotify"
            target="_blank"
            rel="noopener"
            >SP</a
          >
          <a
            :href="site.socials.tiktok"
            class="footer__social"
            aria-label="TikTok"
            target="_blank"
            rel="noopener"
            >TT</a
          >
          <a
            :href="site.socials.pinterest"
            class="footer__social"
            aria-label="Pinterest"
            target="_blank"
            rel="noopener"
            >PT</a
          >
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="footer__bottom">
      <p class="footer__copy">© {{ year }} Emily. All rights reserved.</p>
      <p class="footer__credit">Site by Matthew Oluwabusayo Opoola</p>
    </div>
  </footer>
</template>

<script setup>
import BaseMarquee from "../base/BaseMarquee.vue";
import { site } from "../../config/site.js";
import { footerNavMain, footerNavBonus } from "../../config/nav.js";

const year = new Date().getFullYear();
</script>

<style scoped>
.footer {
  background: var(--colors-deep-graphite);
  position: relative;
}

.footer__border {
  height: 1px;
  background: var(--colors-lime);
  width: 100%;
}

.footer__marquee-wrap {
  padding: 40px 0;
  overflow: hidden;
}

.footer__filmstrip {
  display: flex;
  width: 100%;
  height: 80px;
}
.footer__film-cell {
  flex: 1;
}
.footer__film-placeholder {
  width: 100%;
  height: 100%;
  background: var(--colors-graphite);
}
.footer__film-cell:nth-child(even) .footer__film-placeholder {
  background: var(--colors-void);
}

.footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 48px;
  padding: 72px var(--spacing-margin-desktop);
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
}

.footer__wordmark {
  font-family: var(--typography-font-display);
  font-weight: var(--typography-weight-bold);
  font-size: 20px;
  color: var(--colors-off-white);
  text-decoration: none;
  letter-spacing: 0.1em;
  display: block;
  margin-bottom: 16px;
}

.footer__tagline,
.footer__location {
  font-family: var(--typography-font-body);
  font-size: 13px;
  color: var(--colors-pewter);
  line-height: 1.6;
}

.footer__col-title {
  font-family: var(--typography-font-body);
  font-size: 11px;
  font-weight: var(--typography-weight-medium);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--colors-pewter);
  margin-bottom: 20px;
}

.footer__col nav {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer__link {
  font-family: var(--typography-font-body);
  font-size: 13px;
  color: var(--colors-pewter);
  text-decoration: none;
  transition: color var(--motion-duration-fast) ease;
}
.footer__link:hover {
  color: var(--colors-off-white);
}

.footer__socials {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.footer__social {
  font-family: var(--typography-font-mono);
  font-size: 12px;
  color: var(--colors-off-white);
  text-decoration: none;
  transition: color var(--motion-duration-fast) ease;
}
.footer__social:hover {
  color: var(--colors-lime);
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  padding: 24px var(--spacing-margin-desktop);
  border-top: 1px solid rgba(240, 237, 232, 0.08);
  max-width: var(--spacing-content-max-width);
  margin: 0 auto;
}

.footer__copy,
.footer__credit {
  font-family: var(--typography-font-body);
  font-size: 11px;
  color: var(--colors-pewter);
}

@media (max-width: 1024px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
    padding: 48px var(--spacing-margin-tablet);
    gap: 40px;
  }
  .footer__bottom {
    padding: 24px var(--spacing-margin-tablet);
  }
}

@media (max-width: 640px) {
  .footer__grid {
    grid-template-columns: 1fr;
    padding: 48px var(--spacing-margin-mobile);
    gap: 32px;
  }
  .footer__bottom {
    flex-direction: column;
    gap: 8px;
    padding: 24px var(--spacing-margin-mobile);
  }
}
</style>
