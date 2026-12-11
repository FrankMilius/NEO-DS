// ============================================================
// FeatureList — Auto-generated from feature-list-recipe.json
// Version: 1.5.0 | Status: stable
// DO NOT EDIT DIRECTLY — run: npm run generate:stories
// ============================================================

export default {
  title: 'Organisms/FeatureList',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `**FeatureList** v1.5.0 (stable)

Website-Block neo_feature_list: <section class="nc-section nc-feature-list[ --with-media --media-<right|left> --valign-<top|middle|bottom>]"><div class="nc-container nc-feature-list__inner"> … Die drei Modifier setzt Drupal nur mit Medium und dann immer zusammen; Vorgaben right und middle.


`,
      },
    },
    status: { type: 'stable' },
  },
  argTypes: {},
};

export const Default = {
  name: 'Standard',
  render: () => `<section class="nc-section nc-feature-list nc-feature-list--with-media nc-feature-list--media-right nc-feature-list--valign-top">
<div class="nc-container nc-feature-list__inner">
<div class="nc-feature-list__media nc-feature-list__media--device">
<div class="nc-device">
<div class="nc-device__screen">
<img src="/assets/muster/app-screen.svg" alt="Login" loading="lazy" decoding="async" width="800" height="1740">
</div>
</div>
</div>
<div class="nc-feature-list__content">
<div class="nc-section-header nc-section-header--flush">
<span class="nc-section-header__label">Authentifizierung und Login</span>
<h2 class="nc-section-header__title">Sicherer Zugang für jeden Mitarbeitenden</h2>
<p class="nc-section-header__subtitle">Der Zugang zur App ist ausschließlich authentifizierten Nutzerinnen und Nutzern vorbehalten. Verschiedene Login-Verfahren ermöglichen eine einfache Integration in Ihre bestehende IT-Infrastruktur.</p>
</div>
<div class="nc-feature-list__items-host">
<ul class="nc-feature-list__items">
<li class="nc-feature-list__item">
<span class="nc-feature-list__icon">
<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<circle cx="18" cy="18" r="18">
</circle>
<path d="M12 18L16 22L24 14" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</span>
<span class="nc-feature-list__item-text">Anmeldung mit Benutzername/E-Mail und Passwort</span>
</li>
<li class="nc-feature-list__item">
<span class="nc-feature-list__icon">
<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<circle cx="18" cy="18" r="18">
</circle>
<path d="M12 18L16 22L24 14" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</span>
<span class="nc-feature-list__item-text">Firmenaccount-Login z.B. via Microsoft-Kennung (Entra ID) / LDAP</span>
</li>
<li class="nc-feature-list__item">
<span class="nc-feature-list__icon">
<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<circle cx="18" cy="18" r="18">
</circle>
<path d="M12 18L16 22L24 14" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</span>
<span class="nc-feature-list__item-text">SAML 2.0 / OpenID Connect für unternehmensweites Single-Sign-On</span>
</li>
<li class="nc-feature-list__item">
<span class="nc-feature-list__icon">
<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<circle cx="18" cy="18" r="18">
</circle>
<path d="M12 18L16 22L24 14" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</span>
<span class="nc-feature-list__item-text">Kopplung an bestehende Nutzerkonten von neo workplace</span>
</li>
<li class="nc-feature-list__item">
<span class="nc-feature-list__icon">
<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<circle cx="18" cy="18" r="18">
</circle>
<path d="M12 18L16 22L24 14" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</span>
<span class="nc-feature-list__item-text">Kein separater Account notwendig – ein Account für App und Web (sofern beides benutzt wird)</span>
</li>
</ul>
</div>
</div>
</div>
</section>`,
};

