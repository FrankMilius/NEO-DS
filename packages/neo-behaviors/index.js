// @ts-check
// ==========================================================================
// neo-behaviors — Verhalten der NEO-Bauteile (Plan v3, Phase 2)
// ==========================================================================
// Eine Quelle fuer Drupal, Doku und Theme-Konfigurator (Entscheidung
// 01.10.2026). Das Soll steht im Recipe (`keyboard`, `events`, State-Regeln);
// die Tests in tests/behaviors/ pruefen es dagegen.
//
//   import { anbinden, abbinden } from 'neo-behaviors'
//   const aufraeumen = anbinden(document)        // oder ein Teilbereich
//
// Drupal (Library mit dieser Datei als Modul):
//   Drupal.behaviors.neoBehaviors = {
//     attach: (context) => NeoBehaviors.anbinden(context),
//     detach: (context, settings, trigger) => { if (trigger === 'unload') NeoBehaviors.abbinden(context) }
//   }
// ==========================================================================
import { bindeAlle, loeseAlle } from './kern.js'
import { tabs } from './tabs.js'
import { akkordeon } from './accordion.js'
import { select } from './select.js'
import { suche } from './suche.js'
import { segmentedControl } from './segmented-control.js'
import { toggleGroup } from './toggle-group.js'
import { schalter } from './switch.js'
import { rating } from './rating.js'
import { eingabe } from './input.js'
import { dropdownMenu } from './dropdown-menu.js'
import { popover } from './popover.js'
import { tooltip } from './tooltip.js'
import { modal } from './modal.js'
import { drawer } from './drawer.js'
import { alertDialog } from './alert-dialog.js'
import { breadcrumb } from './breadcrumb.js'
import { treeview } from './treeview.js'
import { navigationMenu } from './navigation-menu.js'
import { toolbar } from './toolbar.js'
import { sidebar } from './sidebar.js'
import { navigationTabMega } from './navigation-tab-mega.js'
import { toast } from './toast.js'
import { notification } from './notification.js'
import { alert } from './alert.js'
import { banner } from './banner.js'
import { codeSnippet } from './code-snippet.js'
import { button } from './button.js'
import { shell } from './shell.js'
import { mobileDrawer } from './mobile-drawer.js'
import { tableInfoModal } from './table-info-modal.js'
import { tableBlock } from './table-block.js'
import { multiselect } from './multiselect.js'
import { chapterNav } from './chapter-nav.js'
import { referencePage } from './reference-page.js'
import { expandingPanels } from './expanding-panels.js'
import { featureAccordion } from './feature-accordion.js'
import { shot } from './shot.js'
import { solutionTabs } from './solution-tabs.js'
import { gallery } from './gallery.js'
import { marquee } from './marquee.js'
import { logoFilter } from './logo-filter.js'
import { storyFilter } from './story-filter.js'
import { fadeGallery } from './fade-gallery.js'
import { carousel } from './carousel.js'
import { productShowcase } from './product-showcase.js'
import { testimonialGrid } from './testimonial-grid.js'
import { video } from './video.js'
import { timeline } from './timeline.js'
import { heroTom } from './hero-tom.js'
import { heroWortwechsel } from './hero-wortwechsel.js'
import { footer } from './footer.js'
import { form } from './form.js'
import { einblenden } from './einblenden.js'
import { contentFeed } from './content-feed.js'
import { teilen } from './teilen.js'
import { lightbox } from './lightbox.js'

export { setzeIndikator } from './segmented-control.js'
export { shotAufbauen, shotBauen, setzeFokus, shotSchaerfe, shotKasten } from './shot.js'
export { einbettung as videoEinbettung } from './video.js'
export { EINBLENDEN_RECIPES } from './einblenden.js'

