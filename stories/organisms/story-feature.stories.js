// ============================================================
// StoryFeature — Auto-generated from story-feature-recipe.json
// Version: 1.0.0 | Status: draft
// DO NOT EDIT DIRECTLY — run: npm run generate:stories
// ============================================================

export default {
  title: 'Organisms/StoryFeature',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `**StoryFeature** v1.0.0 (draft)

Leitgeschichte: eine Success Story gross — links Dachzeile, Titel, Text, Kennzahl-Leiste (nc-metric-row--compact) und Aufruf, rechts das Bild, das oben und rechts an den Rand ragt (Entwurf Ue-B).


`,
      },
    },
    status: { type: 'draft' },
  },
  argTypes: {},
};

export const Default = {
  name: 'Dunkel',
  render: () => `<article class="nc-story-feature neo-dark-theme neo-surface">
<div class="nc-story-feature__body">
<p class="nc-story-feature__kicker">Leitgeschichte · Öffentliche Verwaltung</p>
<h2 class="nc-story-feature__title">Ein Mitarbeiterportal, acht Mandanten.</h2>
<p class="nc-story-feature__text">Sieben Rentenversicherungsträger und ihr IT-Dienstleister NOW IT nutzen eine gemeinsame Plattform – personalisiert, sicher und tief in die eigenen Anwendungen integriert.</p>
<dl class="nc-metric-row nc-metric-row--compact nc-metric-row--value-first">
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Beschäftigte</dt><dd class="nc-metric-row__value">19.000</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Mandanten</dt><dd class="nc-metric-row__value">8</dd></div>
</dl>
<a class="nc-button nc-button--primary nc-story-feature__action" href="#story">Story lesen</a>
</div>
<div class="nc-story-feature__media"><img src="/assets/muster/app-screen.svg" alt="Startseite des Mitarbeiterportals der Deutschen Rentenversicherung"></div>
</article>`,
};

export const Hell = {
  name: 'Hell',
  render: () => `<article class="nc-story-feature">
<div class="nc-story-feature__body">
<p class="nc-story-feature__kicker">Leitgeschichte · Industrie</p>
<h2 class="nc-story-feature__title">Das preisgekrönte Social Intranet WeNet.</h2>
<p class="nc-story-feature__text">Festo verbindet 20.000 Mitarbeitende weltweit in 16 Sprachen.</p>
<a class="nc-button nc-button--primary nc-story-feature__action" href="#story">Story lesen</a>
</div>
<div class="nc-story-feature__media"><img src="/assets/muster/app-screen.svg" alt="Startseite von WeNet"></div>
</article>`,
};
