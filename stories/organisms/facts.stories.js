// ============================================================
// Facts — Auto-generated from facts-recipe.json
// Version: 1.3.0 | Status: stable
// DO NOT EDIT DIRECTLY — run: npm run generate:stories
// ============================================================

export default {
  title: 'Organisms/Facts',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `**Facts** v1.3.0 (stable)

Block: background-base, radius-xl, elevation-raised, padding spacing-05.


`,
      },
    },
    status: { type: 'stable' },
  },
  argTypes: {},
};

export const Default = {
  name: 'Standard',
  render: () => `<div class="nc-facts-block">
<p class="nc-facts-title">Auf einen Blick</p>
<dl class="nc-facts-list">
<dt class="nc-facts-term">Betrieb</dt><dd class="nc-facts-desc">Cloud oder On-Prem</dd>
<dt class="nc-facts-term">Barrierefreiheit</dt><dd class="nc-facts-desc">WCAG-konform nach BITV 2.0</dd>
</dl>
</div>`,
};

export const Steckbrief = {
  name: 'Steckbrief',
  render: () => `<aside class="nc-facts-block nc-facts-block--steckbrief" aria-label="Steckbrief">
<p class="nc-facts-title">Steckbrief</p>
<dl class="nc-facts-list">
<dt class="nc-facts-term">Branche</dt><dd class="nc-facts-desc">Informationsdienstleistungen für Kommunen</dd>
<dt class="nc-facts-term">Nutzer:innen</dt><dd class="nc-facts-desc">6.800</dd>
<dt class="nc-facts-term">Realisiert mit</dt><dd class="nc-facts-desc">PIIPE Workplace von NEOCOSMO</dd>
<dt class="nc-facts-term">Partner</dt><dd class="nc-facts-desc">ORBIS Modern Work (Change Management)</dd>
<dt class="nc-facts-term">Betrieb</dt><dd class="nc-facts-desc">On-Premise, eigenes Rechenzentrum</dd>
<dt class="nc-facts-term">Go-Live</dt><dd class="nc-facts-desc">Mai 2022 · Relaunch September 2025</dd>
</dl>
</aside>`,
};