/** Alle Behaviors, Schluessel = Recipe-ID. */
export const BEHAVIORS = Object.freeze({
  tabs,
  accordion: akkordeon,
  select,
  search: suche,
  'segmented-control': segmentedControl,
  'toggle-group': toggleGroup,
  switch: schalter,
  // vor Toolbar/Gruppen: Umschaltknoepfe sind innere Bauteile
  button,
  rating,
  input: eingabe,
  // Website-Bauteil (Entscheidung 06.10.2026): in Drupal nur per nur
  multiselect,
  'dropdown-menu': dropdownMenu,
  popover,
  tooltip,
  modal,
  drawer,
  'alert-dialog': alertDialog,
  // Website-Bauteile aus dem Drupal-Theme (Entscheidung 06.10.2026): binden
  // in Drupal nur, wenn drupalSettings.neoBehaviors.nur sie nennt
  'mobile-drawer': mobileDrawer,
  'table-info-modal': tableInfoModal,
  // Website-Bauteil (Plan v4, Phase 5, 12.10.2026): Tabellen-Block —
  // Scroll-Grenze, benannte Scroll-Region bei Ueberlauf, Schatten. Die
  // Tabelle rendert neo_fe im Twig. In Drupal nur per nur
  'table-block': tableBlock,
  breadcrumb,
  treeview,
  'navigation-menu': navigationMenu,
  toolbar,
  sidebar,
  'navigation-tab-mega': navigationTabMega,
  // Website-Bauteil (Entscheidung 06.10.2026): in Drupal nur per nur
  'chapter-nav': chapterNav,
  // Website-Bauteil (Entscheidung Abschluss 08.10.2026): in Drupal nur per nur
  'reference-page': referencePage,
  'expanding-panels': expandingPanels,
  'feature-accordion': featureAccordion,
  // Website-Bauteil (Plan v4, Phase 1, 09.10.2026): Solution-Tabs und
  // Tab-Nav (gleiche Wurzel). Nach den Inhaltsmodulen der Tab-Nav
  // (expanding-panels, multiselect) — aeussere Bauteile zuletzt. In Drupal
  // nur per nur
  'solution-tabs': solutionTabs,
  // Website-Bauteile (Plan v4, Phase 2, 12.10.2026): Galerie (Blaettern,
  // Punkte als Tabs, Autoplay-Knopf) und Laufband (Pause-Knopf; auch das
  // Logo-Laufband der logo-wall). In Drupal nur per nur
  gallery,
  marquee,
  // Website component (22.11.2026): sector filter of the logo wall. In
  // Drupal only via nur
  'logo-filter': logoFilter,
  // Website component (I30, 02.12.2026): industry filter of the
  // success-story grid. In Drupal only via nur
  'story-filter': storyFilter,
  // Website-Bauteile (Plan v4, Phase 6a, 12.10.2026): Ueberblend-Galerie
  // (Tabs-Muster) und Karussell (Punkte mit aria-current, Nachfuehren beim
  // Wischen) — die beiden Darstellungen des Blocks neo_fade_gallery. In
  // Drupal nur per nur
  'fade-gallery': fadeGallery,
  carousel,
  // Website-Bauteil (Plan v4, Phase 6a, 12.10.2026, E8 = a): Product-Showcase
  // mit zwei Modi — Auswahl (Optionen, seit Phase 7 Akkordeon-Muster) und
  // Stationen (Geraete-Strecke, vorher neo-device-scroll.js). In Drupal nur
  // per nur
  'product-showcase': productShowcase,
  // Website-Bauteil (Plan v4, Phase 6a, 12.10.2026): Karussell des
  // Testimonial-Grids (Vor/Zurueck, Enden gesperrt). In Drupal nur per nur
  'testimonial-grid': testimonialGrid,
  // Website-Bauteil (Plan v4, Phase 3, 12.10.2026, E5): dekorative
  // Hintergrundvideos mit Pause-Knopf und Video-Fassade (click-to-play).
  // Vor den Bloecken, die es enthalten, ohne eigene Tastatur. In Drupal nur
  // per nur
  video,
  // Website-Bauteile (Plan v4, Phase 6b, 12.10.2026): Verhalten an fertigem
  // Markup aus neo-theme.js. In Drupal nur per nur
  timeline,
  'hero-tom': heroTom,
  // Website-Bauteil (I19 Phase 2, 24.11.2026): Hero-Variante Wortwechsel —
  // Takt, Laufleiste, Start/Pause, Rahmen-Ausgleich und Fuellen. Soll im
  // Recipe hero (BEHAVIORS['hero-wortwechsel'].recipes). In Drupal nur per nur
  'hero-wortwechsel': heroWortwechsel,
  footer,
  // Website-Bauteil (Plan v4, Phase 8, 13.10.2026): Pruefung der
  // Formulare (Felder im Twig, vorher NeoForm.renderFields), Zusammenfassung
  // statt role="alert" je Feld. In Drupal nur per nur
  form,
  // Hilfs-Behavior ohne eigenes Recipe (Soll in card-grid, bento-grid,
  // logo-wall: BEHAVIORS.einblenden.recipes)
  einblenden,
  // Website-Bauteil (I11 Phase 2, 19.11.2026): „Mehr laden“ im Content
  // Feed haengt die Karten der naechsten Seite an. In Drupal nur per nur
  'content-feed': contentFeed,
  // Website-Bauteil (I15 Phase 3, 22.11.2026): Teilen-Leiste — Web Share,
  // Link kopieren und die Blase an einer markierten Textstelle. In Drupal
  // nur per nur
  'share-bar': teilen,
  // Website-Bauteil (I29 Phase 2, 02.12.2026): Lightbox — Bild gross
  // ansehen (natives dialog), Blaettern, Zoom, Gesten, Direktlink. In
  // Drupal nur per nur
  lightbox,
  // Medien-Bauteil der Website (Entscheidung 07.10.2026): in Drupal nur per nur
  shot,
  toast,
  notification,
  alert,
  banner,
  'code-snippet': codeSnippet,
  // zuletzt: die Shell ist das aeusserste Bauteil (Drawer der Mobil-Lage)
  shell
})

