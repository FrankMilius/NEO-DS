// ============================================================
// StoryOverview — Auto-generated from story-overview-recipe.json
// Version: 1.0.0 | Status: draft
// DO NOT EDIT DIRECTLY — run: npm run generate:stories
// ============================================================

export default {
  title: 'Organisms/StoryOverview',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `**StoryOverview** v1.0.0 (draft)

Vorlage .t-story-overview: Übersicht aller Success Stories nach Entwurf Ü-A „Wirkungs-Raster mit Filter“. Dunkler Kopf mit Kennzahl-Leiste, optional die Leitgeschichte, Raster mit Branchen-Filter und Abschluss-Aufruf auf Markenfläche.


`,
      },
    },
    status: { type: 'draft' },
  },
  argTypes: {},
};

export const Default = {
  name: 'Wirkungs-Raster',
  render: () => `<div class="t-story-overview">
<header class="t-story-overview__head nc-hero nc-hero--surface-dark neo-dark-theme">
<div class="t-story-overview__head-inner">
<p class="t-story-overview__kicker">Community / Success Stories</p>
<div class="t-story-overview__intro">
<h1 class="t-story-overview__title">Projekte, die inspirieren.</h1>
<p class="t-story-overview__lead">Echte Ergebnisse, echte Menschen, echte Wirkung: wie unsere Kunden interne Kommunikation und Zusammenarbeit neu gedacht haben.</p>
</div>
<dl class="nc-metric-row t-story-overview__metrics">
<div class="nc-metric-row__item nc-metric-row__item--lead"><dt class="nc-metric-row__label">Menschen erreichen unsere Kunden</dt><dd class="nc-metric-row__value">54.150</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Stories</dt><dd class="nc-metric-row__value">7</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Branchen</dt><dd class="nc-metric-row__value">5</dd></div>
</dl>
<p class="t-story-overview__note">Summe der Nutzerzahlen aus sechs Stories, ohne Ehrenamtliche und Studierende.</p>
</div>
</header>
<section class="t-story-overview__body" aria-label="Alle Stories">
<div class="nc-story-raster" lang="de">
<div class="nc-story-raster__filter nc-chip-group" role="group" aria-label="Nach Branche filtern" data-story-filter hidden>
<span class="nc-story-raster__label" aria-hidden="true">Branche</span>
<button type="button" class="nc-chip" aria-pressed="true" aria-controls="stories-uebersicht" data-branche=""><span class="nc-chip__label">Alle</span> <span class="nc-chip__count">4</span></button>
<button type="button" class="nc-chip" aria-pressed="false" aria-controls="stories-uebersicht" data-branche="Öffentliche Verwaltung"><span class="nc-chip__label">Öffentliche Verwaltung</span> <span class="nc-chip__count">2</span></button>
<button type="button" class="nc-chip" aria-pressed="false" aria-controls="stories-uebersicht" data-branche="Industrie"><span class="nc-chip__label">Industrie</span> <span class="nc-chip__count">1</span></button>
<button type="button" class="nc-chip" aria-pressed="false" aria-controls="stories-uebersicht" data-branche="Soziales"><span class="nc-chip__label">Soziales</span> <span class="nc-chip__count">1</span></button>
</div>
<div class="nc-story-raster__grid" id="stories-uebersicht">
<article class="nc-card nc-card--story" data-branche="Öffentliche Verwaltung">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Öffentliche Verwaltung</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Dataport</a></h3>
<p class="nc-card__description">Digitale Heimat gemeinsam gestalten</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">6.800</span> <span class="nc-card__metric-label">Nutzer:innen, über 400 Editor:innen</span></p>
</div>
</article>
<article class="nc-card nc-card--story" data-branche="Öffentliche Verwaltung">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Öffentliche Verwaltung</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Deutsche Rentenversicherung und NOW IT</a></h3>
<p class="nc-card__description">Ein Mitarbeiterportal, acht Mandanten</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">19.000</span> <span class="nc-card__metric-label">Beschäftigte auf einer Plattform</span></p>
</div>
</article>
<article class="nc-card nc-card--story" data-branche="Industrie">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Industrie</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Festo SE &amp; Co. KG</a></h3>
<p class="nc-card__description">Das preisgekrönte Social Intranet WeNet</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">20.000</span> <span class="nc-card__metric-label">Mitarbeitende weltweit, 16 Sprachen</span></p>
</div>
</article>
<article class="nc-card nc-card--story" data-branche="Soziales">
<div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div>
<div class="nc-card__content">
<span class="nc-card__kicker">Soziales</span>
<h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">AWO Saarland</a></h3>
<p class="nc-card__description">Hilfsbereit und immer zur Stelle</p>
<p class="nc-card__metric"><span class="nc-card__metric-value">5.200</span> <span class="nc-card__metric-label">Mitarbeitende und Ehrenamtliche in 310 Einrichtungen</span></p>
</div>
</article>
</div>
</div>
</section>
<section class="t-story-overview__cta">
<div class="t-story-overview__cta-inner">
<h2 class="t-story-overview__cta-title">Ihre Organisation als nächste Story?</h2>
<a class="nc-button nc-button--primary t-story-overview__cta-button" href="#kontakt">Gespräch vereinbaren</a>
</div>
</section>
</div>`,
};

export const Leitgeschichte = {
  name: 'Leitgeschichte',
  render: () => `<div class="t-story-overview">
<header class="t-story-overview__head t-story-overview__head--light">
<div class="t-story-overview__head-inner">
<p class="t-story-overview__kicker">Community / Success Stories</p>
<div class="t-story-overview__intro">
<h1 class="t-story-overview__title">Projekte, die inspirieren.</h1>
<p class="t-story-overview__lead">Echte Ergebnisse, echte Menschen, echte Wirkung: wie unsere Kunden interne Kommunikation und Zusammenarbeit neu gedacht haben.</p>
</div>
</div>
</header>
<div class="t-story-overview__feature">
<article class="nc-story-feature neo-dark-theme neo-surface">
<div class="nc-story-feature__body">
<p class="nc-story-feature__kicker">Leitgeschichte · Öffentliche Verwaltung</p>
<h2 class="nc-story-feature__title">Ein Mitarbeiterportal, acht Mandanten.</h2>
<p class="nc-story-feature__text">Sieben Rentenversicherungsträger und ihr IT-Dienstleister NOW IT nutzen eine gemeinsame Plattform – personalisiert, sicher und tief in die eigenen Anwendungen integriert.</p>
<dl class="nc-metric-row nc-metric-row--compact nc-metric-row--value-first">
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Beschäftigte</dt><dd class="nc-metric-row__value">19.000</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Mandanten</dt><dd class="nc-metric-row__value">8</dd></div>
</dl>
<a class="nc-button nc-button--accent nc-story-feature__action" href="#story">Story lesen</a>
</div>
<div class="nc-story-feature__media"><img src="/assets/muster/app-screen.svg" alt="Startseite des Mitarbeiterportals der Deutschen Rentenversicherung"></div>
</article>
</div>
</div>`,
};
