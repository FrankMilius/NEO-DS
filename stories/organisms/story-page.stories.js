// ============================================================
// StoryPage — Auto-generated from story-page-recipe.json
// Version: 1.0.0 | Status: draft
// DO NOT EDIT DIRECTLY — run: npm run generate:stories
// ============================================================

export default {
  title: 'Organisms/StoryPage',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `**StoryPage** v1.0.0 (draft)

Vorlage .t-story: Vollansicht einer Success Story nach Entwurf D-A „Fakten zuerst“. Brotkrumen, Kopf (Dachzeile, Titel, Einleitung, Bild), Kennzahl-Leiste, drei Kapitel mit Zitat neben dem mitlaufenden Steckbrief, frei gestaltete Bereiche, „Weitere Stories“ als Story-Karten und Abschluss-Aufruf.


`,
      },
    },
    status: { type: 'draft' },
  },
  argTypes: {},
};

export const Default = {
  name: 'Fakten zuerst',
  render: () => `<article class="t-story">
<div class="t-story__crumbs">
<nav class="nc-breadcrumb" aria-label="Brotkrumen">
<ol class="nc-breadcrumb__list">
<li class="nc-breadcrumb__item"><a class="nc-breadcrumb__link" href="#">Community</a><span class="nc-breadcrumb__separator" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></span></li>
<li class="nc-breadcrumb__item"><a class="nc-breadcrumb__link" href="#">Success Stories</a><span class="nc-breadcrumb__separator" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></span></li>
<li class="nc-breadcrumb__item"><span class="nc-breadcrumb__page" aria-current="page">Dataport</span></li>
</ol>
</nav>
</div>
<header class="t-story__header">
<div>
<p class="t-story__kicker">Success Story · Öffentliche Verwaltung</p>
<h1 class="t-story__title">Dataport: Digitale Heimat gemeinsam gestalten</h1>
<p class="t-story__lead">Seit Mai 2022 betreibt Dataport sein Intranet auf Basis von PIIPE. 2025 folgten Relaunch und fachliche Erweiterungen.</p>
</div>
<figure class="t-story__media"><img src="/assets/muster/app-screen.svg" alt="Das Dataportal auf Laptop und Smartphone"></figure>
</header>
<div class="t-story__metrics">
<dl class="nc-metric-row nc-metric-row--value-first">
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Nutzer:innen täglich</dt><dd class="nc-metric-row__value">6.800</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Editor:innen, zentral und dezentral</dt><dd class="nc-metric-row__value">400+</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Standorte in 6 Bundesländern</dt><dd class="nc-metric-row__value">20+</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Go-Live, Relaunch 2025</dt><dd class="nc-metric-row__value">2022</dd></div>
</dl>
</div>
<div class="t-story__body">
<div class="t-story__chapters">
<section class="t-story__chapter">
<p class="t-story__chapter-label">01 · Ausgangslage</p>
<h2 class="t-story__chapter-title">Ausgangslage</h2>
<p>Hierarchisch organisiert, teils unflexibel, mit zentral gesteuerten Redaktionsprozessen – das bisherige Intranet ließ die zentralen Motive der Mitarbeitenden außen vor.</p>
</section>
<figure class="t-story__quote">
<blockquote><p>„[Zitat einer Ansprechperson bei Dataport]“</p></blockquote>
<figcaption>[Name], [Funktion]</figcaption>
</figure>
<section class="t-story__chapter">
<p class="t-story__chapter-label">02 · Lösung</p>
<h2 class="t-story__chapter-title">Lösung</h2>
<p>NEOCOSMO setzte das Projekt gemeinsam mit ORBIS Modern Work als Change-Management-Partner um. Dataport betreibt das Dataportal im eigenen Rechenzentrum.</p>
</section>
<section class="t-story__chapter">
<p class="t-story__chapter-label">03 · Wirkung</p>
<h2 class="t-story__chapter-title">Wirkung</h2>
<ul><li>Unternehmensnachrichten und dezentrale Newskanäle</li><li>Communities als Foren mit gruppenspezifischen Inhalten</li><li>Blogs für alle</li></ul>
</section>
</div>
<div class="t-story__aside">
<aside class="nc-facts-block nc-facts-block--steckbrief nc-facts-block--sticky" aria-label="Steckbrief">
<p class="nc-facts-title">Steckbrief</p>
<dl class="nc-facts-list">
<dt class="nc-facts-term">Branche</dt><dd class="nc-facts-desc">Öffentliche Verwaltung</dd>
<dt class="nc-facts-term">Nutzer:innen</dt><dd class="nc-facts-desc">6.800</dd>
<dt class="nc-facts-term">Realisiert mit</dt><dd class="nc-facts-desc">PIIPE Workplace</dd>
<dt class="nc-facts-term">Partner</dt><dd class="nc-facts-desc">ORBIS Modern Work (Change Management)</dd>
<dt class="nc-facts-term">Betrieb</dt><dd class="nc-facts-desc">On-Premise, eigenes Rechenzentrum</dd>
<dt class="nc-facts-term">Go-Live</dt><dd class="nc-facts-desc">Mai 2022 · Relaunch September 2025</dd>
</dl>
</aside>
</div>
</div>
<section class="t-story__more" aria-labelledby="mehr-stories">
<h2 class="t-story__more-title" id="mehr-stories">Weitere Stories</h2>
<div class="t-story__more-grid">
<article class="nc-card nc-card--story"><div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div><div class="nc-card__content"><span class="nc-card__kicker">Öffentliche Verwaltung</span><h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Deutsche Rentenversicherung und NOW IT</a></h3><p class="nc-card__description">„Ein Mitarbeiterportal, acht Mandanten“</p><p class="nc-card__metric"><span class="nc-card__metric-value">19.000</span> <span class="nc-card__metric-label">Beschäftigte auf einer Plattform</span></p></div></article>
<article class="nc-card nc-card--story"><div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div><div class="nc-card__content"><span class="nc-card__kicker">Soziales</span><h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">AWO Saarland</a></h3><p class="nc-card__description">„Hilfsbereit und immer zur Stelle“</p><p class="nc-card__metric"><span class="nc-card__metric-value">5.200</span> <span class="nc-card__metric-label">Mitarbeitende und Ehrenamtliche</span></p></div></article>
<article class="nc-card nc-card--story"><div class="nc-card__media"><img src="/assets/muster/app-screen.svg" alt=""></div><div class="nc-card__content"><span class="nc-card__kicker">Industrie</span><h3 class="nc-card__title"><a class="nc-card__title-link" href="#story">Festo SE &amp; Co. KG</a></h3><p class="nc-card__description">„Das preisgekrönte Social Intranet WeNet“</p><p class="nc-card__metric"><span class="nc-card__metric-value">20.000</span> <span class="nc-card__metric-label">Mitarbeitende weltweit</span></p></div></article>
</div>
<div class="t-story__cta">
<p class="t-story__cta-title">Ein Social Intranet wie bei Dataport?</p>
<a class="nc-button nc-button--primary t-story__cta-button" href="#kontakt">Gespräch vereinbaren</a>
</div>
</section>
</article>`,
};
