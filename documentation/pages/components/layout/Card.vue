<script setup>
import { Button, Card } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'
</script>

<template>
  <Documentation title="Card">
    <template #description>
      <p>
        A versatile content container featuring MizuUI's
        signature frosted-glass appearance.
      </p>
    </template>

    <template #examples>
      <!-- Default -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default Glass</h3>
          <p>
            Cards use the MizuUI glass surface by default.
          </p>
        </div>

        <div class="docs-preview">
          <Card class="docs-example-card">
            <template #header>
              Customer Details
            </template>

            <p>
              Manage customer information using MizuUI's
              reusable components.
            </p>
          </Card>
        </div>
      </section>

      <!-- Card with actions -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Header and Footer</h3>
          <p>
            Optional slots provide a consistent structure
            for content and actions.
          </p>
        </div>

        <div class="docs-preview">
          <Card class="docs-example-card">
            <template #header>
              Account Settings
            </template>

            <p>
              Update your application preferences
              and manage your account.
            </p>

            <template #footer>
              <div class="docs-card-actions">
                <Button label="Cancel" />
                <Button label="Save Changes" color="blue" />
              </div>
            </template>
          </Card>
        </div>
      </section>

      <!-- Solid -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Solid</h3>
          <p>
            Disable the glass appearance when a traditional
            content surface is more appropriate.
          </p>
        </div>

        <div class="docs-preview">
          <Card :glass="false" class="docs-example-card">
            <template #header>
              Standard Card
            </template>

            <p>
              A simple solid surface using MizuUI's
              shared design tokens.
            </p>
          </Card>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>glass</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Enables frosted glass</td>
              </tr>

              <tr>
                <td>padding</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Applies internal padding</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
.docs-example-card {
  max-width: 420px;
}

.docs-example-card p {
  margin: 0;
  color: var(--mizu-text-muted);
  font-size: 14px;
  line-height: 1.6;
}

.docs-card-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.75rem;
}
</style>