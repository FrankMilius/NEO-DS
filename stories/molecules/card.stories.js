// ============================================================
// Card — Auto-generated from card-recipe.json
// Version: 3.6.0 | Status: stable
// DO NOT EDIT DIRECTLY — run: npm run generate:stories
// ============================================================

export default {
  title: 'Molecules/Card',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `**Card** v3.6.0 (stable)

Root-Element haengt vom Behavior ab: <article> (static), <a> (navigational-entire), <label> (selectable), <details> (expandable).


`,
      },
    },
    status: { type: 'stable' },
  },
  argTypes: {},
};

export const Default = {
  name: 'Standard',
  render: () => `<a href="/events/neo-partner-day-2026" class="nc-card nc-card--navigational nc-event__related-card">
<div class="nc-card__content">
<span class="nc-card__kicker">Konferenz</span>
<h3 class="nc-card__title">NEO Partner Day 2026</h3>
<p class="nc-card__meta">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="3" y="4" width="18" height="18" rx="2" ry="2">
</rect>
<line x1="16" y1="2" x2="16" y2="6">
</line>
<line x1="8" y1="2" x2="8" y2="6">
</line>
<line x1="3" y1="10" x2="21" y2="10">
</line>
</svg>
 08.07.2026
 </p>
</div>
<div class="nc-card__footer">
<span class="nc-card__footer-label">Mehr erfahren</span>
<span class="nc-card__footer-icon">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</span>
</div>
</a>

<!-- @quelle: I30 Entwurf Ü-A (Success Stories), Angaben von website.piipe.de/community/success-stories -->`,
};

export const Story = {
  name: 'Story',
  render: () => `<article class="nc-card nc-card--story" data-branche="Öffentliche Verwaltung">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Öffentliche Verwaltung</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Dataport</a></h3>
<p class="nc-card__description">„Digitale Heimat gemeinsam gestalten“</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">6.800</span> <span class="nc-card__metric-label">Nutzer:innen, über 400 Editor:innen</span></p>
</div>
</article>`,
};