/** Recipe-IDs mit Verhalten — die Arena bietet fuer sie „Ausprobieren" an. */
export const MIT_VERHALTEN = Object.freeze(Object.keys(BEHAVIORS))

/**
 * Recipe-IDs, die Drupal nur bindet, wenn `drupalSettings.neoBehaviors.nur`
 * sie ausdruecklich nennt (Behavior mit `nurAusdruecklich: true`). Das sind
 * die Website-Bauteile, deren Verhalten heute noch neo-theme.js liefert —
 * ein Aufruf ohne `nur` soll es nicht doppelt binden (Entscheidung
 * 06.10.2026). anbinden()/abbinden() ohne `nur` binden weiter alle.
 */
export const NUR_AUSDRUECKLICH = Object.freeze(Object.keys(BEHAVIORS).filter((id) => /** @type {any} */ (BEHAVIORS[id]).nurAusdruecklich === true))

/**
 * Bindet alle (oder die genannten) Behaviors im Bereich. Mehrfaches Aufrufen
 * ist harmlos: jede Wurzel wird nur einmal gebunden.
 * @param {ParentNode & Node} bereich
 * @param {string[]} [nur] Recipe-IDs
 * @returns {() => void} Aufraeumen
 */
export function anbinden (bereich, nur) {
  return bindeAlle(bereich, waehle(nur))
}

/** @param {ParentNode & Node} bereich @param {string[]} [nur] */
export function abbinden (bereich, nur) {
  loeseAlle(bereich, waehle(nur))
}

// Immer in der Reihenfolge von BEHAVIORS: aeussere Bauteile (z. B. die
// Toolbar um eine Toggle-Group) binden nach den inneren und setzen ihren
// roving tabindex zuletzt.
function waehle (nur) {
  return Object.keys(BEHAVIORS).filter((id) => !nur || nur.includes(id)).map((id) => BEHAVIORS[id])
}
