<script setup>
import {
  Button,
  Card,
  Tag,
} from '@/index.js'

import { useRouter } from 'vue-router'

import { findNavigationByLabel } from '../config/navigation.js'

const router = useRouter()

function navigate(page) {
  const item = findNavigationByLabel(page)

  if (item?.to) router.push(item.to)
}
</script>

<template>
  <div class="docs-home">

    <!-- Hero -->
    <section class="home-hero">
      <div class="home-hero-content">
        <Tag label="Vue 3 Component Library" color="mizu" />

        <h1>
          Beautifully simple.
          <span>Distinctly Mizu.</span>
        </h1>

        <p>
          A lightweight Vue component library built around
          frosted glass, thoughtful interactions and
          consistent design.
        </p>

        <div class="home-actions">
          <Button
            label="Get Started"
            icon="mi mi-arrow-right"
              color="mizu"
              variant="solid"
              :ripple="true"
              :sheen="true"
              :lift="true"
              rounded
            @click="navigate('Installation')"
          />

          <Button
            label="Explore Components"
            color="blue"
            variant="glass"
            :ripple="true"
            :lift="true"
            rounded
            @click="navigate('Button')"
          />
        </div>
      </div>
    </section>

    <!-- Live Showcase -->
    <section class="home-section">
      <div class="home-section-heading">
        <h2>Designed to feel different.</h2>

        <p>
          Real components. Beautiful glass surfaces.
          A consistent experience across your applications.
        </p>
      </div>

      <div class="home-showcase">
        <Card>
          <div class="home-showcase-content">
            <h3>Built for everyday applications</h3>

            <p>
              Familiar controls with a distinctive
              frosted-glass appearance.
            </p>

            <div class="home-showcase-buttons">
              <Button
                label="Glass Button"
                color="blue"
                variant="glass"
                :ripple="true"
                :lift="true"
              />

              <Button
                label="Mizu Gradient"
                color="mizu"
                variant="solid"
                :ripple="true"
                :sheen="true"
                :lift="true"
                rounded
                />
            </div>

            <div class="home-showcase-tags">
              <Tag label="Active" color="green" />
              <Tag label="Pending" color="amber" />
              <Tag label="New" color="mizu" />
              <Tag label="Draft" />
            </div>
          </div>
        </Card>
      </div>
    </section>

    <!-- Principles -->
    <section class="home-section">
      <div class="home-section-heading">
        <h2>Simple by design.</h2>

        <p>
          Everything you need for consistent application
          interfaces, without unnecessary complexity.
        </p>
      </div>

      <div class="home-features">
        <div class="home-feature">
          <h3>Lightweight</h3>
          <p>
            Focused on the controls applications use
            every day.
          </p>
        </div>

        <div class="home-feature">
          <h3>Consistent</h3>
          <p>
            Shared colours, glass surfaces and
            predictable interactions.
          </p>
        </div>

        <div class="home-feature">
          <h3>Flexible</h3>
          <p>
            Neutral glass defaults with optional
            colours and styling.
          </p>
        </div>
      </div>
    </section>

    <!-- Installation -->
    <section class="home-section home-install">
      <div>
        <h2>Ready to get started?</h2>

        <p>
          Install MizuUI and start building with Vue 3.
        </p>
      </div>

      <pre><code>npm install @mizuui/mizu-vue@latest</code></pre>

      <Button
        label="Installation Guide"
        color="mizu"
        icon="mi mi-arrow-right"
        @click="navigate('Installation')"
      />
    </section>

  </div>
</template>

<style scoped>
/* ==========================================
   Home
   ========================================== */

.docs-home {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

/* ==========================================
   Hero
   ========================================== */

.home-hero {
  position: relative;
  overflow: hidden;

  padding: 80px 48px;

  border: 1px solid var(--mizu-border);
  border-radius: 24px;

  background:
    radial-gradient(
      circle at 15% 20%,
      rgba(32, 200, 255, 0.2),
      transparent 45%
    ),
    radial-gradient(
      circle at 85% 80%,
      rgba(139, 77, 255, 0.25),
      transparent 50%
    ),
    var(--mizu-surface);
}

.home-hero-content {
  position: relative;
  z-index: 1;

  max-width: 700px;
}

.home-hero h1 {
  margin: 24px 0;

  font-size: clamp(36px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.045em;
}

.home-hero h1 span {
  display: block;

  background: linear-gradient(
    90deg,
    #20c8ff,
    #8b4dff,
    #ed38ff
  );

  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.home-hero p {
  max-width: 560px;

  font-size: 17px;
  line-height: 1.7;
  color: var(--mizu-text-muted);
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  margin-top: 32px;
}

/* ==========================================
   Sections
   ========================================== */

.home-section {
  margin-top: 64px;
}

.home-section-heading {
  margin-bottom: 24px;
}

.home-section-heading h2 {
  margin: 0 0 10px;

  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.home-section-heading p {
  margin: 0;

  color: var(--mizu-text-muted);
  line-height: 1.6;
}

/* ==========================================
   Showcase
   ========================================== */

.home-showcase {
  padding: 32px;

  border: 1px solid var(--mizu-border);
  border-radius: 16px;

  background:
    radial-gradient(
      circle at 20% 30%,
      rgba(32, 200, 255, 0.35),
      transparent 45%
    ),
    radial-gradient(
      circle at 80% 70%,
      rgba(139, 77, 255, 0.35),
      transparent 45%
    ),
    var(--mizu-surface);
}

.home-showcase-content {
  display: flex;
  flex-direction: column;
  gap: 20px;

  padding: 8px;
}

.home-showcase-content h3 {
  margin: 0;
  font-size: 20px;
}

.home-showcase-content p {
  margin: 0;
  color: var(--mizu-text-muted);
}

.home-showcase-buttons,
.home-showcase-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* ==========================================
   Features
   ========================================== */

.home-features {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.home-feature {
  padding: 24px;

  border: 1px solid var(--mizu-border);
  border-radius: 14px;

  background: var(--mizu-glass-bg);
}

.home-feature h3 {
  margin: 0 0 12px;
  font-size: 17px;
}

.home-feature p {
  margin: 0;

  font-size: 14px;
  line-height: 1.6;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Installation
   ========================================== */

.home-install {
  padding: 32px;

  border: 1px solid var(--mizu-border);
  border-radius: 16px;

  background: var(--mizu-glass-bg);
}

.home-install h2 {
  margin: 0 0 8px;
  font-size: 26px;
}

.home-install p {
  color: var(--mizu-text-muted);
}

.home-install pre {
  margin: 24px 0;
  padding: 16px 20px;

  overflow-x: auto;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 10px;

  background: var(--mizu-surface);

  font-size: 13px;
  color: var(--mizu-text);
}

/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 768px) {
  .home-hero {
    padding: 48px 24px;
  }

  .home-hero p {
    font-size: 15px;
  }

  .home-section {
    margin-top: 40px;
  }

  .home-features {
    grid-template-columns: 1fr;
  }

  .home-showcase {
    padding: 16px;
  }

  .home-install {
    padding: 24px;
  }
}

@media (max-width: 380px) {
  .home-hero {
    padding: 32px 20px;
  }

  .home-hero h1 {
    font-size: 34px;
  }
}
</style>