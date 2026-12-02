// ============================================================
// StoryRaster — Auto-generated from story-raster-recipe.json
// Version: 1.0.0 | Status: draft
// DO NOT EDIT DIRECTLY — run: npm run generate:stories
// ============================================================

export default {
  title: 'Organisms/StoryRaster',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `**StoryRaster** v1.0.0 (draft)

Wirkungs-Raster: alle Success Stories als Story-Karten (nc-card--story) in 1 / 2 / 3 Spalten, darueber der Branchen-Filter aus Chips mit Zahl (Entwurf Ue-A).


`,
      },
    },
    status: { type: 'draft' },
  },
  argTypes: {},
};

export const Default = {
  name: 'Mit Filter',
  render: () => `<section class="nc-story-raster" lang="de">
<div class="nc-story-raster__filter nc-chip-group" role="group" aria-label="Nach Branche filtern" data-story-filter hidden>
<span class="nc-story-raster__label" aria-hidden="true">Branche</span>
<button type="button" class="nc-chip" aria-pressed="true" aria-controls="stories-1" data-branche=""><span class="nc-chip__label">Alle</span> <span class="nc-chip__count">4</span></button>
<button type="button" class="nc-chip" aria-pressed="false" aria-controls="stories-1" data-branche="Öffentliche Verwaltung"><span class="nc-chip__label">Öffentliche Verwaltung</span> <span class="nc-chip__count">2</span></button>
<button type="button" class="nc-chip" aria-pressed="false" aria-controls="stories-1" data-branche="Industrie"><span class="nc-chip__label">Industrie</span> <span class="nc-chip__count">1</span></button>
<button type="button" class="nc-chip" aria-pressed="false" aria-controls="stories-1" data-branche="Soziales"><span class="nc-chip__label">Soziales</span> <span class="nc-chip__count">1</span></button>
</div>
<div class="nc-story-raster__grid" id="stories-1">
<article class="nc-card nc-card--story" data-branche="Öffentliche Verwaltung">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Öffentliche Verwaltung</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Dataport</a></h3>
<p class="nc-card__description">„Digitale Heimat gemeinsam gestalten“</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">6.800</span> <span class="nc-card__metric-label">Nutzer:innen, über 400 Editor:innen</span></p>
</div>
</article>
<article class="nc-card nc-card--story" data-branche="Öffentliche Verwaltung">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Öffentliche Verwaltung</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Deutsche Rentenversicherung und NOW IT</a></h3>
<p class="nc-card__description">„Ein Mitarbeiterportal, acht Mandanten“</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">19.000</span> <span class="nc-card__metric-label">Beschäftigte auf einer Plattform</span></p>
</div>
</article>
<article class="nc-card nc-card--story" data-branche="Industrie">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Industrie</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Festo SE &amp; Co. KG</a></h3>
<p class="nc-card__description">„Das preisgekrönte Social Intranet WeNet“</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">20.000</span> <span class="nc-card__metric-label">Mitarbeitende weltweit, 16 Sprachen</span></p>
</div>
</article>
<article class="nc-card nc-card--story" data-branche="Soziales">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Soziales</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">AWO Saarland</a></h3>
<p class="nc-card__description">„Hilfsbereit und immer zur Stelle“</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">5.200</span> <span class="nc-card__metric-label">Mitarbeitende und Ehrenamtliche in 310 Einrichtungen</span></p>
</div>
</article>
</div>
</section>`,
};
