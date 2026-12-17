// ============================================================
// MetricRow — Auto-generated from metric-row-recipe.json
// Version: 1.2.0 | Status: draft
// DO NOT EDIT DIRECTLY — run: npm run generate:stories
// ============================================================

export default {
  title: 'Molecules/MetricRow',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `**MetricRow** v1.2.0 (draft)

Kennzahl-Leiste: zwei bis vier grosse Kennzahlen nebeneinander, getrennt durch Haarlinien, ohne eigene Flaeche (Entwuerfe Ue-A Kopf und D-A Story).


`,
      },
    },
    status: { type: 'draft' },
  },
  argTypes: {},
};

export const Default = {
  name: 'Wirkungs-Kopf',
  render: () => `<dl class="nc-metric-row">
<div class="nc-metric-row__item nc-metric-row__item--lead"><dt class="nc-metric-row__label">Menschen täglich im Intranet</dt><dd class="nc-metric-row__value">56.650</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Stories</dt><dd class="nc-metric-row__value">8</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Branchen</dt><dd class="nc-metric-row__value">5</dd></div>
</dl>`,
};

export const StoryWertoben = {
  name: 'Story (Wert oben)',
  render: () => `<dl class="nc-metric-row nc-metric-row--value-first">
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Nutzer:innen täglich</dt><dd class="nc-metric-row__value">6.800</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Editor:innen, zentral und dezentral</dt><dd class="nc-metric-row__value">400+</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Standorte in 6 Bundesländern</dt><dd class="nc-metric-row__value">20+</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Go-Live, Relaunch 2025</dt><dd class="nc-metric-row__value">2022</dd></div>
</dl>`,
};

export const KompaktimdunklenBlock = {
  name: 'Kompakt im dunklen Block',
  render: () => `<!-- Flaeche inline: .neo-surface malt sie auf der Website (neo_fe), das Design System kennt die Klasse nicht -->
<div class="neo-dark-theme neo-surface" style="background-color: var(--fnd-color-background-base); color: var(--fnd-color-text-primary); padding: var(--fnd-spacing-06);">
<dl class="nc-metric-row nc-metric-row--compact nc-metric-row--value-first">
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Beschäftigte</dt><dd class="nc-metric-row__value">19.000</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Mandanten</dt><dd class="nc-metric-row__value">8</dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__label">Go-Live</dt><dd class="nc-metric-row__value">2024</dd></div>
</dl>
</div>`,
};

export const Belege = {
  name: 'Belege',
  render: () => `<dl class="nc-metric-row nc-metric-row--display nc-metric-row--proof">
<div class="nc-metric-row__item"><dt class="nc-metric-row__name">Festo</dt><dd class="nc-metric-row__value">20.000+</dd><dd class="nc-metric-row__label">Mitarbeitende weltweit, ein Social Intranet</dd><dd class="nc-metric-row__link"><a class="link-with-arrow" href="#">Erfolgsgeschichte lesen</a></dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__name">Deutsche Rentenversicherung und NOW IT</dt><dd class="nc-metric-row__value">19.000+</dd><dd class="nc-metric-row__label">Beschäftigte, für die das Mitarbeiterportal tägliches Arbeitswerkzeug ist</dd><dd class="nc-metric-row__link"><a class="link-with-arrow" href="#">Erfolgsgeschichte lesen</a></dd></div>
<div class="nc-metric-row__item"><dt class="nc-metric-row__name">AWO Saarland</dt><dd class="nc-metric-row__value">310</dd><dd class="nc-metric-row__label">Einrichtungen, deren Mitarbeitende und Ehrenamtliche die Plattform verbindet</dd><dd class="nc-metric-row__link"><a class="link-with-arrow" href="#">Erfolgsgeschichte lesen</a></dd></div>
</dl>`,
};