export const MitBildRahmenframeVorgabe = {
  name: 'Mit Bild (Rahmen frame, Vorgabe)',
  render: () => `<!-- von Hand (08.10.2026, Freigabe feature-list): block--block-content--neo-feature-list.html.twig mit field_sg_cards und field_media_frame frame; das Bild baut NeoBehaviors.shotAufbauen (neoFeatureMedia in neo_fe/js/neo-theme.js) am Medienbereich selbst -->
<section class="nc-section nc-feature-list nc-feature-list--with-media nc-feature-list--media-right nc-feature-list--valign-middle">
<div class="nc-container nc-feature-list__inner">
<div class="nc-feature-list__media nc-media-frame nc-shot" data-fl-media="" data-fl-media-init="1" data-nc-shot="none">
<img src="/assets/muster/app-screen.svg" alt="Anmeldemaske" loading="lazy" decoding="async" class="nc-shot__img">
</div>
<div class="nc-feature-list__content">
<div class="nc-section-header nc-section-header--flush">
<span class="nc-section-header__label">Authentifizierung und Login</span>
<h2 class="nc-section-header__title">Sicherer Zugang für jeden Mitarbeitenden</h2>
</div>
<div class="nc-feature-list__items-host">
<ul class="nc-feature-list__items">
<li class="nc-feature-list__item">
<span class="nc-feature-list__icon">
<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<circle cx="18" cy="18" r="18">
</circle>
<path d="M12 18L16 22L24 14" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</span>
<span class="nc-feature-list__item-text">Anmeldung mit Benutzername/E-Mail und Passwort</span>
</li>
</ul>
</div>
</div>
</div>
</section>`,
};

export const Bildvergrernfieldflvergroessernon = {
  name: 'Bild vergrößern (field_fl_vergroessern on)',
  render: () => `<!-- von Hand (08.12.2026): wie „Mit Bild“, dazu Lupe und Lightbox aus block--block-content--neo-feature-list.html.twig (nc-lightbox.html.twig mit einzeln), abgeglichen mit /plattform/workplace in DDEV -->
<section class="nc-section nc-feature-list nc-feature-list--with-media nc-feature-list--media-right nc-feature-list--valign-middle">
<div class="nc-container nc-feature-list__inner">
<div class="nc-feature-list__media nc-media-frame nc-shot" data-fl-media="" data-fl-media-init="1" data-nc-shot="none" data-lightbox-flaeche="">
<img src="/assets/muster/app-screen.svg" alt="Anmeldemaske" loading="lazy" decoding="async" class="nc-shot__img">
<button type="button" class="nc-feature-list__zoom" aria-haspopup="dialog" aria-controls="feature-list-lightbox" aria-label="Bild vergrößern: Anmeldemaske" data-lightbox-src="/assets/muster/app-screen.svg" data-lightbox-breite="1600" data-lightbox-hoehe="1198" data-lightbox-alt="Anmeldemaske" data-lightbox-titel="Anmeldemaske"></button>
</div>
<div class="nc-feature-list__content">
<div class="nc-section-header nc-section-header--flush">
<span class="nc-section-header__label">Authentifizierung und Login</span>
<h2 class="nc-section-header__title">Sicherer Zugang für jeden Mitarbeitenden</h2>
</div>
<div class="nc-feature-list__items-host">
<ul class="nc-feature-list__items">
<li class="nc-feature-list__item">
<span class="nc-feature-list__icon">
<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<circle cx="18" cy="18" r="18">
</circle>
<path d="M12 18L16 22L24 14" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
</path>
</svg>
</span>
<span class="nc-feature-list__item-text">Anmeldung mit Benutzername/E-Mail und Passwort</span>
</li>
</ul>
</div>
</div>
</div>
<dialog class="nc-lightbox" id="feature-list-lightbox" aria-label="Bildansicht" data-lightbox-anker=""><div class="nc-lightbox__inner">
<div class="nc-lightbox__bar">
<span style="margin-inline-end: auto;"></span><span class="nc-lightbox__zoom"><button type="button" class="nc-lightbox__button" data-lightbox-action="zoom-out" aria-label="Verkleinern"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12l14 0"/></svg></button><output class="nc-lightbox__zoom-level">100 %</output><button type="button" class="nc-lightbox__button" data-lightbox-action="zoom-in" aria-label="Vergrößern"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg></button><button type="button" class="nc-lightbox__button" data-lightbox-action="fit" aria-label="Einpassen"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10"/><path d="M7 12v-3h3"/><path d="M17 12v3h-3"/></svg></button></span>
<button type="button" class="nc-lightbox__button" data-lightbox-action="close" aria-label="Schließen"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg></button>
</div>
<div class="nc-lightbox__stage">
<div class="nc-lightbox__layer"><img class="nc-lightbox__image" alt="" draggable="false"></div>
<button type="button" class="nc-lightbox__minimap" aria-label="Minikarte: Ausschnitt wählen" hidden><img alt=""><span class="nc-lightbox__minimap-frame"></span></button>
</div>
<div class="nc-lightbox__caption"><h2 class="nc-lightbox__heading"></h2><p class="nc-lightbox__text"></p></div></div></dialog>
</section>`,
};
