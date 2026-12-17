/*! neo-behaviors 0.32.2 — NEO Design System. Gebaut aus packages/neo-behaviors (scripts/baue-behaviors.mjs). Nicht von Hand aendern. */
(() => {
  // packages/neo-behaviors/kern.js
  var GEBUNDEN = /* @__PURE__ */ new WeakMap();
  function bindeAlle(bereich, behaviors) {
    const neu = [];
    for (const b of behaviors) {
      for (const wurzel of finde(bereich, b.selektor)) {
        let liste = GEBUNDEN.get(wurzel);
        if (!liste) {
          liste = /* @__PURE__ */ new Map();
          GEBUNDEN.set(wurzel, liste);
        }
        if (liste.has(b.id)) continue;
        const steuerung = new AbortController();
        liste.set(b.id, steuerung);
        wurzel.setAttribute("data-neo-behavior", [...liste.keys()].join(" "));
        b.binde(wurzel, steuerung.signal);
        neu.push([wurzel, b.id]);
      }
    }
    return () => {
      for (const [w, id] of neu) loese(w, id);
    };
  }
  function loeseAlle(bereich, behaviors) {
    for (const b of behaviors) for (const wurzel of finde(bereich, b.selektor)) loese(wurzel, b.id);
  }
  function loese(wurzel, id) {
    const liste = GEBUNDEN.get(wurzel);
    const steuerung = liste == null ? void 0 : liste.get(id);
    if (!steuerung) return;
    steuerung.abort();
    liste.delete(id);
    if (liste.size) wurzel.setAttribute("data-neo-behavior", [...liste.keys()].join(" "));
    else wurzel.removeAttribute("data-neo-behavior");
  }
  function finde(bereich, selektor) {
    const treffer = [];
    if (bereich instanceof Element && bereich.matches(selektor)) treffer.push(bereich);
    if ("querySelectorAll" in bereich) treffer.push(...bereich.querySelectorAll(selektor));
    return (
      /** @type {HTMLElement[]} */
      treffer
    );
  }
  function sende(el, name, detail) {
    el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
  }
  function nachbar(liste, aktuell, schritt) {
    const bedienbar = liste.filter((e) => !e.hasAttribute("disabled") && e.getAttribute("aria-disabled") !== "true");
    if (!bedienbar.length) return null;
    const i = bedienbar.indexOf(aktuell);
    return bedienbar[(i + schritt + bedienbar.length) % bedienbar.length];
  }
  function ersterBedienbar(liste, vonHinten = false) {
    const bedienbar = liste.filter((e) => !e.hasAttribute("disabled") && e.getAttribute("aria-disabled") !== "true");
    return vonHinten ? bedienbar.at(-1) : bedienbar[0];
  }
  function zielFuerTaste(key, liste, aktuell, richtung = "beide") {
    const vor = richtung === "horizontal" ? ["ArrowRight"] : richtung === "vertikal" ? ["ArrowDown"] : ["ArrowRight", "ArrowDown"];
    const zurueck = richtung === "horizontal" ? ["ArrowLeft"] : richtung === "vertikal" ? ["ArrowUp"] : ["ArrowLeft", "ArrowUp"];
    if (vor.includes(key)) return nachbar(liste, aktuell, 1);
    if (zurueck.includes(key)) return nachbar(liste, aktuell, -1);
    if (key === "Home") return ersterBedienbar(liste) || null;
    if (key === "End") return ersterBedienbar(liste, true) || null;
    return null;
  }
  var FOKUSSIERBAR = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), summary';
  function fokussierbare(bereich) {
    return (
      /** @type {HTMLElement[]} */
      [...bereich.querySelectorAll(FOKUSSIERBAR)].filter((e) => !e.closest("[hidden], [inert]") && e.getAttribute("aria-hidden") !== "true")
    );
  }
  function fokusFalle(e, bereich) {
    if (e.key !== "Tab") return;
    const liste = fokussierbare(bereich);
    if (!liste.length) {
      e.preventDefault();
      return;
    }
    const erstes = liste[0];
    const letztes = liste.at(-1);
    const aktiv = (
      /** @type {HTMLElement|null} */
      bereich.ownerDocument.activeElement
    );
    const drin = aktiv && bereich.contains(aktiv);
    if (e.shiftKey && (aktiv === erstes || !drin)) {
      e.preventDefault();
      letztes.focus();
    } else if (!e.shiftKey && (aktiv === letztes || !drin)) {
      e.preventDefault();
      erstes.focus();
    }
  }
  function gesperrt(el) {
    return !!el && (el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true");
  }

  // packages/neo-behaviors/tabs.js
  var tabs = {
    id: "tabs",
    selektor: ".nc-tabs",
    binde(wurzel, signal) {
      const liste = wurzel.querySelector(".nc-tabs__list");
      if (!liste) return;
      const ausloeser = () => (
        /** @type {HTMLElement[]} */
        [...liste.querySelectorAll(".nc-tabs__trigger")]
      );
      const vertikal = liste.getAttribute("aria-orientation") === "vertical" || wurzel.classList.contains("nc-tabs--vertical");
      const manuell = wurzel.dataset.neoTabs === "manuell";
      const aktiviere = (tab) => {
        if (!tab || tab.hasAttribute("disabled") || tab.getAttribute("aria-disabled") === "true") return;
        const alle = ausloeser();
        const vorher = alle.find((t) => t.getAttribute("aria-selected") === "true");
        if (vorher === tab) return;
        for (const t of alle) {
          const an = t === tab;
          t.classList.toggle("is-active", an);
          t.setAttribute("aria-selected", String(an));
          t.tabIndex = an ? 0 : -1;
          const panel = t.getAttribute("aria-controls") && wurzel.querySelector("#" + CSS.escape(t.getAttribute("aria-controls")));
          if (panel) {
            panel.classList.toggle("is-active", an);
            panel.hidden = !an;
          }
        }
        sende(wurzel, "tab-change", { value: tab.id || tab.textContent.trim(), previousValue: vorher ? vorher.id || vorher.textContent.trim() : null });
      };
      liste.addEventListener("click", (e) => {
        const tab = (
          /** @type {HTMLElement} */
          e.target.closest(".nc-tabs__trigger")
        );
        if (tab && liste.contains(tab)) aktiviere(tab);
      }, { signal });
      liste.addEventListener("keydown", (e) => {
        const tab = (
          /** @type {HTMLElement} */
          e.target.closest(".nc-tabs__trigger")
        );
        if (!tab) return;
        const alle = ausloeser();
        const vor = vertikal ? "ArrowDown" : "ArrowRight";
        const zurueck = vertikal ? "ArrowUp" : "ArrowLeft";
        let ziel = null;
        if (e.key === vor) ziel = nachbar(alle, tab, 1);
        else if (e.key === zurueck) ziel = nachbar(alle, tab, -1);
        else if (e.key === "Home") ziel = ersterBedienbar(alle);
        else if (e.key === "End") ziel = ersterBedienbar(alle, true);
        else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          aktiviere(tab);
          return;
        }
        if (!ziel) return;
        e.preventDefault();
        ziel.focus();
        if (!manuell) aktiviere(ziel);
      }, { signal });
    }
  };

  // packages/neo-behaviors/gallery.js
  var TEXTE = {
    de: { pause: "Galerie pausieren", play: "Galerie abspielen" },
    en: { pause: "Pause gallery", play: "Play gallery" }
  };
  var SYMBOL = '<svg class="nc-gallery__autoplay-pause" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg><svg class="nc-gallery__autoplay-play" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><polygon points="6,4 20,12 6,20"/></svg>';
  var VORGABE_MS = 6e3;
  var zaehler = 0;
  function spracheVon(el) {
    var _a;
    const lang = (((_a = el.closest("[lang]")) == null ? void 0 : _a.getAttribute("lang")) || "").trim().toLowerCase();
    return !lang || lang === "de" || lang.startsWith("de-") ? "de" : "en";
  }
  function dauerAus(el, eigenschaft, vorgabe) {
    const ansicht = el.ownerDocument.defaultView;
    let roh = "";
    try {
      roh = (ansicht == null ? void 0 : ansicht.getComputedStyle(el).getPropertyValue(eigenschaft)) || "";
    } catch {
      roh = "";
    }
    if (!roh.trim()) roh = el.style.getPropertyValue(eigenschaft);
    const m = /^\s*([\d.]+)\s*(ms|s)?\s*$/.exec(roh || "");
    if (!m) return vorgabe;
    const zahl = parseFloat(m[1]);
    if (!(zahl > 0)) return vorgabe;
    return m[2] === "ms" ? zahl : zahl * 1e3;
  }
  function reduzierteBewegung(el) {
    var _a, _b;
    const ansicht = el.ownerDocument.defaultView;
    return !!((_b = (_a = ansicht == null ? void 0 : ansicht.matchMedia) == null ? void 0 : _a.call(ansicht, "(prefers-reduced-motion: reduce)")) == null ? void 0 : _b.matches);
  }
  var gallery = {
    id: "gallery",
    selektor: ".nc-gallery",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const spur = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-gallery__track")
      );
      const slides = spur ? (
        /** @type {HTMLElement[]} */
        [...spur.querySelectorAll(":scope > .nc-gallery__slide")]
      ) : [];
      if (!spur || !slides.length) return;
      const dok = wurzel.ownerDocument;
      const ansicht = dok.defaultView || window;
      const fade = wurzel.classList.contains("nc-gallery--fade");
      const nav = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-gallery__nav")
      );
      const punkte = nav ? (
        /** @type {HTMLElement[]} */
        [...nav.querySelectorAll(".nc-gallery__nav-dot")].slice(0, slides.length)
      ) : [];
      const zurueck = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector("[data-gallery-prev], .nc-gallery__paddle--prev")
      );
      const vor = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector("[data-gallery-next], .nc-gallery__paddle--next")
      );
      const basis = wurzel.id || "nc-gallery-" + ++zaehler;
      const vergebeneIds = [];
      slides.forEach((s, i) => {
        if (!s.id) {
          s.id = `${basis}-slide-${i}`;
          vergebeneIds.push(s);
        }
        const p = punkte[i];
        if (!p) return;
        if (!p.id) {
          p.id = `${basis}-tab-${i}`;
          vergebeneIds.push(p);
        }
        p.setAttribute("role", "tab");
        p.setAttribute("aria-controls", s.id);
      });
      let index = Math.max(0, slides.findIndex((s) => s.classList.contains("is-active")));
      function zeige(i) {
        index = i;
        slides.forEach((s, j) => {
          const an = j === i;
          s.classList.toggle("is-active", an);
          s.inert = !an;
          if (an) s.removeAttribute("aria-hidden");
          else s.setAttribute("aria-hidden", "true");
        });
        punkte.forEach((p, j) => {
          const an = j === i;
          p.classList.toggle("is-active", an);
          p.setAttribute("aria-selected", String(an));
          p.tabIndex = an ? 0 : -1;
        });
        if (!fade) spur.style.transform = `translate3d(-${i * 100}%, 0, 0)`;
      }
      zeige(index);
      function waehle2(i, fokus) {
        const n = slides.length;
        const ziel = (i % n + n) % n;
        const vorher = index;
        if (ziel !== vorher) {
          zeige(ziel);
          sende(wurzel, "gallery-change", { index: ziel, previousIndex: vorher });
        }
        if (fokus) fokus.focus();
      }
      const autoplay = wurzel.dataset.autoplay === "on";
      const reduziert = reduzierteBewegung(wurzel);
      let knopf = (
        /** @type {HTMLButtonElement|null} */
        wurzel.querySelector(".nc-gallery__autoplay")
      );
      const knopfVorher = knopf ? { hidden: knopf.hidden, label: knopf.getAttribute("aria-label"), playing: knopf.getAttribute("data-playing") } : null;
      let angelegt = false;
      let laeuft = false;
      let spielt = false;
      let schalte = () => {
      };
      if (autoplay && !reduziert) {
        if (!knopf) {
          knopf = dok.createElement("button");
          knopf.type = "button";
          knopf.className = "nc-gallery__autoplay";
          knopf.innerHTML = SYMBOL;
          wurzel.append(knopf);
          angelegt = true;
        }
        const k = knopf;
        k.hidden = false;
        const texte = TEXTE[spracheVon(wurzel)];
        const textPause = k.dataset.textPause || texte.pause;
        const textPlay = k.dataset.textPlay || texte.play;
        const dauer = dauerAus(wurzel, "--nc-gallery-autoplay-interval", VORGABE_MS);
        let maus = false;
        let fokus = false;
        const Beobachter = (
          /** @type {any} */
          globalThis.IntersectionObserver || /** @type {any} */
          ansicht.IntersectionObserver
        );
        let sichtbar = typeof Beobachter !== "function";
        let timer = 0;
        let rest = dauer;
        let start = 0;
        laeuft = true;
        const zeigeKnopf = () => {
          k.setAttribute("data-playing", String(laeuft));
          k.setAttribute("aria-label", laeuft ? textPause : textPlay);
          wurzel.classList.toggle("is-stopped", !laeuft);
        };
        const plane = () => {
          clearTimeout(timer);
          start = Date.now();
          timer = setTimeout(() => {
            timer = 0;
            waehle2(index + 1, null);
            rest = dauer;
            plane();
          }, rest);
        };
        const stimme = (grund, immer = false) => {
          const soll = laeuft && !maus && !fokus && sichtbar;
          wurzel.classList.toggle("is-paused", laeuft && !soll);
          spur.setAttribute("aria-live", soll ? "off" : "polite");
          if (soll === spielt) {
            if (immer) sende(wurzel, "gallery-autoplay", { playing: soll, reason: grund });
            return;
          }
          spielt = soll;
          if (soll) plane();
          else {
            clearTimeout(timer);
            timer = 0;
            rest = Math.max(0, rest - (Date.now() - start));
          }
          sende(wurzel, "gallery-autoplay", { playing: soll, reason: grund });
        };
        schalte = (an, grund) => {
          if (laeuft === an) return;
          laeuft = an;
          if (an) {
            rest = dauer;
            maus = false;
            fokus = false;
          }
          zeigeKnopf();
          stimme(grund, true);
        };
        zeigeKnopf();
        k.addEventListener("click", () => schalte(!laeuft, "knopf"), { signal });
        wurzel.addEventListener("mouseenter", () => {
          maus = true;
          stimme("hover");
        }, { signal });
        wurzel.addEventListener("mouseleave", () => {
          maus = false;
          stimme("hover");
        }, { signal });
        const fokusDrin = (ziel) => !!ziel && wurzel.contains(ziel) && !k.contains(ziel);
        wurzel.addEventListener("focusin", (e) => {
          fokus = fokusDrin(e.target);
          stimme("fokus");
        }, { signal });
        wurzel.addEventListener("focusout", (e) => {
          fokus = fokusDrin(
            /** @type {FocusEvent} */
            e.relatedTarget
          );
          stimme("fokus");
        }, { signal });
        let beobachter = null;
        if (!sichtbar) {
          beobachter = new Beobachter((eintraege) => {
            for (const e of eintraege) sichtbar = e.isIntersecting;
            stimme("ausser-sicht");
          }, { threshold: 0.3 });
          beobachter.observe(wurzel);
        }
        stimme("ausser-sicht");
        signal.addEventListener("abort", () => {
          clearTimeout(timer);
          beobachter == null ? void 0 : beobachter.disconnect();
        });
      } else {
        if (knopf) knopf.hidden = true;
        spur.setAttribute("aria-live", "polite");
      }
      signal.addEventListener("abort", () => {
        wurzel.classList.remove("is-paused", "is-stopped");
        spur.removeAttribute("aria-live");
        for (const el of vergebeneIds) el.removeAttribute("id");
        if (angelegt) knopf == null ? void 0 : knopf.remove();
        else if (knopf && knopfVorher) {
          knopf.hidden = knopfVorher.hidden;
          if (knopfVorher.label === null) knopf.removeAttribute("aria-label");
          else knopf.setAttribute("aria-label", knopfVorher.label);
          if (knopfVorher.playing === null) knopf.removeAttribute("data-playing");
          else knopf.setAttribute("data-playing", knopfVorher.playing);
        }
      });
      const hand = (i, fokus = null) => {
        schalte(false, "wahl");
        waehle2(i, fokus);
      };
      zurueck == null ? void 0 : zurueck.addEventListener("click", () => hand(index - 1), { signal });
      vor == null ? void 0 : vor.addEventListener("click", () => hand(index + 1), { signal });
      nav == null ? void 0 : nav.addEventListener("click", (e) => {
        var _a, _b;
        const p = (
          /** @type {HTMLElement} */
          (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-gallery__nav-dot")
        );
        const i = punkte.indexOf(
          /** @type {HTMLElement} */
          p
        );
        if (i >= 0) hand(i);
      }, { signal });
      wurzel.addEventListener("keydown", (e) => {
        var _a;
        const ziel = (
          /** @type {HTMLElement} */
          e.target
        );
        if (e.key === "Escape") {
          if (laeuft) schalte(false, "escape");
          return;
        }
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        const punkt = punkte.includes(ziel) ? ziel : null;
        if (punkt) {
          const naechster = zielFuerTaste(e.key, punkte, punkt, "horizontal");
          if (!naechster) return;
          e.preventDefault();
          hand(punkte.indexOf(naechster), naechster);
          return;
        }
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        if ((_a = ziel.closest) == null ? void 0 : _a.call(ziel, ".nc-gallery__slide")) return;
        e.preventDefault();
        hand(index + (e.key === "ArrowRight" ? 1 : -1));
      }, { signal });
    }
  };

  // packages/neo-behaviors/accordion.js
  var TEXTE2 = {
    de: { expand: "Alle aufklappen", collapse: "Alle zuklappen" },
    en: { expand: "Expand all", collapse: "Collapse all" }
  };
  var ABSTAND = 16;
  var WARTEN = 100;
  var akkordeon = {
    id: "accordion",
    selektor: ".nc-accordion",
    binde(wurzel, signal) {
      const eintraege = () => (
        /** @type {HTMLDetailsElement[]} */
        [...wurzel.querySelectorAll(":scope > .nc-accordion__item, :scope > * > .nc-accordion__item")]
      );
      const koepfe = () => eintraege().map((e) => (
        /** @type {HTMLElement} */
        e.querySelector(".nc-accordion__trigger")
      )).filter(Boolean);
      const einzeln = wurzel.dataset.neoAccordion === "einzeln";
      wurzel.addEventListener("toggle", (e) => {
        var _a;
        const item = (
          /** @type {HTMLDetailsElement} */
          e.target
        );
        if (!((_a = item.classList) == null ? void 0 : _a.contains("nc-accordion__item"))) return;
        if (einzeln && item.open) {
          for (const andere of eintraege()) if (andere !== item && andere.open) andere.open = false;
        }
        sende(wurzel, "accordion-toggle", { itemId: item.id || null, open: item.open });
      }, { signal, capture: true });
      wurzel.addEventListener("click", (e) => {
        var _a, _b;
        const kopf = (
          /** @type {HTMLElement} */
          (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-accordion__trigger")
        );
        if ((kopf == null ? void 0 : kopf.getAttribute("aria-disabled")) === "true" && wurzel.contains(kopf)) e.preventDefault();
      }, { signal });
      wurzel.addEventListener("keydown", (e) => {
        const kopf = (
          /** @type {HTMLElement} */
          e.target.closest(".nc-accordion__trigger")
        );
        if (!kopf) return;
        const alle = koepfe();
        let ziel = null;
        if (e.key === "ArrowDown") ziel = nachbar(alle, kopf, 1);
        else if (e.key === "ArrowUp") ziel = nachbar(alle, kopf, -1);
        else if (e.key === "Home") ziel = ersterBedienbar(alle);
        else if (e.key === "End") ziel = ersterBedienbar(alle, true);
        if (!ziel) return;
        e.preventDefault();
        ziel.focus();
      }, { signal });
      sprungziel(wurzel, signal, eintraege);
      mitscrollen(wurzel, signal, eintraege);
      alleUmschalten(wurzel, signal, eintraege);
    }
  };
  var art = (el) => (
    /** @type {ScrollBehavior} */
    reduzierteBewegung(el) ? "auto" : "smooth"
  );
  function sprungziel(wurzel, signal, eintraege) {
    const dok = wurzel.ownerDocument;
    const ansicht = dok.defaultView;
    if (!ansicht) return;
    const oeffne = () => {
      let kennung = ansicht.location.hash.slice(1);
      try {
        kennung = decodeURIComponent(kennung);
      } catch {
      }
      if (!kennung) return;
      const ziel = (
        /** @type {HTMLElement|null} */
        [...wurzel.querySelectorAll(".nc-accordion__item")].find((e) => e.id === kennung) || null
      );
      if (!ziel || ziel.closest(".nc-accordion") !== wurzel || !eintraege().includes(
        /** @type {HTMLDetailsElement} */
        ziel
      )) return;
      for (let el = (
        /** @type {HTMLElement|null} */
        ziel
      ); el; el = el.parentElement) {
        if (el.tagName === "DETAILS") el.open = true;
      }
      ziel.scrollIntoView({ behavior: art(wurzel), block: "start" });
      sende(wurzel, "accordion-target", { itemId: ziel.id });
    };
    ansicht.addEventListener("hashchange", oeffne, { signal });
    dok.addEventListener("click", (e) => {
      var _a, _b;
      const a = (
        /** @type {HTMLAnchorElement|null} */
        /** @type {HTMLElement} */
        (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, 'a[href*="#"]')
      );
      if (!a || e.defaultPrevented) return;
      let url;
      try {
        url = new URL(a.href, ansicht.location.href);
      } catch {
        return;
      }
      if (!url.hash || url.hash !== ansicht.location.hash || url.pathname !== ansicht.location.pathname) return;
      ansicht.requestAnimationFrame(() => {
        if (!signal.aborted) oeffne();
      });
    }, { signal });
    if (ansicht.location.hash) {
      const bild = ansicht.requestAnimationFrame(oeffne);
      signal.addEventListener("abort", () => ansicht.cancelAnimationFrame(bild));
    }
  }
  function mitscrollen(wurzel, signal, eintraege) {
    if (!wurzel.closest('[data-behavior="single-scroll"]')) return;
    const dok = wurzel.ownerDocument;
    const ansicht = dok.defaultView;
    if (!ansicht) return;
    const uhren = /* @__PURE__ */ new Map();
    signal.addEventListener("abort", () => {
      for (const u of uhren.values()) ansicht.clearTimeout(u);
    });
    wurzel.addEventListener("toggle", (e) => {
      const item = (
        /** @type {HTMLDetailsElement} */
        e.target
      );
      if (!item.open || !eintraege().includes(item)) return;
      if (uhren.has(item)) ansicht.clearTimeout(uhren.get(item));
      uhren.set(item, ansicht.setTimeout(() => {
        uhren.delete(item);
        const kopf = item.querySelector(".nc-accordion__trigger");
        if (!kopf) return;
        const nav = (
          /** @type {HTMLElement|null} */
          dok.querySelector(".site-header[data-neo-nav]")
        );
        const oben = (nav && nav.offsetHeight || 0) + ABSTAND;
        const r = kopf.getBoundingClientRect();
        if (r.top >= oben && r.bottom <= ansicht.innerHeight) return;
        ansicht.scrollTo({ top: Math.max(0, r.top + ansicht.scrollY - oben), behavior: art(wurzel) });
      }, WARTEN));
    }, { signal, capture: true });
  }
  function alleUmschalten(wurzel, signal, eintraege) {
    var _a;
    if (!wurzel.id) return;
    const knoepfe = (
      /** @type {HTMLElement[]} */
      [...wurzel.ownerDocument.querySelectorAll("[data-neo-accordion-toggle-all]")].filter((k) => k.getAttribute("aria-controls") === wurzel.id)
    );
    for (const knopf of knoepfe) {
      const beschriftung = (
        /** @type {HTMLElement|null} */
        knopf.querySelector("[data-label-auf]")
      );
      const vorher = { text: (_a = beschriftung == null ? void 0 : beschriftung.textContent) != null ? _a : null, expanded: knopf.getAttribute("aria-expanded") };
      const texte = TEXTE2[spracheVon(knopf)];
      const textAuf = knopf.dataset.textExpand || texte.expand;
      const textZu = knopf.dataset.textCollapse || texte.collapse;
      const nachfuehren = () => {
        const liste = eintraege();
        const alleOffen = liste.length > 0 && liste.every((e) => e.open);
        knopf.setAttribute("aria-expanded", String(alleOffen));
        if (beschriftung) beschriftung.textContent = alleOffen ? textZu : textAuf;
      };
      knopf.addEventListener("click", () => {
        const auf = knopf.getAttribute("aria-expanded") !== "true";
        for (const e of eintraege()) e.open = auf;
        nachfuehren();
        sende(wurzel, "accordion-toggle-all", { open: auf });
      }, { signal });
      wurzel.addEventListener("toggle", nachfuehren, { signal, capture: true });
      signal.addEventListener("abort", () => {
        if (beschriftung && vorher.text !== null) beschriftung.textContent = vorher.text;
        if (vorher.expanded === null) knopf.removeAttribute("aria-expanded");
        else knopf.setAttribute("aria-expanded", vorher.expanded);
      });
      nachfuehren();
    }
  }

  // packages/neo-behaviors/select.js
  var select = {
    id: "select",
    selektor: ".nc-select-wrapper",
    binde(wurzel, signal) {
      const feld = (
        /** @type {HTMLSelectElement|null} */
        wurzel.querySelector("select.nc-select")
      );
      if (!feld || feld.multiple) return;
      const setze = (offen) => wurzel.classList.toggle("is-open", offen);
      feld.addEventListener("mousedown", () => {
        if (!feld.disabled) setze(!wurzel.classList.contains("is-open"));
      }, { signal });
      feld.addEventListener("keydown", (e) => {
        if (e.key === "Escape" || e.key === "Tab") setze(false);
        else if (e.key === "ArrowDown" && e.altKey || e.key === "F4" || (e.key === " " || e.key === "Enter") && !wurzel.classList.contains("is-open")) setze(true);
      }, { signal });
      feld.addEventListener("change", () => setze(false), { signal });
      feld.addEventListener("blur", () => setze(false), { signal });
    }
  };

  // packages/neo-behaviors/suche.js
  var escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var suche = {
    id: "search",
    selektor: ".nc-search",
    binde(wurzel, signal) {
      const feld = (
        /** @type {HTMLInputElement|null} */
        wurzel.querySelector(".nc-search__input")
      );
      const liste = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-search__results")
      );
      if (!feld || !liste) return;
      const eintraege = () => (
        /** @type {HTMLElement[]} */
        [...liste.querySelectorAll(".nc-search__item")]
      );
      for (const e of eintraege()) {
        const label = (
          /** @type {HTMLElement} */
          e.querySelector(".nc-search__item-label") || e
        );
        if (!label.dataset.neoText) label.dataset.neoText = label.textContent;
      }
      let leer = (
        /** @type {HTMLElement|null} */
        liste.querySelector(".nc-search__empty")
      );
      if (document.activeElement !== feld) {
        liste.hidden = true;
        feld.setAttribute("aria-expanded", "false");
      }
      const offen = () => !liste.hidden;
      const setze = (an) => {
        if (offen() === an) return;
        liste.hidden = !an;
        feld.setAttribute("aria-expanded", String(an));
        if (!an) markiere(null);
        sende(wurzel, "search-open", { open: an });
      };
      const markiere = (eintrag) => {
        var _a;
        for (const e of eintraege()) e.setAttribute("aria-selected", String(e === eintrag));
        if (eintrag == null ? void 0 : eintrag.id) feld.setAttribute("aria-activedescendant", eintrag.id);
        else feld.removeAttribute("aria-activedescendant");
        (_a = eintrag == null ? void 0 : eintrag.scrollIntoView) == null ? void 0 : _a.call(eintrag, { block: "nearest" });
      };
      const filtere = () => {
        const q = feld.value.trim().toLowerCase();
        let sichtbar = 0;
        for (const e of eintraege()) {
          const label = (
            /** @type {HTMLElement} */
            e.querySelector(".nc-search__item-label") || e
          );
          const text2 = label.dataset.neoText || "";
          const pos = q ? text2.toLowerCase().indexOf(q) : -1;
          const zeigen = !q || pos >= 0;
          e.hidden = !zeigen;
          if (zeigen) sichtbar++;
          if (q && pos >= 0) label.innerHTML = escHtml(text2.slice(0, pos)) + '<span class="nc-search__highlight">' + escHtml(text2.slice(pos, pos + q.length)) + "</span>" + escHtml(text2.slice(pos + q.length));
          else label.textContent = text2;
        }
        for (const g2 of liste.querySelectorAll(".nc-search__group")) {
          g2.hidden = ![...g2.querySelectorAll(".nc-search__item")].some((e) => !/** @type {HTMLElement} */
          e.hidden);
        }
        if (!sichtbar && eintraege().length) {
          if (!leer) {
            leer = document.createElement("div");
            leer.className = "nc-search__empty";
            liste.append(leer);
          }
          leer.textContent = `Keine Treffer für „${feld.value.trim()}“`;
          leer.hidden = false;
        } else if (leer && eintraege().length) leer.hidden = true;
        markiere(null);
      };
      feld.addEventListener("focus", () => setze(true), { signal });
      feld.addEventListener("input", () => {
        setze(true);
        filtere();
      }, { signal });
      feld.addEventListener("keydown", (e) => {
        const sichtbare = eintraege().filter((x) => !x.hidden);
        const aktuell = sichtbare.find((x) => x.getAttribute("aria-selected") === "true");
        if (e.key === "Escape") {
          setze(false);
          return;
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          setze(true);
          if (!sichtbare.length) return;
          const i = aktuell ? sichtbare.indexOf(aktuell) : -1;
          const n = e.key === "ArrowDown" ? (i + 1) % sichtbare.length : i < 0 ? sichtbare.length - 1 : (i - 1 + sichtbare.length) % sichtbare.length;
          markiere(sichtbare[n]);
        } else if (e.key === "Enter" && aktuell) {
          e.preventDefault();
          feld.value = /** @type {HTMLElement} */
          (aktuell.querySelector(".nc-search__item-label") || aktuell).dataset.neoText || aktuell.textContent.trim();
          sende(wurzel, "search-select", { value: feld.value });
          setze(false);
        }
      }, { signal });
      liste.addEventListener("mousedown", (e) => e.preventDefault(), { signal });
      liste.addEventListener("click", (e) => {
        const eintrag = (
          /** @type {HTMLElement} */
          e.target.closest(".nc-search__item")
        );
        if (!eintrag) return;
        e.preventDefault();
        feld.value = /** @type {HTMLElement} */
        (eintrag.querySelector(".nc-search__item-label") || eintrag).dataset.neoText || eintrag.textContent.trim();
        sende(wurzel, "search-select", { value: feld.value });
        setze(false);
      }, { signal });
      wurzel.addEventListener("focusout", (e) => {
        if (!wurzel.contains(
          /** @type {Node} */
          e.relatedTarget
        )) setze(false);
      }, { signal });
      const bereich = wurzel.querySelector(".nc-search__scope-trigger");
      const menue = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-search__scope-menu")
      );
      if (bereich && menue) {
        bereich.addEventListener("click", () => {
          const an = menue.hidden;
          menue.hidden = !an;
          bereich.setAttribute("aria-expanded", String(an));
        }, { signal });
      }
    }
  };

  // packages/neo-behaviors/segmented-control.js
  var SEGMENT = ".nc-segmented-control__item";
  function setzeIndikator(leiste) {
    const gewaehlt = (
      /** @type {HTMLElement|null} */
      leiste.querySelector(`${SEGMENT}[aria-checked="true"], ${SEGMENT}[aria-pressed="true"]`)
    );
    if (!gewaehlt || !leiste.querySelector(".nc-segmented-control__indicator")) return;
    leiste.style.setProperty("--_indicator-left", `${gewaehlt.offsetLeft}px`);
    leiste.style.setProperty("--_indicator-width", `${gewaehlt.offsetWidth}px`);
  }
  function wertVon(el) {
    return el.dataset.value || el.getAttribute("aria-label") || el.textContent.trim();
  }
  var segmentedControl = {
    id: "segmented-control",
    selektor: ".nc-segmented-control",
    binde(wurzel, signal) {
      const segmente = () => (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(SEGMENT)]
      );
      if (!segmente().length) return;
      const attr = (el) => el.getAttribute("role") === "radio" ? "aria-checked" : "aria-pressed";
      const istGewaehlt = (el) => el.getAttribute(attr(el)) === "true";
      const waehle2 = (segment) => {
        var _a;
        if (!segment || gesperrt(segment)) return;
        const alle = segmente();
        const vorher = alle.find(istGewaehlt) || null;
        for (const s of alle) {
          s.setAttribute(attr(s), String(s === segment));
          s.tabIndex = s === segment ? 0 : -1;
        }
        setzeIndikator(wurzel);
        (_a = segment.scrollIntoView) == null ? void 0 : _a.call(segment, { block: "nearest", inline: "nearest" });
        if (vorher !== segment) sende(wurzel, "segment-change", { value: wertVon(segment), previousValue: vorher ? wertVon(vorher) : null });
      };
      const start = segmente().find(istGewaehlt) || segmente().find((s) => !gesperrt(s));
      for (const s of segmente()) s.tabIndex = s === start ? 0 : -1;
      setzeIndikator(wurzel);
      wurzel.addEventListener("click", (e) => {
        const segment = (
          /** @type {HTMLElement} */
          e.target.closest(SEGMENT)
        );
        if (segment && wurzel.contains(segment)) waehle2(segment);
      }, { signal });
      wurzel.addEventListener("keydown", (e) => {
        const segment = (
          /** @type {HTMLElement} */
          e.target.closest(SEGMENT)
        );
        if (!segment) return;
        const ziel = zielFuerTaste(e.key, segmente(), segment);
        if (!ziel) return;
        e.preventDefault();
        ziel.focus();
        waehle2(ziel);
      }, { signal });
      if (typeof ResizeObserver === "function" && wurzel.querySelector(".nc-segmented-control__indicator")) {
        const beobachter = new ResizeObserver(() => setzeIndikator(wurzel));
        beobachter.observe(wurzel);
        signal.addEventListener("abort", () => beobachter.disconnect());
      }
    }
  };

  // packages/neo-behaviors/toggle-group.js
  var KNOPF = ".nc-toggle-group__item";
  var toggleGroup = {
    id: "toggle-group",
    selektor: ".nc-toggle-group",
    binde(wurzel, signal) {
      const knoepfe = () => (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(KNOPF)]
      );
      if (!knoepfe().length) return;
      const einzeln = wurzel.getAttribute("role") === "radiogroup" || knoepfe().some((k) => k.getAttribute("role") === "radio");
      const attr = einzeln ? "aria-checked" : "aria-pressed";
      const an = (k) => k.getAttribute(attr) === "true";
      const melde = (knopf) => sende(wurzel, "toggle-change", { value: wertVon(knopf), selected: an(knopf), values: knoepfe().filter(an).map(wertVon) });
      const waehle2 = (knopf) => {
        if (!knopf || gesperrt(knopf)) return;
        if (!einzeln) {
          knopf.setAttribute(attr, String(!an(knopf)));
          melde(knopf);
          return;
        }
        if (an(knopf)) return;
        for (const k of knoepfe()) {
          k.setAttribute(attr, String(k === knopf));
          k.tabIndex = k === knopf ? 0 : -1;
        }
        melde(knopf);
      };
      if (einzeln) {
        const start = knoepfe().find(an) || knoepfe().find((k) => !gesperrt(k));
        for (const k of knoepfe()) k.tabIndex = k === start ? 0 : -1;
      }
      wurzel.addEventListener("click", (e) => {
        const knopf = (
          /** @type {HTMLElement} */
          e.target.closest(KNOPF)
        );
        if (knopf && wurzel.contains(knopf)) waehle2(knopf);
      }, { signal });
      wurzel.addEventListener("keydown", (e) => {
        const knopf = (
          /** @type {HTMLElement} */
          e.target.closest(KNOPF)
        );
        if (!knopf) return;
        const ziel = zielFuerTaste(e.key, knoepfe(), knopf);
        if (!ziel) return;
        e.preventDefault();
        ziel.focus();
        if (einzeln) waehle2(ziel);
      }, { signal });
    }
  };

  // packages/neo-behaviors/switch.js
  var KNOPF2 = 'button[role="switch"]';
  var schalter = {
    id: "switch",
    selektor: ".nc-switch",
    binde(wurzel, signal) {
      if (!wurzel.querySelector(KNOPF2)) return;
      wurzel.addEventListener("click", (e) => {
        const knopf = (
          /** @type {HTMLElement} */
          e.target.closest(KNOPF2)
        );
        if (!knopf || !wurzel.contains(knopf) || gesperrt(knopf)) return;
        const an = knopf.getAttribute("aria-checked") !== "true";
        knopf.setAttribute("aria-checked", String(an));
        sende(wurzel, "switch-change", { checked: an });
      }, { signal });
    }
  };

  // packages/neo-behaviors/rating.js
  var STUFE = ["nc-rating--sentiment-low", "nc-rating--sentiment-mid", "nc-rating--sentiment-high"];
  function stufe(wert) {
    if (wert <= 2) return STUFE[0];
    if (wert < 4) return STUFE[1];
    return STUFE[2];
  }
  var rating = {
    id: "rating",
    selektor: ".nc-rating",
    binde(wurzel, signal) {
      const radios = () => (
        /** @type {HTMLInputElement[]} */
        [...wurzel.querySelectorAll('input.nc-rating__input[type="radio"]')]
      );
      if (!radios().length) return;
      const sterne = () => radios().filter((r) => !r.classList.contains("nc-rating__input--clear")).sort((a, b) => Number(a.value) - Number(b.value));
      const nullRadio = () => radios().find((r) => r.classList.contains("nc-rating__input--clear") || r.value === "0") || null;
      const labelVon = (r) => {
        var _a;
        return (
          /** @type {HTMLElement|null} */
          (r.id ? wurzel.querySelector(`label[for="${CSS.escape(r.id)}"]`) : null) || (((_a = r.nextElementSibling) == null ? void 0 : _a.classList.contains("nc-rating__item")) ? (
            /** @type {HTMLElement} */
            r.nextElementSibling
          ) : null)
        );
      };
      const aktuellerWert = () => {
        var _a;
        return Number(((_a = radios().find((r) => r.checked)) == null ? void 0 : _a.value) || 0);
      };
      let wert = aktuellerWert();
      const zeige = () => {
        var _a;
        const neu = aktuellerWert();
        for (const r of sterne()) (_a = labelVon(r)) == null ? void 0 : _a.classList.toggle("nc-rating__item--active", Number(r.value) <= neu);
        if (wurzel.classList.contains("nc-rating--sentiment")) {
          wurzel.classList.remove(...STUFE);
          if (neu > 0) wurzel.classList.add(stufe(neu));
        }
        const zahl = wurzel.querySelector(".nc-rating__value");
        if (zahl) zahl.textContent = neu.toFixed(1).replace(".", ",");
        if (neu !== wert) {
          const vorher = wert;
          wert = neu;
          sende(wurzel, "rating-change", { value: neu, previousValue: vorher });
        }
      };
      const setze = (ziel) => {
        if (!ziel || ziel.disabled) return;
        ziel.checked = true;
        ziel.focus();
        zeige();
      };
      wurzel.addEventListener("change", zeige, { signal });
      wurzel.addEventListener("keydown", (e) => {
        const feld = (
          /** @type {HTMLElement} */
          e.target
        );
        if (!(feld instanceof HTMLInputElement) || !feld.classList.contains("nc-rating__input") || gesperrt(feld)) return;
        const liste = sterne();
        const jetzt = aktuellerWert();
        const index = liste.findIndex((r) => Number(r.value) === jetzt);
        let ziel = (
          /** @type {HTMLInputElement|null|undefined} */
          void 0
        );
        if (e.key === "ArrowRight" || e.key === "ArrowUp") ziel = liste[Math.min(index + 1, liste.length - 1)];
        else if (e.key === "ArrowLeft" || e.key === "ArrowDown") ziel = index <= 0 ? nullRadio() : liste[index - 1];
        else if (e.key === "Home") ziel = liste[0];
        else if (e.key === "End") ziel = liste.at(-1);
        if (ziel === void 0) return;
        e.preventDefault();
        setze(ziel);
      }, { signal });
      wurzel.addEventListener("click", (e) => {
        const knopf = (
          /** @type {HTMLElement} */
          e.target.closest(".nc-rating__clear")
        );
        if (!knopf || gesperrt(knopf)) return;
        e.preventDefault();
        setze(nullRadio());
      }, { signal });
      zeige();
    }
  };

  // packages/neo-behaviors/input.js
  var eingabe = {
    id: "input",
    selektor: ".nc-input-wrapper",
    binde(wurzel, signal) {
      const feld = (
        /** @type {HTMLInputElement|null} */
        wurzel.querySelector("input.nc-input")
      );
      if (!feld) return;
      const knopf = wurzel.querySelector(".nc-input__clear");
      const rueckfall = !feld.hasAttribute("placeholder");
      const leer = () => {
        if (rueckfall) feld.dataset.empty = String(feld.value === "");
      };
      if (rueckfall) {
        leer();
        feld.addEventListener("input", leer, { signal });
        feld.addEventListener("change", leer, { signal });
      }
      if (knopf) {
        knopf.addEventListener("click", (e) => {
          if (feld.disabled || feld.readOnly) return;
          e.preventDefault();
          const vorher = feld.value;
          feld.value = "";
          feld.dispatchEvent(new Event("input", { bubbles: true }));
          leer();
          feld.focus();
          if (vorher !== "") sende(wurzel, "input-clear", { previousValue: vorher });
        }, { signal });
      }
      signal.addEventListener("abort", () => {
        if (rueckfall) delete feld.dataset.empty;
      });
    }
  };

  // packages/neo-behaviors/dropdown-menu.js
  var EINTRAG = ".nc-dropdown__item";
  var VERWEILEN = 300;
  var dropdownMenu = {
    id: "dropdown-menu",
    selektor: ".nc-dropdown",
    binde(wurzel, signal) {
      const ausloeser = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-dropdown__trigger")
      );
      const menue = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-dropdown__menu")
      );
      if (!ausloeser || !menue) return;
      const dok = wurzel.ownerDocument;
      const eintraege = (m) => (
        /** @type {HTMLElement[]} */
        [...m.querySelectorAll(EINTRAG)].filter((e) => e.closest(".nc-dropdown__menu") === m)
      );
      const untermenue = (eintrag) => (
        /** @type {HTMLElement|null} */
        eintrag.querySelector(":scope > .nc-dropdown__menu")
      );
      const offen = () => !menue.hidden;
      for (const e of wurzel.querySelectorAll(EINTRAG)) e.tabIndex = -1;
      if (!ausloeser.hasAttribute("aria-haspopup")) ausloeser.setAttribute("aria-haspopup", "true");
      ausloeser.setAttribute("aria-expanded", String(offen()));
      const unterZu = (eintrag) => {
        const u = untermenue(eintrag);
        if (!u || u.hidden) return;
        for (const e of eintraege(u)) if (untermenue(e)) unterZu(e);
        u.hidden = true;
        eintrag.setAttribute("aria-expanded", "false");
      };
      const unterAuf = (eintrag, fokus) => {
        var _a;
        const u = untermenue(eintrag);
        if (!u || gesperrt(eintrag)) return;
        const eltern = (
          /** @type {HTMLElement} */
          eintrag.closest(".nc-dropdown__menu")
        );
        for (const e of eintraege(eltern)) if (e !== eintrag) unterZu(e);
        u.hidden = false;
        eintrag.setAttribute("aria-expanded", "true");
        if (fokus) (_a = ersterBedienbar(eintraege(u))) == null ? void 0 : _a.focus();
      };
      const setze = (an, fokus = null) => {
        var _a;
        if (offen() !== an) {
          menue.hidden = !an;
          ausloeser.setAttribute("aria-expanded", String(an));
          if (!an) for (const e of eintraege(menue)) unterZu(e);
          sende(wurzel, "dropdown-toggle", { open: an });
        }
        if (an && fokus) (_a = ersterBedienbar(eintraege(menue), fokus === "letzter")) == null ? void 0 : _a.focus();
      };
      const schliesse = (fokusZurueck) => {
        if (!offen()) return;
        setze(false);
        if (fokusZurueck) ausloeser.focus();
      };
      const loese2 = (eintrag) => {
        if (gesperrt(eintrag)) return;
        if (untermenue(eintrag)) {
          unterAuf(eintrag, true);
          return;
        }
        const rolle = eintrag.getAttribute("role");
        let checked = null;
        if (rolle === "menuitemradio") {
          const gruppe = eintrag.closest('.nc-dropdown__group, [role="group"]') || eintrag.closest(".nc-dropdown__menu");
          for (const e of eintraege(
            /** @type {HTMLElement} */
            eintrag.closest(".nc-dropdown__menu")
          )) {
            if (e.getAttribute("role") !== "menuitemradio" || !gruppe.contains(e)) continue;
            e.setAttribute("aria-checked", String(e === eintrag));
            e.classList.toggle("nc-dropdown__item--checked", e === eintrag);
          }
          checked = true;
        } else if (rolle === "menuitemcheckbox") {
          checked = eintrag.getAttribute("aria-checked") !== "true";
          eintrag.setAttribute("aria-checked", String(checked));
          eintrag.classList.toggle("nc-dropdown__item--checked", checked);
        }
        const label = eintrag.querySelector(".nc-dropdown__item-label") || eintrag;
        sende(wurzel, "dropdown-select", { value: eintrag.dataset.value || label.textContent.trim(), checked });
        if (rolle !== "menuitemcheckbox") schliesse(true);
      };
      ausloeser.addEventListener("click", () => {
        if (gesperrt(ausloeser)) return;
        if (offen()) schliesse(false);
        else setze(true, "erster");
      }, { signal });
      ausloeser.addEventListener("keydown", (e) => {
        if (gesperrt(ausloeser)) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setze(true, "erster");
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setze(true, "letzter");
        } else if (e.key === "Escape") schliesse(true);
      }, { signal });
      menue.addEventListener("click", (e) => {
        const eintrag = (
          /** @type {HTMLElement} */
          e.target.closest(EINTRAG)
        );
        if (eintrag && menue.contains(eintrag)) loese2(eintrag);
      }, { signal });
      menue.addEventListener("keydown", (e) => {
        const eintrag = (
          /** @type {HTMLElement} */
          e.target.closest(EINTRAG)
        );
        if (!eintrag) return;
        const eigenesMenue = (
          /** @type {HTMLElement} */
          eintrag.closest(".nc-dropdown__menu")
        );
        const elternEintrag = eigenesMenue === menue ? null : (
          /** @type {HTMLElement|null} */
          eigenesMenue.closest(EINTRAG)
        );
        if (e.key === "Escape" || e.key === "ArrowLeft" && elternEintrag) {
          e.preventDefault();
          if (elternEintrag) {
            unterZu(elternEintrag);
            elternEintrag.focus();
          } else schliesse(true);
          return;
        }
        if (e.key === "ArrowRight" && untermenue(eintrag)) {
          e.preventDefault();
          unterAuf(eintrag, true);
          return;
        }
        if (e.key === "Tab") {
          schliesse(false);
          return;
        }
        const ziel = zielFuerTaste(e.key, eintraege(eigenesMenue), eintrag, "vertikal");
        if (!ziel) return;
        e.preventDefault();
        ziel.focus();
      }, { signal });
      let uhr = 0;
      menue.addEventListener("mouseover", (e) => {
        const eintrag = (
          /** @type {HTMLElement} */
          e.target.closest(EINTRAG)
        );
        if (!eintrag) return;
        clearTimeout(uhr);
        uhr = window.setTimeout(() => {
          const eltern = (
            /** @type {HTMLElement} */
            eintrag.closest(".nc-dropdown__menu")
          );
          for (const x of eintraege(eltern)) if (x !== eintrag) unterZu(x);
          if (untermenue(eintrag)) unterAuf(eintrag, false);
        }, VERWEILEN);
      }, { signal });
      signal.addEventListener("abort", () => clearTimeout(uhr));
      dok.addEventListener("click", (e) => {
        if (offen() && !wurzel.contains(
          /** @type {Node} */
          e.target
        )) schliesse(false);
      }, { signal, capture: true });
      wurzel.addEventListener("focusout", (e) => {
        const nach = (
          /** @type {Node|null} */
          e.relatedTarget
        );
        if (nach && !wurzel.contains(nach)) schliesse(false);
      }, { signal });
    }
  };

  // packages/neo-behaviors/popover.js
  var OEFFNEN_NACH = 300;
  var SCHLIESSEN_NACH = 200;
  var popover = {
    id: "popover",
    selektor: ".nc-popover",
    binde(wurzel, signal) {
      const ausloeser = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-popover__trigger")
      );
      const panel = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-popover__panel")
      );
      if (!ausloeser || !panel) return;
      const dok = wurzel.ownerDocument;
      const hover = wurzel.classList.contains("nc-popover--hover-trigger");
      if (hover && !panel.hidden && !wurzel.contains(dok.activeElement)) panel.hidden = true;
      const lichtAus = () => wurzel.dataset.lightDismiss !== "false" && !panel.querySelector("form, input, select, textarea");
      const offen = () => !panel.hidden;
      if (!ausloeser.hasAttribute("aria-haspopup")) ausloeser.setAttribute("aria-haspopup", "dialog");
      ausloeser.setAttribute("aria-expanded", String(offen()));
      wurzel.classList.toggle("is-open", offen());
      const setze = (an, grund) => {
        if (offen() === an) return;
        panel.hidden = !an;
        wurzel.classList.toggle("is-open", an);
        ausloeser.setAttribute("aria-expanded", String(an));
        sende(wurzel, "popover-toggle", { open: an, reason: grund });
        if (an && !hover) {
          const feld = panel.querySelector("input:not([disabled]), select:not([disabled]), textarea:not([disabled])");
          const ziel = (
            /** @type {HTMLElement|null} */
            feld || fokussierbare(panel)[0] || null
          );
          if (ziel) ziel.focus();
          else {
            panel.tabIndex = -1;
            panel.focus();
          }
        }
      };
      const schliesse = (grund, fokusZurueck) => {
        if (!offen()) return;
        const warDrin = panel.contains(dok.activeElement);
        setze(false, grund);
        if (fokusZurueck || warDrin) ausloeser.focus();
      };
      ausloeser.addEventListener("click", () => {
        if (gesperrt(ausloeser)) return;
        if (offen()) schliesse("trigger", false);
        else setze(true, "trigger");
      }, { signal });
      wurzel.addEventListener("keydown", (e) => {
        if (!offen()) return;
        if (e.key === "Escape") {
          e.preventDefault();
          schliesse("escape", true);
          return;
        }
        if (!hover && e.key === "Tab" && panel.contains(
          /** @type {Node} */
          e.target
        )) fokusFalle(e, panel);
      }, { signal });
      panel.addEventListener("click", (e) => {
        if (
          /** @type {HTMLElement} */
          e.target.closest(".nc-popover__close")
        ) schliesse("close-button", true);
      }, { signal });
      dok.addEventListener("click", (e) => {
        if (offen() && lichtAus() && !wurzel.contains(
          /** @type {Node} */
          e.target
        )) schliesse("outside", false);
      }, { signal, capture: true });
      if (hover) {
        let uhr = 0;
        const spaeter = (fn, ms) => {
          clearTimeout(uhr);
          uhr = window.setTimeout(fn, ms);
        };
        wurzel.addEventListener("mouseenter", () => spaeter(() => setze(true, "hover"), OEFFNEN_NACH), { signal });
        wurzel.addEventListener("mouseleave", () => spaeter(() => {
          if (!wurzel.contains(dok.activeElement)) setze(false, "hover");
        }, SCHLIESSEN_NACH), { signal });
        ausloeser.addEventListener("focus", () => {
          clearTimeout(uhr);
          setze(true, "focus");
        }, { signal });
        wurzel.addEventListener("focusout", (e) => {
          const nach = (
            /** @type {Node|null} */
            e.relatedTarget
          );
          if (!nach || !wurzel.contains(nach)) setze(false, "focus");
        }, { signal });
        signal.addEventListener("abort", () => clearTimeout(uhr));
      }
    }
  };

  // packages/neo-behaviors/tooltip.js
  var laufendeNummer = 0;
  var tooltip = {
    id: "tooltip",
    selektor: ".nc-tooltip",
    binde(wurzel, signal) {
      const inhalt = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-tooltip__content")
      );
      if (!inhalt) return;
      const dok = wurzel.ownerDocument;
      const ausloeser = (
        /** @type {HTMLElement|null} */
        [...wurzel.children].find((k) => k !== inhalt) || null
      );
      if (!inhalt.id) inhalt.id = `neo-tooltip-${++laufendeNummer}`;
      if (!inhalt.getAttribute("role")) inhalt.setAttribute("role", "tooltip");
      if (ausloeser) {
        const ids = (ausloeser.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
        if (!ids.includes(inhalt.id)) ausloeser.setAttribute("aria-describedby", [...ids, inhalt.id].join(" "));
      }
      let maus = false;
      const fokus = () => wurzel.contains(dok.activeElement);
      const freigeben = () => {
        if (!maus && !fokus()) inhalt.hidden = false;
      };
      wurzel.addEventListener("mouseenter", () => {
        maus = true;
      }, { signal });
      wurzel.addEventListener("mouseleave", () => {
        maus = false;
        freigeben();
      }, { signal });
      wurzel.addEventListener("focusout", (e) => {
        const nach = (
          /** @type {Node|null} */
          e.relatedTarget
        );
        if (!nach || !wurzel.contains(nach)) {
          if (!maus) inhalt.hidden = false;
        }
      }, { signal });
      dok.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || inhalt.hidden || !(maus || fokus())) return;
        inhalt.hidden = true;
        sende(wurzel, "tooltip-dismiss", { reason: "escape" });
      }, { signal });
      signal.addEventListener("abort", () => {
        inhalt.hidden = false;
      });
    }
  };

  // packages/neo-behaviors/_dialog.js
  function dialogBehavior(art2) {
    return {
      id: art2.id,
      selektor: art2.selektor,
      /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
      binde(wurzel, signal) {
        var _a, _b;
        const dialog = (
          /** @type {HTMLDialogElement} */
          wurzel
        );
        if (typeof dialog.showModal !== "function") return;
        const dok = dialog.ownerDocument;
        let zurueck = (
          /** @type {HTMLElement|null} */
          null
        );
        let grund = (
          /** @type {string|null} */
          null
        );
        const oeffne = (ausloeser) => {
          var _a2, _b2;
          if (dialog.open) return;
          zurueck = ausloeser;
          (_a2 = art2.vorOeffnen) == null ? void 0 : _a2.call(art2, dialog, ausloeser);
          dialog.showModal();
          const eigen = (_b2 = art2.fokusZiel) == null ? void 0 : _b2.call(art2, dialog);
          if (eigen) eigen.focus();
          else {
            const ziel = (
              /** @type {HTMLElement|null} */
              dialog.querySelector("[autofocus]") || fokussierbare(dialog)[0]
            );
            if (ziel && !dialog.contains(dok.activeElement)) ziel.focus();
          }
          sende(dialog, `${art2.praefix}-open`, art2.oeffnenDetail ? art2.oeffnenDetail(dialog) : {});
        };
        let schliesstGerade = false;
        const schliesse = (warum) => {
          var _a2;
          if (!dialog.open || schliesstGerade) return;
          const zu = () => {
            schliesstGerade = false;
            if (!dialog.open) return;
            grund = warum;
            dialog.close();
          };
          const warte = ((_a2 = art2.vorSchliessen) == null ? void 0 : _a2.call(art2, dialog, warum)) || 0;
          if (warte > 0) {
            schliesstGerade = true;
            (dok.defaultView || window).setTimeout(zu, warte);
          } else zu();
        };
        dok.addEventListener("click", (e) => {
          var _a2, _b2;
          const knopf = (
            /** @type {HTMLElement} */
            (_b2 = (_a2 = e.target).closest) == null ? void 0 : _b2.call(_a2, "[aria-controls]")
          );
          if (!knopf || !dialog.id || knopf.getAttribute("aria-controls") !== dialog.id || dialog.contains(knopf)) return;
          if (knopf.hasAttribute("disabled") || knopf.getAttribute("aria-disabled") === "true") return;
          e.preventDefault();
          oeffne(
            /** @type {HTMLElement} */
            knopf
          );
        }, { signal });
        dialog.addEventListener("keydown", (e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            schliesse("escape");
          } else fokusFalle(e, dialog);
        }, { signal });
        dialog.addEventListener("cancel", (e) => {
          e.preventDefault();
          schliesse("escape");
        }, { signal });
        dialog.addEventListener("click", (e) => {
          const ziel = (
            /** @type {HTMLElement} */
            e.target
          );
          if (ziel === dialog) {
            const r = dialog.getBoundingClientRect();
            const draussen = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            if (draussen && art2.hintergrundSchliesst(dialog)) schliesse("overlay-click");
            return;
          }
          const warum = art2.aktion ? art2.aktion(ziel, dialog) : ziel.closest(`${art2.schliessen}, [data-action="close"], [data-action="cancel"]`) ? "close-button" : null;
          if (warum) schliesse(warum);
        }, { signal });
        dialog.addEventListener("close", () => {
          const reason = grund || "programmatic";
          sende(dialog, `${art2.praefix}-close`, art2.schliessDetail ? art2.schliessDetail(reason) : { reason });
          grund = null;
          if (zurueck && zurueck.isConnected) zurueck.focus();
          zurueck = null;
        }, { signal });
        (_a = art2.scroll) == null ? void 0 : _a.call(art2, dialog, signal);
        (_b = art2.verbinde) == null ? void 0 : _b.call(art2, dialog, { oeffne, schliesse });
      }
    };
  }

  // packages/neo-behaviors/modal.js
  var modal = dialogBehavior({
    id: "modal",
    selektor: "dialog.nc-modal",
    praefix: "modal",
    schliessen: ".nc-modal__close",
    hintergrundSchliesst: (d) => d.dataset.backdropClose === "true",
    scroll(dialog, signal) {
      const body = dialog.querySelector(".nc-modal__body");
      if (!body || !dialog.classList.contains("nc-modal--scrollable")) return;
      const pruefe = () => {
        dialog.classList.toggle("is-scrolled-top", body.scrollTop > 0);
        dialog.classList.toggle("is-scrolled-bottom", body.scrollTop + body.clientHeight < body.scrollHeight - 1);
      };
      body.addEventListener("scroll", pruefe, { signal, passive: true });
      dialog.addEventListener("modal-open", pruefe, { signal });
    }
  });

  // packages/neo-behaviors/drawer.js
  var drawer = dialogBehavior({
    id: "drawer",
    selektor: "dialog.nc-drawer",
    praefix: "drawer",
    schliessen: ".nc-drawer__close",
    hintergrundSchliesst: () => true,
    scroll(dialog, signal) {
      const inhalt = dialog.querySelector(".nc-drawer__content");
      if (!inhalt) return;
      inhalt.addEventListener("scroll", () => dialog.classList.toggle("is-scrolled", inhalt.scrollTop > 0), { signal, passive: true });
    }
  });

  // packages/neo-behaviors/alert-dialog.js
  var OHNE_KNOPF = ["escape", "programmatic"];
  var alertDialog = dialogBehavior({
    id: "alert-dialog",
    selektor: "dialog.nc-alert-dialog",
    praefix: "alert-dialog",
    schliessen: "[data-action]",
    hintergrundSchliesst: () => false,
    schliessDetail: (reason) => ({ reason, action: OHNE_KNOPF.includes(reason) ? null : reason, open: false }),
    fokusZiel: (dialog) => {
      const bedienbar = fokussierbare(dialog).filter((e) => !gesperrt(e));
      const markiert = bedienbar.find((e) => e.hasAttribute("autofocus"));
      if (markiert) return markiert;
      const abbrechen = (
        /** @type {HTMLElement|null} */
        dialog.querySelector('[data-action="cancel"]')
      );
      return abbrechen && !gesperrt(abbrechen) ? abbrechen : bedienbar[0] || fokussierbare(dialog)[0] || null;
    },
    aktion: (ziel, dialog) => {
      const knopf = (
        /** @type {HTMLElement|null} */
        ziel.closest("[data-action]")
      );
      if (!knopf || !dialog.contains(knopf) || gesperrt(knopf)) return null;
      const wert = knopf.getAttribute("data-action") || null;
      if (wert === "confirm" && dialog.getAttribute("data-close") === "manuell") {
        sende(dialog, "alert-dialog-close", { reason: "confirm", action: "confirm", open: true });
        return null;
      }
      return wert;
    }
  });

  // packages/neo-behaviors/breadcrumb.js
  var EINTRAG2 = ".nc-breadcrumb__dropdown-item";
  var breadcrumb = {
    id: "breadcrumb",
    selektor: ".nc-breadcrumb",
    binde(wurzel, signal) {
      const knopf = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-breadcrumb__ellipsis")
      );
      const menue = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-breadcrumb__dropdown")
      );
      if (!knopf || !menue) return;
      const dok = wurzel.ownerDocument;
      const huelle = (
        /** @type {HTMLElement} */
        knopf.closest(".nc-breadcrumb__ellipsis-wrap") || knopf.parentElement || wurzel
      );
      const eintraege = () => (
        /** @type {HTMLElement[]} */
        [...menue.querySelectorAll(EINTRAG2)]
      );
      const offen = () => menue.classList.contains("is-open");
      for (const e of eintraege()) e.tabIndex = -1;
      if (!knopf.hasAttribute("aria-haspopup")) knopf.setAttribute("aria-haspopup", "true");
      knopf.setAttribute("aria-expanded", String(offen()));
      const setze = (an, fokus = null) => {
        var _a;
        if (offen() !== an) {
          menue.classList.toggle("is-open", an);
          knopf.setAttribute("aria-expanded", String(an));
          sende(wurzel, "breadcrumb-toggle", { open: an });
        }
        if (an && fokus) (_a = ersterBedienbar(eintraege(), fokus === "letzter")) == null ? void 0 : _a.focus();
      };
      const schliesse = (fokusZurueck) => {
        if (!offen()) return;
        setze(false);
        if (fokusZurueck) knopf.focus();
      };
      knopf.addEventListener("click", () => {
        if (gesperrt(knopf)) return;
        if (offen()) schliesse(false);
        else setze(true, "erster");
      }, { signal });
      knopf.addEventListener("keydown", (e) => {
        if (gesperrt(knopf)) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setze(true, "erster");
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setze(true, "letzter");
        } else if (e.key === "Escape") schliesse(true);
      }, { signal });
      menue.addEventListener("keydown", (e) => {
        const eintrag = (
          /** @type {HTMLElement} */
          e.target.closest(EINTRAG2)
        );
        if (!eintrag) return;
        if (e.key === "Escape") {
          e.preventDefault();
          schliesse(true);
          return;
        }
        if (e.key === "Tab") {
          schliesse(false);
          return;
        }
        const ziel = zielFuerTaste(e.key, eintraege(), eintrag, "vertikal");
        if (!ziel) return;
        e.preventDefault();
        ziel.focus();
      }, { signal });
      menue.addEventListener("click", (e) => {
        if (
          /** @type {HTMLElement} */
          e.target.closest(EINTRAG2)
        ) schliesse(false);
      }, { signal });
      dok.addEventListener("click", (e) => {
        if (offen() && !huelle.contains(
          /** @type {Node} */
          e.target
        )) schliesse(false);
      }, { signal, capture: true });
      huelle.addEventListener("focusout", (e) => {
        const nach = (
          /** @type {Node|null} */
          e.relatedTarget
        );
        if (nach && !huelle.contains(nach)) schliesse(false);
      }, { signal });
    }
  };

  // packages/neo-behaviors/treeview.js
  var EINTRAG3 = ".nc-treeview__item";
  var AKTION = ".nc-treeview__action";
  var zaehler2 = 0;
  var NIE_IM_TAB = ".nc-treeview__toggle, .nc-treeview__checkbox, .nc-treeview__link, .nc-treeview__drag-handle";
  var treeview = {
    id: "treeview",
    selektor: ".nc-treeview",
    binde(wurzel, signal) {
      var _a, _b, _c;
      const baum = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector('[role="tree"]') || wurzel.querySelector(".nc-treeview__list")
      );
      if (!baum) return;
      const mehrfach = baum.getAttribute("aria-multiselectable") === "true" || wurzel.classList.contains("nc-treeview--checkboxes");
      const alle = () => (
        /** @type {HTMLElement[]} */
        [...baum.querySelectorAll(EINTRAG3)]
      );
      const zeile = (li) => (
        /** @type {HTMLElement|null} */
        li.querySelector(":scope > .nc-treeview__node")
      );
      const eltern = (li) => {
        var _a2;
        const p = (
          /** @type {HTMLElement|null} */
          ((_a2 = li.parentElement) == null ? void 0 : _a2.closest(EINTRAG3)) || null
        );
        return p && baum.contains(p) ? p : null;
      };
      const kinder = (li) => alle().filter((x) => eltern(x) === li);
      const zweig = (li) => li.hasAttribute("aria-expanded");
      const offen = (li) => li.getAttribute("aria-expanded") === "true";
      const gesperrtE = (li) => gesperrt(li) || li.classList.contains("nc-treeview__item--disabled");
      const sichtbar = (li) => {
        for (let p = eltern(li); p; p = eltern(p)) if (!offen(p)) return false;
        return true;
      };
      const bedienbar = () => alle().filter((li) => sichtbar(li) && !gesperrtE(li) && zeile(li));
      const wertVon2 = (li) => {
        var _a2, _b2;
        return li.dataset.value || (((_b2 = (_a2 = zeile(li)) == null ? void 0 : _a2.querySelector(".nc-treeview__label, .nc-treeview__link")) == null ? void 0 : _b2.textContent) || "").trim();
      };
      const gewaehlt = (li) => li.getAttribute(mehrfach ? "aria-checked" : "aria-selected") === "true";
      const aktionen = (li) => {
        var _a2;
        return (
          /** @type {HTMLElement[]} */
          [...((_a2 = zeile(li)) == null ? void 0 : _a2.querySelectorAll(AKTION)) || []]
        );
      };
      const kinderBox = (li) => (
        /** @type {HTMLElement|null} */
        li.querySelector(":scope > .nc-treeview__children, :scope > .nc-treeview__list")
      );
      const eintragVon = (el) => {
        var _a2;
        return (
          /** @type {HTMLElement|null} */
          ((_a2 = el == null ? void 0 : el.closest) == null ? void 0 : _a2.call(el, EINTRAG3)) || null
        );
      };
      const tabStopp = (li, fokus = false) => {
        for (const x of alle()) {
          x.tabIndex = x === li ? 0 : -1;
          for (const a of aktionen(x)) a.tabIndex = x === li ? 0 : -1;
        }
        if (fokus) li.focus();
      };
      const moegliche = bedienbar();
      const start = moegliche.find((li) => {
        var _a2;
        return li.getAttribute("tabindex") === "0" || ((_a2 = zeile(li)) == null ? void 0 : _a2.getAttribute("tabindex")) === "0";
      }) || moegliche.find(gewaehlt) || moegliche[0];
      for (const li of alle()) {
        (_a = zeile(li)) == null ? void 0 : _a.removeAttribute("tabindex");
        for (const el of ((_b = zeile(li)) == null ? void 0 : _b.querySelectorAll(NIE_IM_TAB)) || []) el.tabIndex = -1;
      }
      if (start) tabStopp(start);
      for (const li of alle()) {
        if (li.hasAttribute("aria-label") || li.hasAttribute("aria-labelledby")) continue;
        const name = (
          /** @type {HTMLElement|null} */
          ((_c = zeile(li)) == null ? void 0 : _c.querySelector(".nc-treeview__label, .nc-treeview__link")) || null
        );
        if (!name) continue;
        if (!name.id) name.id = `nc-treeview-name-${++zaehler2}`;
        li.setAttribute("aria-labelledby", name.id);
      }
      if (!mehrfach) {
        for (const li of alle()) if (!li.hasAttribute("aria-selected")) li.setAttribute("aria-selected", "false");
      }
      const klappe = (li, an) => {
        if (!zweig(li) || gesperrtE(li) || offen(li) === an) return;
        li.setAttribute("aria-expanded", String(an));
        if (!an) {
          const box = kinderBox(li);
          const aktiv = wurzel.ownerDocument.activeElement;
          const stopp = alle().find((x) => x.tabIndex === 0);
          if (box && aktiv && box.contains(aktiv)) tabStopp(li, true);
          else if (box && stopp && box.contains(stopp)) tabStopp(li);
        }
        sende(wurzel, "treeview-toggle", { value: wertVon2(li), expanded: an });
      };
      const melde = (li) => sende(wurzel, "treeview-select", { value: wertVon2(li), selected: gewaehlt(li), values: alle().filter(gewaehlt).map(wertVon2) });
      const setzeHaken = (li, wert) => {
        var _a2;
        li.setAttribute("aria-checked", wert);
        const box = (
          /** @type {HTMLInputElement|null} */
          ((_a2 = zeile(li)) == null ? void 0 : _a2.querySelector(".nc-treeview__checkbox")) || null
        );
        if (box) {
          box.checked = wert === "true";
          box.indeterminate = wert === "mixed";
        }
      };
      const hake = (li) => {
        const neu = li.getAttribute("aria-checked") === "true" ? "false" : "true";
        for (const x of [li, ...li.querySelectorAll(EINTRAG3)]) if (!gesperrtE(
          /** @type {HTMLElement} */
          x
        )) setzeHaken(x, neu);
        for (let p = eltern(li); p; p = eltern(p)) {
          const werte = new Set(kinder(p).map((k) => k.getAttribute("aria-checked") || "false"));
          setzeHaken(p, werte.size === 1 ? [...werte][0] : "mixed");
        }
        melde(li);
      };
      const waehle2 = (li) => {
        if (gesperrtE(li)) return;
        if (mehrfach) {
          hake(li);
          return;
        }
        if (gewaehlt(li)) return;
        for (const x of alle()) {
          x.setAttribute("aria-selected", String(x === li));
          x.classList.toggle("nc-treeview__item--selected", x === li);
        }
        melde(li);
      };
      baum.addEventListener("keydown", (e) => {
        var _a2, _b2;
        const ziel0 = (
          /** @type {HTMLElement} */
          e.target
        );
        if ((_a2 = ziel0.closest) == null ? void 0 : _a2.call(ziel0, AKTION)) {
          if (e.key === "Escape") {
            e.preventDefault();
            const li2 = eintragVon(ziel0);
            if (li2) tabStopp(li2, true);
          }
          return;
        }
        if (!((_b2 = ziel0.matches) == null ? void 0 : _b2.call(ziel0, EINTRAG3)) || !baum.contains(ziel0)) return;
        const li = ziel0;
        const z = zeile(li);
        if (!z) return;
        const liste = bedienbar();
        const i = liste.indexOf(li);
        let ziel = null;
        switch (e.key) {
          case "ArrowDown":
            ziel = liste[i + 1] || null;
            break;
          case "ArrowUp":
            ziel = i > 0 ? liste[i - 1] : null;
            break;
          case "Home":
            ziel = liste[0] || null;
            break;
          case "End":
            ziel = liste.at(-1) || null;
            break;
          case "ArrowRight":
            e.preventDefault();
            if (zweig(li) && !offen(li)) klappe(li, true);
            else if (zweig(li)) ziel = kinder(li).find((k) => !gesperrtE(k)) || null;
            break;
          case "ArrowLeft":
            e.preventDefault();
            if (zweig(li) && offen(li)) klappe(li, false);
            else ziel = eltern(li);
            break;
          case "Enter":
          case " ": {
            e.preventDefault();
            waehle2(li);
            const link = (
              /** @type {HTMLElement|null} */
              z.querySelector(".nc-treeview__link")
            );
            if (e.key === "Enter" && link) link.click();
            return;
          }
          default:
            return;
        }
        if (!ziel) return;
        e.preventDefault();
        tabStopp(ziel, true);
      }, { signal });
      baum.addEventListener("click", (e) => {
        const ziel = (
          /** @type {HTMLElement} */
          e.target
        );
        const z = (
          /** @type {HTMLElement|null} */
          ziel.closest(".nc-treeview__node")
        );
        if (!z || !baum.contains(z)) return;
        const li = (
          /** @type {HTMLElement} */
          z.closest(EINTRAG3)
        );
        if (gesperrtE(li)) return;
        if (ziel.closest(".nc-treeview__actions, .nc-treeview__drag-handle")) {
          tabStopp(li);
          return;
        }
        tabStopp(li, true);
        if (ziel.closest(".nc-treeview__toggle")) {
          klappe(li, !offen(li));
          return;
        }
        waehle2(li);
      }, { signal });
      baum.addEventListener("focusin", (e) => {
        const el = (
          /** @type {HTMLElement} */
          e.target
        );
        const li = eintragVon(el);
        if (!li || !baum.contains(li) || li.tabIndex === 0) return;
        if (el === li || el.closest(AKTION)) tabStopp(li);
      }, { signal });
    }
  };

  // packages/neo-behaviors/navigation-menu.js
  var VERWEILEN2 = 150;
  var OBEN = ":scope > .nc-navigation-menu__item > .nc-navigation-menu__trigger, :scope > .nc-navigation-menu__item > .nc-navigation-menu__link--top";
  var LINK = "a[href], button:not([disabled])";
  var laufnummer = 0;
  var navigationMenu = {
    id: "navigation-menu",
    selektor: ".nc-navigation-menu",
    binde(wurzel, signal) {
      const leiste = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-navigation-menu__list")
      );
      if (!leiste) return;
      const dok = wurzel.ownerDocument;
      const zeiger = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-navigation-menu__indicator")
      );
      const perHover = wurzel.dataset.trigger !== "click";
      const oben = () => (
        /** @type {HTMLElement[]} */
        [...leiste.querySelectorAll(OBEN)]
      );
      const istAusloeser = (el) => el.classList.contains("nc-navigation-menu__trigger");
      const ausloeser = () => oben().filter(istAusloeser);
      const panel = (a) => {
        var _a;
        const nachbar2 = (_a = a.parentElement) == null ? void 0 : _a.querySelector(":scope > .nc-navigation-menu__content");
        if (nachbar2) return (
          /** @type {HTMLElement} */
          nachbar2
        );
        const id = a.getAttribute("aria-controls");
        if (!id) return null;
        return (
          /** @type {HTMLElement|null} */
          wurzel.querySelector(`[id="${CSS.escape(id)}"]`) || dok.getElementById(id)
        );
      };
      const name = (a) => {
        var _a;
        return (((_a = a.querySelector("span")) == null ? void 0 : _a.textContent) || a.textContent || "").trim();
      };
      const links = (a) => {
        const p = panel(a);
        return p ? (
          /** @type {HTMLElement[]} */
          [...p.querySelectorAll(LINK)]
        ) : [];
      };
      let offen = (
        /** @type {HTMLElement|null} */
        null
      );
      let uhr = 0;
      for (const a of ausloeser()) {
        const p = panel(a);
        if (!p) continue;
        if (!p.id) p.id = `nc-navigation-menu-panel-${++laufnummer}`;
        a.setAttribute("aria-controls", p.id);
        const auf = a.getAttribute("aria-expanded") === "true" && !offen;
        a.setAttribute("aria-expanded", String(auf));
        p.hidden = !auf;
        if (auf) offen = a;
      }
      const zeigerAuf = (a) => {
        if (!zeiger) return;
        if (!a) {
          zeiger.dataset.state = "hidden";
          return;
        }
        const r = a.getBoundingClientRect();
        const n = wurzel.getBoundingClientRect();
        zeiger.dataset.state = "visible";
        zeiger.style.setProperty("--_indicator-left", `${r.left - n.left + r.width / 2 - 5}px`);
        zeiger.style.setProperty("--_indicator-width", "10px");
      };
      if (offen) zeigerAuf(offen);
      const zu = (a) => {
        a.setAttribute("aria-expanded", "false");
        const p = panel(a);
        if (p) p.hidden = true;
      };
      const oeffne = (a) => {
        const p = panel(a);
        clearTimeout(uhr);
        if (!p || a.hasAttribute("disabled") || offen === a) return;
        const vorher = offen;
        const liste = oben();
        if (vorher) zu(vorher);
        offen = a;
        a.setAttribute("aria-expanded", "true");
        if (vorher) p.dataset.motion = liste.indexOf(vorher) < liste.indexOf(a) ? "from-end" : "from-start";
        else delete p.dataset.motion;
        p.hidden = false;
        zeigerAuf(a);
        sende(wurzel, "navigation-menu-change", { value: name(a), previousValue: vorher ? name(vorher) : null });
      };
      const schliesse = (fokusZurueck = false) => {
        clearTimeout(uhr);
        const a = offen;
        if (!a) return;
        offen = null;
        zu(a);
        zeigerAuf(null);
        sende(wurzel, "navigation-menu-change", { value: null, previousValue: name(a) });
        if (fokusZurueck) a.focus();
      };
      wurzel.addEventListener("keydown", (e) => {
        var _a;
        const el = (
          /** @type {HTMLElement} */
          e.target
        );
        if (e.key === "Escape") {
          if (offen) {
            e.preventDefault();
            schliesse(true);
          }
          return;
        }
        if (oben().includes(el)) {
          if (e.key === "ArrowDown" && istAusloeser(el)) {
            e.preventDefault();
            oeffne(el);
            (_a = links(el)[0]) == null ? void 0 : _a.focus();
            return;
          }
          const ziel = zielFuerTaste(e.key, oben(), el, "horizontal");
          if (!ziel) return;
          e.preventDefault();
          ziel.focus();
          return;
        }
        if (offen) {
          const liste = links(offen);
          if (!liste.includes(el)) return;
          const ziel = zielFuerTaste(e.key, liste, el, "vertikal");
          if (!ziel) return;
          e.preventDefault();
          ziel.focus();
        }
      }, { signal });
      leiste.addEventListener("click", (e) => {
        var _a;
        const ziel = (
          /** @type {HTMLElement} */
          e.target
        );
        const a = (
          /** @type {HTMLElement|null} */
          ziel.closest(".nc-navigation-menu__trigger")
        );
        if (a && leiste.contains(a)) {
          if (offen === a) schliesse();
          else oeffne(a);
          return;
        }
        if (offen && ziel.closest("a[href]") && ((_a = panel(offen)) == null ? void 0 : _a.contains(ziel))) schliesse();
      }, { signal });
      let druck = (
        /** @type {HTMLElement|null} */
        null
      );
      leiste.addEventListener("mousedown", (e) => {
        druck = /** @type {HTMLElement} */
        e.target.closest(".nc-navigation-menu__trigger");
        window.setTimeout(() => {
          druck = null;
        }, 0);
      }, { signal });
      wurzel.addEventListener("focusin", (e) => {
        var _a;
        const el = (
          /** @type {HTMLElement} */
          e.target
        );
        if (!offen || ((_a = offen.parentElement) == null ? void 0 : _a.contains(el)) || druck && druck === el) return;
        schliesse();
      }, { signal });
      wurzel.addEventListener("focusout", (e) => {
        const nach = (
          /** @type {Node|null} */
          e.relatedTarget
        );
        if (offen && nach && !wurzel.contains(nach)) schliesse();
      }, { signal });
      const spaeter = (fn) => {
        clearTimeout(uhr);
        uhr = window.setTimeout(fn, VERWEILEN2);
      };
      if (perHover) {
        for (const a of ausloeser()) {
          const item = (
            /** @type {HTMLElement} */
            a.parentElement
          );
          item.addEventListener("mouseenter", () => spaeter(() => oeffne(a)), { signal });
          item.addEventListener("mouseleave", () => spaeter(() => {
            if (offen === a) schliesse();
          }), { signal });
        }
      }
      signal.addEventListener("abort", () => clearTimeout(uhr));
      dok.addEventListener("click", (e) => {
        if (offen && !wurzel.contains(
          /** @type {Node} */
          e.target
        )) schliesse();
      }, { signal, capture: true });
    }
  };

  // packages/neo-behaviors/toolbar.js
  var BEDIENELEMENT = 'button, a[href], input:not([type="hidden"]), select, textarea, [contenteditable="true"], [role="button"], [role="radio"], [role="checkbox"], [role="switch"]';
  var KEIN_FELD = ["button", "submit", "reset", "checkbox", "radio", "image", "file", "color"];
  function istFeld(el) {
    if (el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable || el.getAttribute("contenteditable") === "true") return true;
    return el.tagName === "INPUT" && !KEIN_FELD.includes(
      /** @type {HTMLInputElement} */
      el.type
    );
  }
  function beobachteSticky(wurzel, signal) {
    if (!wurzel.classList.contains("nc-toolbar--sticky")) return;
    const fenster = wurzel.ownerDocument.defaultView;
    const IO = fenster == null ? void 0 : fenster.IntersectionObserver;
    if (typeof IO !== "function") return;
    const vorher = wurzel.classList.contains("is-scrolled");
    const oben = parseFloat(fenster.getComputedStyle(wurzel).top) || 0;
    const beobachter = new IO((eintraege) => {
      for (const e of eintraege) {
        const rahmenOben = e.rootBounds ? e.rootBounds.top : oben + 1;
        wurzel.classList.toggle("is-scrolled", e.intersectionRatio < 1 && e.boundingClientRect.top < rahmenOben);
      }
    }, { rootMargin: `-${oben + 1}px 0px 0px 0px`, threshold: [1] });
    beobachter.observe(wurzel);
    signal.addEventListener("abort", () => {
      beobachter.disconnect();
      wurzel.classList.toggle("is-scrolled", vorher);
    });
  }
  var nameVon = (el) => (el.getAttribute("aria-label") || el.textContent || el.getAttribute("placeholder") || el.getAttribute("name") || "").trim();
  var toolbar = {
    id: "toolbar",
    selektor: ".nc-toolbar",
    binde(wurzel, signal) {
      beobachteSticky(wurzel, signal);
      const elemente = () => (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(BEDIENELEMENT)].filter((e) => !e.hasAttribute("disabled") && !e.closest('[hidden], [inert], [role="menu"], [role="listbox"], [role="dialog"]') && e.closest(".nc-toolbar") === wurzel)
      );
      if (!elemente().length) return;
      const vorher = new Map(elemente().map((e) => [e, e.getAttribute("tabindex")]));
      let aktuell = (
        /** @type {HTMLElement|null} */
        null
      );
      const tabStopp = (el, melden = true) => {
        for (const e of elemente()) e.tabIndex = e === el ? 0 : -1;
        const alt = aktuell;
        aktuell = el;
        if (melden && alt !== el) sende(wurzel, "toolbar-focus", { value: nameVon(el), previousValue: alt ? nameVon(alt) : null });
      };
      tabStopp(elemente().find((e) => !gesperrt(e)) || elemente()[0], false);
      wurzel.addEventListener("keydown", (e) => {
        const el = (
          /** @type {HTMLElement} */
          e.target
        );
        const liste = elemente();
        if (!liste.includes(el)) return;
        if (istFeld(el)) {
          if (e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey) return;
          const bedienbar = liste.filter((x) => x === el || !gesperrt(x));
          const ziel2 = bedienbar[bedienbar.indexOf(el) + (e.shiftKey ? -1 : 1)];
          if (!ziel2) return;
          e.preventDefault();
          tabStopp(ziel2);
          ziel2.focus();
          return;
        }
        const ziel = zielFuerTaste(e.key, liste, el, "horizontal");
        if (!ziel) return;
        e.preventDefault();
        e.stopPropagation();
        tabStopp(ziel);
        ziel.focus();
      }, { signal, capture: true });
      wurzel.addEventListener("focusin", (e) => {
        const el = (
          /** @type {HTMLElement} */
          e.target
        );
        if (el !== aktuell && elemente().includes(el)) tabStopp(el);
      }, { signal });
      wurzel.addEventListener("click", (e) => {
        const el = (
          /** @type {HTMLElement|null} */
          /** @type {HTMLElement} */
          e.target.closest(BEDIENELEMENT)
        );
        if (el && elemente().includes(el)) tabStopp(el);
      }, { signal });
      signal.addEventListener("abort", () => {
        for (const [e, wert] of vorher) {
          if (wert === null) e.removeAttribute("tabindex");
          else e.setAttribute("tabindex", wert);
        }
      });
    }
  };

  // packages/neo-behaviors/sidebar.js
  var UNTER = "button.nc-sidebar__item[aria-controls]";
  var EINKLAPPEN = "Navigation einklappen";
  var AUSKLAPPEN = "Navigation ausklappen";
  var sidebar = {
    id: "sidebar",
    selektor: ".nc-sidebar",
    binde(wurzel, signal) {
      var _a;
      const dok = wurzel.ownerDocument;
      const ziel = (knopf) => (
        /** @type {HTMLElement|null} */
        dok.getElementById(knopf.getAttribute("aria-controls") || "")
      );
      const label = (el) => {
        var _a2;
        return (((_a2 = el.querySelector(".nc-sidebar__item-label")) == null ? void 0 : _a2.textContent) || el.getAttribute("aria-label") || el.textContent || "").trim();
      };
      for (const k of wurzel.querySelectorAll(UNTER)) {
        const panel = ziel(k);
        if (!panel || !wurzel.contains(panel)) continue;
        if (!k.hasAttribute("aria-expanded")) k.setAttribute("aria-expanded", String(!panel.hidden));
        panel.hidden = k.getAttribute("aria-expanded") !== "true";
      }
      const klappe = (k) => {
        const panel = ziel(k);
        if (!panel || gesperrt(k)) return;
        const an = k.getAttribute("aria-expanded") !== "true";
        k.setAttribute("aria-expanded", String(an));
        panel.hidden = !an;
        sende(wurzel, "sidebar-submenu-toggle", { value: label(k), open: an });
      };
      const kopfKnopf = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-sidebar__toggle")
      );
      const vonUns = /* @__PURE__ */ new Set();
      const klappeEin = (an) => {
        wurzel.classList.toggle("nc-sidebar--collapsed", an);
        if (kopfKnopf) {
          kopfKnopf.setAttribute("aria-expanded", String(!an));
          kopfKnopf.setAttribute("aria-label", an ? AUSKLAPPEN : EINKLAPPEN);
        }
        if (an) {
          for (const el of wurzel.querySelectorAll(".nc-sidebar__item:not(.nc-sidebar__item--sub)")) {
            if (el.hasAttribute("aria-label")) continue;
            el.setAttribute("aria-label", label(el));
            vonUns.add(el);
          }
        } else {
          for (const el of vonUns) el.removeAttribute("aria-label");
          vonUns.clear();
        }
        sende(wurzel, "sidebar-collapse", { collapsed: an });
      };
      if (kopfKnopf) kopfKnopf.setAttribute("aria-expanded", String(!wurzel.classList.contains("nc-sidebar--collapsed")));
      wurzel.addEventListener("click", (e) => {
        const el = (
          /** @type {HTMLElement} */
          e.target
        );
        const k = (
          /** @type {HTMLElement|null} */
          el.closest(UNTER)
        );
        if (k && wurzel.contains(k) && wurzel.contains(ziel(k))) {
          klappe(k);
          return;
        }
        if (kopfKnopf && el.closest(".nc-sidebar__toggle") === kopfKnopf && !gesperrt(kopfKnopf)) klappeEin(!wurzel.classList.contains("nc-sidebar--collapsed"));
      }, { signal });
      const hinten = (
        /** @type {HTMLElement|null} */
        ((_a = wurzel.parentElement) == null ? void 0 : _a.querySelector(":scope > .nc-sidebar-backdrop")) || null
      );
      const offen = () => wurzel.classList.contains("nc-sidebar--open");
      let oeffner = (
        /** @type {HTMLElement|null} */
        null
      );
      if (hinten) hinten.hidden = !offen();
      const ansicht = dok.defaultView;
      const istOverlay = () => !!hinten && (wurzel.classList.contains("nc-sidebar--overlay") || (ansicht == null ? void 0 : ansicht.getComputedStyle(wurzel).position) === "fixed");
      const vonUnsInert = (
        /** @type {Set<Element>} */
        /* @__PURE__ */ new Set()
      );
      let falle = false;
      const sperreRest = () => {
        for (let el = (
          /** @type {Element} */
          wurzel
        ); el.parentElement && el !== dok.body; el = el.parentElement) {
          for (const g2 of el.parentElement.children) {
            if (g2 === el || g2 === hinten || g2.hasAttribute("inert")) continue;
            g2.setAttribute("inert", "");
            vonUnsInert.add(g2);
          }
        }
      };
      const gibRestFrei = () => {
        for (const g2 of vonUnsInert) g2.removeAttribute("inert");
        vonUnsInert.clear();
      };
      const setze = (an, grund, knopf = null) => {
        if (offen() === an) return;
        wurzel.classList.toggle("nc-sidebar--open", an);
        if (hinten) hinten.hidden = !an;
        if (an) {
          oeffner = knopf;
          oeffner == null ? void 0 : oeffner.setAttribute("aria-expanded", "true");
          falle = istOverlay();
          if (falle) sperreRest();
          const start = (
            /** @type {HTMLElement|null} */
            wurzel.querySelector('[aria-current="page"]') || fokussierbare(wurzel)[0]
          );
          start == null ? void 0 : start.focus();
        } else {
          falle = false;
          gibRestFrei();
          const zurueck = oeffner;
          oeffner = null;
          zurueck == null ? void 0 : zurueck.setAttribute("aria-expanded", "false");
          if (zurueck && (wurzel.contains(dok.activeElement) || grund !== "trigger")) zurueck.focus();
        }
        sende(wurzel, "sidebar-toggle", { open: an, reason: grund });
      };
      signal.addEventListener("abort", gibRestFrei);
      if (wurzel.id) {
        for (const k of dok.querySelectorAll(`[aria-controls="${CSS.escape(wurzel.id)}"]`)) if (!wurzel.contains(k)) k.setAttribute("aria-expanded", String(offen()));
        dok.addEventListener("click", (e) => {
          var _a2, _b;
          const knopf = (
            /** @type {HTMLElement|null} */
            /** @type {HTMLElement} */
            ((_b = (_a2 = e.target).closest) == null ? void 0 : _b.call(_a2, "[aria-controls]")) || null
          );
          if (!knopf || knopf.getAttribute("aria-controls") !== wurzel.id || wurzel.contains(knopf) || gesperrt(knopf)) return;
          e.preventDefault();
          if (offen()) setze(false, "trigger");
          else setze(true, "trigger", knopf);
        }, { signal });
      }
      hinten == null ? void 0 : hinten.addEventListener("click", () => setze(false, "overlay-click"), { signal });
      dok.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && offen()) {
          e.preventDefault();
          setze(false, "escape");
        } else if (falle && offen() && wurzel.isConnected) fokusFalle(e, wurzel);
      }, { signal });
    }
  };

  // packages/neo-behaviors/such-palette.js
  var HOECHSTENS = 8;
  var HAUPTMENUE = { de: "Hauptmenü", en: "Main menu" };
  var ENTER = '<svg class="nav-auswahl__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 10l-4 4 4 4"/><path d="M19 5v5a4 4 0 0 1-4 4H5"/></svg>';
  var normiere = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  var text = (el) => ((el == null ? void 0 : el.textContent) || "").replace(/\s+/g, " ").trim();
  function bindeSuchPalette({ palette, lupe, kopf, dok, signal }) {
    const box = (
      /** @type {HTMLElement|null} */
      palette.querySelector('[role="dialog"]')
    );
    const feld = (
      /** @type {HTMLInputElement|null} */
      palette.querySelector('input[type="search"]')
    );
    if (!box || !feld) return;
    const $ = (s) => (
      /** @type {HTMLElement|null} */
      palette.querySelector(s)
    );
    const vorschlaege = $(".nav-auswahl-palette__vorschlaege");
    const ergebnisse = $(".nav-auswahl-palette__ergebnisse");
    const leer = $(".nav-auswahl-palette__leer");
    const liste = $("[data-such-palette-treffer]");
    const zahl = $("[data-such-palette-zahl]");
    const begriff = $("[data-such-palette-begriff]");
    const loeschen = $(".nav-auswahl-palette__loeschen");
    const offen = () => !palette.hidden;
    const index = () => {
      const sprache = (kopf.getAttribute("lang") || dok.documentElement.lang || "de").slice(0, 2);
      const eintraege = [];
      const gesehen = /* @__PURE__ */ new Set();
      const dazu = (label, ort, href) => {
        if (!label || !href || href === "#" || gesehen.has(href)) return;
        gesehen.add(href);
        eintraege.push({ label, ort, href });
      };
      for (const punkt of kopf.querySelectorAll(".nav-auswahl__punkt")) {
        const name = text(punkt.querySelector(".nav-auswahl__label") || punkt);
        if (punkt.tagName === "A") {
          dazu(name, HAUPTMENUE[sprache] || HAUPTMENUE.de, punkt.getAttribute("href") || "");
          continue;
        }
        const panel = dok.getElementById(punkt.getAttribute("aria-controls") || "");
        if (!panel) continue;
        for (const a of panel.querySelectorAll("a.nav-auswahl__eintrag")) {
          const gruppe = a.closest(".nav-auswahl__gruppe");
          const eb = gruppe ? text(gruppe.querySelector(".nav-auswahl__eyebrow")) : "";
          dazu(text(a), eb && eb !== name ? `${name} › ${eb}` : name, a.getAttribute("href") || "");
        }
      }
      for (const a of palette.querySelectorAll(".nav-auswahl-palette__vorschlaege a.nav-auswahl-palette__treffer")) {
        dazu(text(a.querySelector(".nav-auswahl-palette__treffer-label")), text(a.querySelector(".nav-auswahl-palette__ort")), a.getAttribute("href") || "");
      }
      return eintraege;
    };
    const trefferHtml = (t, q) => {
      const a = dok.createElement("a");
      a.className = "nav-auswahl-palette__treffer";
      a.href = t.href;
      const lab = dok.createElement("span");
      lab.className = "nav-auswahl-palette__treffer-label";
      const i = normiere(t.label).indexOf(normiere(q));
      if (q && i >= 0) {
        const mark = dok.createElement("mark");
        mark.textContent = t.label.slice(i, i + q.length);
        lab.append(t.label.slice(0, i), mark, t.label.slice(i + q.length));
      } else lab.textContent = t.label;
      const meta = dok.createElement("span");
      meta.className = "nav-auswahl-palette__treffer-meta";
      if (t.ort) {
        const ort = dok.createElement("small");
        ort.className = "nav-auswahl-palette__ort";
        ort.textContent = t.ort;
        meta.append(ort);
      }
      const ent = dok.createElement("span");
      ent.className = "nav-auswahl-palette__enter";
      ent.innerHTML = ENTER;
      meta.append(ent);
      a.append(lab, meta);
      const li = dok.createElement("li");
      li.append(a);
      return li;
    };
    const sichtbareTreffer = () => (
      /** @type {HTMLElement[]} */
      [...palette.querySelectorAll(".nav-auswahl-palette__treffer")].filter((a) => !a.closest("[hidden]"))
    );
    const waehle2 = (i) => {
      var _a, _b;
      const t = sichtbareTreffer();
      t.forEach((a, n) => a.classList.toggle("is-aktiv", n === i));
      (_b = (_a = t[i]) == null ? void 0 : _a.scrollIntoView) == null ? void 0 : _b.call(_a, { block: "nearest" });
    };
    const suche2 = () => {
      const q = feld.value.trim();
      if (loeschen) loeschen.hidden = !feld.value;
      waehle2(-1);
      if (vorschlaege) vorschlaege.hidden = !!q;
      if (!q) {
        if (ergebnisse) ergebnisse.hidden = true;
        if (leer) leer.hidden = true;
        return;
      }
      const n = normiere(q);
      const treffer = index().filter((t) => normiere(t.label).includes(n) || normiere(t.ort).includes(n)).slice(0, HOECHSTENS);
      if (liste) liste.replaceChildren(...treffer.map((t) => trefferHtml(t, q)));
      if (zahl) zahl.textContent = String(treffer.length);
      if (begriff) begriff.textContent = q;
      if (ergebnisse) ergebnisse.hidden = !treffer.length;
      if (leer) leer.hidden = !!treffer.length;
    };
    const heimat = palette.parentNode;
    const nachbar2 = palette.nextSibling;
    signal.addEventListener("abort", () => {
      if (heimat && heimat.isConnected && palette.parentNode === dok.body) heimat.insertBefore(palette, nachbar2 && nachbar2.parentNode === heimat ? nachbar2 : null);
    });
    const oeffne = () => {
      if (offen()) return;
      if (dok.body && palette.parentNode !== dok.body) dok.body.append(palette);
      palette.dataset.navTon = kopf.dataset.navTon || "hell";
      feld.value = "";
      suche2();
      palette.hidden = false;
      lupe.setAttribute("aria-expanded", "true");
      dok.documentElement.classList.add("nav-auswahl-gesperrt");
      feld.focus({ preventScroll: true });
      sende(kopf, "navigation-tab-mega-search", { open: true });
    };
    const schliesse = () => {
      if (!offen()) return;
      palette.hidden = true;
      lupe.setAttribute("aria-expanded", "false");
      dok.documentElement.classList.remove("nav-auswahl-gesperrt");
      if (lupe.isConnected) lupe.focus({ preventScroll: true });
      sende(kopf, "navigation-tab-mega-search", { open: false });
    };
    lupe.addEventListener("click", (e) => {
      e.preventDefault();
      offen() ? schliesse() : oeffne();
    }, { signal });
    dok.addEventListener("keydown", (e) => {
      var _a;
      if (offen() || e.defaultPrevented || !palette.isConnected) return;
      const kurz = (e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey);
      if (!kurz && (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey)) return;
      const ziel = (
        /** @type {HTMLElement} */
        e.target
      );
      if ((_a = ziel.closest) == null ? void 0 : _a.call(ziel, 'input, textarea, select, [contenteditable=""], [contenteditable="true"], #toolbar-administration')) return;
      e.preventDefault();
      oeffne();
    }, { signal });
    palette.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        schliesse();
        return;
      }
      if (e.target === feld && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        const t = sichtbareTreffer();
        if (!t.length) return;
        const jetzt = t.findIndex((a) => a.classList.contains("is-aktiv"));
        const schritt = e.key === "ArrowDown" ? 1 : -1;
        waehle2(jetzt < 0 ? schritt > 0 ? 0 : t.length - 1 : (jetzt + schritt + t.length) % t.length);
        return;
      }
      if (e.target === feld && e.key === "Enter") {
        const gewaehlt = sichtbareTreffer().find((a) => a.classList.contains("is-aktiv"));
        if (gewaehlt) {
          e.preventDefault();
          gewaehlt.click();
        }
        return;
      }
      fokusFalle(e, box);
    }, { signal });
    feld.addEventListener("input", suche2, { signal });
    palette.addEventListener("click", (e) => {
      const ziel = (
        /** @type {HTMLElement} */
        e.target
      );
      if (ziel === palette || ziel.closest("[data-such-palette-schliessen]")) {
        schliesse();
        return;
      }
      if (loeschen && ziel.closest(".nav-auswahl-palette__loeschen")) {
        feld.value = "";
        suche2();
        feld.focus();
        return;
      }
      const thema = ziel.closest("[data-such-palette-thema]");
      if (thema) {
        feld.value = text(thema);
        suche2();
        feld.focus();
      }
    }, { signal });
  }

  // packages/neo-behaviors/navigation-tab-mega.js
  var AUSBLENDEN = 200;
  var FOKUS_NACH = 130;
  var OBEN_FREI = 120;
  var SCHWELLE = 8;
  var BURGER_ZU = '<path d="M3 6h18M3 12h18M3 18h18"/>';
  var BURGER_OFFEN = '<path d="M6 6l12 12M18 6L6 18"/>';
  var navigationTabMega = {
    id: "navigation-tab-mega",
    selektor: ".site-header[data-neo-nav]",
    binde(wurzel, signal) {
      var _a, _b;
      const dok = wurzel.ownerDocument;
      const fenster = dok.defaultView || window;
      const perId = (id) => (
        /** @type {HTMLElement|null} */
        id ? dok.getElementById(id) : null
      );
      const ziel = (el) => perId((el == null ? void 0 : el.getAttribute("aria-controls")) || "");
      const uhren = /* @__PURE__ */ new Set();
      const spaeter = (fn, ms) => {
        const u = fenster.setTimeout(() => {
          uhren.delete(u);
          fn();
        }, ms);
        uhren.add(u);
      };
      const fokus = (el) => {
        try {
          el == null ? void 0 : el.focus({ preventScroll: true });
        } catch {
          el == null ? void 0 : el.focus();
        }
      };
      const ausloeser = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nav-btn[aria-controls]")].filter((b) => ziel(b))
      );
      const suchKnopf = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".search-toggle")
      );
      const band = ziel(suchKnopf);
      const feld = (
        /** @type {HTMLInputElement|null} */
        (band == null ? void 0 : band.querySelector(".search-input")) || null
      );
      const loeschen = (
        /** @type {HTMLElement|null} */
        (band == null ? void 0 : band.querySelector(".search-clear")) || null
      );
      const schliessKnopf = (
        /** @type {HTMLElement|null} */
        (band == null ? void 0 : band.querySelector(".search-close")) || null
      );
      const menues = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll("[data-hdr-menu]")].map((m) => {
          const knopf = (
            /** @type {HTMLElement|null} */
            m.querySelector(".hdr-btn")
          );
          const pop = ziel(knopf) || /** @type {HTMLElement|null} */
          m.querySelector(".hdr-pop");
          const art2 = (pop == null ? void 0 : pop.querySelector("[data-lang]")) ? "sprache" : (pop == null ? void 0 : pop.querySelector("[data-theme-value]")) ? "ansicht" : (knopf == null ? void 0 : knopf.id) || "";
          return { m, knopf, pop, art: art2 };
        }).filter((x) => x.knopf && x.pop)
      );
      const burger = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".burger")
      );
      const drawer2 = ziel(burger);
      const bereiche = () => drawer2 ? [wurzel, drawer2] : [wurzel];
      let gesperrt2 = (
        /** @type {Element[]} */
        []
      );
      const sperreSeite = (an) => {
        for (const e of gesperrt2) e.removeAttribute("inert");
        gesperrt2 = an ? [...dok.querySelectorAll("main, footer")].filter((e) => !e.contains(wurzel) && !e.contains(drawer2) && !wurzel.contains(e) && !(drawer2 == null ? void 0 : drawer2.contains(e)) && !e.hasAttribute("inert")) : [];
        for (const e of gesperrt2) e.setAttribute("inert", "");
      };
      let offen = (
        /** @type {HTMLElement|null} */
        null
      );
      const panelName = (b) => {
        var _a2;
        return ((_a2 = ziel(b)) == null ? void 0 : _a2.dataset.panel) || b.dataset.trigger || b.id;
      };
      const oeffnePanel = (b) => {
        if (offen === b) return;
        schliessePanel();
        schliesseSuche();
        schliesseMenues();
        const p = (
          /** @type {HTMLElement} */
          ziel(b)
        );
        p.hidden = false;
        void p.offsetWidth;
        p.classList.add("is-open");
        b.setAttribute("aria-expanded", "true");
        offen = b;
        sende(wurzel, "navigation-tab-mega-panel", { value: panelName(b), open: true });
      };
      const schliessePanel = (fokusZurueck = false) => {
        const b = offen;
        if (!b) return;
        const p = (
          /** @type {HTMLElement} */
          ziel(b)
        );
        p.classList.remove("is-open");
        b.setAttribute("aria-expanded", "false");
        spaeter(() => {
          if (!p.classList.contains("is-open")) p.hidden = true;
        }, AUSBLENDEN);
        offen = null;
        if (fokusZurueck) fokus(b);
        sende(wurzel, "navigation-tab-mega-panel", { value: panelName(b), open: false });
      };
      for (const b of ausloeser) {
        const p = (
          /** @type {HTMLElement} */
          ziel(b)
        );
        if (p.classList.contains("is-open") && !p.hidden && !offen) {
          offen = b;
          b.setAttribute("aria-expanded", "true");
        } else b.setAttribute("aria-expanded", "false");
      }
      const tabsVon = (tab) => {
        var _a2;
        return (
          /** @type {HTMLElement[]} */
          [...((_a2 = tab.closest('[role="tablist"]')) == null ? void 0 : _a2.querySelectorAll('[role="tab"]')) || []]
        );
      };
      const waehleTab = (tab) => {
        const liste2 = tabsVon(tab);
        const vorher = liste2.find((t) => t.getAttribute("aria-selected") === "true") || null;
        for (const t of liste2) {
          const an = t === tab;
          t.setAttribute("aria-selected", String(an));
          t.tabIndex = an ? 0 : -1;
          const tp = ziel(t);
          if (tp) tp.hidden = !an;
        }
        if (vorher !== tab) sende(wurzel, "navigation-tab-mega-tab", { value: tab.id, previousValue: vorher ? vorher.id : null });
      };
      let sucheOffen = !!(band && !band.hidden && band.classList.contains("is-open"));
      if (suchKnopf) suchKnopf.setAttribute("aria-expanded", String(sucheOffen));
      const loeschenAbgleichen = () => {
        if (loeschen && feld) loeschen.hidden = feld.value.length === 0;
      };
      const oeffneSuche = () => {
        if (!band || sucheOffen) return;
        schliessePanel();
        schliesseMenues();
        band.hidden = false;
        void band.offsetWidth;
        band.classList.add("is-open");
        suchKnopf == null ? void 0 : suchKnopf.setAttribute("aria-expanded", "true");
        sucheOffen = true;
        const insFeld = () => {
          if (sucheOffen) fokus(feld);
        };
        insFeld();
        spaeter(insFeld, FOKUS_NACH);
        loeschenAbgleichen();
        sende(wurzel, "navigation-tab-mega-search", { open: true });
      };
      const schliesseSuche = (fokusZurueck = false) => {
        if (!band || !sucheOffen) return;
        band.classList.remove("is-open");
        suchKnopf == null ? void 0 : suchKnopf.setAttribute("aria-expanded", "false");
        spaeter(() => {
          if (!band.classList.contains("is-open")) band.hidden = true;
        }, AUSBLENDEN);
        sucheOffen = false;
        if (fokusZurueck) fokus(suchKnopf);
        sende(wurzel, "navigation-tab-mega-search", { open: false });
      };
      feld == null ? void 0 : feld.addEventListener("input", loeschenAbgleichen, { signal });
      feld == null ? void 0 : feld.addEventListener("change", loeschenAbgleichen, { signal });
      loeschenAbgleichen();
      const menueOffen = (x) => !x.pop.hidden;
      for (const x of menues) x.knopf.setAttribute("aria-expanded", String(menueOffen(x)));
      const schliesseMenue = (x, fokusZurueck = false) => {
        if (!menueOffen(x)) return;
        x.pop.hidden = true;
        x.knopf.setAttribute("aria-expanded", "false");
        if (fokusZurueck) fokus(x.knopf);
        sende(wurzel, "navigation-tab-mega-menu", { value: x.art, open: false });
      };
      function schliesseMenues(ausser = null) {
        for (const x of menues) if (x !== ausser) schliesseMenue(x);
      }
      const optionen = (x) => (
        /** @type {HTMLElement[]} */
        [...x.pop.querySelectorAll(".hdr-opt")]
      );
      const oeffneMenue = (x) => {
        schliesseMenues(x);
        schliessePanel();
        schliesseSuche();
        x.pop.hidden = false;
        x.knopf.setAttribute("aria-expanded", "true");
        fokus(optionen(x)[0]);
        sende(wurzel, "navigation-tab-mega-menu", { value: x.art, open: true });
      };
      const codeEl = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector("[data-lang-code]")
      );
      let sprache = ((codeEl == null ? void 0 : codeEl.textContent) || ((_a = wurzel.closest("[lang]")) == null ? void 0 : _a.getAttribute("lang")) || "de").trim().toLowerCase();
      const setzeSprache = (lc) => {
        var _a2, _b2;
        if (!lc) return;
        const wechsel = lc !== sprache;
        sprache = lc;
        for (const b of bereiche()) {
          for (const x of b.querySelectorAll(".lang-switch button[data-lang]")) x.setAttribute("aria-pressed", String(
            /** @type {HTMLElement} */
            x.dataset.lang === lc
          ));
          for (const x of b.querySelectorAll(".hdr-opt[data-lang]")) x.setAttribute("aria-checked", String(
            /** @type {HTMLElement} */
            x.dataset.lang === lc
          ));
          for (const el of b.querySelectorAll("[data-neo-i18n]")) {
            let texte;
            try {
              texte = JSON.parse(el.getAttribute("data-neo-i18n") || "");
            } catch {
              continue;
            }
            if (!texte || typeof texte !== "object") continue;
            const wert = (_b2 = (_a2 = texte[lc]) != null ? _a2 : texte.de) != null ? _b2 : "";
            const attr = el.getAttribute("data-neo-i18n-attr");
            if (attr) el.setAttribute(attr, wert);
            else el.textContent = wert;
          }
          b.setAttribute("lang", lc);
        }
        if (codeEl) codeEl.textContent = lc.toUpperCase();
        if (wechsel) sende(wurzel, "navigation-tab-mega-language", { value: lc });
      };
      const bildschirme = () => (
        /** @type {HTMLElement[]} */
        drawer2 ? [...drawer2.querySelectorAll(".m-screen")] : []
      );
      const startBild = () => bildschirme().find((s) => s.dataset.screen === "root") || bildschirme()[0];
      let stapel = (
        /** @type {HTMLElement[]} */
        []
      );
      let rufer = (
        /** @type {HTMLElement[]} */
        []
      );
      const drawerOffen = () => !!(drawer2 == null ? void 0 : drawer2.classList.contains("is-open"));
      const sperre = () => {
        if (!drawer2) return;
        drawer2.toggleAttribute("inert", !drawerOffen());
        const oben = stapel.at(-1);
        for (const s of bildschirme()) s.toggleAttribute("inert", s !== oben);
      };
      const zeigeStapel = (melden = true) => {
        const oben = stapel.at(-1);
        for (const s of bildschirme()) {
          s.classList.remove("is-active", "is-prev");
          if (s === oben) s.classList.add("is-active");
          else if (stapel.includes(s)) s.classList.add("is-prev");
        }
        sperre();
        if (melden) sende(wurzel, "navigation-tab-mega-screen", { value: (oben == null ? void 0 : oben.dataset.screen) || "root" });
      };
      if (drawer2) {
        const aktiv = bildschirme().find((s) => s.classList.contains("is-active"));
        const start = startBild();
        stapel = start ? aktiv && aktiv !== start ? [start, aktiv] : [start] : [];
        sperre();
      }
      const zielBild = (zeile) => {
        var _a2;
        const z = ziel(zeile);
        if (z) return z;
        const zeilen = [...((_a2 = startBild()) == null ? void 0 : _a2.querySelectorAll("button.m-row")) || []];
        return bildschirme().filter((s) => s !== startBild())[zeilen.indexOf(zeile)] || null;
      };
      const schiebe = (zeile) => {
        const s = zielBild(zeile);
        if (!s || stapel.includes(s)) return;
        stapel.push(s);
        rufer.push(zeile);
        zeigeStapel();
        fokus(
          /** @type {HTMLElement|null} */
          s.querySelector(".m-back")
        );
      };
      const zurueck = () => {
        if (stapel.length < 2) return;
        stapel.pop();
        const z = rufer.pop();
        zeigeStapel();
        fokus(z);
      };
      const setzeDrawer = (an, grund) => {
        if (!drawer2 || !burger || drawerOffen() === an) return;
        if (!an && drawer2.contains(dok.activeElement)) fokus(burger);
        drawer2.classList.toggle("is-open", an);
        sperreSeite(an);
        burger.setAttribute("aria-expanded", String(an));
        burger.setAttribute("aria-label", an ? burger.dataset.labelOffen || "Menü schließen" : burger.dataset.labelZu || "Menü öffnen");
        const svg = burger.querySelector("svg");
        if (svg && !burger.querySelector(".nav-auswahl__offen")) svg.innerHTML = an ? BURGER_OFFEN : BURGER_ZU;
        if (!an) {
          const start = startBild();
          stapel = start ? [start] : [];
          rufer = [];
          zeigeStapel();
        } else sperre();
        sende(wurzel, "navigation-tab-mega-drawer", { open: an, reason: grund });
      };
      dok.addEventListener("click", (e) => {
        var _a2;
        const t = (
          /** @type {HTMLElement} */
          e.target
        );
        if (!t || !t.closest) return;
        const b = (
          /** @type {HTMLElement|null} */
          t.closest(".nav-btn[aria-controls]")
        );
        if (b && ausloeser.includes(b)) {
          if (offen === b) schliessePanel(true);
          else oeffnePanel(b);
          return;
        }
        if (suchKnopf && t.closest(".search-toggle") === suchKnopf) {
          if (sucheOffen) schliesseSuche(true);
          else oeffneSuche();
          return;
        }
        for (const x of menues) {
          if (t.closest(".hdr-btn") === x.knopf) {
            if (menueOffen(x)) schliesseMenue(x);
            else oeffneMenue(x);
            return;
          }
          const opt = (
            /** @type {HTMLElement|null} */
            t.closest(".hdr-opt")
          );
          if (opt && x.pop.contains(opt)) {
            const wert = opt.dataset.lang || opt.dataset.themeValue || "";
            if (opt.dataset.lang) setzeSprache(opt.dataset.lang);
            sende(wurzel, "navigation-tab-mega-select", { menu: x.art, value: wert });
            schliesseMenue(x, true);
            return;
          }
        }
        if (schliessKnopf && t.closest(".search-close") === schliessKnopf) {
          schliesseSuche(true);
          return;
        }
        if (loeschen && t.closest(".search-clear") === loeschen && feld) {
          feld.value = "";
          loeschenAbgleichen();
          feld.dispatchEvent(new Event("input", { bubbles: true }));
          fokus(feld);
          return;
        }
        const tab = (
          /** @type {HTMLElement|null} */
          t.closest('[role="tab"]')
        );
        if (tab && wurzel.contains(tab)) {
          waehleTab(tab);
          return;
        }
        if (burger && t.closest(".burger") === burger) {
          setzeDrawer(!drawerOffen(), "trigger");
          return;
        }
        if (drawer2 && drawer2.contains(t)) {
          const zeile = (
            /** @type {HTMLElement|null} */
            t.closest("button.m-row")
          );
          if (zeile) {
            schiebe(zeile);
            return;
          }
          if (t.closest(".m-back")) {
            zurueck();
            return;
          }
        }
        const sprachKnopf = (
          /** @type {HTMLElement|null} */
          t.closest(".lang-switch button[data-lang]")
        );
        if (sprachKnopf && bereiche().some((x) => x.contains(sprachKnopf))) {
          setzeSprache(sprachKnopf.dataset.lang || "");
          return;
        }
        if (offen && !((_a2 = ziel(offen)) == null ? void 0 : _a2.contains(t))) schliessePanel();
        if (sucheOffen && band && !band.contains(t)) schliesseSuche();
        for (const x of menues) if (menueOffen(x) && !x.m.contains(t)) schliesseMenue(x);
      }, { signal });
      wurzel.addEventListener("keydown", (e) => {
        const t = (
          /** @type {HTMLElement} */
          e.target
        );
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        const schritt = e.key === "ArrowDown" ? 1 : -1;
        if (t.getAttribute("role") === "tab" && t.closest('[role="tablist"]')) {
          e.preventDefault();
          const n = nachbar(tabsVon(t), t, schritt);
          if (n) {
            waehleTab(n);
            fokus(n);
          }
          return;
        }
        const x = menues.find((m) => m.pop.contains(t));
        if (x) {
          e.preventDefault();
          const liste2 = optionen(x);
          const i = liste2.indexOf(t);
          fokus(liste2[(i + schritt + liste2.length) % liste2.length]);
        }
      }, { signal });
      dok.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        const x = menues.find(menueOffen);
        if (x) {
          e.preventDefault();
          schliesseMenue(x, true);
          return;
        }
        if (sucheOffen) {
          e.preventDefault();
          schliesseSuche(true);
          return;
        }
        if (offen) {
          e.preventDefault();
          schliessePanel(true);
          return;
        }
        if (drawerOffen()) {
          e.preventDefault();
          setzeDrawer(false, "escape");
        }
      }, { signal });
      const liste = wurzel.querySelector(".nav-list");
      if (liste && !liste.querySelector("[aria-current]")) {
        const norm = (p) => {
          try {
            p = decodeURI(p || "");
          } catch {
          }
          p = p.split("?")[0].split("#")[0];
          return p.length > 1 ? p.replace(/\/+$/, "") : p;
        };
        const hier = norm(wurzel.dataset.neoNavPfad || ((_b = fenster.location) == null ? void 0 : _b.pathname) || "");
        let bester = (
          /** @type {HTMLElement|null} */
          null
        );
        let laenge = -1;
        let seite = false;
        const href = (a) => a.getAttribute("href") || "";
        for (
          const punkt of
          /** @type {HTMLElement[]} */
          [...liste.querySelectorAll(".nav-btn[aria-controls], a.nav-link")]
        ) {
          const p = punkt.classList.contains("nav-btn") ? ziel(punkt) : null;
          const ueber = p == null ? void 0 : p.querySelector(".panel-overview");
          const eigenes = p ? ueber ? norm(href(ueber)) : null : norm(href(punkt));
          const ziele = (p ? [...p.querySelectorAll(".link-grid a, .dropdown-cols a, a.nav-eintrag, .panel-overview")].map(href) : [href(punkt)]).map(norm).filter((h) => h && h !== "#");
          for (const z of ziele) {
            let treffer = false;
            let genau = false;
            if (z === hier) {
              treffer = true;
              genau = z === eigenes;
            } else if (z !== "/" && hier.indexOf(z + "/") === 0) treffer = true;
            if (!treffer) continue;
            if (z.length > laenge || z.length === laenge && genau) {
              laenge = z.length;
              bester = punkt;
              seite = genau;
            }
          }
        }
        if (bester) {
          bester.setAttribute("aria-current", seite ? "page" : "true");
          bester.classList.add("is-active");
        }
      }
      if (wurzel.dataset.neoNavAutohide !== "aus" && wurzel.dataset.navVariante !== "auswahl") {
        const VERSTECKT = "is-nav-hidden";
        let zuletzt = fenster.scrollY || 0;
        let wartet = false;
        const gesperrt3 = () => wurzel.contains(dok.activeElement) || !!wurzel.querySelector('[aria-expanded="true"], .is-open') || drawerOffen();
        const setze = (an) => {
          if (wurzel.classList.contains(VERSTECKT) === an) return;
          wurzel.classList.toggle(VERSTECKT, an);
          sende(wurzel, "navigation-tab-mega-hidden", { hidden: an });
        };
        const pruefe = () => {
          wartet = false;
          const y = Math.max(0, fenster.scrollY || 0);
          if (dok.documentElement.hasAttribute("data-neo-sprung")) {
            zuletzt = y;
            return;
          }
          if (gesperrt3() || y <= OBEN_FREI) {
            setze(false);
            zuletzt = y;
            return;
          }
          const d = y - zuletzt;
          if (d > SCHWELLE) {
            setze(true);
            zuletzt = y;
          } else if (d < -SCHWELLE) {
            setze(false);
            zuletzt = y;
          }
        };
        const naechsterFrame = (fn) => fenster.requestAnimationFrame ? fenster.requestAnimationFrame(fn) : spaeter(fn, 16);
        fenster.addEventListener("scroll", () => {
          if (!wartet) {
            wartet = true;
            naechsterFrame(pruefe);
          }
        }, { passive: true, signal });
        wurzel.addEventListener("focusin", () => setze(false), { signal });
        wurzel.addEventListener("click", () => naechsterFrame(pruefe), { signal });
        pruefe();
      }
      if (wurzel.dataset.navVariante === "auswahl") bindeAuswahl({ wurzel, dok, fenster, signal, drawer: drawer2, drawerOffen, schliesseDrawer: () => setzeDrawer(false, "resize") });
      signal.addEventListener("abort", () => {
        for (const u of uhren) fenster.clearTimeout(u);
        uhren.clear();
        drawer2 == null ? void 0 : drawer2.removeAttribute("inert");
        sperreSeite(false);
        for (const s of bildschirme()) s.removeAttribute("inert");
      });
    }
  };
  var MOBIL_UNTER = 1200;
  var KOPF_LUFT = 2 * 24 + 2 * 32;
  function bindeAuswahl({ wurzel, dok, fenster, signal, drawer: drawer2, drawerOffen, schliesseDrawer }) {
    var _a, _b, _c, _d, _e;
    const $ = (s) => (
      /** @type {HTMLElement|null} */
      wurzel.querySelector(s)
    );
    const leiste = $(".nav-auswahl__leiste");
    if (!leiste) return;
    const logo = $(".nav-auswahl__logo");
    const liste = $(".nav-auswahl__liste");
    const aktionen = $(".nav-auswahl__aktionen");
    const gleiter = $(".nav-auswahl__gleiter");
    const hero = (
      /** @type {HTMLElement|null} */
      dok.querySelector(".nc-hero")
    );
    const rect = (el) => el.getBoundingClientRect();
    let kante = 16;
    let zeiger = (
      /** @type {HTMLElement|null} */
      null
    );
    const messeKante = () => {
      const probe = dok.createElement("div");
      probe.className = "nc-container";
      probe.style.cssText = "height:0;overflow:hidden;visibility:hidden";
      wurzel.append(probe);
      const links = rect(probe).left || 0;
      const innen = parseFloat(fenster.getComputedStyle(probe).paddingLeft) || 0;
      probe.remove();
      kante = Math.max(16, links + innen);
      wurzel.style.setProperty("--nav-auswahl-kante", `${Math.round(kante * 100) / 100}px`);
    };
    const platz = () => {
      platzRegel();
      const mobil = wurzel.classList.contains("is-mobil");
      drawer2 == null ? void 0 : drawer2.classList.toggle("is-mobil", mobil);
      if (!mobil && drawerOffen()) schliesseDrawer();
    };
    const platzRegel = () => {
      wurzel.classList.remove("is-ohne-cta", "is-mobil");
      if (fenster.innerWidth < MOBIL_UNTER) {
        wurzel.classList.add("is-mobil");
        return;
      }
      const zuEng = () => (logo ? rect(logo).width : 0) + (liste ? liste.scrollWidth : 0) + (aktionen ? rect(aktionen).width : 0) + KOPF_LUFT > leiste.clientWidth - 2 * kante;
      if (!zuEng()) return;
      if ($(".nav-auswahl__cta")) {
        wurzel.classList.add("is-ohne-cta");
        if (!zuEng()) return;
        wurzel.classList.remove("is-ohne-cta");
      }
      wurzel.classList.add("is-mobil");
    };
    const geraetDunkel = (_a = fenster.matchMedia) == null ? void 0 : _a.call(fenster, "(prefers-color-scheme: dark)");
    const seiteDunkel = () => {
      const thema = wurzel.closest(".neo-light-theme, .neo-dark-theme, .customer-light-theme, .customer-dark-theme");
      if (thema) return thema.matches(".neo-dark-theme, .customer-dark-theme");
      return !dok.documentElement.hasAttribute("data-theme") && !!(geraetDunkel == null ? void 0 : geraetDunkel.matches);
    };
    const ton = () => {
      var _a2;
      const halb = (rect(leiste).height || 72) / 2;
      const flaeche = hero && rect(hero).bottom > halb ? (_a2 = /nc-hero--surface-(dark|light|muted)\b/.exec(hero.className)) == null ? void 0 : _a2[1] : null;
      const dunkel = flaeche ? flaeche === "dark" : seiteDunkel();
      wurzel.dataset.navTon = dunkel ? "dunkel" : "hell";
      if (drawer2) drawer2.dataset.navTon = wurzel.dataset.navTon;
      wurzel.classList.toggle("is-drawer", drawerOffen());
      const offen = !!$('.nav-auswahl__punkt[aria-expanded="true"]');
      wurzel.classList.toggle("is-offen", offen);
      const suche2 = !!$('[data-such-palette-oeffnen][aria-expanded="true"]');
      wurzel.classList.toggle("is-solid", (fenster.scrollY || 0) > 4 || offen || suche2 || drawerOffen());
    };
    const txtDy = () => {
      wurzel.style.setProperty("--nav-auswahl-txt-dy", "0px");
      const lb = $(".nav-auswahl__label");
      const ctx = lb && fenster.OffscreenCanvas ? new fenster.OffscreenCanvas(1, 1).getContext("2d") : null;
      if (!lb || !ctx) return;
      const cs = fenster.getComputedStyle(lb);
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const probe = dok.createElement("i");
      probe.style.cssText = "display:inline-block;width:0;height:0";
      lb.append(probe);
      const grundlinie = rect(probe).bottom;
      probe.remove();
      const l = rect(leiste);
      const dy = l.top + l.height / 2 - (grundlinie - ctx.measureText("H").actualBoundingBoxAscent / 2);
      wurzel.style.setProperty("--nav-auswahl-txt-dy", `${dy.toFixed(2)}px`);
    };
    const setzeGleiter = (hin = zeiger) => {
      if (!gleiter) return;
      const ziel = hin || $('.nav-auswahl__punkt[aria-expanded="true"]') || $('.hdr-btn[aria-expanded="true"]') || $(".nav-auswahl__punkt[aria-current]");
      if (!ziel) {
        gleiter.classList.remove("is-an", "is-offen");
        return;
      }
      const l = rect(leiste);
      const r = rect(ziel);
      gleiter.style.width = `${r.width}px`;
      gleiter.style.height = `${r.height}px`;
      gleiter.style.transform = `translate(${r.left - l.left}px, ${r.top - l.top}px)`;
      gleiter.classList.add("is-an");
      gleiter.classList.toggle("is-offen", ziel.getAttribute("aria-expanded") === "true");
    };
    const kartenLage = () => {
      const l = rect(leiste);
      for (const knopf of wurzel.querySelectorAll('.nav-auswahl__punkt[aria-expanded="true"], .hdr-btn[aria-expanded="true"]')) {
        const ziel = dok.getElementById(knopf.getAttribute("aria-controls") || "");
        if (!ziel || !ziel.matches(".nav-auswahl__panel--karte, .nav-auswahl__pop")) continue;
        const x = Math.max(8, rect(
          /** @type {HTMLElement} */
          knopf
        ).left - l.left - 8);
        ziel.style.setProperty("--nav-auswahl-x", `${Math.round(x * 100) / 100}px`);
      }
    };
    const lupe = $("[data-such-palette-oeffnen]");
    const palette = lupe ? (
      /** @type {HTMLElement|null} */
      dok.getElementById(lupe.getAttribute("aria-controls") || "")
    ) : null;
    if (lupe && palette) bindeSuchPalette({ palette, lupe, kopf: wurzel, dok, signal });
    if (!wurzel.querySelector("a.nav-auswahl__eintrag[aria-current]")) {
      const norm = (p) => {
        try {
          p = decodeURI(p || "");
        } catch {
        }
        p = p.split("?")[0].split("#")[0];
        return p.length > 1 ? p.replace(/\/+$/, "") : p;
      };
      const hier = norm(wurzel.dataset.neoNavPfad || ((_b = fenster.location) == null ? void 0 : _b.pathname) || "");
      const treffer = [...wurzel.querySelectorAll("a.nav-auswahl__eintrag")].find((a) => norm(a.getAttribute("href") || "") === hier);
      treffer == null ? void 0 : treffer.setAttribute("aria-current", "page");
    }
    const alles = () => {
      messeKante();
      platz();
      ton();
      txtDy();
      setzeGleiter();
      kartenLage();
    };
    alles();
    fenster.addEventListener("resize", alles, { signal });
    fenster.addEventListener("load", alles, { signal });
    (_d = (_c = dok.fonts) == null ? void 0 : _c.ready) == null ? void 0 : _d.then(() => {
      if (!signal.aborted) alles();
    });
    fenster.addEventListener("scroll", ton, { passive: true, signal });
    if (fenster.MutationObserver) {
      const thema = new fenster.MutationObserver(ton);
      for (const el of [dok.documentElement, dok.body]) thema.observe(el, { attributes: true, attributeFilter: ["class", "data-theme"] });
      signal.addEventListener("abort", () => thema.disconnect());
    }
    (_e = geraetDunkel == null ? void 0 : geraetDunkel.addEventListener) == null ? void 0 : _e.call(geraetDunkel, "change", ton, { signal });
    for (const n of ["panel", "menu", "drawer", "search"]) {
      wurzel.addEventListener(`navigation-tab-mega-${n}`, () => {
        zeiger = null;
        ton();
        setzeGleiter();
        kartenLage();
      }, { signal });
    }
    leiste.addEventListener("mouseover", (e) => {
      const s = (
        /** @type {HTMLElement|null} */
        /** @type {Element} */
        e.target.closest(".nav-auswahl__punkt, .nav-auswahl__symbol")
      );
      if (s && s !== zeiger) {
        zeiger = s;
        setzeGleiter();
      }
    }, { signal });
    leiste.addEventListener("mouseleave", () => {
      zeiger = null;
      setzeGleiter();
    }, { signal });
  }

  // packages/neo-behaviors/_meldung.js
  function fokusWeiter(el) {
    var _a, _b;
    const dok = el.ownerDocument;
    if (!el.contains(dok.activeElement)) return;
    const liste = fokussierbare(dok.body).filter((e) => !el.contains(e));
    const danach = liste.find((e) => el.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING);
    const davor = liste.filter((e) => el.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING).at(-1);
    const ziel = danach || davor;
    if (ziel) ziel.focus();
    else (_b = (_a = dok.activeElement) == null ? void 0 : _a.blur) == null ? void 0 : _b.call(_a);
  }
  function animationsDauer(el) {
    var _a;
    const stil = (_a = el.ownerDocument.defaultView) == null ? void 0 : _a.getComputedStyle(el);
    if (!stil || !stil.animationName || stil.animationName === "none") return 0;
    const ms = (t) => (t.trim().endsWith("ms") ? parseFloat(t) : parseFloat(t) * 1e3) || 0;
    const dauern = (stil.animationDuration || "0s").split(",").map(ms);
    const verzug = (stil.animationDelay || "0s").split(",").map(ms);
    return Math.max(0, ...dauern.map((d, i) => d + (verzug[i] || 0)));
  }
  function ausblenden(el, klasse, fertig) {
    el.classList.add(klasse);
    const dauer = animationsDauer(el);
    if (!dauer) {
      fertig();
      return;
    }
    let erledigt = false;
    const einmal = () => {
      if (erledigt) return;
      erledigt = true;
      clearTimeout(notfall);
      el.removeEventListener("animationend", beiEnde);
      fertig();
    };
    const beiEnde = (e) => {
      if (e.target === el) einmal();
    };
    const notfall = setTimeout(einmal, dauer + 100);
    el.addEventListener("animationend", beiEnde);
  }
  function merkeHoehe(el, eigenschaft) {
    const hoehe = el.getBoundingClientRect().height;
    if (hoehe > 0) el.style.setProperty(eigenschaft, `${Math.ceil(hoehe)}px`);
  }
  function statuszeile(wurzel, signal) {
    const da = (
      /** @type {HTMLElement|null} */
      wurzel.querySelector('[role="status"]')
    );
    if (da) return da;
    const zeile = wurzel.ownerDocument.createElement("span");
    zeile.className = "u-sr-only";
    zeile.setAttribute("role", "status");
    zeile.setAttribute("aria-live", "polite");
    wurzel.append(zeile);
    signal == null ? void 0 : signal.addEventListener("abort", () => zeile.remove());
    return zeile;
  }
  function ansagen(zeile, text2) {
    zeile.textContent = zeile.textContent === text2 ? `${text2} ` : text2;
  }

  // packages/neo-behaviors/toast.js
  var MIT_AKTION_MINDESTENS = 1e4;
  var STANDARD_DAUER = 5e3;
  var STEHEND = ".nc-toast--error, .nc-toast--warning";
  var OFFEN = /* @__PURE__ */ new Set();
  function zeitwert(text2, ersatz) {
    const t = String(text2 || "").trim();
    if (!t) return ersatz;
    const zahl = parseFloat(t);
    if (Number.isNaN(zahl)) return ersatz;
    return t.endsWith("ms") || !t.endsWith("s") ? zahl : zahl * 1e3;
  }
  function token(el, name) {
    var _a;
    return ((_a = el.ownerDocument.defaultView) == null ? void 0 : _a.getComputedStyle(el).getPropertyValue(name)) || "";
  }
  function dauerAus2(wurzel) {
    if (!wurzel.hasAttribute("data-duration") || wurzel.matches(STEHEND)) return 0;
    const roh = wurzel.getAttribute("data-duration") || "";
    let dauer = roh === "" || roh === "auto" ? zeitwert(token(wurzel, "--nc-toast-auto-dismiss-duration"), STANDARD_DAUER) : zeitwert(roh, 0);
    if (dauer > 0 && wurzel.querySelector(".nc-toast__action")) dauer = Math.max(dauer, MIT_AKTION_MINDESTENS);
    return dauer > 0 ? dauer : 0;
  }
  function aktionsWert(knopf) {
    if (knopf.dataset.action) return knopf.dataset.action;
    if (knopf.hasAttribute("data-undo")) return "undo";
    return (knopf.textContent || "").trim();
  }
  var toast = {
    id: "toast",
    selektor: ".nc-toast",
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      var _a;
      const dok = wurzel.ownerDocument;
      const intern = new AbortController();
      signal.addEventListener("abort", () => intern.abort(), { once: true });
      const sig = intern.signal;
      const balken = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-toast__progress")
      );
      const dauer = dauerAus2(wurzel);
      let rest = dauer;
      let start = 0;
      let uhr = 0;
      let zu = false;
      const halt = /* @__PURE__ */ new Set();
      OFFEN.add(wurzel);
      const laufe = () => {
        if (!dauer || zu || halt.size || uhr) return;
        start = Date.now();
        uhr = setTimeout(() => schliesse("timeout"), rest);
        if (balken) balken.style.animationPlayState = "";
      };
      const pausiere = () => {
        if (!uhr) return;
        clearTimeout(uhr);
        uhr = 0;
        rest = Math.max(0, rest - (Date.now() - start));
      };
      const halte = (grund, an) => {
        if (an) {
          halt.add(grund);
          pausiere();
        } else {
          halt.delete(grund);
          laufe();
        }
        if (balken && grund === "verborgen") balken.style.animationPlayState = an ? "paused" : "";
      };
      const schliesse = (reason) => {
        if (zu) return;
        zu = true;
        pausiere();
        OFFEN.delete(wurzel);
        sende(wurzel, "toast-dismiss", { reason });
        fokusWeiter(wurzel);
        ausblenden(wurzel, "is-leaving", () => {
          wurzel.remove();
          intern.abort();
        });
      };
      const balkenWeg = Boolean(balken && !dauer && !balken.hidden && wurzel.hasAttribute("data-duration") && wurzel.matches(STEHEND));
      if (balken && balkenWeg) balken.hidden = true;
      if (balken && dauer) {
        balken.style.animationName = "nc-toast-progress";
        balken.style.animationDuration = `${dauer}ms`;
        balken.style.animationTimingFunction = "linear";
        balken.style.animationFillMode = "forwards";
      }
      if (wurzel.classList.contains("is-entering")) {
        ausblenden(wurzel, "is-entering", () => wurzel.classList.remove("is-entering"));
      }
      wurzel.addEventListener("click", (e) => {
        const ziel = (
          /** @type {HTMLElement} */
          e.target
        );
        if (ziel.closest(".nc-toast__close")) {
          schliesse("close");
          return;
        }
        const aktion = (
          /** @type {HTMLElement|null} */
          ziel.closest(".nc-toast__action")
        );
        if (aktion) {
          sende(wurzel, "toast-action", { action: aktionsWert(aktion) });
          schliesse("action");
        }
      }, { signal: sig });
      wurzel.addEventListener("mouseenter", () => halte("maus", true), { signal: sig });
      wurzel.addEventListener("mouseleave", () => halte("maus", false), { signal: sig });
      wurzel.addEventListener("focusin", () => halte("fokus", true), { signal: sig });
      wurzel.addEventListener("focusout", (e) => {
        const nach = (
          /** @type {Node|null} */
          e.relatedTarget
        );
        if (!nach || !wurzel.contains(nach)) halte("fokus", false);
      }, { signal: sig });
      dok.addEventListener("visibilitychange", () => halte("verborgen", dok.visibilityState === "hidden"), { signal: sig });
      dok.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || zu || e.defaultPrevented) return;
        const aktiv = dok.activeElement;
        const mitFokus = [...OFFEN].find((t) => t.contains(aktiv));
        if (!mitFokus && dok.querySelector("dialog[open]")) return;
        const neuester = [...OFFEN].filter((t) => t.ownerDocument === dok && t.isConnected).at(-1);
        if ((mitFokus || neuester) !== wurzel) return;
        e.preventDefault();
        schliesse("escape");
      }, { signal: sig });
      let wisch = (
        /** @type {{ id: number, x: number, dx: number }|null} */
        null
      );
      const schwelle = () => parseFloat(token(wurzel, "--nc-toast-swipe-threshold")) || 100;
      const wischEnde = () => {
        wurzel.classList.remove("is-swiping");
        wurzel.removeAttribute("aria-busy");
        wurzel.style.removeProperty("--_toast-swipe-opacity");
      };
      wurzel.addEventListener("pointerdown", (e) => {
        if (zu || e.pointerType !== "touch" && e.pointerType !== "pen") return;
        if (
          /** @type {HTMLElement} */
          e.target.closest("button, a, input, select, textarea")
        ) return;
        wisch = { id: e.pointerId, x: e.clientX, dx: 0 };
      }, { signal: sig });
      wurzel.addEventListener("pointermove", (e) => {
        if (!wisch || e.pointerId !== wisch.id) return;
        wisch.dx = e.clientX - wisch.x;
        if (!wurzel.classList.contains("is-swiping")) {
          if (Math.abs(wisch.dx) < 5) return;
          wurzel.classList.add("is-swiping");
          wurzel.setAttribute("aria-busy", "true");
          halte("wischen", true);
        }
        wurzel.style.setProperty("--_toast-swipe-x", `${wisch.dx}px`);
        wurzel.style.setProperty("--_toast-swipe-opacity", String(Math.max(0.2, 1 - Math.abs(wisch.dx) / (schwelle() * 2))));
      }, { signal: sig });
      const loslassen = (e) => {
        if (!wisch || e.pointerId !== wisch.id) return;
        const { dx } = wisch;
        wisch = null;
        if (!wurzel.classList.contains("is-swiping")) return;
        wischEnde();
        if (Math.abs(dx) >= schwelle() && e.type === "pointerup") {
          zu = true;
          pausiere();
          OFFEN.delete(wurzel);
          wurzel.style.setProperty("--_toast-swipe-x", `${Math.sign(dx) * 120}%`);
          sende(wurzel, "toast-dismiss", { reason: "swipe" });
          fokusWeiter(wurzel);
          wurzel.classList.add("is-swipe-out");
          const weg = () => {
            if (wurzel.isConnected) wurzel.remove();
            intern.abort();
          };
          wurzel.addEventListener("transitionend", weg, { once: true });
          setTimeout(weg, 250);
          return;
        }
        wurzel.style.removeProperty("--_toast-swipe-x");
        halte("wischen", false);
      };
      wurzel.addEventListener("pointerup", loslassen, { signal: sig });
      wurzel.addEventListener("pointercancel", loslassen, { signal: sig });
      const toaster = ((_a = wurzel.parentElement) == null ? void 0 : _a.classList.contains("nc-toaster")) ? wurzel.parentElement : null;
      if (toaster) {
        const hoechstens = parseInt(token(toaster, "--nc-toast-max-visible"), 10) || 3;
        const offene = [...toaster.children].filter((k) => OFFEN.has(k));
        for (const alt of offene.slice(0, Math.max(0, offene.length - hoechstens))) {
          alt.dispatchEvent(new CustomEvent("neo-toast-queue"));
        }
      }
      wurzel.addEventListener("neo-toast-queue", () => schliesse("queue"), { signal: sig });
      laufe();
      sig.addEventListener("abort", () => {
        clearTimeout(uhr);
        OFFEN.delete(wurzel);
        if (zu) return;
        wischEnde();
        wurzel.style.removeProperty("--_toast-swipe-x");
        if (balken) {
          if (balkenWeg) balken.hidden = false;
          for (const p of ["animation-name", "animation-duration", "animation-timing-function", "animation-fill-mode", "animation-play-state"]) balken.style.removeProperty(p);
        }
      });
    }
  };

  // packages/neo-behaviors/notification.js
  var PRAEFIX = /^\s*Ungelesen:\s*/i;
  var notification = {
    id: "notification",
    selektor: ".nc-notification",
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      let zu = false;
      const gelesen = () => {
        var _a;
        if (!wurzel.classList.contains("nc-notification--unread")) return;
        wurzel.classList.remove("nc-notification--unread");
        (_a = wurzel.querySelector(".nc-notification__unread")) == null ? void 0 : _a.remove();
        const name = wurzel.getAttribute("aria-label");
        if (name && PRAEFIX.test(name)) wurzel.setAttribute("aria-label", name.replace(PRAEFIX, ""));
        sende(wurzel, "notification-read");
      };
      wurzel.addEventListener("click", (e) => {
        const knopf = (
          /** @type {HTMLElement} */
          e.target.closest(".nc-notification__close")
        );
        if (!knopf) {
          gelesen();
          return;
        }
        if (zu || wurzel.classList.contains("nc-notification--permanent")) return;
        zu = true;
        sende(wurzel, "notification-dismiss", { reason: "close" });
        fokusWeiter(wurzel);
        merkeHoehe(wurzel, "--_notification-height");
        ausblenden(wurzel, "is-dismissing", () => wurzel.remove());
      }, { signal });
    }
  };

  // packages/neo-behaviors/alert.js
  var alert = {
    id: "alert",
    selektor: ".nc-alert",
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      wurzel.addEventListener("click", (e) => {
        const knopf = (
          /** @type {HTMLElement} */
          e.target.closest(".nc-alert__close")
        );
        if (!knopf || knopf.closest(".nc-alert") !== wurzel) return;
        sende(wurzel, "alert-dismiss", { reason: "close" });
        fokusWeiter(wurzel);
        wurzel.remove();
      }, { signal });
    }
  };

  // packages/neo-behaviors/banner.js
  var SCHLUESSEL = (id) => `neo-banner:${id}`;
  function speicher(dok) {
    var _a;
    try {
      return ((_a = dok.defaultView) == null ? void 0 : _a.localStorage) || null;
    } catch {
      return null;
    }
  }
  var banner = {
    id: "banner",
    selektor: ".nc-banner",
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      var _a, _b;
      const dok = wurzel.ownerDocument;
      const id = wurzel.getAttribute("data-banner-id");
      const ablage = id ? speicher(dok) : null;
      try {
        if (ablage && ablage.getItem(SCHLUESSEL(id)) === "geschlossen") {
          wurzel.hidden = true;
          return;
        }
      } catch {
      }
      const eltern = wurzel.matches(".nc-banner--fixed") ? wurzel.parentElement : null;
      const vorher = eltern ? eltern.style.paddingBlockStart : "";
      const basis = eltern ? ((_a = dok.defaultView) == null ? void 0 : _a.getComputedStyle(eltern).paddingBlockStart) || "0px" : "0px";
      const setzePlatz = () => {
        if (eltern) eltern.style.paddingBlockStart = `calc(${basis} + ${Math.ceil(wurzel.getBoundingClientRect().height)}px)`;
      };
      const gibPlatzFrei = () => {
        if (eltern) eltern.style.paddingBlockStart = vorher;
      };
      let beobachter = (
        /** @type {ResizeObserver|null} */
        null
      );
      if (eltern) {
        setzePlatz();
        const RO = (_b = dok.defaultView) == null ? void 0 : _b.ResizeObserver;
        if (RO) {
          beobachter = new RO(setzePlatz);
          beobachter.observe(wurzel);
        }
      }
      let zu = false;
      wurzel.addEventListener("click", (e) => {
        const knopf = (
          /** @type {HTMLElement} */
          e.target.closest(".nc-banner__close")
        );
        if (!knopf || zu) return;
        zu = true;
        try {
          if (ablage) ablage.setItem(SCHLUESSEL(id), "geschlossen");
        } catch {
        }
        sende(wurzel, "banner-dismiss", { reason: "close", id });
        fokusWeiter(wurzel);
        merkeHoehe(wurzel, "--_banner-height");
        beobachter == null ? void 0 : beobachter.disconnect();
        ausblenden(wurzel, "is-dismissing", () => {
          gibPlatzFrei();
          wurzel.remove();
        });
      }, { signal });
      signal.addEventListener("abort", () => {
        beobachter == null ? void 0 : beobachter.disconnect();
        if (!zu) gibPlatzFrei();
      });
    }
  };

  // packages/neo-behaviors/code-snippet.js
  var DAUER = 2e3;
  var NAME = "Code kopieren";
  async function inZwischenablage(text2, doc) {
    var _a, _b;
    try {
      const ablage = (_b = (_a = doc.defaultView) == null ? void 0 : _a.navigator) == null ? void 0 : _b.clipboard;
      if (ablage == null ? void 0 : ablage.writeText) {
        await ablage.writeText(text2);
        return true;
      }
    } catch {
    }
    try {
      const feld = doc.createElement("textarea");
      feld.value = text2;
      feld.setAttribute("readonly", "");
      feld.style.position = "fixed";
      feld.style.opacity = "0";
      doc.body.append(feld);
      feld.select();
      const ok = typeof doc.execCommand === "function" && doc.execCommand("copy");
      feld.remove();
      return !!ok;
    } catch {
      return false;
    }
  }
  var codeSnippet = {
    id: "code-snippet",
    selektor: ".nc-code-snippet:not(.nc-code-snippet--inline)",
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const eigen = (el) => !!el && el.closest(".nc-code-snippet") === wurzel;
      let zeit = (
        /** @type {ReturnType<typeof setTimeout>|undefined} */
        void 0
      );
      signal.addEventListener("abort", () => clearTimeout(zeit));
      wurzel.addEventListener("click", async (e) => {
        const ziel = (
          /** @type {HTMLElement} */
          e.target
        );
        const kopieren = (
          /** @type {HTMLElement|null} */
          ziel.closest(".nc-code-snippet__copy")
        );
        if (kopieren && eigen(kopieren)) {
          const code = wurzel.querySelector(".nc-code-snippet__code");
          const ok = await inZwischenablage((code == null ? void 0 : code.textContent) || "", wurzel.ownerDocument);
          if (signal.aborted) return;
          if (ok) {
            clearTimeout(zeit);
            kopieren.classList.add("nc-code-snippet__copy--success");
            kopieren.setAttribute("aria-label", "Kopiert!");
            zeit = setTimeout(() => {
              kopieren.classList.remove("nc-code-snippet__copy--success");
              kopieren.setAttribute("aria-label", NAME);
            }, DAUER);
          }
          sende(wurzel, "code-snippet-copy", { ok });
          return;
        }
        const mehr2 = (
          /** @type {HTMLElement|null} */
          ziel.closest(".nc-code-snippet__show-more")
        );
        if (mehr2 && eigen(mehr2)) {
          const offen = wurzel.classList.toggle("nc-code-snippet--expanded");
          mehr2.setAttribute("aria-expanded", String(offen));
          const text2 = mehr2.querySelector(".nc-code-snippet__show-more-label");
          if (text2) text2.textContent = offen ? "Weniger anzeigen" : "Mehr anzeigen";
          sende(wurzel, "code-snippet-toggle", { expanded: offen });
        }
      }, { signal });
      const mehr = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-code-snippet__show-more")
      );
      const pre = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-code-snippet__pre")
      );
      if (mehr && pre && pre.scrollHeight > 0) {
        const sicht = wurzel.ownerDocument.defaultView;
        const max = parseFloat((sicht == null ? void 0 : sicht.getComputedStyle(wurzel).getPropertyValue("--nc-cs-multi-max-height")) || "") || 240;
        if (pre.scrollHeight <= max && !wurzel.classList.contains("nc-code-snippet--expanded")) {
          mehr.hidden = true;
          signal.addEventListener("abort", () => {
            mehr.hidden = false;
          });
        }
      }
    }
  };

  // packages/neo-behaviors/button.js
  var button = {
    id: "button",
    selektor: ".nc-button--toggle",
    binde(knopf, signal) {
      knopf.addEventListener("click", () => {
        if (gesperrt(knopf)) return;
        const gedrueckt = knopf.getAttribute("aria-pressed") !== "true";
        knopf.setAttribute("aria-pressed", String(gedrueckt));
        sende(knopf, "button-toggle", { pressed: gedrueckt, value: wertVon(knopf) });
      }, { signal });
    }
  };

  // packages/neo-behaviors/shell.js
  var SEITEN = (
    /** @type {const} */
    ["left", "right"]
  );
  var OFFEN2 = (seite) => `nc-shell--sidebar-${seite}-drawer-open`;
  var SICHTBAR = "nc-shell__sidebar-overlay--visible";
  var shell = {
    id: "shell",
    selektor: ".nc-shell",
    binde(wurzel, signal) {
      const dok = wurzel.ownerDocument;
      const ansicht = dok.defaultView;
      const leiste = (seite) => (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(`.nc-shell__sidebar-${seite}`)
      );
      const seiteVon = (el) => SEITEN.find((s) => leiste(s) === el) || null;
      const istMobil = (el) => (ansicht == null ? void 0 : ansicht.getComputedStyle(el).position) === "fixed";
      let overlay = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-shell__sidebar-overlay")
      );
      let eigenesOverlay = false;
      const holeOverlay = () => {
        if (overlay) return overlay;
        overlay = dok.createElement("div");
        overlay.className = "nc-shell__sidebar-overlay";
        overlay.setAttribute("aria-hidden", "true");
        wurzel.append(overlay);
        eigenesOverlay = true;
        overlay.addEventListener("click", () => {
          if (offen) schliesse("overlay-click");
        }, { signal });
        return overlay;
      };
      let offen = null;
      const vonUnsInert = (
        /** @type {Set<Element>} */
        /* @__PURE__ */ new Set()
      );
      const sperreRest = (panel) => {
        for (let el = (
          /** @type {Element} */
          panel
        ); el.parentElement && el !== dok.body; el = el.parentElement) {
          for (const g2 of el.parentElement.children) {
            if (g2 === el || g2 === overlay || g2.hasAttribute("inert")) continue;
            g2.setAttribute("inert", "");
            vonUnsInert.add(g2);
          }
        }
      };
      const gibRestFrei = () => {
        for (const g2 of vonUnsInert) g2.removeAttribute("inert");
        vonUnsInert.clear();
      };
      const knoepfeFuer = (panel) => panel.id ? (
        /** @type {HTMLElement[]} */
        [...dok.querySelectorAll(`[aria-controls="${CSS.escape(panel.id)}"]`)].filter((k) => !panel.contains(k))
      ) : [];
      function oeffne(seite, panel, knopf) {
        if (offen) schliesse("trigger", false);
        wurzel.classList.add(OFFEN2(seite));
        holeOverlay().classList.add(SICHTBAR);
        for (const k of knoepfeFuer(panel)) k.setAttribute("aria-expanded", "true");
        sperreRest(panel);
        const start = fokussierbare(panel)[0];
        const tabindex = !start && !panel.hasAttribute("tabindex");
        if (tabindex) panel.setAttribute("tabindex", "-1");
        offen = { seite, panel, knopf, tabindex };
        (start || panel).focus();
        sende(wurzel, "shell-drawer-toggle", { side: seite, open: true, reason: "trigger" });
      }
      function schliesse(grund, fokusZurueck = true) {
        if (!offen) return;
        const { seite, panel, knopf, tabindex } = offen;
        offen = null;
        wurzel.classList.remove(OFFEN2(seite));
        overlay == null ? void 0 : overlay.classList.remove(SICHTBAR);
        gibRestFrei();
        for (const k of knoepfeFuer(panel)) k.setAttribute("aria-expanded", "false");
        const fokusDrin = panel.contains(dok.activeElement);
        if (tabindex) panel.removeAttribute("tabindex");
        if (fokusZurueck && knopf && (fokusDrin || grund !== "trigger")) knopf.focus();
        sende(wurzel, "shell-drawer-toggle", { side: seite, open: false, reason: grund });
      }
      for (const seite of SEITEN) {
        const panel = leiste(seite);
        if (panel) for (const k of knoepfeFuer(panel)) k.setAttribute("aria-expanded", String(wurzel.classList.contains(OFFEN2(seite))));
      }
      dok.addEventListener("click", (e) => {
        var _a, _b;
        const knopf = (
          /** @type {HTMLElement|null} */
          /** @type {HTMLElement} */
          ((_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "[aria-controls]")) || null
        );
        if (!knopf || gesperrt(knopf)) return;
        const panel = dok.getElementById(knopf.getAttribute("aria-controls") || "");
        const seite = panel && wurzel.contains(panel) ? seiteVon(panel) : null;
        if (!panel || !seite || panel.contains(knopf) || !istMobil(panel)) return;
        e.preventDefault();
        if ((offen == null ? void 0 : offen.panel) === panel) schliesse("trigger");
        else oeffne(seite, panel, knopf);
      }, { signal });
      overlay == null ? void 0 : overlay.addEventListener("click", () => {
        if (offen) schliesse("overlay-click");
      }, { signal });
      dok.addEventListener("keydown", (e) => {
        if (!offen) return;
        if (e.key === "Escape") {
          e.preventDefault();
          schliesse("escape");
        } else if (wurzel.isConnected) fokusFalle(e, offen.panel);
      }, { signal });
      ansicht == null ? void 0 : ansicht.addEventListener("resize", () => {
        if (offen && !istMobil(offen.panel)) schliesse("resize");
      }, { signal });
      signal.addEventListener("abort", () => {
        if (offen) {
          wurzel.classList.remove(OFFEN2(offen.seite));
          if (offen.tabindex) offen.panel.removeAttribute("tabindex");
          offen = null;
        }
        gibRestFrei();
        overlay == null ? void 0 : overlay.classList.remove(SICHTBAR);
        if (eigenesOverlay) {
          overlay == null ? void 0 : overlay.remove();
          overlay = null;
        }
      });
    }
  };

  // packages/neo-behaviors/_ueberlagerung.js
  function ueberlagerungBehavior(art2) {
    return {
      id: art2.id,
      selektor: art2.selektor,
      /** @param {HTMLElement} panel @param {AbortSignal} signal */
      binde(panel, signal) {
        const dok = panel.ownerDocument;
        const ansicht = dok.defaultView;
        const hinten = art2.hintergrund(panel);
        const vorher = {
          inert: panel.hasAttribute("inert"),
          ariaHidden: panel.getAttribute("aria-hidden"),
          ariaModal: panel.getAttribute("aria-modal"),
          role: panel.getAttribute("role")
        };
        let offen = null;
        const vonUnsInert = (
          /** @type {Set<Element>} */
          /* @__PURE__ */ new Set()
        );
        const knoepfe = () => panel.id ? (
          /** @type {HTMLElement[]} */
          [...dok.querySelectorAll(`[aria-controls="${CSS.escape(panel.id)}"]`)].filter((k) => !panel.contains(k))
        ) : [];
        const sperreRest = () => {
          for (let el = (
            /** @type {Element} */
            panel
          ); el.parentElement && el !== dok.body; el = el.parentElement) {
            for (const g2 of el.parentElement.children) {
              if (g2 === el || g2 === hinten || g2.hasAttribute("inert")) continue;
              g2.setAttribute("inert", "");
              vonUnsInert.add(g2);
            }
          }
        };
        const gibRestFrei = () => {
          for (const g2 of vonUnsInert) g2.removeAttribute("inert");
          vonUnsInert.clear();
        };
        const zu = () => {
          panel.classList.remove(art2.offenKlasse);
          if (art2.hintergrundKlasse) hinten == null ? void 0 : hinten.classList.remove(art2.hintergrundKlasse);
          panel.setAttribute("aria-hidden", "true");
          panel.setAttribute("inert", "");
          if (art2.seiteSperren) dok.body.classList.remove(art2.seiteSperren);
        };
        function oeffne(knopf) {
          var _a;
          if (offen) return;
          (_a = art2.beimOeffnen) == null ? void 0 : _a.call(art2, panel, knopf);
          panel.classList.add(art2.offenKlasse);
          if (art2.hintergrundKlasse) hinten == null ? void 0 : hinten.classList.add(art2.hintergrundKlasse);
          panel.removeAttribute("inert");
          panel.setAttribute("aria-hidden", "false");
          if (art2.seiteSperren) dok.body.classList.add(art2.seiteSperren);
          for (const k of knoepfe()) k.setAttribute("aria-expanded", "true");
          sperreRest();
          const start = (
            /** @type {HTMLElement|null} */
            panel.querySelector("[autofocus]") || fokussierbare(panel)[0] || null
          );
          const tabindex = !start && !panel.hasAttribute("tabindex");
          if (tabindex) panel.setAttribute("tabindex", "-1");
          offen = { knopf, tabindex };
          (start || panel).focus();
          sende(panel, `${art2.praefix}-open`, {});
        }
        function schliesse(grund) {
          if (!offen) return;
          const { knopf, tabindex } = offen;
          offen = null;
          zu();
          gibRestFrei();
          for (const k of knoepfe()) k.setAttribute("aria-expanded", "false");
          if (tabindex) panel.removeAttribute("tabindex");
          if (knopf && knopf.isConnected) knopf.focus();
          sende(panel, `${art2.praefix}-close`, { reason: grund });
        }
        if (panel.classList.contains(art2.offenKlasse)) {
          offen = { knopf: null, tabindex: false };
          sperreRest();
        } else zu();
        if (!panel.hasAttribute("role")) panel.setAttribute("role", "dialog");
        panel.setAttribute("aria-modal", "true");
        for (const k of knoepfe()) k.setAttribute("aria-expanded", String(panel.classList.contains(art2.offenKlasse)));
        dok.addEventListener("click", (e) => {
          var _a, _b;
          const knopf = (
            /** @type {HTMLElement|null} */
            /** @type {HTMLElement} */
            ((_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "[aria-controls]")) || null
          );
          if (!knopf || !panel.id || knopf.getAttribute("aria-controls") !== panel.id || panel.contains(knopf) || gesperrt(knopf)) return;
          if (art2.nochDa && !art2.nochDa(panel)) return;
          e.preventDefault();
          if (offen) schliesse("trigger");
          else oeffne(knopf);
        }, { signal });
        panel.addEventListener("click", (e) => {
          var _a;
          if (!offen) return;
          const ziel = (
            /** @type {HTMLElement} */
            e.target
          );
          if (hinten && panel.contains(hinten) && hinten.contains(ziel)) schliesse("overlay-click");
          else if ((_a = ziel.closest) == null ? void 0 : _a.call(ziel, art2.schliessen)) schliesse("close-button");
        }, { signal });
        if (hinten && !panel.contains(hinten)) hinten.addEventListener("click", () => schliesse("overlay-click"), { signal });
        dok.addEventListener("keydown", (e) => {
          if (!offen) return;
          if (e.key === "Escape") {
            e.preventDefault();
            schliesse("escape");
          } else fokusFalle(e, panel);
        }, { signal });
        if (art2.nochDa) ansicht == null ? void 0 : ansicht.addEventListener("resize", () => {
          var _a;
          if (offen && !((_a = art2.nochDa) == null ? void 0 : _a.call(art2, panel))) schliesse("resize");
        }, { signal });
        signal.addEventListener("abort", () => {
          if (offen == null ? void 0 : offen.tabindex) panel.removeAttribute("tabindex");
          if (offen) {
            panel.classList.remove(art2.offenKlasse);
            if (art2.hintergrundKlasse) hinten == null ? void 0 : hinten.classList.remove(art2.hintergrundKlasse);
          }
          offen = null;
          gibRestFrei();
          if (art2.seiteSperren) dok.body.classList.remove(art2.seiteSperren);
          if (vorher.inert) panel.setAttribute("inert", "");
          else panel.removeAttribute("inert");
          for (
            const [attr, wert] of
            /** @type {const} */
            [["aria-hidden", vorher.ariaHidden], ["aria-modal", vorher.ariaModal], ["role", vorher.role]]
          ) {
            if (wert === null) panel.removeAttribute(attr);
            else panel.setAttribute(attr, wert);
          }
        });
      }
    };
  }

  // packages/neo-behaviors/mobile-drawer.js
  var mobileDrawer = {
    ...ueberlagerungBehavior({
      id: "mobile-drawer",
      selektor: ".nc-mobile-drawer",
      praefix: "mobile-drawer",
      offenKlasse: "nc-mobile-drawer--open",
      hintergrund: (p) => {
        var _a;
        return (
          /** @type {HTMLElement|null} */
          ((_a = p.parentElement) == null ? void 0 : _a.querySelector(":scope > .nc-mobile-drawer__backdrop, :scope > [data-mobile-backdrop]")) || null
        );
      },
      hintergrundKlasse: "nc-mobile-drawer__backdrop--visible",
      schliessen: ".nc-mobile-drawer__close, [data-mobile-close]",
      seiteSperren: "u-no-scroll",
      nochDa: (p) => {
        var _a;
        return ((_a = p.ownerDocument.defaultView) == null ? void 0 : _a.getComputedStyle(p).display) !== "none";
      }
    }),
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true
  };

  // packages/neo-behaviors/table-info-modal.js
  var vorherigeNamen = (
    /** @type {WeakMap<HTMLElement, string|null>} */
    /* @__PURE__ */ new WeakMap()
  );
  var infoDialogBasis = ueberlagerungBehavior({
    id: "table-info-modal",
    selektor: ".nc-table-info-modal",
    praefix: "table-info-modal",
    offenKlasse: "is-open",
    hintergrund: (p) => (
      /** @type {HTMLElement|null} */
      p.querySelector(":scope > .nc-table-info-modal__backdrop")
    ),
    schliessen: ".nc-table-info-modal__close, [data-modal-close]",
    beimOeffnen(panel, knopf) {
      var _a, _b;
      if (!knopf) return;
      if (!vorherigeNamen.has(panel)) vorherigeNamen.set(panel, panel.getAttribute("aria-label"));
      const text2 = knopf.getAttribute("data-info");
      const body = panel.querySelector(".nc-table-info-modal__body");
      if (text2 !== null && body) {
        body.replaceChildren(...text2.split("\n").map((zeile) => {
          const p = panel.ownerDocument.createElement("p");
          p.textContent = zeile;
          return p;
        }));
      }
      if (panel.hasAttribute("aria-labelledby")) return;
      const dialogName = (_a = knopf.getAttribute("data-info-label")) == null ? void 0 : _a.trim();
      if (dialogName) panel.setAttribute("aria-label", dialogName);
      else if (!panel.hasAttribute("aria-label")) {
        const name = knopf.getAttribute("aria-label") || ((_b = knopf.textContent) == null ? void 0 : _b.trim());
        if (name) panel.setAttribute("aria-label", name);
      }
    }
  });
  var tableInfoModal = {
    ...infoDialogBasis,
    /** @param {HTMLElement} panel @param {AbortSignal} signal */
    binde(panel, signal) {
      infoDialogBasis.binde(panel, signal);
      signal.addEventListener("abort", () => {
        var _a;
        if (!vorherigeNamen.has(panel)) return;
        const name = (_a = vorherigeNamen.get(panel)) != null ? _a : null;
        vorherigeNamen.delete(panel);
        if (name === null) panel.removeAttribute("aria-label");
        else panel.setAttribute("aria-label", name);
      });
    },
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true
  };

  // packages/neo-behaviors/table-block.js
  var TABELLE_TEXTE = {
    de: { region: "Tabelle" },
    en: { region: "Table" }
  };
  var tabellenUmgebung = (
    /** @type {any} */
    globalThis
  );
  var tabellenSprache = (el) => {
    var _a;
    const lang = (((_a = el.closest("[lang]")) == null ? void 0 : _a.getAttribute("lang")) || "").trim().toLowerCase();
    return !lang || lang === "de" || lang.startsWith("de-") ? "de" : "en";
  };
  var tableBlock = {
    id: "table-block",
    selektor: ".nc-table-block",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const ansicht = wurzel.ownerDocument.defaultView;
      const tabelle = wurzel.querySelector("table");
      const vorher = {
        scrollActive: wurzel.getAttribute("data-scroll-active"),
        role: wurzel.getAttribute("role"),
        ariaLabel: wurzel.getAttribute("aria-label"),
        tabindex: wurzel.getAttribute("tabindex")
      };
      const regionImMarkup = vorher.role === "region";
      const grenze = parseInt(wurzel.dataset.scrollBp || "", 10) || 0;
      const name = () => {
        var _a, _b;
        const titel = (_a = wurzel.closest(".nc-section")) == null ? void 0 : _a.querySelector(".nc-section-header__title");
        return ((_b = titel == null ? void 0 : titel.textContent) == null ? void 0 : _b.replace(/\s+/g, " ").trim()) || wurzel.dataset.scrollLabel || TABELLE_TEXTE[tabellenSprache(wurzel)].region;
      };
      let stand = null;
      let region = false;
      const rest = () => wurzel.classList.toggle("is-rest", wurzel.scrollWidth - wurzel.clientWidth - wurzel.scrollLeft > 5);
      const pruefe = () => {
        var _a;
        const scrollActive = grenze > 0 && ((_a = ansicht == null ? void 0 : ansicht.innerWidth) != null ? _a : Infinity) < grenze;
        wurzel.setAttribute("data-scroll-active", String(scrollActive));
        const overflow = wurzel.scrollWidth > wurzel.clientWidth + 1;
        if (overflow && !regionImMarkup) {
          wurzel.setAttribute("role", "region");
          wurzel.setAttribute("aria-label", name());
          wurzel.setAttribute("tabindex", "0");
          region = true;
        } else if (!overflow && region) {
          wurzel.removeAttribute("role");
          wurzel.removeAttribute("aria-label");
          wurzel.removeAttribute("tabindex");
          region = false;
        }
        rest();
        const neu = { scrollActive, overflow };
        const geaendert = stand && (stand.scrollActive !== scrollActive || stand.overflow !== overflow);
        stand = neu;
        if (geaendert) sende(wurzel, "table-block-change", neu);
      };
      const bild = typeof tabellenUmgebung.requestAnimationFrame === "function" ? (f) => tabellenUmgebung.requestAnimationFrame(f) : (f) => tabellenUmgebung.setTimeout(f, 16);
      const storniere = typeof tabellenUmgebung.cancelAnimationFrame === "function" ? (n) => tabellenUmgebung.cancelAnimationFrame(n) : (n) => tabellenUmgebung.clearTimeout(n);
      let geplant = 0;
      const planen = () => {
        if (geplant) return;
        geplant = bild(() => {
          geplant = 0;
          pruefe();
        });
      };
      pruefe();
      ansicht == null ? void 0 : ansicht.addEventListener("resize", planen, { signal });
      let beobachter = null;
      if (typeof tabellenUmgebung.ResizeObserver === "function") {
        beobachter = new tabellenUmgebung.ResizeObserver(planen);
        beobachter == null ? void 0 : beobachter.observe(wurzel);
        if (tabelle) beobachter == null ? void 0 : beobachter.observe(tabelle);
      }
      wurzel.addEventListener("scroll", () => {
        wurzel.classList.toggle("is-scrolled", wurzel.scrollLeft > 5);
        rest();
      }, { passive: true, signal });
      signal.addEventListener("abort", () => {
        if (geplant) storniere(geplant);
        geplant = 0;
        beobachter == null ? void 0 : beobachter.disconnect();
        wurzel.classList.remove("is-scrolled", "is-rest");
        if (vorher.scrollActive === null) wurzel.removeAttribute("data-scroll-active");
        else wurzel.setAttribute("data-scroll-active", vorher.scrollActive);
        if (region) {
          for (
            const [attr, wert] of
            /** @type {Array<[string, string|null]>} */
            [["role", vorher.role], ["aria-label", vorher.ariaLabel], ["tabindex", vorher.tabindex]]
          ) {
            if (wert === null) wurzel.removeAttribute(attr);
            else wurzel.setAttribute(attr, wert);
          }
        }
      });
    }
  };

  // packages/neo-behaviors/multiselect.js
  var zaehler3 = 0;
  var TEXTE3 = {
    de: { platzhalter: "Bitte wählen…", anzahl: "@count ausgewählt" },
    en: { platzhalter: "Please select…", anzahl: "@count selected" }
  };
  function spracheVon2(feld) {
    var _a;
    const lang = (((_a = feld.closest("[lang]")) == null ? void 0 : _a.getAttribute("lang")) || "").trim().toLowerCase();
    return !lang || lang === "de" || lang.startsWith("de-") ? "de" : "en";
  }
  var multiselect = {
    id: "multiselect",
    selektor: ".nc-multiselect",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} feld @param {AbortSignal} signal */
    binde(feld, signal) {
      var _a;
      const dok = feld.ownerDocument;
      const knopf = (
        /** @type {HTMLButtonElement|null} */
        feld.querySelector(".nc-multiselect__trigger")
      );
      const panel = (
        /** @type {HTMLElement|null} */
        feld.querySelector(".nc-multiselect__panel")
      );
      if (!knopf || !panel) return;
      const wert = (
        /** @type {HTMLElement|null} */
        knopf.querySelector(".nc-multiselect__value")
      );
      const boxen = () => (
        /** @type {HTMLInputElement[]} */
        [...panel.querySelectorAll('input[type="checkbox"]')]
      );
      const name = (box) => {
        var _a2, _b;
        return (((_b = (_a2 = box.closest(".nc-multiselect__option")) == null ? void 0 : _a2.querySelector(".nc-checkbox__label")) == null ? void 0 : _b.textContent) || box.value).trim();
      };
      const texte = TEXTE3[spracheVon2(feld)];
      const platzhalter = knopf.dataset.placeholder || feld.dataset.placeholder || ((wert == null ? void 0 : wert.classList.contains("nc-multiselect__value--empty")) ? (_a = wert.textContent) == null ? void 0 : _a.trim() : "") || texte.platzhalter;
      const anzahlText = feld.dataset.countText || knopf.dataset.countText || texte.anzahl;
      const vorher = { controls: knopf.getAttribute("aria-controls"), panelId: panel.id, display: panel.style.display };
      if (!panel.id) panel.id = `neo-multiselect-${++zaehler3}`;
      knopf.setAttribute("aria-controls", panel.id);
      const istOffen = () => !panel.hidden;
      function zeige(offen) {
        panel.hidden = !offen;
        if (offen) panel.style.removeProperty("display");
        else panel.style.display = "none";
      }
      function oeffne() {
        panel.style.insetBlockStart = `${knopf.offsetTop + knopf.offsetHeight + 4}px`;
        zeige(true);
        knopf.setAttribute("aria-expanded", "true");
        feld.classList.add("is-open");
      }
      function schliesse() {
        zeige(false);
        knopf.setAttribute("aria-expanded", "false");
        feld.classList.remove("is-open");
      }
      function fasseZusammen() {
        if (!wert) return;
        const gewaehlt = boxen().filter((b) => b.checked);
        wert.classList.toggle("nc-multiselect__value--empty", !gewaehlt.length);
        wert.textContent = !gewaehlt.length ? platzhalter : gewaehlt.length <= 2 ? gewaehlt.map(name).join(", ") : anzahlText.replace("@count", String(gewaehlt.length));
      }
      zeige(istOffen());
      knopf.setAttribute("aria-expanded", String(istOffen()));
      feld.classList.toggle("is-open", istOffen());
      fasseZusammen();
      knopf.addEventListener("click", () => {
        istOffen() ? schliesse() : oeffne();
      }, { signal });
      knopf.addEventListener("keydown", (e) => {
        var _a2;
        if (e.key === "Escape" && istOffen()) {
          e.preventDefault();
          schliesse();
        } else if ((e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") && !istOffen()) {
          e.preventDefault();
          oeffne();
          (_a2 = boxen()[0]) == null ? void 0 : _a2.focus();
        }
      }, { signal });
      panel.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          schliesse();
          knopf.focus();
          return;
        }
        const box = (
          /** @type {HTMLElement} */
          e.target
        );
        if (box.tagName !== "INPUT") return;
        const ziel = zielFuerTaste(e.key, boxen(), box, "vertikal");
        if (!ziel) return;
        e.preventDefault();
        ziel.focus();
      }, { signal });
      panel.addEventListener("change", () => {
        fasseZusammen();
        sende(feld, "multiselect-change", { values: boxen().filter((b) => b.checked).map((b) => b.value) });
      }, { signal });
      dok.addEventListener("click", (e) => {
        if (istOffen() && !feld.contains(
          /** @type {Node} */
          e.target
        )) schliesse();
      }, { signal });
      feld.addEventListener("focusout", (e) => {
        const nach = (
          /** @type {Node|null} */
          e.relatedTarget
        );
        if (istOffen() && nach && !feld.contains(nach)) schliesse();
      }, { signal });
      signal.addEventListener("abort", () => {
        if (vorher.controls === null) knopf.removeAttribute("aria-controls");
        else knopf.setAttribute("aria-controls", vorher.controls);
        if (!vorher.panelId) panel.removeAttribute("id");
        panel.style.removeProperty("inset-block-start");
        panel.style.display = vorher.display;
      });
    }
  };

  // packages/neo-behaviors/chapter-nav.js
  var TOLERANZ = 24;
  var chapterNav = {
    id: "chapter-nav",
    selektor: ".nc-chapter-nav",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} nav @param {AbortSignal} signal */
    binde(nav, signal) {
      var _a;
      const dok = nav.ownerDocument;
      const ansicht = (
        /** @type {Window} */
        dok.defaultView
      );
      const leiste = (
        /** @type {HTMLElement|null} */
        nav.querySelector(".nc-chapter-nav__inner")
      );
      const idVon = (a) => {
        const href = a.getAttribute("href") || "";
        return href.startsWith("#") ? decodeURIComponent(href.slice(1)) : "";
      };
      const kapitel = [];
      for (
        const link of
        /** @type {HTMLAnchorElement[]} */
        [...nav.querySelectorAll(".nc-chapter-nav__link")]
      ) {
        const id = idVon(link);
        const ziel = id ? dok.getElementById(id) : null;
        if (ziel) kapitel.push({ link, ziel, id });
      }
      if (!kapitel.length) return;
      const scroller = naechsterScroller(nav);
      const scrollTop = () => scroller ? scroller.scrollTop : ansicht.scrollY;
      const obenKante = () => scroller ? scroller.getBoundingClientRect().top : 0;
      const versatz = (ziel) => {
        const kopf = scroller ? null : dok.querySelector(".site-header[data-neo-nav]");
        const kopfHoehe = kopf ? (
          /** @type {HTMLElement} */
          kopf.offsetHeight || 64
        ) : 0;
        const rand2 = parseFloat(ansicht.getComputedStyle(ziel).scrollMarginTop) || 0;
        return Math.max(rand2, kopfHoehe + nav.offsetHeight);
      };
      let aktiv = ((_a = kapitel.find((k) => k.link.getAttribute("aria-current") === "true")) == null ? void 0 : _a.id) || null;
      const vorher = new Map(kapitel.map((k) => [k.link, k.link.getAttribute("aria-current")]));
      const eigenerTabindex = /* @__PURE__ */ new Set();
      function markiere(id) {
        var _a2;
        if (!id || id === aktiv) return;
        const davor = aktiv;
        aktiv = id;
        for (const k of kapitel) {
          if (k.id === id) k.link.setAttribute("aria-current", "true");
          else k.link.removeAttribute("aria-current");
        }
        zeigeInLeiste((_a2 = kapitel.find((k) => k.id === id)) == null ? void 0 : _a2.link);
        sende(nav, "chapter-nav-change", { value: id, previousValue: davor });
      }
      function zeigeInLeiste(link) {
        if (!leiste || !link) return;
        const l = leiste.getBoundingClientRect();
        const r = link.getBoundingClientRect();
        if (r.left < l.left) leiste.scrollLeft -= l.left - r.left;
        else if (r.right > l.right) leiste.scrollLeft += r.right - l.right;
      }
      let ruht = false;
      let angesprungen = null;
      function auswerten() {
        if (ruht) return;
        if (angesprungen) {
          markiere(angesprungen);
          return;
        }
        const oben = obenKante();
        let treffer = null;
        for (const k of kapitel) {
          if (k.ziel.getBoundingClientRect().top - oben - (versatz(k.ziel) + TOLERANZ) <= 0) treffer = k;
        }
        if (!treffer && scrollTop() < 10) treffer = kapitel[0];
        if (scrollTop() > 0 && amEnde()) treffer = kapitel[kapitel.length - 1];
        if (treffer) markiere(treffer.id);
      }
      function amEnde() {
        if (scroller) return scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
        return ansicht.innerHeight + ansicht.scrollY >= dok.body.scrollHeight - 4;
      }
      let sprungMarke = false;
      function meldeSprung(an) {
        if (an && !scroller) {
          dok.documentElement.setAttribute("data-neo-sprung", "ja");
          sprungMarke = true;
        } else if (!an && sprungMarke) {
          dok.documentElement.removeAttribute("data-neo-sprung");
          sprungMarke = false;
        }
      }
      let laeuft = false;
      let ruheUhr = 0;
      const ruheBis = () => {
        ansicht.clearTimeout(ruheUhr);
        ruheUhr = ansicht.setTimeout(() => {
          ruht = false;
          meldeSprung(false);
          auswerten();
        }, 150);
      };
      (scroller || ansicht).addEventListener("scroll", () => {
        if (ruht) {
          ruheBis();
          return;
        }
        angesprungen = null;
        if (laeuft) return;
        laeuft = true;
        ansicht.requestAnimationFrame(() => {
          laeuft = false;
          auswerten();
        });
      }, { signal, passive: true });
      const Beobachter = (
        /** @type {typeof IntersectionObserver|undefined} */
        /** @type {any} */
        ansicht.IntersectionObserver
      );
      if (typeof Beobachter === "function") {
        const beobachter = new Beobachter(() => auswerten(), {
          root: scroller,
          rootMargin: `-${versatz(kapitel[0].ziel) + TOLERANZ}px 0px 0px 0px`,
          threshold: 0
        });
        for (const k of kapitel) beobachter.observe(k.ziel);
        signal.addEventListener("abort", () => beobachter.disconnect());
      }
      nav.addEventListener("click", (e) => {
        var _a2, _b, _c;
        const link = (
          /** @type {HTMLElement} */
          (_b = (_a2 = e.target).closest) == null ? void 0 : _b.call(_a2, ".nc-chapter-nav__link")
        );
        const k = kapitel.find((x) => x.link === link);
        if (!k || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        markiere(k.id);
        angesprungen = k.id;
        ruht = true;
        meldeSprung(true);
        ruheBis();
        const ziel = k.ziel.getBoundingClientRect().top - obenKante() + scrollTop() - versatz(k.ziel);
        const sanft = !((_c = ansicht.matchMedia) == null ? void 0 : _c.call(ansicht, "(prefers-reduced-motion: reduce)").matches);
        const flaeche = scroller || ansicht;
        if (typeof flaeche.scrollTo === "function") flaeche.scrollTo({ top: Math.max(0, ziel), behavior: sanft ? "smooth" : "auto" });
        else if (scroller) scroller.scrollTop = Math.max(0, ziel);
        if (!scroller && ansicht.location.hash !== `#${k.id}`) {
          try {
            ansicht.history.pushState(null, "", `#${encodeURIComponent(k.id)}`);
          } catch {
          }
        }
        if (!k.ziel.hasAttribute("tabindex")) {
          k.ziel.setAttribute("tabindex", "-1");
          eigenerTabindex.add(k.ziel);
        }
        k.ziel.focus({ preventScroll: true });
      }, { signal });
      const anker = !scroller && ansicht.location.hash ? decodeURIComponent(ansicht.location.hash.slice(1)) : "";
      if (anker && kapitel.some((k) => k.id === anker)) markiere(anker);
      else auswerten();
      signal.addEventListener("abort", () => {
        ansicht.clearTimeout(ruheUhr);
        meldeSprung(false);
        for (const [link, wert] of vorher) {
          if (wert === null) link.removeAttribute("aria-current");
          else link.setAttribute("aria-current", wert);
        }
        for (const z of eigenerTabindex) z.removeAttribute("tabindex");
      });
    }
  };
  function naechsterScroller(el) {
    const ansicht = el.ownerDocument.defaultView;
    for (let p = el.parentElement; p && p !== el.ownerDocument.body && p !== el.ownerDocument.documentElement; p = p.parentElement) {
      const oy = ansicht == null ? void 0 : ansicht.getComputedStyle(p).overflowY;
      if (oy === "auto" || oy === "scroll") return p;
    }
    return null;
  }

  // packages/neo-behaviors/reference-page.js
  var TOLERANZ2 = 24;
  var LUFT_VERZEICHNIS = 12;
  var RAND_EINTRAG = 8;
  var BREIT = "(min-width: 1024px)";
  var referencePage = {
    id: "reference-page",
    selektor: ".nc-refpage",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      var _a;
      const dok = wurzel.ownerDocument;
      const ansicht = (
        /** @type {Window} */
        dok.defaultView
      );
      const idVon = (a) => {
        const href = a.getAttribute("href") || "";
        return href.startsWith("#") ? decodeURIComponent(href.slice(1)) : "";
      };
      const eintraege = [];
      for (
        const link of
        /** @type {HTMLAnchorElement[]} */
        [...wurzel.querySelectorAll(".nc-refpage__toc-link")]
      ) {
        const id = idVon(link);
        const ziel = id ? dok.getElementById(id) : null;
        if (ziel) eintraege.push({ link, ziel, id });
      }
      if (!eintraege.length) return;
      const details = (
        /** @type {HTMLDetailsElement|null} */
        wurzel.querySelector(".nc-refpage__toc-disclosure")
      );
      const verzeichnis = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-refpage__toc")
      );
      const breit = typeof ansicht.matchMedia === "function" ? ansicht.matchMedia(BREIT) : null;
      const scroller = naechsterScroller(wurzel);
      const scrollTop = () => scroller ? scroller.scrollTop : ansicht.scrollY;
      const obenKante = () => scroller ? scroller.getBoundingClientRect().top : 0;
      const versatz = (ziel) => {
        const kopf = scroller ? null : dok.querySelector(".site-header[data-neo-nav]");
        const kopfHoehe = kopf ? (
          /** @type {HTMLElement} */
          kopf.offsetHeight || 64
        ) : 0;
        const rand2 = parseFloat(ansicht.getComputedStyle(ziel).scrollMarginTop) || 0;
        const klebt = verzeichnisUnterkante();
        return Math.max(rand2, kopfHoehe, klebt ? klebt + LUFT_VERZEICHNIS : 0);
      };
      function verzeichnisUnterkante() {
        if (!verzeichnis || !breit || breit.matches) return 0;
        const stil = ansicht.getComputedStyle(verzeichnis);
        if (stil.position !== "sticky") return 0;
        return (parseFloat(stil.top) || 0) + verzeichnis.offsetHeight;
      }
      let aktiv = ((_a = eintraege.find((k) => k.link.getAttribute("aria-current") === "true")) == null ? void 0 : _a.id) || null;
      const vorher = new Map(eintraege.map((k) => [k.link, k.link.getAttribute("aria-current")]));
      const warOffen = details ? details.open : false;
      const eigenerTabindex = /* @__PURE__ */ new Set();
      function markiere(id) {
        var _a2;
        if (!id || id === aktiv) return;
        const davor = aktiv;
        aktiv = id;
        for (const k of eintraege) {
          if (k.id === id) k.link.setAttribute("aria-current", "true");
          else k.link.removeAttribute("aria-current");
        }
        mitfuehren((_a2 = eintraege.find((k) => k.id === id)) == null ? void 0 : _a2.link);
        sende(wurzel, "reference-page-change", { value: id, previousValue: davor });
      }
      function mitfuehren(link) {
        var _a2;
        if (!link || !verzeichnis || !breit || !breit.matches) return;
        if (verzeichnis.scrollHeight <= verzeichnis.clientHeight + 1) return;
        const rahmen = verzeichnis.getBoundingClientRect();
        const r = link.getBoundingClientRect();
        let ziel = verzeichnis.scrollTop;
        if (r.top < rahmen.top + RAND_EINTRAG) ziel -= rahmen.top + RAND_EINTRAG - r.top;
        else if (r.bottom > rahmen.bottom - RAND_EINTRAG) ziel += r.bottom - (rahmen.bottom - RAND_EINTRAG);
        else return;
        const max = verzeichnis.scrollHeight - verzeichnis.clientHeight;
        ziel = Math.max(0, Math.min(max, ziel));
        const sanft = !((_a2 = ansicht.matchMedia) == null ? void 0 : _a2.call(ansicht, "(prefers-reduced-motion: reduce)").matches);
        if (typeof verzeichnis.scrollTo === "function") verzeichnis.scrollTo({ top: ziel, behavior: sanft ? "smooth" : "auto" });
        else verzeichnis.scrollTop = ziel;
      }
      let ruht = false;
      let angesprungen = null;
      function auswerten() {
        if (ruht) return;
        if (angesprungen) {
          markiere(angesprungen);
          return;
        }
        const oben = obenKante();
        let treffer = null;
        for (const k of eintraege) {
          if (k.ziel.getBoundingClientRect().top - oben - (versatz(k.ziel) + TOLERANZ2) <= 0) treffer = k;
        }
        if (!treffer && scrollTop() < 10) treffer = eintraege[0];
        if (scrollTop() > 0 && amEnde()) treffer = eintraege[eintraege.length - 1];
        if (treffer) markiere(treffer.id);
      }
      function amEnde() {
        if (scroller) return scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
        return ansicht.innerHeight + ansicht.scrollY >= dok.body.scrollHeight - 4;
      }
      let sprungMarke = false;
      function meldeSprung(an) {
        if (an && !scroller) {
          dok.documentElement.setAttribute("data-neo-sprung", "ja");
          sprungMarke = true;
        } else if (!an && sprungMarke) {
          dok.documentElement.removeAttribute("data-neo-sprung");
          sprungMarke = false;
        }
      }
      let laeuft = false;
      let ruheUhr = 0;
      const ruheBis = () => {
        ansicht.clearTimeout(ruheUhr);
        ruheUhr = ansicht.setTimeout(() => {
          ruht = false;
          meldeSprung(false);
          auswerten();
        }, 150);
      };
      (scroller || ansicht).addEventListener("scroll", () => {
        if (ruht) {
          ruheBis();
          return;
        }
        angesprungen = null;
        if (laeuft) return;
        laeuft = true;
        ansicht.requestAnimationFrame(() => {
          laeuft = false;
          auswerten();
        });
      }, { signal, passive: true });
      const Beobachter = (
        /** @type {typeof IntersectionObserver|undefined} */
        /** @type {any} */
        ansicht.IntersectionObserver
      );
      if (typeof Beobachter === "function") {
        const beobachter = new Beobachter(() => auswerten(), {
          root: scroller,
          rootMargin: `-${versatz(eintraege[0].ziel) + TOLERANZ2}px 0px 0px 0px`,
          threshold: 0
        });
        for (const k of eintraege) beobachter.observe(k.ziel);
        signal.addEventListener("abort", () => beobachter.disconnect());
      }
      function klappZustand() {
        if (!details || !breit) return;
        details.open = !!breit.matches;
      }
      klappZustand();
      if (breit && typeof breit.addEventListener === "function") breit.addEventListener("change", klappZustand, { signal });
      wurzel.addEventListener("click", (e) => {
        var _a2, _b, _c;
        const link = (
          /** @type {HTMLElement} */
          (_b = (_a2 = e.target).closest) == null ? void 0 : _b.call(_a2, ".nc-refpage__toc-link")
        );
        const k = eintraege.find((x) => x.link === link);
        if (!k || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        markiere(k.id);
        angesprungen = k.id;
        ruht = true;
        meldeSprung(true);
        ruheBis();
        if (details && breit && !breit.matches) details.open = false;
        const ziel = k.ziel.getBoundingClientRect().top - obenKante() + scrollTop() - versatz(k.ziel);
        const sanft = !((_c = ansicht.matchMedia) == null ? void 0 : _c.call(ansicht, "(prefers-reduced-motion: reduce)").matches);
        const flaeche = scroller || ansicht;
        if (typeof flaeche.scrollTo === "function") flaeche.scrollTo({ top: Math.max(0, ziel), behavior: sanft ? "smooth" : "auto" });
        else if (scroller) scroller.scrollTop = Math.max(0, ziel);
        if (!scroller && ansicht.location.hash !== `#${k.id}`) {
          try {
            ansicht.history.pushState(null, "", `#${encodeURIComponent(k.id)}`);
          } catch {
          }
        }
        if (!k.ziel.hasAttribute("tabindex")) {
          k.ziel.setAttribute("tabindex", "-1");
          eigenerTabindex.add(k.ziel);
        }
        k.ziel.focus({ preventScroll: true });
      }, { signal });
      const anker = !scroller && ansicht.location.hash ? decodeURIComponent(ansicht.location.hash.slice(1)) : "";
      if (anker && eintraege.some((k) => k.id === anker)) markiere(anker);
      else auswerten();
      signal.addEventListener("abort", () => {
        ansicht.clearTimeout(ruheUhr);
        meldeSprung(false);
        for (const [link, wert] of vorher) {
          if (wert === null) link.removeAttribute("aria-current");
          else link.setAttribute("aria-current", wert);
        }
        for (const z of eigenerTabindex) z.removeAttribute("tabindex");
        if (details) details.open = warOffen;
      });
    }
  };

  // packages/neo-behaviors/expanding-panels.js
  var expandingPanels = {
    id: "expanding-panels",
    selektor: ".nc-expanding-panels",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const panels = () => (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(":scope > .nc-expanding-panels__panel")]
      );
      const vorher = new Map(panels().map((p) => [p, p.getAttribute("aria-expanded")]));
      const offenIndex = () => panels().findIndex((p) => p.getAttribute("aria-expanded") === "true");
      function aktiviere(panel) {
        const liste = panels();
        const davor = offenIndex();
        const i = liste.indexOf(panel);
        if (i < 0 || gesperrt(panel)) return;
        liste.forEach((p, j) => p.setAttribute("aria-expanded", String(j === i)));
        if (i !== davor) sende(wurzel, "expanding-panels-change", { index: i, previousIndex: davor });
      }
      if (offenIndex() < 0) {
        const erstes = panels().find((p) => !gesperrt(p));
        if (erstes) panels().forEach((p) => p.setAttribute("aria-expanded", String(p === erstes)));
      }
      wurzel.addEventListener("click", (e) => {
        var _a, _b;
        const panel = (
          /** @type {HTMLElement} */
          (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-expanding-panels__panel")
        );
        if (panel && panel.parentElement === wurzel) aktiviere(
          /** @type {HTMLElement} */
          panel
        );
      }, { signal });
      wurzel.addEventListener("keydown", (e) => {
        var _a, _b;
        const panel = (
          /** @type {HTMLElement} */
          (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-expanding-panels__panel")
        );
        if (!panel || panel.parentElement !== wurzel) return;
        const ziel = zielFuerTaste(e.key, panels(), panel);
        if (!ziel) return;
        e.preventDefault();
        aktiviere(ziel);
        ziel.focus();
      }, { signal });
      signal.addEventListener("abort", () => {
        for (const [p, wert] of vorher) {
          if (wert === null) p.removeAttribute("aria-expanded");
          else p.setAttribute("aria-expanded", wert);
        }
      });
    }
  };

  // packages/neo-behaviors/feature-accordion.js
  var TOLERANZ3 = 24;
  var featureAccordion = {
    id: "feature-accordion",
    selektor: ".nc-feature-accordeon",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const dok = wurzel.ownerDocument;
      const ansicht = (
        /** @type {Window} */
        dok.defaultView
      );
      const links = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nc-feature-accordeon__link")]
      );
      const alleKapitel = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nc-feature-accordeon__chapter")]
      );
      const rechts = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-feature-accordeon__right")
      );
      const kapitelVon = (link, i) => {
        const id = link.getAttribute("aria-controls");
        const nachId = id ? alleKapitel.find((k) => k.id === id) : null;
        return nachId || alleKapitel[i] || null;
      };
      const paare = links.map((link, i) => ({ link, kapitel: kapitelVon(link, i) })).filter((p) => p.kapitel);
      if (!paare.length || !rechts) return;
      const vorher = new Map(links.map((l) => [l, { aktiv: l.classList.contains("is-active"), current: l.getAttribute("aria-current") }]));
      const eigenerTabindex = /* @__PURE__ */ new Set();
      let aktiv = Math.max(0, paare.findIndex((p) => p.link.classList.contains("is-active")));
      const setze = (i) => paare.forEach((p, j) => {
        p.link.classList.toggle("is-active", j === i);
        if (j === i) p.link.setAttribute("aria-current", "true");
        else p.link.removeAttribute("aria-current");
      });
      function markiere(i) {
        if (i === aktiv) return;
        const davor = aktiv;
        aktiv = i;
        setze(i);
        sende(wurzel, "feature-accordion-change", { index: i, previousIndex: davor });
      }
      setze(aktiv);
      const spalteScrollt = () => {
        const oy = ansicht.getComputedStyle(rechts).overflowY;
        return (oy === "auto" || oy === "scroll") && rechts.scrollHeight > rechts.clientHeight;
      };
      let ruht = false;
      let uhr = 0;
      const ruheBis = () => {
        ansicht.clearTimeout(uhr);
        uhr = ansicht.setTimeout(() => {
          ruht = false;
        }, 150);
      };
      let laeuft = false;
      rechts.addEventListener("scroll", () => {
        if (ruht) {
          ruheBis();
          return;
        }
        if (laeuft) return;
        laeuft = true;
        ansicht.requestAnimationFrame(() => {
          laeuft = false;
          const oben = rechts.getBoundingClientRect().top + TOLERANZ3;
          let treffer = 0;
          paare.forEach((p, i) => {
            if (p.kapitel.getBoundingClientRect().top - oben <= 0) treffer = i;
          });
          markiere(treffer);
        });
      }, { signal, passive: true });
      wurzel.addEventListener("click", (e) => {
        var _a, _b, _c;
        const link = (
          /** @type {HTMLElement} */
          (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-feature-accordeon__link")
        );
        const i = paare.findIndex((p) => p.link === link);
        if (i < 0) return;
        const { kapitel } = paare[i];
        markiere(i);
        ruht = true;
        ruheBis();
        const verhalten = ((_c = ansicht.matchMedia) == null ? void 0 : _c.call(ansicht, "(prefers-reduced-motion: reduce)").matches) ? "auto" : "smooth";
        if (spalteScrollt()) {
          const top = kapitel.getBoundingClientRect().top - rechts.getBoundingClientRect().top + rechts.scrollTop;
          if (typeof rechts.scrollTo === "function") rechts.scrollTo({ top, behavior: verhalten });
          else rechts.scrollTop = top;
        } else if (typeof kapitel.scrollIntoView === "function") {
          kapitel.scrollIntoView({ block: "start", behavior: verhalten });
        }
        if (!kapitel.hasAttribute("tabindex")) {
          kapitel.setAttribute("tabindex", "-1");
          eigenerTabindex.add(kapitel);
        }
        kapitel.focus({ preventScroll: true });
      }, { signal });
      signal.addEventListener("abort", () => {
        ansicht.clearTimeout(uhr);
        for (const [l, v] of vorher) {
          l.classList.toggle("is-active", v.aktiv);
          if (v.current === null) l.removeAttribute("aria-current");
          else l.setAttribute("aria-current", v.current);
        }
        for (const k of eigenerTabindex) k.removeAttribute("tabindex");
      });
    }
  };

  // packages/neo-behaviors/shot.js
  var DARSTELLUNGEN = ["none", "frame", "kenburns", "lens", "hotspots", "compare"];
  var clamp01 = (v, d) => Math.min(1, Math.max(0, v == null ? d : v));
  function shotSchaerfe({ bild, kasten, zoom = 1, dichte = 2, ganz = false }) {
    const [bw, bh] = bild, [kw, kh] = kasten;
    if (!(bw > 0 && bh > 0 && kw > 0 && kh > 0)) return { wert: 0, ampel: "rot", zoomMax: 1, mindestBreite: 0 };
    const grund = ganz ? Math.min(kw / bw, kh / bh) : Math.max(kw / bw, kh / bh);
    const z = ganz ? 1 : Math.max(1, Number(zoom) || 1);
    const wert = Math.round(100 / (grund * z * dichte)) / 100;
    const ohneZoom = 1 / (grund * dichte);
    const auf = (x) => Math.ceil(x - 1e-9);
    const mindestBreite = ganz ? auf(Math.min(kw * dichte, kh * dichte * bw / bh)) : auf(Math.max(kw, kh * bw / bh) * z * dichte);
    return {
      wert,
      ampel: wert >= 1.2 ? "gruen" : wert >= 1 ? "gelb" : "rot",
      // abgerundet, damit der höchste erlaubte Zoom die Schärfe 1 noch hält
      zoomMax: ganz ? 1 : Math.floor(Math.min(3, Math.max(1, ohneZoom)) * 10) / 10,
      mindestBreite
    };
  }
  function shotKasten({ ratio = "4/3", hoehe = 420, handy = false }) {
    const t = String(ratio).split("/").map(Number);
    const r = t.length === 2 && t[0] > 0 && t[1] > 0 ? t[0] / t[1] : 4 / 3;
    if (handy) return [Math.round(Math.min(280 * Math.min(Math.max(r, 1), 1.5), 334)), 280];
    return [Math.round(hoehe * Math.min(Math.max(r, 0.75), 1.5)), hoehe];
  }
  var hochformat = (ratio) => {
    const t = String(ratio || "").split("/").map((x) => parseFloat(x));
    return t.length === 2 && t[0] > 0 && t[1] > 0 && t[0] < t[1];
  };
  function setzeFokus(img, fokus, zoom) {
    const fx = (clamp01(fokus && fokus.x, 0.5) * 100).toFixed(2);
    const fy = (clamp01(fokus && fokus.y, 0.5) * 100).toFixed(2);
    const z = Math.max(1, +(zoom != null ? zoom : 1) || 1);
    img.style.objectPosition = fx + "% " + fy + "%";
    img.style.transformOrigin = fx + "% " + fy + "%";
    img.style.transform = z > 1 ? "scale(" + z + ")" : "";
  }
  function liesFokus(text2, zoomVorgabe) {
    const teile = String(text2 || "").trim().split(/\s+/).filter(Boolean).map(Number);
    const [x, y, z] = teile;
    return { x: Number.isFinite(x) ? x : 0.5, y: Number.isFinite(y) ? y : 0.5, zoom: Number.isFinite(z) ? z : zoomVorgabe };
  }
  var fokusText = (f, zoom) => `${clamp01(f && f.x, 0.5)} ${clamp01(f && f.y, 0.5)} ${Math.max(1, +(zoom != null ? zoom : 1) || 1)}`;
  function fokusBild(dok, o) {
    const img = dok.createElement("img");
    img.src = o.src || "";
    if (o.srcset) img.srcset = o.srcset;
    if (o.sizes) img.sizes = o.sizes;
    img.alt = o.alt || "";
    img.setAttribute("loading", o.loading || "lazy");
    img.decoding = "async";
    img.className = "nc-shot__img";
    setzeFokus(img, o.focal, o.zoom);
    return img;
  }
  function unterShot(dok, o) {
    const d = dok.createElement("div");
    d.className = "nc-shot";
    d.appendChild(fokusBild(dok, o));
    return d;
  }
  var BAU = {
    none(c, o, dok) {
      c.appendChild(fokusBild(dok, o));
    },
    frame(c, o, dok) {
      const P = o.params || {};
      const art2 = P.frame || (hochformat(P.ratio || o.ratio) ? "Telefon" : "Browser");
      const rahmen = dok.createElement("div");
      rahmen.className = "nc-shot__frame" + (art2 === "Telefon" ? " nc-shot__frame--telefon" : "") + (P.shadow === false ? "" : " nc-shot--shadow");
      if (art2 === "Browser") {
        const leiste = dok.createElement("div");
        leiste.className = "nc-shot__chrome-bar";
        for (let i = 0; i < 3; i++) {
          const punkt = dok.createElement("span");
          punkt.className = "nc-shot__chrome-dot";
          leiste.appendChild(punkt);
        }
        if (P.url) {
          const adresse = dok.createElement("span");
          adresse.className = "nc-shot__chrome-url";
          adresse.textContent = P.url;
          leiste.appendChild(adresse);
        }
        rahmen.appendChild(leiste);
      }
      const sicht = dok.createElement("div");
      sicht.className = "nc-shot__viewport";
      sicht.appendChild(fokusBild(dok, o));
      rahmen.appendChild(sicht);
      c.appendChild(rahmen);
    },
    kenburns(c, o, dok) {
      const P = o.params || {};
      const dauer = P.dur || 6;
      c.style.setProperty("--nc-shot-dur", dauer + "s");
      c.appendChild(fokusBild(dok, o));
      const ziel = P.to || { x: 0.5, y: 0.5 };
      c.setAttribute("data-nc-shot-fokus", fokusText(o.focal, o.zoom));
      c.setAttribute("data-nc-shot-ziel", fokusText(ziel, ziel.zoom != null ? ziel.zoom : 1));
      c.setAttribute("data-nc-shot-dauer", String(dauer));
    },
    lens(c, o, dok) {
      const P = o.params || {};
      c.appendChild(fokusBild(dok, o));
      c.setAttribute("data-nc-shot-lupe-groesse", String(+P.lensSize || 200));
      c.setAttribute("data-nc-shot-lupe-zoom", String(+P.lensZoom || 2.5));
    },
    hotspots(c, o, dok) {
      const P = o.params || {};
      c.appendChild(fokusBild(dok, o));
      (P.hotspots || []).forEach((s, i) => {
        const h = dok.createElement("button");
        h.type = "button";
        h.className = "nc-shot__hotspot";
        h.setAttribute("aria-label", s.label || "Detail " + (i + 1));
        h.style.left = (s.x || 0.5) * 100 + "%";
        h.style.top = (s.y || 0.5) * 100 + "%";
        if (s.label) h.setAttribute("data-nc-shot-titel", s.label);
        h.setAttribute("data-nc-shot-text", s.text || "");
        if (s.focal) h.setAttribute("data-nc-shot-fokus", fokusText(s.focal, s.focal.zoom || 2));
        c.appendChild(h);
      });
    },
    compare(c, o, dok) {
      const P = o.params || {};
      const huelle = dok.createElement("div");
      huelle.className = "nc-shot__compare";
      const a = unterShot(dok, { src: o.src, focal: o.focal, zoom: o.zoom, alt: o.alt });
      const b = unterShot(dok, { src: P.src2 || o.src, focal: o.focal, zoom: o.zoom, alt: "" });
      const linie = dok.createElement("div");
      linie.className = "nc-shot__divider";
      const regler = dok.createElement("input");
      regler.type = "range";
      regler.min = "0";
      regler.max = "100";
      regler.value = String(P.start || 50);
      regler.setAttribute("aria-label", "Vergleichsposition");
      huelle.append(a, b, linie, regler);
      c.appendChild(huelle);
      setzeVergleich(huelle, regler.value);
    }
  };
  function setzeVergleich(huelle, wert) {
    const b = (
      /** @type {HTMLElement|null} */
      huelle.querySelector(":scope > .nc-shot:nth-of-type(2)")
    );
    const linie = (
      /** @type {HTMLElement|null} */
      huelle.querySelector(":scope > .nc-shot__divider")
    );
    const v = +wert;
    if (b) b.style.clipPath = "inset(0 " + (100 - v) + "% 0 0)";
    if (linie) linie.style.left = v + "%";
  }
  var BINDE = {
    kenburns(w, signal) {
      var _a;
      const img = (
        /** @type {HTMLElement|null} */
        w.querySelector(":scope > .nc-shot__img")
      );
      if (!img) return;
      const ansicht = (
        /** @type {any} */
        w.ownerDocument.defaultView || globalThis
      );
      if ((_a = ansicht.matchMedia) == null ? void 0 : _a.call(ansicht, "(prefers-reduced-motion: reduce)").matches) return;
      const start = liesFokus(w.getAttribute("data-nc-shot-fokus"), 1);
      const ziel = liesFokus(w.getAttribute("data-nc-shot-ziel"), 1);
      const dauer = +(w.getAttribute("data-nc-shot-dauer") || 6) || 6;
      let amZiel = false;
      let sichtbar = true;
      let takt = 0;
      const schritt = () => {
        if (!sichtbar) return;
        amZiel = !amZiel;
        if (amZiel) setzeFokus(img, ziel, ziel.zoom);
        else setzeFokus(img, start, start.zoom);
      };
      const starte = () => {
        ansicht.clearInterval(takt);
        takt = ansicht.setInterval(schritt, dauer * 1e3 + 800);
      };
      const erster = ansicht.setTimeout(schritt, 600);
      starte();
      let beobachter = null;
      if (typeof ansicht.IntersectionObserver === "function") {
        beobachter = new ansicht.IntersectionObserver((es) => {
          sichtbar = es[0].isIntersecting;
          if (sichtbar) starte();
          else ansicht.clearInterval(takt);
        }, { threshold: 0.2 });
        beobachter.observe(w);
      }
      signal.addEventListener("abort", () => {
        ansicht.clearTimeout(erster);
        ansicht.clearInterval(takt);
        beobachter == null ? void 0 : beobachter.disconnect();
        setzeFokus(img, start, start.zoom);
      });
    },
    lens(w, signal) {
      var _a;
      const quelle = (_a = w.querySelector(":scope > .nc-shot__img")) == null ? void 0 : _a.getAttribute("src");
      if (!quelle) return;
      const dok = w.ownerDocument;
      const groesse = +(w.getAttribute("data-nc-shot-lupe-groesse") || 200) || 200;
      const zoom = +(w.getAttribute("data-nc-shot-lupe-zoom") || 2.5) || 2.5;
      const lupe = dok.createElement("div");
      lupe.className = "nc-shot__lens";
      lupe.style.width = groesse + "px";
      lupe.style.height = groesse + "px";
      const gross = dok.createElement("img");
      gross.src = quelle;
      gross.alt = "";
      gross.style.position = "absolute";
      lupe.appendChild(gross);
      w.appendChild(lupe);
      w.addEventListener("pointermove", (e) => {
        const r = w.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        if (x < 0 || y < 0 || x > r.width || y > r.height) {
          lupe.style.display = "none";
          return;
        }
        lupe.style.display = "block";
        lupe.style.left = x - groesse / 2 + "px";
        lupe.style.top = y - groesse / 2 + "px";
        gross.style.width = r.width * zoom + "px";
        gross.style.height = "auto";
        gross.style.left = groesse / 2 - x * zoom + "px";
        gross.style.top = groesse / 2 - y * zoom + "px";
      }, { signal });
      w.addEventListener("pointerleave", () => {
        lupe.style.display = "none";
      }, { signal });
      signal.addEventListener("abort", () => lupe.remove());
    },
    hotspots(w, signal) {
      var _a;
      const dok = w.ownerDocument;
      const marker = () => (
        /** @type {HTMLButtonElement[]} */
        [...w.querySelectorAll(":scope > .nc-shot__hotspot")]
      );
      const quelle = ((_a = w.querySelector(":scope > .nc-shot__img")) == null ? void 0 : _a.getAttribute("src")) || "";
      const vorher = new Map(marker().map((m) => [m, m.getAttribute("aria-expanded")]));
      for (const m of marker()) m.setAttribute("aria-expanded", "false");
      let offen = null;
      function schliesse() {
        if (!offen) return;
        const { knopf, tip } = offen;
        offen = null;
        tip.remove();
        knopf.setAttribute("aria-expanded", "false");
        knopf.removeAttribute("aria-description");
        sende(w, "shot-hotspot-toggle", { index: marker().indexOf(knopf), open: false });
      }
      function oeffne(knopf) {
        schliesse();
        const tip = dok.createElement("div");
        tip.className = "nc-shot__tip";
        const fokus = liesFokus(knopf.getAttribute("data-nc-shot-fokus"), 2);
        tip.appendChild(unterShot(dok, { src: quelle, focal: fokus, zoom: fokus.zoom, alt: "" }));
        const titel = knopf.getAttribute("data-nc-shot-titel");
        if (titel) {
          const t = dok.createElement("strong");
          t.className = "nc-shot__tip-title";
          t.textContent = titel;
          tip.appendChild(t);
        }
        const p = dok.createElement("p");
        p.textContent = knopf.getAttribute("data-nc-shot-text") || "";
        tip.appendChild(p);
        knopf.appendChild(tip);
        knopf.setAttribute("aria-expanded", "true");
        knopf.setAttribute("aria-description", [titel, p.textContent].filter(Boolean).join(": "));
        offen = { knopf, tip };
        sende(w, "shot-hotspot-toggle", { index: marker().indexOf(knopf), open: true });
      }
      w.addEventListener("click", (e) => {
        var _a2;
        const ziel = (
          /** @type {HTMLElement} */
          e.target
        );
        const knopf = (
          /** @type {HTMLButtonElement|null} */
          (_a2 = ziel.closest) == null ? void 0 : _a2.call(ziel, ".nc-shot__hotspot")
        );
        if (knopf && knopf.parentElement === w) {
          e.stopPropagation();
          if (ziel.closest(".nc-shot__tip")) return;
          if (offen && offen.knopf === knopf) schliesse();
          else oeffne(knopf);
          return;
        }
        schliesse();
      }, { signal });
      w.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || !offen) return;
        const { knopf } = offen;
        e.preventDefault();
        schliesse();
        knopf.focus();
      }, { signal });
      signal.addEventListener("abort", () => {
        offen == null ? void 0 : offen.tip.remove();
        offen = null;
        for (const [m, wert] of vorher) {
          if (wert == null) m.removeAttribute("aria-expanded");
          else m.setAttribute("aria-expanded", wert);
          m.removeAttribute("aria-description");
        }
      });
    },
    compare(w, signal) {
      const huelle = (
        /** @type {HTMLElement|null} */
        w.querySelector(":scope > .nc-shot__compare")
      );
      const regler = (
        /** @type {HTMLInputElement|null} */
        (huelle == null ? void 0 : huelle.querySelector(':scope > input[type="range"]')) || null
      );
      if (!huelle || !regler) return;
      const min = +(regler.min || 0);
      const max = +(regler.max || 100);
      const text2 = () => regler.setAttribute("aria-valuetext", `${regler.value} %`);
      const setze = (v) => {
        const wert = Math.min(max, Math.max(min, v));
        if (String(wert) === regler.value) return;
        regler.value = String(wert);
        melde();
      };
      const melde = () => {
        setzeVergleich(huelle, regler.value);
        text2();
        sende(w, "shot-compare-change", { value: +regler.value });
      };
      text2();
      setzeVergleich(huelle, regler.value);
      regler.addEventListener("input", melde, { signal });
      const SCHRITT2 = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 };
      regler.addEventListener("keydown", (e) => {
        const v = +regler.value;
        if (e.key in SCHRITT2) setze(v + SCHRITT2[e.key]);
        else if (e.key === "Home") setze(min);
        else if (e.key === "End") setze(max);
        else return;
        e.preventDefault();
        e.stopPropagation();
      }, { signal });
      signal.addEventListener("abort", () => regler.removeAttribute("aria-valuetext"));
    }
  };
  var shot = {
    id: "shot",
    // nur Wurzeln — die verschachtelten .nc-shot (Vergleich, Erklaerung)
    // tragen kein data-nc-shot
    selektor: ".nc-shot[data-nc-shot]",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      var _a;
      (_a = BINDE[wurzel.getAttribute("data-nc-shot") || ""]) == null ? void 0 : _a.call(BINDE, wurzel, signal);
    }
  };
  function shotAufbauen(container, opts = {}) {
    loeseAlle(container, [shot]);
    shotBauen(container, opts);
    bindeAlle(container, [shot]);
    return () => {
      loeseAlle(container, [shot]);
      container.innerHTML = "";
    };
  }
  function shotBauen(container, opts = {}) {
    const dok = container.ownerDocument;
    container.classList.add("nc-shot");
    container.innerHTML = "";
    for (const a of ["fokus", "ziel", "dauer", "lupe-groesse", "lupe-zoom"]) container.removeAttribute("data-nc-shot-" + a);
    if (opts.ratio) {
      container.classList.add("nc-shot--ratio");
      container.style.aspectRatio = String(opts.ratio).replace("/", " / ");
    }
    const darstellung = DARSTELLUNGEN.includes(opts.preset) ? opts.preset : "none";
    container.setAttribute("data-nc-shot", darstellung);
    BAU[darstellung](container, opts, dok);
  }

  // packages/neo-behaviors/solution-tabs.js
  var TEXTE4 = {
    de: { pause: "Automatische Wiedergabe anhalten", play: "Automatische Wiedergabe fortsetzen" },
    en: { pause: "Pause automatic playback", play: "Resume automatic playback" }
  };
  var SYMBOL2 = '<svg class="nc-solution-tabs__autoplay-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path class="nc-solution-tabs__autoplay-pause" d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/><path class="nc-solution-tabs__autoplay-play" d="M4.5 2.2 13.5 8l-9 5.8z"/></svg>';
  var VORGABE_MS2 = 7e3;
  function spracheVon3(el) {
    var _a;
    const lang = (((_a = el.closest("[lang]")) == null ? void 0 : _a.getAttribute("lang")) || "").trim().toLowerCase();
    return !lang || lang === "de" || lang.startsWith("de-") ? "de" : "en";
  }
  function taktDauer(wurzel) {
    const ansicht = wurzel.ownerDocument.defaultView;
    let roh = "";
    try {
      roh = (ansicht == null ? void 0 : ansicht.getComputedStyle(wurzel).getPropertyValue("--nc-solution-tabs-autoplay-duration")) || "";
    } catch {
      roh = "";
    }
    if (!roh.trim()) roh = wurzel.style.getPropertyValue("--nc-solution-tabs-autoplay-duration");
    const m = /^\s*([\d.]+)\s*(ms|s)?\s*$/.exec(roh || "");
    if (!m) return VORGABE_MS2;
    const zahl = parseFloat(m[1]);
    if (!(zahl > 0)) return VORGABE_MS2;
    return m[2] === "ms" ? zahl : zahl * 1e3;
  }
  function reduzierteBewegung2(wurzel) {
    var _a, _b;
    const ansicht = wurzel.ownerDocument.defaultView;
    return !!((_b = (_a = ansicht == null ? void 0 : ansicht.matchMedia) == null ? void 0 : _a.call(ansicht, "(prefers-reduced-motion: reduce)")) == null ? void 0 : _b.matches);
  }
  var solutionTabs = {
    id: "solution-tabs",
    selektor: ".nc-solution-tabs",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const liste = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-solution-tabs__tablist")
      );
      if (!liste) return;
      const dok = wurzel.ownerDocument;
      const ansicht = dok.defaultView || window;
      const tabs2 = () => (
        /** @type {HTMLElement[]} */
        [...liste.querySelectorAll(".nc-solution-tabs__tab")]
      );
      const vertikal = liste.getAttribute("aria-orientation") === "vertical" || wurzel.classList.contains("nc-solution-tabs--vertical");
      const panelVon = (tab) => {
        const id = tab.getAttribute("aria-controls");
        return id ? (
          /** @type {HTMLElement|null} */
          wurzel.querySelector("#" + CSS.escape(id))
        ) : null;
      };
      const wertVon2 = (tab) => tab.id || (tab.textContent || "").trim();
      const gewaehlt = () => tabs2().find((t) => t.getAttribute("aria-selected") === "true") || null;
      function zeige(tab) {
        for (const t of tabs2()) {
          const an = t === tab;
          t.setAttribute("aria-selected", String(an));
          t.tabIndex = an ? 0 : -1;
          const panel = panelVon(t);
          if (panel) {
            panel.classList.toggle("is-active", an);
            panel.hidden = !an;
          }
        }
      }
      const erster = gewaehlt() || tabs2()[0];
      if (erster) zeige(erster);
      function waehle2(tab, fokus2) {
        const vorher = gewaehlt();
        if (fokus2) tab.focus();
        if (vorher === tab) return;
        zeige(tab);
        sende(wurzel, "solution-tabs-change", { value: wertVon2(tab), previousValue: vorher ? wertVon2(vorher) : null });
      }
      const autoplay = wurzel.dataset.autoplay === "on";
      const reduziert = reduzierteBewegung2(wurzel);
      let knopf = (
        /** @type {HTMLButtonElement|null} */
        wurzel.querySelector(":scope > .nc-solution-tabs__autoplay")
      );
      const knopfVorher = knopf ? { hidden: knopf.hidden, html: knopf.innerHTML, playing: knopf.getAttribute("data-playing") } : null;
      let angelegt = false;
      if (!autoplay || reduziert) {
        if (knopf) knopf.hidden = true;
        bindeTabs(() => {
        });
        signal.addEventListener("abort", () => {
          if (knopf && knopfVorher) knopf.hidden = knopfVorher.hidden;
        });
        return;
      }
      if (!knopf) {
        knopf = dok.createElement("button");
        knopf.type = "button";
        knopf.className = "nc-solution-tabs__autoplay";
        knopf.innerHTML = SYMBOL2 + '<span class="nc-solution-tabs__autoplay-label"></span>';
        wurzel.insertBefore(knopf, liste);
        angelegt = true;
      }
      const k = knopf;
      k.hidden = false;
      const texte = TEXTE4[spracheVon3(wurzel)];
      const textPause = k.dataset.textPause || texte.pause;
      const textPlay = k.dataset.textPlay || texte.play;
      let beschriftung = (
        /** @type {HTMLElement|null} */
        k.querySelector(".nc-solution-tabs__autoplay-label")
      );
      if (!beschriftung) {
        beschriftung = dok.createElement("span");
        beschriftung.className = "nc-solution-tabs__autoplay-label";
        k.append(beschriftung);
      }
      const label = beschriftung;
      const dauer = taktDauer(wurzel);
      let laeuft = true;
      let maus = false;
      let fokus = false;
      const Beobachter = (
        /** @type {any} */
        globalThis.IntersectionObserver || /** @type {any} */
        ansicht.IntersectionObserver
      );
      let sichtbar = typeof Beobachter !== "function";
      let spielt = false;
      let timer = 0;
      let rest = dauer;
      let start = 0;
      function zeigeKnopf() {
        k.setAttribute("data-playing", String(laeuft));
        label.textContent = laeuft ? textPause : textPlay;
        wurzel.classList.toggle("is-stopped", !laeuft);
      }
      function schritt() {
        timer = 0;
        const alle = tabs2();
        const jetzt = gewaehlt();
        const naechster = alle[(alle.indexOf(
          /** @type {HTMLElement} */
          jetzt
        ) + 1) % alle.length];
        if (naechster) waehle2(naechster, false);
        rest = dauer;
        plane();
      }
      function plane() {
        clearTimeout(timer);
        start = Date.now();
        timer = setTimeout(schritt, rest);
      }
      function stimme(grund, immer = false) {
        const soll = laeuft && !maus && !fokus && sichtbar;
        wurzel.classList.toggle("is-paused", laeuft && !soll);
        if (soll === spielt) {
          if (immer) sende(wurzel, "solution-tabs-autoplay", { playing: soll, reason: grund });
          return;
        }
        spielt = soll;
        if (soll) plane();
        else {
          clearTimeout(timer);
          timer = 0;
          rest = Math.max(0, rest - (Date.now() - start));
        }
        sende(wurzel, "solution-tabs-autoplay", { playing: soll, reason: grund });
      }
      function schalte(an, grund) {
        if (laeuft === an) return;
        laeuft = an;
        if (an) {
          rest = dauer;
          maus = false;
          fokus = false;
        }
        zeigeKnopf();
        stimme(grund, true);
      }
      zeigeKnopf();
      k.addEventListener("click", () => schalte(!laeuft, "knopf"), { signal });
      bindeTabs(() => schalte(false, "wahl"));
      wurzel.addEventListener("mouseenter", () => {
        maus = true;
        stimme("hover");
      }, { signal });
      wurzel.addEventListener("mouseleave", () => {
        maus = false;
        stimme("hover");
      }, { signal });
      const fokusDrin = (ziel) => !!ziel && wurzel.contains(ziel) && !k.contains(ziel);
      wurzel.addEventListener("focusin", (e) => {
        fokus = fokusDrin(e.target);
        stimme("fokus");
      }, { signal });
      wurzel.addEventListener("focusout", (e) => {
        fokus = fokusDrin(
          /** @type {FocusEvent} */
          e.relatedTarget
        );
        stimme("fokus");
      }, { signal });
      let beobachter = null;
      if (!sichtbar) {
        beobachter = new Beobachter((eintraege) => {
          for (const e of eintraege) sichtbar = e.isIntersecting;
          stimme("ausser-sicht");
        }, { threshold: 0.3 });
        beobachter.observe(wurzel);
      }
      stimme("ausser-sicht");
      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        beobachter == null ? void 0 : beobachter.disconnect();
        wurzel.classList.remove("is-paused", "is-stopped");
        if (angelegt) k.remove();
        else if (knopfVorher) {
          k.hidden = knopfVorher.hidden;
          k.innerHTML = knopfVorher.html;
          if (knopfVorher.playing === null) k.removeAttribute("data-playing");
          else k.setAttribute("data-playing", knopfVorher.playing);
        }
      });
      function bindeTabs(handwahl) {
        liste.addEventListener("click", (e) => {
          var _a, _b;
          const tab = (
            /** @type {HTMLElement} */
            (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-solution-tabs__tab")
          );
          if (!tab || !liste.contains(tab)) return;
          handwahl();
          waehle2(
            /** @type {HTMLElement} */
            tab,
            false
          );
        }, { signal });
        liste.addEventListener("keydown", (e) => {
          var _a, _b;
          const tab = (
            /** @type {HTMLElement} */
            (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-solution-tabs__tab")
          );
          if (!tab || !liste.contains(tab)) return;
          const ziel = zielFuerTaste(e.key, tabs2(), tab, vertikal ? "vertikal" : "horizontal");
          if (!ziel) return;
          e.preventDefault();
          handwahl();
          waehle2(ziel, true);
        }, { signal });
      }
    }
  };

  // packages/neo-behaviors/marquee.js
  var FOKUSSIERBAR2 = 'a[href], area[href], button, input, select, textarea, iframe, summary, [tabindex], [contenteditable="true"]';
  var TEXTE5 = {
    de: { pause: "Laufband anhalten", play: "Laufband fortsetzen" },
    en: { pause: "Pause scrolling", play: "Resume scrolling" }
  };
  var symbol = (b) => `<svg class="${b}__pause-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path class="${b}__pause-pause" d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1zM14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path class="${b}__pause-play" d="M7 4v16l13 -8z"/></svg>`;
  var marquee = {
    id: "marquee",
    selektor: ".nc-marquee, .nc-logo-wall--marquee",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const b = wurzel.classList.contains("nc-logo-wall--marquee") ? "nc-logo-wall" : "nc-marquee";
      const spur = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(`:scope > .${b}__track`)
      );
      if (!spur || !spur.children.length) return;
      const dok = wurzel.ownerDocument;
      const duplikate = (
        /** @type {HTMLElement[]} */
        [...spur.children].filter((el) => el.getAttribute("aria-hidden") === "true")
      );
      const ausDerFolge = [];
      for (const dup of duplikate) {
        const ziele = (
          /** @type {HTMLElement[]} */
          [dup, ...dup.querySelectorAll("*")].filter((el) => el.matches(FOKUSSIERBAR2))
        );
        for (const el of ziele) {
          if (el.getAttribute("tabindex") === "-1") continue;
          ausDerFolge.push([el, el.getAttribute("tabindex")]);
          el.setAttribute("tabindex", "-1");
        }
      }
      let knopf = (
        /** @type {HTMLButtonElement|null} */
        wurzel.querySelector(`:scope > .${b}__pause`)
      );
      const knopfVorher = knopf ? { hidden: knopf.hidden, html: knopf.innerHTML, playing: knopf.getAttribute("data-playing") } : null;
      let angelegt = false;
      if (!knopf) {
        knopf = dok.createElement("button");
        knopf.type = "button";
        knopf.className = `${b}__pause`;
        knopf.innerHTML = symbol(b) + `<span class="${b}__pause-label"></span>`;
        wurzel.insertBefore(knopf, spur);
        angelegt = true;
      }
      const k = knopf;
      if (!angelegt) {
        k.querySelectorAll(":scope > svg").forEach((alt) => alt.remove());
        k.insertAdjacentHTML("afterbegin", symbol(b));
      }
      const wurzelVerborgen = wurzel.getAttribute("aria-hidden") === "true";
      const spurHatteHidden = spur.getAttribute("aria-hidden");
      if (wurzelVerborgen) {
        wurzel.removeAttribute("aria-hidden");
        spur.setAttribute("aria-hidden", "true");
      }
      signal.addEventListener("abort", () => {
        for (const [el, vorher] of ausDerFolge) {
          if (vorher === null) el.removeAttribute("tabindex");
          else el.setAttribute("tabindex", vorher);
        }
        wurzel.classList.remove("is-paused", "is-stopped");
        if (wurzelVerborgen) {
          wurzel.setAttribute("aria-hidden", "true");
          if (spurHatteHidden === null) spur.removeAttribute("aria-hidden");
        }
        if (angelegt) k.remove();
        else if (knopfVorher) {
          k.hidden = knopfVorher.hidden;
          k.innerHTML = knopfVorher.html;
          if (knopfVorher.playing === null) k.removeAttribute("data-playing");
          else k.setAttribute("data-playing", knopfVorher.playing);
        }
      });
      if (reduzierteBewegung(wurzel)) {
        k.hidden = true;
        return;
      }
      k.hidden = false;
      const texte = TEXTE5[spracheVon(wurzel)];
      const textPause = k.dataset.textPause || texte.pause;
      const textPlay = k.dataset.textPlay || texte.play;
      let beschriftung = (
        /** @type {HTMLElement|null} */
        k.querySelector(`.${b}__pause-label`)
      );
      if (!beschriftung) {
        beschriftung = dok.createElement("span");
        beschriftung.className = `${b}__pause-label`;
        k.append(beschriftung);
      }
      const label = beschriftung;
      let laeuft = true;
      let maus = false;
      let fokus = false;
      let spielt = true;
      const zeigeKnopf = () => {
        k.setAttribute("data-playing", String(laeuft));
        label.textContent = laeuft ? textPause : textPlay;
        wurzel.classList.toggle("is-stopped", !laeuft);
      };
      const stimme = (grund, immer = false) => {
        const soll = laeuft && !maus && !fokus;
        wurzel.classList.toggle("is-paused", laeuft && !soll);
        if (soll === spielt) {
          if (immer) sende(wurzel, "marquee-autoplay", { playing: soll, reason: grund });
          return;
        }
        spielt = soll;
        sende(wurzel, "marquee-autoplay", { playing: soll, reason: grund });
      };
      zeigeKnopf();
      k.addEventListener("click", () => {
        laeuft = !laeuft;
        if (laeuft) {
          maus = false;
          fokus = false;
        }
        zeigeKnopf();
        stimme("knopf", true);
      }, { signal });
      const ueberSpur = (ziel) => !!ziel && spur.contains(ziel);
      wurzel.addEventListener("mouseover", (e) => {
        const m = ueberSpur(e.target);
        if (m !== maus) {
          maus = m;
          stimme("hover");
        }
      }, { signal });
      wurzel.addEventListener("mouseleave", () => {
        if (maus) {
          maus = false;
          stimme("hover");
        }
      }, { signal });
      const fokusDrin = (ziel) => !!ziel && wurzel.contains(ziel) && !k.contains(ziel);
      wurzel.addEventListener("focusin", (e) => {
        fokus = fokusDrin(e.target);
        stimme("fokus");
      }, { signal });
      wurzel.addEventListener("focusout", (e) => {
        fokus = fokusDrin(
          /** @type {FocusEvent} */
          e.relatedTarget
        );
        stimme("fokus");
      }, { signal });
    }
  };

  // packages/neo-behaviors/logo-filter.js
  var TEXTS = {
    de: (n) => `${n} ${n === 1 ? "Logo" : "Logos"} angezeigt`,
    en: (n) => `${n} ${n === 1 ? "logo" : "logos"} shown`
  };
  var logoFilter = {
    id: "logo-filter",
    selektor: "[data-logo-filter]",
    recipes: ["logo-wall"],
    // Website component: in Drupal only via drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const buttons = (
        /** @type {HTMLButtonElement[]} */
        [...wurzel.querySelectorAll("button[data-sector]")]
      );
      const doc = wurzel.ownerDocument;
      const wallId = buttons[0] && buttons[0].getAttribute("aria-controls");
      const wall = wallId ? doc.getElementById(wallId) : null;
      if (!buttons.length || !wall) return;
      const logos = (
        /** @type {HTMLElement[]} */
        [...wall.querySelectorAll(".nc-logo-pill")]
      );
      const pressedBefore = buttons.map((b) => b.getAttribute("aria-pressed"));
      const wasHidden = wurzel.hidden;
      const text2 = TEXTS[
        /** @type {'de'|'en'} */
        spracheVon(wurzel)
      ] || TEXTS.de;
      const status = doc.createElement("p");
      status.className = "u-sr-only";
      status.setAttribute("aria-live", "polite");
      wurzel.after(status);
      wurzel.hidden = false;
      signal.addEventListener("abort", () => {
        wurzel.hidden = wasHidden;
        status.remove();
        for (const l of logos) l.hidden = false;
        buttons.forEach((b, i) => {
          const v = pressedBefore[i];
          if (v === null) b.removeAttribute("aria-pressed");
          else b.setAttribute("aria-pressed", v);
        });
      });
      const apply = (pressed) => {
        const sector = pressed.dataset.sector || "";
        for (const b of buttons) b.setAttribute("aria-pressed", String(b === pressed));
        let count = 0;
        for (const l of logos) {
          l.hidden = sector !== "" && l.dataset.sector !== sector;
          if (!l.hidden) count++;
        }
        status.textContent = text2(count);
        sende(wurzel, "logo-filter", { sector, count });
      };
      for (const b of buttons) b.addEventListener("click", () => apply(b), { signal });
    }
  };

  // packages/neo-behaviors/story-filter.js
  var TEXTS2 = {
    de: (n, b) => `${n} ${n === 1 ? "Story" : "Stories"}${b ? ` in ${b}` : ""}`,
    en: (n, b) => `${n} ${n === 1 ? "story" : "stories"}${b ? ` in ${b}` : ""}`
  };
  var storyFilter = {
    id: "story-filter",
    selektor: "[data-story-filter]",
    recipes: ["story-raster"],
    // Website component: in Drupal only via drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const buttons = (
        /** @type {HTMLButtonElement[]} */
        [...wurzel.querySelectorAll("button[data-branche]")]
      );
      const doc = wurzel.ownerDocument;
      const gridId = buttons[0] && buttons[0].getAttribute("aria-controls");
      const grid = gridId ? doc.getElementById(gridId) : null;
      if (!buttons.length || !grid) return;
      const cards = (
        /** @type {HTMLElement[]} */
        [...grid.querySelectorAll("[data-branche]")]
      );
      const pressedBefore = buttons.map((b) => b.getAttribute("aria-pressed"));
      const wasHidden = wurzel.hidden;
      const text2 = TEXTS2[
        /** @type {'de'|'en'} */
        spracheVon(wurzel)
      ] || TEXTS2.de;
      const status = doc.createElement("p");
      status.className = "u-sr-only";
      status.setAttribute("aria-live", "polite");
      wurzel.after(status);
      wurzel.hidden = false;
      signal.addEventListener("abort", () => {
        wurzel.hidden = wasHidden;
        status.remove();
        for (const c of cards) c.hidden = false;
        buttons.forEach((b, i) => {
          const v = pressedBefore[i];
          if (v === null) b.removeAttribute("aria-pressed");
          else b.setAttribute("aria-pressed", v);
        });
      });
      const apply = (pressed) => {
        const branche = pressed.dataset.branche || "";
        for (const b of buttons) b.setAttribute("aria-pressed", String(b === pressed));
        let count = 0;
        for (const c of cards) {
          c.hidden = branche !== "" && c.dataset.branche !== branche;
          if (!c.hidden) count++;
        }
        status.textContent = text2(count, branche);
        sende(wurzel, "story-filter", { branche, count });
      };
      for (const b of buttons) b.addEventListener("click", () => apply(b), { signal });
      wurzel.addEventListener("keydown", (e) => {
        const aktuell = (
          /** @type {HTMLElement} */
          e.target.closest("button[data-branche]")
        );
        if (!aktuell) return;
        const ziel = zielFuerTaste(e.key, buttons, aktuell);
        if (!ziel) return;
        e.preventDefault();
        ziel.focus();
      }, { signal });
    }
  };

  // packages/neo-behaviors/fade-gallery.js
  var zaehler4 = 0;
  var fadeGallery = {
    id: "fade-gallery",
    selektor: ".nc-fade-gallery",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const medien = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nc-fade-gallery__media")]
      );
      const tabs2 = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nc-fade-gallery__tab")]
      );
      const texte = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nc-fade-gallery__desc")]
      );
      if (medien.length < 2) return;
      const ansicht = wurzel.ownerDocument.defaultView || window;
      const liste = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-fade-gallery__tabs")
      );
      const zurueck = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector("[data-fg-prev], .nc-gallery__paddle--prev")
      );
      const vor = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector("[data-fg-next], .nc-gallery__paddle--next")
      );
      const basis = wurzel.id || "nc-fade-gallery-" + ++zaehler4;
      const vergeben = [];
      const rollen = [];
      const merkeRolle = (el, rolle) => {
        if (el.getAttribute("role") === rolle) return;
        rollen.push([el, el.getAttribute("role")]);
        el.setAttribute("role", rolle);
      };
      if (liste) merkeRolle(liste, "tablist");
      medien.forEach((m, i) => {
        if (!m.id) {
          m.id = `${basis}-p${i}`;
          vergeben.push(m);
        }
        merkeRolle(m, "tabpanel");
        const t = tabs2[i];
        if (!t) return;
        if (!t.id) {
          t.id = `${basis}-t${i}`;
          vergeben.push(t);
        }
        merkeRolle(t, "tab");
        if (!t.hasAttribute("aria-controls")) {
          t.setAttribute("aria-controls", m.id);
          vergeben.push([t, "aria-controls"]);
        }
        if (!m.hasAttribute("aria-labelledby")) {
          m.setAttribute("aria-labelledby", t.id);
          vergeben.push([m, "aria-labelledby"]);
        }
      });
      const textVon = (el, k) => el.dataset.fgDesc !== void 0 ? Number(el.dataset.fgDesc) : k;
      let jetzt = Math.max(0, tabs2.findIndex((t) => t.getAttribute("aria-selected") === "true"));
      if (jetzt >= medien.length) jetzt = 0;
      let bild = 0;
      function zeige(nr) {
        var _a;
        jetzt = nr;
        medien.forEach((m, i) => {
          m.classList.toggle("is-active", i === nr);
          if (i === nr) m.removeAttribute("aria-hidden");
          else m.setAttribute("aria-hidden", "true");
        });
        tabs2.forEach((t, i) => {
          t.setAttribute("aria-selected", String(i === nr));
          t.tabIndex = i === nr ? 0 : -1;
        });
        (_a = ansicht.cancelAnimationFrame) == null ? void 0 : _a.call(ansicht, bild);
        const sichtbar = [];
        texte.forEach((p, k) => {
          if (textVon(p, k) === nr) {
            p.hidden = false;
            sichtbar.push(p);
          } else {
            p.classList.remove("is-visible");
            p.hidden = true;
          }
        });
        if (sichtbar.length) {
          if (typeof ansicht.requestAnimationFrame === "function") bild = ansicht.requestAnimationFrame(() => {
            for (const p of sichtbar) p.classList.add("is-visible");
          });
          else for (const p of sichtbar) p.classList.add("is-visible");
        }
      }
      function waehle2(nr, fokus = false) {
        var _a;
        nr = (nr + medien.length) % medien.length;
        const vorher = jetzt;
        if (fokus) (_a = tabs2[nr]) == null ? void 0 : _a.focus();
        if (nr === vorher) return;
        zeige(nr);
        sende(wurzel, "fade-gallery-change", { index: nr, previousIndex: vorher });
      }
      medien.forEach((m, i) => {
        m.classList.toggle("is-active", i === jetzt);
        if (i === jetzt) m.removeAttribute("aria-hidden");
        else m.setAttribute("aria-hidden", "true");
      });
      tabs2.forEach((t, i) => {
        t.setAttribute("aria-selected", String(i === jetzt));
        t.tabIndex = i === jetzt ? 0 : -1;
      });
      texte.forEach((p, k) => {
        const an = textVon(p, k) === jetzt;
        p.hidden = !an;
        p.classList.toggle("is-visible", an);
      });
      const tabVon = (e) => {
        var _a, _b;
        return (
          /** @type {HTMLElement|null} */
          /** @type {HTMLElement} */
          (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-fade-gallery__tab")
        );
      };
      wurzel.addEventListener("click", (e) => {
        const tab = tabVon(e);
        if (tab && tabs2.includes(tab)) waehle2(tabs2.indexOf(tab));
      }, { signal });
      wurzel.addEventListener("keydown", (e) => {
        const tab = tabVon(e);
        if (!tab || !tabs2.includes(tab)) return;
        const ziel = zielFuerTaste(e.key, tabs2, tab, "horizontal");
        if (!ziel) return;
        e.preventDefault();
        waehle2(tabs2.indexOf(ziel), true);
      }, { signal });
      zurueck == null ? void 0 : zurueck.addEventListener("click", () => waehle2(jetzt - 1), { signal });
      vor == null ? void 0 : vor.addEventListener("click", () => waehle2(jetzt + 1), { signal });
      signal.addEventListener("abort", () => {
        var _a;
        (_a = ansicht.cancelAnimationFrame) == null ? void 0 : _a.call(ansicht, bild);
        for (const v of vergeben) {
          if (Array.isArray(v)) v[0].removeAttribute(v[1]);
          else v.removeAttribute("id");
        }
        for (const [el, rolle] of rollen) {
          if (rolle === null) el.removeAttribute("role");
          else el.setAttribute("role", rolle);
        }
      });
    }
  };

  // packages/neo-behaviors/carousel.js
  var carousel = {
    id: "carousel",
    selektor: ".nc-carousel",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const spur = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(":scope > .nc-carousel__track")
      );
      if (!spur) return;
      const markiert = (
        /** @type {HTMLElement[]} */
        [...spur.querySelectorAll(":scope > [data-fg-index]")]
      );
      const figuren = markiert.length ? markiert : (
        /** @type {HTMLElement[]} */
        [...spur.children]
      );
      if (figuren.length < 2) return;
      const huelle = (
        /** @type {HTMLElement} */
        wurzel.closest("[data-neo-fg-carousel]") || wurzel
      );
      const punkte = (
        /** @type {HTMLElement[]} */
        [...huelle.querySelectorAll(".nc-gallery__nav-dot")].slice(0, figuren.length)
      );
      const zurueck = (
        /** @type {HTMLElement|null} */
        huelle.querySelector("[data-fg-prev], .nc-gallery__paddle--prev")
      );
      const vor = (
        /** @type {HTMLElement|null} */
        huelle.querySelector("[data-fg-next], .nc-gallery__paddle--next")
      );
      let aktiv = -1;
      let gewuenscht = null;
      function markiere(nr) {
        punkte.forEach((p, i) => {
          p.classList.toggle("is-active", i === nr);
          if (i === nr) p.setAttribute("aria-current", "true");
          else p.removeAttribute("aria-current");
        });
        const vorher = aktiv;
        aktiv = nr;
        if (vorher !== -1 && vorher !== nr) sende(wurzel, "carousel-change", { index: nr, previousIndex: vorher });
      }
      const stelle = (nr) => spur.scrollLeft + (figuren[nr].getBoundingClientRect().left - spur.getBoundingClientRect().left);
      function hin(nr) {
        nr = Math.max(0, Math.min(figuren.length - 1, nr));
        gewuenscht = nr;
        markiere(nr);
        const ziel = { left: stelle(nr), behavior: (
          /** @type {ScrollBehavior} */
          reduzierteBewegung(wurzel) ? "instant" : "smooth"
        ) };
        if (typeof spur.scrollTo === "function") spur.scrollTo(ziel);
        else spur.scrollLeft = ziel.left;
      }
      function ganzZuSehen(nr) {
        const s = spur.getBoundingClientRect();
        const f = figuren[nr].getBoundingClientRect();
        return f.left >= s.left - 1 && f.right <= s.right + 1;
      }
      function nachfuehren() {
        let nr = 0;
        if (gewuenscht !== null && ganzZuSehen(gewuenscht)) nr = gewuenscht;
        else {
          gewuenscht = null;
          const kante = spur.getBoundingClientRect().left;
          let kleinster = Infinity;
          figuren.forEach((f, i) => {
            const abstand = Math.abs(f.getBoundingClientRect().left - kante);
            if (abstand < kleinster) {
              kleinster = abstand;
              nr = i;
            }
          });
        }
        markiere(nr);
      }
      punkte.forEach((p, i) => {
        p.addEventListener("click", (e) => {
          e.preventDefault();
          hin(i);
        }, { signal });
      });
      zurueck == null ? void 0 : zurueck.addEventListener("click", () => hin(aktiv - 1), { signal });
      vor == null ? void 0 : vor.addEventListener("click", () => hin(aktiv + 1), { signal });
      let ruhe = 0;
      spur.addEventListener("scroll", () => {
        clearTimeout(ruhe);
        ruhe = setTimeout(nachfuehren, 90);
      }, { passive: true, signal });
      nachfuehren();
      signal.addEventListener("abort", () => {
        clearTimeout(ruhe);
        for (const p of punkte) p.removeAttribute("aria-current");
      });
    }
  };

  // packages/neo-behaviors/product-showcase.js
  var zaehler5 = 0;
  function merker() {
    const alt = /* @__PURE__ */ new Map();
    return {
      setze(el, name, wert) {
        let m = alt.get(el);
        if (!m) {
          m = /* @__PURE__ */ new Map();
          alt.set(el, m);
        }
        if (!m.has(name)) m.set(name, el.getAttribute(name));
        if (wert === null) el.removeAttribute(name);
        else el.setAttribute(name, wert);
      },
      zurueck() {
        for (const [el, m] of alt) {
          for (const [name, wert] of m) {
            if (wert === null) el.removeAttribute(name);
            else el.setAttribute(name, wert);
          }
        }
        alt.clear();
      }
    };
  }
  var productShowcase = {
    id: "product-showcase",
    selektor: ".nc-product-showcase",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      if (wurzel.querySelector(".nc-product-showcase__trigger")) stationen(wurzel, signal);
      else auswahl(wurzel, signal);
    }
  };
  var medienVon = (wurzel) => (
    /** @type {HTMLElement[]} */
    [...wurzel.querySelectorAll(".nc-product-showcase__media-panel .nc-product-showcase__media-item")]
  );
  function mediumZu(medien, option, i) {
    const st = option.dataset.station;
    if (st !== void 0) return medien.find((m) => m.dataset.station === st) || null;
    return medien[i] || null;
  }
  function stationen(wurzel, signal) {
    const liste = (
      /** @type {HTMLElement[]} */
      [...wurzel.querySelectorAll(".nc-product-showcase__option")].filter((st) => st.querySelector(".nc-product-showcase__trigger"))
    );
    if (!liste.length) return;
    const ansicht = wurzel.ownerDocument.defaultView || window;
    const streifen = (
      /** @type {HTMLElement|null} */
      wurzel.querySelector(".nc-product-showcase__options")
    );
    const medien = medienVon(wurzel);
    const knopfVon = (st) => (
      /** @type {HTMLElement} */
      st.querySelector(".nc-product-showcase__trigger")
    );
    const m = merker();
    const quer = () => !!streifen && ansicht.getComputedStyle(streifen).flexDirection === "row";
    let offen = -1;
    function zeige(nr) {
      offen = nr;
      const istQuer = quer();
      liste.forEach((st, i) => {
        const an = i === nr;
        st.classList.toggle("is-active", an);
        const k = knopfVon(st);
        if (istQuer) {
          m.setze(k, "aria-expanded", null);
          m.setze(k, "aria-current", an ? "true" : null);
        } else {
          m.setze(k, "aria-current", null);
          m.setze(k, "aria-expanded", String(an));
        }
      });
      liste.forEach((st, i) => {
        const b = mediumZu(medien, st, i);
        if (b) b.classList.toggle("is-active", i === nr);
      });
    }
    function oeffne(nr) {
      const vorher = offen;
      if (nr === vorher) return;
      zeige(nr);
      sende(wurzel, "product-showcase-change", { index: nr, previousIndex: vorher });
    }
    liste.forEach((st, i) => {
      const k = knopfVon(st);
      k.addEventListener("click", () => {
        if (quer() && streifen) {
          const links = streifen.scrollLeft + (st.getBoundingClientRect().left - streifen.getBoundingClientRect().left);
          const ziel = { left: links, behavior: (
            /** @type {ScrollBehavior} */
            reduzierteBewegung(wurzel) ? "instant" : "auto"
          ) };
          if (typeof streifen.scrollTo === "function") streifen.scrollTo(ziel);
          else streifen.scrollLeft = links;
        }
        oeffne(i);
      }, { signal });
      k.addEventListener("keydown", (e) => {
        let ziel = -1;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") ziel = i + 1;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") ziel = i - 1;
        else if (e.key === "Home") ziel = 0;
        else if (e.key === "End") ziel = liste.length - 1;
        else return;
        if (ziel < 0 || ziel >= liste.length) return;
        e.preventDefault();
        knopfVon(liste[ziel]).focus();
        oeffne(ziel);
      }, { signal });
    });
    const Beobachter = (
      /** @type {any} */
      globalThis.IntersectionObserver || /** @type {any} */
      ansicht.IntersectionObserver
    );
    let beobachter = null;
    if (streifen && typeof Beobachter === "function") {
      beobachter = new Beobachter((eintraege) => {
        if (!quer()) return;
        let beste = null;
        for (const e of eintraege) if (!beste || e.intersectionRatio > beste.intersectionRatio) beste = e;
        if (beste && beste.isIntersecting && beste.intersectionRatio > 0.6) {
          const nr = liste.indexOf(beste.target);
          if (nr !== -1) oeffne(nr);
        }
      }, { root: streifen, threshold: [0.3, 0.6, 0.9] });
      for (const st of liste) beobachter.observe(st);
    }
    const Groesse = (
      /** @type {any} */
      globalThis.ResizeObserver || /** @type {any} */
      ansicht.ResizeObserver
    );
    let groesse = null;
    if (typeof Groesse === "function") {
      let form2 = quer();
      groesse = new Groesse(() => {
        const jetzt = quer();
        if (jetzt === form2) return;
        form2 = jetzt;
        zeige(Math.max(0, offen));
      });
      groesse.observe(wurzel.ownerDocument.documentElement);
    }
    m.setze(wurzel, "data-neo-device-accordion", "aktiv");
    const anfang = liste.findIndex((st) => st.classList.contains("is-active"));
    zeige(anfang === -1 ? 0 : anfang);
    signal.addEventListener("abort", () => {
      beobachter == null ? void 0 : beobachter.disconnect();
      groesse == null ? void 0 : groesse.disconnect();
      m.zurueck();
    });
  }
  function auswahl(wurzel, signal) {
    const liste = (
      /** @type {HTMLElement|null} */
      wurzel.querySelector(".nc-product-showcase__options")
    );
    if (!liste) return;
    const optionen = (
      /** @type {HTMLElement[]} */
      [...liste.querySelectorAll(".nc-product-showcase__option")]
    );
    if (!optionen.length) return;
    const medien = medienVon(wurzel);
    const m = merker();
    const basis = wurzel.id || "nc-product-showcase-" + ++zaehler5;
    const panele = optionen.map((o) => {
      var _a;
      return (
        /** @type {HTMLElement|null} */
        ((_a = o.closest(".nc-product-showcase__option-group")) == null ? void 0 : _a.querySelector(".nc-product-showcase__description")) || null
      );
    });
    const panel = (
      /** @type {HTMLElement|null} */
      wurzel.querySelector(".nc-product-showcase__media-panel")
    );
    if (liste.getAttribute("role") === "tablist") m.setze(liste, "role", null);
    if (panel) {
      if (panel.getAttribute("role") === "tabpanel") m.setze(panel, "role", null);
      m.setze(panel, "aria-labelledby", null);
    }
    optionen.forEach((o, i) => {
      if (!o.id) m.setze(o, "id", `${basis}-option-${i}`);
      m.setze(o, "role", null);
      m.setze(o, "aria-selected", null);
      m.setze(o, "aria-pressed", null);
      m.setze(o, "aria-describedby", null);
      m.setze(o, "tabindex", null);
      const p = panele[i];
      if (!p) {
        m.setze(o, "aria-controls", null);
        return;
      }
      if (!p.id) m.setze(p, "id", `${basis}-text-${i}`);
      m.setze(p, "role", null);
      m.setze(p, "aria-hidden", null);
      m.setze(o, "aria-controls", (p.textContent || "").trim() ? p.id : null);
    });
    let jetzt = optionen.findIndex((o) => o.getAttribute("aria-expanded") === "true" || o.getAttribute("aria-selected") === "true" || o.classList.contains("is-active"));
    if (jetzt === -1) jetzt = 0;
    function zeige(nr, neuEinblenden) {
      jetzt = nr;
      optionen.forEach((o, i) => {
        const an = i === nr;
        m.setze(o, "aria-expanded", String(an));
        o.classList.toggle("is-active", an);
        const p = panele[i];
        if (p) {
          p.classList.toggle("is-open", an);
          m.setze(p, "hidden", an ? null : "");
          const text2 = an && neuEinblenden ? p.querySelector(".nc-product-showcase__description-text") : null;
          if (text2) text2.replaceWith(text2.cloneNode(true));
        }
        const b = mediumZu(medien, o, i);
        if (b) b.classList.toggle("is-active", an);
      });
    }
    function waehle2(nr, fokus) {
      const vorher = jetzt;
      if (fokus) optionen[nr].focus();
      if (nr === vorher) return;
      const oben = optionen[nr].getBoundingClientRect().top;
      zeige(nr, true);
      const versatz = optionen[nr].getBoundingClientRect().top - oben;
      if (versatz) (wurzel.ownerDocument.defaultView || window).scrollBy({ top: versatz, behavior: "instant" });
      sende(wurzel, "product-showcase-change", { index: nr, previousIndex: vorher });
    }
    zeige(jetzt, false);
    const ansicht = wurzel.ownerDocument.defaultView || window;
    const Beobachter = (
      /** @type {typeof IntersectionObserver|undefined} */
      /** @type {any} */
      ansicht.IntersectionObserver
    );
    if (Beobachter && wurzel.classList.contains("nc-product-showcase--scene")) {
      const waechter = new Beobachter((treffer) => {
        if (!treffer.some((t) => t.isIntersecting)) return;
        waechter.disconnect();
        for (
          const bild of
          /** @type {NodeListOf<HTMLImageElement>} */
          wurzel.querySelectorAll('.nc-shot__crop[loading="lazy"]')
        ) {
          const fenster = bild.closest(".nc-shot__window");
          if (!fenster || ansicht.getComputedStyle(fenster).display === "none") continue;
          bild.setAttribute("fetchpriority", "low");
          bild.setAttribute("loading", "eager");
        }
      });
      waechter.observe(wurzel);
      signal.addEventListener("abort", () => waechter.disconnect());
    }
    const optionVon = (e) => {
      var _a, _b;
      return (
        /** @type {HTMLElement|null} */
        /** @type {HTMLElement} */
        (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".nc-product-showcase__option")
      );
    };
    liste.addEventListener("click", (e) => {
      const o = optionVon(e);
      if (o && optionen.includes(o)) waehle2(optionen.indexOf(o), false);
    }, { signal });
    liste.addEventListener("keydown", (e) => {
      const o = optionVon(e);
      if (!o || !optionen.includes(o)) return;
      const ziel = zielFuerTaste(e.key, optionen, o, "beide");
      if (!ziel) return;
      e.preventDefault();
      waehle2(optionen.indexOf(ziel), true);
    }, { signal });
    signal.addEventListener("abort", () => m.zurueck());
  }

  // packages/neo-behaviors/testimonial-grid.js
  var testimonialGrid = {
    id: "testimonial-grid",
    selektor: ".nc-testimonial-grid--carousel",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} spur @param {AbortSignal} signal */
    binde(spur, signal) {
      var _a;
      const nav = (
        /** @type {HTMLElement|null} */
        ((_a = spur.parentElement) == null ? void 0 : _a.querySelector(":scope > .nc-testimonial-grid__nav")) || null
      );
      if (!nav) return;
      const knoepfe = (
        /** @type {HTMLButtonElement[]} */
        [...nav.querySelectorAll(".nc-testimonial-grid__btn")]
      );
      const zurueck = (
        /** @type {HTMLButtonElement|null} */
        nav.querySelector("[data-tc-prev]") || knoepfe[0] || null
      );
      const vor = (
        /** @type {HTMLButtonElement|null} */
        nav.querySelector("[data-tc-next]") || (knoepfe.length > 1 ? knoepfe.at(-1) : null) || null
      );
      const dok = spur.ownerDocument;
      const ansicht = dok.defaultView || window;
      const vorher = [zurueck, vor].map((k) => {
        var _a2;
        return (_a2 = k == null ? void 0 : k.disabled) != null ? _a2 : false;
      });
      function schritt() {
        const karte = spur.querySelector(".nc-testimonial");
        if (karte) {
          const abstand = parseFloat(ansicht.getComputedStyle(spur).columnGap) || 20;
          return karte.getBoundingClientRect().width + abstand;
        }
        return spur.clientWidth * 0.8;
      }
      function sperre(k, gesperrt2, anderer) {
        if (!k || k.disabled === gesperrt2) return;
        const hatteFokus = gesperrt2 && dok.activeElement === k;
        k.disabled = gesperrt2;
        if (hatteFokus) (anderer && !anderer.disabled ? anderer : spur).focus();
      }
      function stimme() {
        const amAnfang = spur.scrollLeft <= 4;
        const amEnde = spur.scrollLeft + spur.clientWidth >= spur.scrollWidth - 4;
        sperre(zurueck, amAnfang, vor);
        sperre(vor, amEnde, zurueck);
      }
      function blaettere(richtung) {
        const ziel = { left: richtung * schritt(), behavior: (
          /** @type {ScrollBehavior} */
          reduzierteBewegung(spur) ? "instant" : "smooth"
        ) };
        if (typeof spur.scrollBy === "function") spur.scrollBy(ziel);
        else spur.scrollLeft += ziel.left;
        sende(spur, "testimonial-grid-step", { direction: richtung < 0 ? "prev" : "next" });
      }
      zurueck == null ? void 0 : zurueck.addEventListener("click", () => blaettere(-1), { signal });
      vor == null ? void 0 : vor.addEventListener("click", () => blaettere(1), { signal });
      spur.addEventListener("scroll", stimme, { passive: true, signal });
      const Groesse = (
        /** @type {any} */
        globalThis.ResizeObserver || /** @type {any} */
        ansicht.ResizeObserver
      );
      let groesse = null;
      if (typeof Groesse === "function") {
        groesse = new Groesse(() => stimme());
        groesse.observe(spur);
      } else ansicht.addEventListener("resize", stimme, { signal });
      stimme();
      signal.addEventListener("abort", () => {
        groesse == null ? void 0 : groesse.disconnect();
        if (zurueck) zurueck.disabled = vorher[0];
        if (vor) vor.disabled = vorher[1];
      });
    }
  };

  // packages/neo-behaviors/video.js
  var TEXTE6 = {
    de: { pause: "Video anhalten", play: "Video abspielen", titel: "Video" },
    en: { pause: "Pause video", play: "Play video", titel: "Video" }
  };
  var SYMBOL3 = '<svg class="nc-video-pause__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path class="nc-video-pause__pause" d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/><path class="nc-video-pause__play" d="M4.5 2.2 13.5 8l-9 5.8z"/></svg>';
  function einbettung(url) {
    const u = String(url || "");
    const yt = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    if (yt) return { provider: "youtube", embed: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
    const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return { provider: "vimeo", embed: `https://player.vimeo.com/video/${vm[1]}?autoplay=1&dnt=1` };
    return { provider: null, embed: "" };
  }
  function videoVon(wurzel) {
    var _a;
    if (wurzel.tagName === "VIDEO") return (
      /** @type {HTMLVideoElement} */
      wurzel
    );
    for (const v of wurzel.querySelectorAll("video")) {
      if (((_a = v.parentElement) == null ? void 0 : _a.closest("[data-neo-video]")) === wurzel) return (
        /** @type {HTMLVideoElement} */
        v
      );
    }
    return null;
  }
  var video = {
    id: "video",
    selektor: "[data-neo-video]",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      if (wurzel.getAttribute("data-neo-video") === "fassade") fassade(wurzel, signal);
      else hintergrund(wurzel, signal);
    }
  };
  function hintergrund(wurzel, signal) {
    const v = videoVon(wurzel);
    if (!v) return;
    const dok = wurzel.ownerDocument;
    const ansicht = dok.defaultView || window;
    const hatteAutoplay = v.hasAttribute("autoplay");
    v.removeAttribute("autoplay");
    v.autoplay = false;
    v.muted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    let knopf = (
      /** @type {HTMLButtonElement|null} */
      wurzel.querySelector(":scope > .nc-video-pause")
    );
    const knopfVorher = knopf ? { hidden: knopf.hidden, label: knopf.getAttribute("aria-label"), playing: knopf.getAttribute("data-playing"), tabindex: knopf.getAttribute("tabindex") } : null;
    let angelegt = false;
    if (!knopf) {
      knopf = dok.createElement("button");
      knopf.type = "button";
      knopf.className = "nc-video-pause";
      knopf.innerHTML = SYMBOL3;
      knopf.hidden = true;
      if (v === wurzel) v.after(knopf);
      else {
        const anker = [...wurzel.children].find((c) => c.contains(v));
        if (anker) anker.after(knopf);
        else wurzel.append(knopf);
      }
      angelegt = true;
    }
    const k = knopf;
    if (wurzel.closest('[aria-hidden="true"]')) k.tabIndex = -1;
    let beobachter = null;
    signal.addEventListener("abort", () => {
      if (beobachter) beobachter.disconnect();
      if (hatteAutoplay) v.setAttribute("autoplay", "");
      if (angelegt) k.remove();
      else if (knopfVorher) {
        k.hidden = knopfVorher.hidden;
        for (
          const [attr, wert] of
          /** @type {Array<[string, string|null]>} */
          [["aria-label", knopfVorher.label], ["data-playing", knopfVorher.playing], ["tabindex", knopfVorher.tabindex]]
        ) {
          if (wert === null) k.removeAttribute(attr);
          else k.setAttribute(attr, wert);
        }
      }
    });
    if (reduzierteBewegung(wurzel)) {
      k.hidden = true;
      const lief = !v.paused || v.currentTime > 0;
      v.pause();
      if (lief) v.load();
      return;
    }
    k.hidden = false;
    const texte = TEXTE6[spracheVon(wurzel)];
    const textPause = k.dataset.textPause || texte.pause;
    const textPlay = k.dataset.textPlay || texte.play;
    let laeuft = true;
    const Beobachter = (
      /** @type {any} */
      globalThis.IntersectionObserver || /** @type {any} */
      ansicht.IntersectionObserver
    );
    let sichtbar = typeof Beobachter !== "function";
    let spielt = false;
    const zeigeKnopf = () => {
      k.setAttribute("data-playing", String(laeuft));
      k.setAttribute("aria-label", laeuft ? textPause : textPlay);
    };
    const stimme = (grund, immer = false) => {
      const soll = laeuft && sichtbar;
      if (soll !== spielt) {
        spielt = soll;
        if (soll) {
          const versuch = v.play();
          if (versuch && typeof versuch.catch === "function") {
            versuch.catch((fehler) => {
              if (signal.aborted || (fehler == null ? void 0 : fehler.name) === "AbortError" || !spielt) return;
              spielt = false;
              laeuft = false;
              zeigeKnopf();
              sende(wurzel, "video-autoplay", { playing: false, reason: "blockiert" });
            });
          }
        } else v.pause();
        sende(wurzel, "video-autoplay", { playing: soll, reason: grund });
      } else if (immer) sende(wurzel, "video-autoplay", { playing: soll, reason: grund });
    };
    zeigeKnopf();
    k.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      laeuft = !laeuft;
      zeigeKnopf();
      stimme("knopf", true);
    }, { signal });
    if (typeof Beobachter === "function") {
      beobachter = new Beobachter((eintraege) => {
        const e = eintraege[eintraege.length - 1];
        if (!e || e.isIntersecting === sichtbar) return;
        sichtbar = e.isIntersecting;
        stimme(sichtbar ? "sicht" : "ausser-sicht");
      }, { threshold: 0.1 });
      beobachter.observe(wurzel);
    } else {
      stimme("sicht");
    }
  }
  function fassade(wurzel, signal) {
    const dok = wurzel.ownerDocument;
    const ansicht = dok.defaultView || window;
    let rahmen = null;
    signal.addEventListener("abort", () => {
      if (rahmen && rahmen.isConnected) rahmen.replaceWith(wurzel);
      rahmen = null;
    });
    wurzel.addEventListener("click", (e) => {
      e.preventDefault();
      const url = wurzel.getAttribute("data-video-url") || "";
      const { provider, embed } = einbettung(url);
      sende(wurzel, "video-fassade", { provider, url });
      if (!embed) {
        if (url) ansicht.open(url, "_blank", "noopener");
        return;
      }
      const f = dok.createElement("iframe");
      f.src = embed;
      f.title = (wurzel.getAttribute("aria-label") || "").trim() || TEXTE6[spracheVon(wurzel)].titel;
      f.setAttribute("allow", "autoplay; fullscreen; picture-in-picture; encrypted-media");
      f.setAttribute("allowfullscreen", "");
      const klassen = wurzel.getAttribute("data-video-class");
      if (klassen) f.className = klassen;
      rahmen = f;
      wurzel.replaceWith(f);
      f.focus();
    }, { signal });
  }

  // packages/neo-behaviors/timeline.js
  var timeline = {
    id: "timeline",
    selektor: "[data-timeline]",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const eintraege = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nc-timeline__item")]
      );
      if (!eintraege.length) return;
      const ansicht = wurzel.ownerDocument.defaultView || window;
      const Beobachter = (
        /** @type {any} */
        globalThis.IntersectionObserver || /** @type {any} */
        ansicht.IntersectionObserver
      );
      const vorher = wurzel.style.getPropertyValue("--nc-timeline-progress");
      const hatteKlasse = wurzel.classList.contains("nc-timeline--progress");
      let beobachter = null;
      const gesetzt = [];
      const naechstes = wurzel.nextElementSibling;
      const controls = naechstes && naechstes.matches("[data-timeline-controls]") ? (
        /** @type {HTMLElement} */
        naechstes
      ) : null;
      const buttons = controls ? (
        /** @type {HTMLButtonElement[]} */
        [...controls.querySelectorAll("[data-timeline-step]")]
      ) : [];
      const reduced = reduzierteBewegung(wurzel);
      let resize = null;
      let letzter = "";
      let frame = 0;
      let mitSicht = false;
      signal.addEventListener("abort", () => {
        if (beobachter) beobachter.disconnect();
        if (resize) resize.disconnect();
        if (frame && typeof ansicht.cancelAnimationFrame === "function") ansicht.cancelAnimationFrame(frame);
        wurzel.classList.remove("is-more-start", "is-more-end");
        if (controls) controls.hidden = true;
        if (!hatteKlasse) wurzel.classList.remove("nc-timeline--progress");
        if (vorher) wurzel.style.setProperty("--nc-timeline-progress", vorher);
        else wurzel.style.removeProperty("--nc-timeline-progress");
        for (const e of gesetzt) e.classList.remove("is-visible");
      });
      const fuelle = (wert) => {
        if (wert === letzter) return;
        letzter = wert;
        wurzel.style.setProperty("--nc-timeline-progress", wert);
        sende(wurzel, "timeline-progress", { progress: Number(wert) });
      };
      const nachfuehren = () => {
        if (!scrolls()) {
          const gesehen = eintraege.filter((e) => e.classList.contains("is-visible")).length;
          fuelle((gesehen / eintraege.length).toFixed(3));
          return;
        }
        const end = wurzel.scrollLeft + wurzel.clientWidth;
        let reach = 0;
        eintraege.forEach((e, i) => {
          const centre = e.offsetLeft + e.offsetWidth / 2;
          if (e.classList.contains("is-visible") && centre <= end) reach = i === eintraege.length - 1 ? wurzel.scrollWidth : centre;
        });
        fuelle((reach / wurzel.scrollWidth).toFixed(3));
      };
      const scrolls = () => wurzel.scrollWidth > wurzel.clientWidth + 1;
      const edges = () => {
        const on = scrolls();
        const start = on && wurzel.scrollLeft > 1;
        const end = on && wurzel.scrollLeft + wurzel.clientWidth < wurzel.scrollWidth - 1;
        wurzel.classList.toggle("is-more-start", start);
        wurzel.classList.toggle("is-more-end", end);
        if (controls) controls.hidden = !on;
        for (const b of buttons) b.disabled = Number(b.dataset.timelineStep) < 0 ? !start : !end;
      };
      const update = () => {
        frame = 0;
        edges();
        if (mitSicht) nachfuehren();
      };
      const plan = () => {
        if (frame) return;
        const raf = ansicht.requestAnimationFrame;
        frame = typeof raf === "function" ? raf.call(ansicht, update) : (update(), 0);
      };
      wurzel.addEventListener("scroll", plan, { passive: true, signal });
      const RO = (
        /** @type {any} */
        globalThis.ResizeObserver || /** @type {any} */
        ansicht.ResizeObserver
      );
      if (typeof RO === "function") {
        resize = new RO(plan);
        resize.observe(wurzel);
      } else ansicht.addEventListener("resize", plan, { signal });
      for (const b of buttons) {
        b.addEventListener("click", () => {
          const first = eintraege[0];
          const step = first.offsetWidth + (parseFloat(ansicht.getComputedStyle(wurzel).columnGap) || 0);
          if (typeof wurzel.scrollBy === "function") wurzel.scrollBy({ left: Number(b.dataset.timelineStep) * step, behavior: reduced ? "auto" : "smooth" });
        }, { signal });
      }
      edges();
      if (reduced || typeof Beobachter !== "function") {
        fuelle("1");
        return;
      }
      wurzel.classList.add("nc-timeline--progress");
      wurzel.style.setProperty("--nc-timeline-progress", "0");
      mitSicht = true;
      beobachter = new Beobachter((es) => {
        for (const e of es) {
          if (!e.isIntersecting || e.intersectionRatio < 0.34 && !scrolls()) continue;
          const el = (
            /** @type {HTMLElement} */
            e.target
          );
          if (!el.classList.contains("is-visible")) {
            el.classList.add("is-visible");
            gesetzt.push(el);
          }
          beobachter.unobserve(el);
          nachfuehren();
        }
      }, { threshold: [0, 0.34], rootMargin: "0px 0px -10% 0px" });
      for (const e of eintraege) beobachter.observe(e);
    }
  };

  // packages/neo-behaviors/hero-tom.js
  var heroTom = {
    id: "hero-tom",
    selektor: '.nc-hero-tom[data-media-mode="expand"]',
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const medium = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-hero-tom__media")
      );
      if (!medium || reduzierteBewegung(wurzel)) return;
      const ansicht = wurzel.ownerDocument.defaultView || window;
      const vorher = medium.style.getPropertyValue("--tom-expand");
      let ausgefahren = null;
      let frame = 0;
      const messe = () => {
        frame = 0;
        const hoehe = ansicht.innerHeight || 1;
        const fortschritt = Math.max(0, Math.min(1, 1 - wurzel.getBoundingClientRect().top / hoehe));
        medium.style.setProperty("--tom-expand", fortschritt.toFixed(4));
        const ganz = fortschritt >= 1;
        if (ganz !== ausgefahren) {
          if (ausgefahren !== null) sende(wurzel, "hero-tom-expand", { expanded: ganz, progress: fortschritt });
          ausgefahren = ganz;
        }
      };
      ansicht.addEventListener("scroll", () => {
        if (!frame) frame = ansicht.requestAnimationFrame(messe);
      }, { passive: true, signal });
      signal.addEventListener("abort", () => {
        if (frame) ansicht.cancelAnimationFrame(frame);
        if (vorher) medium.style.setProperty("--tom-expand", vorher);
        else medium.style.removeProperty("--tom-expand");
      });
      messe();
    }
  };

  // packages/neo-behaviors/hero-wortwechsel.js
  var TEXTE7 = {
    de: { pause: "Wechsel anhalten", play: "Wechsel fortsetzen", next: "Nächster Claim", app: ", davor die App" },
    en: { pause: "Pause word change", play: "Resume word change", next: "Next claim", app: ", with the app in front" }
  };
  var PFADE = {
    pause: '<path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z" /><path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z" />',
    play: '<path d="M7 4v16l13 -8z" />',
    next: '<path d="M9 6l6 6l-6 6" />'
  };
  var symbol2 = (name) => `<svg data-symbol="${name}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${PFADE[name]}</svg>`;
  var VORGABE_MS3 = 5e3;
  var REST_FUELLEN = 100;
  function zerlege(el, zaehler7) {
    for (const knoten of [...el.childNodes]) {
      if (knoten.nodeType === 3) {
        const teil = el.ownerDocument.createDocumentFragment();
        for (const zeichen of knoten.textContent || "") {
          const l = el.ownerDocument.createElement("span");
          l.className = "nc-hero__ww-letter";
          l.style.setProperty("--i", String(zaehler7.i++));
          l.textContent = zeichen;
          teil.appendChild(l);
        }
        knoten.replaceWith(teil);
      } else if (knoten.nodeType === 1 && !/** @type {Element} */
      knoten.matches("br")) {
        zerlege(
          /** @type {Element} */
          knoten,
          zaehler7
        );
      }
    }
  }
  function wortText(wort) {
    const kopie = (
      /** @type {Element} */
      wort.cloneNode(true)
    );
    kopie.querySelectorAll(".nc-hero__ww-break").forEach((b) => b.remove());
    return (kopie.textContent || "").trim();
  }
  var heroWortwechsel = {
    id: "hero-wortwechsel",
    selektor: ".nc-hero--wortwechsel",
    // Soll in Recipe hero (Variante wortwechsel), kein eigenes Recipe
    recipes: ["hero"],
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      var _a, _b;
      const worte = [...wurzel.querySelectorAll(".nc-hero__ww-word")];
      if (worte.length < 2) return;
      const ansicht = wurzel.ownerDocument.defaultView || window;
      const vorher = {
        html: wurzel.innerHTML,
        klasse: wurzel.getAttribute("class"),
        stil: wurzel.getAttribute("style"),
        ton: wurzel.getAttribute("data-tone")
      };
      const webs = [...wurzel.querySelectorAll(".nc-hero__ww-web > img")];
      const apps = (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nc-hero__ww-phone > img")]
      );
      const segmente = (
        /** @type {HTMLButtonElement[]} */
        [...wurzel.querySelectorAll(".nc-hero__ww-seg")]
      );
      const knopf = (
        /** @type {HTMLButtonElement|null} */
        wurzel.querySelector(".nc-hero__ww-pause")
      );
      const buehne = wurzel.querySelector(".nc-hero__ww-stage");
      const text2 = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector(".nc-hero__content")
      );
      const vorlesen = wurzel.querySelector("[data-ww-current]");
      const texte = TEXTE7[spracheVon(wurzel)];
      const ruhig = reduzierteBewegung(wurzel);
      const dauer = dauerAus(wurzel, "--nc-hero-ww-duration", VORGABE_MS3);
      const namen = worte.map(wortText);
      const zaehler7 = { i: 0 };
      worte.forEach((w) => {
        zaehler7.i = 0;
        zerlege(w, zaehler7);
      });
      let aktuell = Math.max(0, worte.findIndex((w) => w.classList.contains("is-on")));
      let angehalten = false;
      let zeitgeber = 0;
      let start = 0;
      let rest = dauer;
      const tausche = (liste, i, alt) => liste.forEach((el, k) => {
        el.classList.toggle("is-on", k === i);
        el.classList.toggle("is-off", k === alt && k !== i);
      });
      const zeige = (i, alt) => {
        var _a2;
        tausche(worte, i, alt);
        tausche(webs, i, alt);
        const mitApp = apps.some((a) => Number(a.dataset.wwIndex) === i);
        apps.forEach((a) => a.classList.toggle("is-on", Number(a.dataset.wwIndex) === i));
        buehne == null ? void 0 : buehne.classList.toggle("has-app", mitApp);
        wurzel.setAttribute("data-tone", i % 2 ? "blue" : "lime");
        const label = (_a2 = webs[i]) == null ? void 0 : _a2.getAttribute("data-ww-label");
        if (buehne && label) buehne.setAttribute("aria-label", label + (mitApp ? texte.app : ""));
        if (vorlesen) vorlesen.textContent = namen[i];
        segmente.forEach((s, k) => {
          s.classList.toggle("is-done", k < i);
          if (k === i) {
            s.setAttribute("aria-current", "true");
            s.innerHTML = "<i></i>";
          } else s.removeAttribute("aria-current");
        });
      };
      const stoppe = () => {
        if (zeitgeber) ansicht.clearTimeout(zeitgeber);
        zeitgeber = 0;
      };
      const plane = (ms) => {
        stoppe();
        if (ruhig || angehalten) return;
        start = Date.now();
        rest = ms;
        zeitgeber = ansicht.setTimeout(() => wechsle((aktuell + 1) % worte.length), ms);
      };
      function wechsle(i) {
        const alt = aktuell;
        aktuell = i;
        zeige(i, alt);
        sende(wurzel, "hero-wortwechsel-change", { index: i, previousIndex: alt });
        plane(dauer);
      }
      const setzeKnopf = () => {
        if (!knopf) return;
        const art2 = ruhig ? "next" : angehalten ? "play" : "pause";
        knopf.innerHTML = symbol2(art2);
        knopf.setAttribute("aria-label", ruhig ? texte.next : angehalten ? texte.play : texte.pause);
      };
      knopf == null ? void 0 : knopf.addEventListener("click", () => {
        if (ruhig) return wechsle((aktuell + 1) % worte.length);
        angehalten = !angehalten;
        wurzel.classList.toggle("is-paused", angehalten);
        if (angehalten) {
          rest = Math.max(0, rest - (Date.now() - start));
          stoppe();
        } else plane(rest);
        setzeKnopf();
        sende(wurzel, "hero-wortwechsel-autoplay", { playing: !angehalten, reason: "knopf" });
      }, { signal });
      segmente.forEach((s, k) => s.addEventListener("click", () => {
        rest = dauer;
        if (k !== aktuell) return wechsle(k);
        s.innerHTML = "<i></i>";
        plane(dauer);
      }, { signal }));
      const messe = () => {
        var _a2, _b2;
        if (!((_b2 = (_a2 = ansicht.matchMedia) == null ? void 0 : _a2.call(ansicht, "(min-width: 960px)")) == null ? void 0 : _b2.matches)) {
          wurzel.style.removeProperty("--_ww-ausgleich");
          wurzel.style.removeProperty("--_ww-fuell");
          return;
        }
        const t = (text2 == null ? void 0 : text2.getBoundingClientRect().height) || 0;
        const s = (buehne == null ? void 0 : buehne.getBoundingClientRect().height) || 0;
        wurzel.style.setProperty("--_ww-ausgleich", `${Math.max(0, (t - s) / 2)}px`);
        wurzel.style.setProperty("--_ww-fuell", "0px");
        const kopf = wurzel.ownerDocument.querySelector(".site-header");
        const kopfUnten = kopf ? kopf.getBoundingClientRect().height : 0;
        const r = wurzel.getBoundingClientRect();
        const oben = r.top + (ansicht.scrollY || 0);
        const sichtbar = r.height - Math.max(0, kopfUnten - oben);
        const restHoehe = ansicht.innerHeight - kopfUnten - sichtbar;
        wurzel.style.setProperty("--_ww-fuell", `${restHoehe > 0 && restHoehe < REST_FUELLEN ? restHoehe / 2 : 0}px`);
      };
      let frame = 0;
      ansicht.addEventListener("resize", () => {
        if (!frame) frame = ansicht.setTimeout(() => {
          frame = 0;
          messe();
        }, 16);
      }, { signal });
      (_b = (_a = wurzel.ownerDocument.fonts) == null ? void 0 : _a.ready) == null ? void 0 : _b.then(() => {
        if (!signal.aborted) messe();
      });
      signal.addEventListener("abort", () => {
        stoppe();
        if (frame) ansicht.clearTimeout(frame);
        wurzel.innerHTML = vorher.html;
        for (
          const [name, wert] of
          /** @type {[string, string|null][]} */
          [["class", vorher.klasse], ["style", vorher.stil], ["data-tone", vorher.ton]]
        ) {
          if (wert === null) wurzel.removeAttribute(name);
          else wurzel.setAttribute(name, wert);
        }
      });
      wurzel.classList.add("is-ready");
      zeige(aktuell, -1);
      setzeKnopf();
      messe();
      plane(dauer);
    }
  };

  // packages/neo-behaviors/footer.js
  var FOKUSSIERBAR3 = "a[href], button, input, select, textarea, summary, [tabindex]";
  function zielVon(knopf) {
    const dok = knopf.ownerDocument;
    const wert = knopf.getAttribute("data-back-to-top") || "";
    if (wert.startsWith("#") && wert.length > 1) {
      const el = dok.getElementById(wert.slice(1));
      if (el) return el;
    }
    return (
      /** @type {HTMLElement} */
      dok.querySelector('main, [role="main"]') || dok.body
    );
  }
  var footer = {
    id: "footer",
    selektor: ".nc-footer",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const ansicht = wurzel.ownerDocument.defaultView || window;
      let gesetzt = null;
      const zuruecknehmen = () => {
        if (gesetzt) gesetzt.removeAttribute("tabindex");
        gesetzt = null;
      };
      signal.addEventListener("abort", zuruecknehmen);
      wurzel.addEventListener("click", (e) => {
        var _a, _b;
        const knopf = (
          /** @type {HTMLElement|null} */
          /** @type {HTMLElement} */
          (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "[data-back-to-top]")
        );
        if (!knopf || !wurzel.contains(knopf)) return;
        ansicht.scrollTo({ top: 0, behavior: reduzierteBewegung(wurzel) ? "auto" : "smooth" });
        const ziel = zielVon(knopf);
        if (!ziel.matches(FOKUSSIERBAR3)) {
          zuruecknehmen();
          ziel.setAttribute("tabindex", "-1");
          gesetzt = ziel;
          ziel.addEventListener("blur", zuruecknehmen, { once: true, signal });
        }
        ziel.focus({ preventScroll: true });
        sende(wurzel, "footer-back-to-top", { target: ziel.id || null });
      }, { signal });
    }
  };

  // packages/neo-behaviors/form.js
  var TEXTE8 = {
    de: {
      fehlt: "Bitte @label angeben.",
      bestaetigen: "Bitte bestätigen Sie diese Angabe.",
      auswahl: "Bitte wählen Sie mindestens eine Option.",
      email: "Bitte eine gültige E-Mail-Adresse eingeben (z. B. name@firma.de).",
      url: "Bitte eine gültige URL eingeben (z. B. https://…).",
      kurz: "Bitte mindestens @n Zeichen eingeben.",
      sonst: "Bitte überprüfen Sie diese Eingabe.",
      feld: "Dieses Feld",
      titelEins: "1 Angabe ist noch nicht korrekt",
      titelViele: "@count Angaben sind noch nicht korrekt"
    },
    en: {
      fehlt: "Please enter @label.",
      bestaetigen: "Please confirm this.",
      auswahl: "Please choose at least one option.",
      email: "Please enter a valid email address (e.g. name@company.com).",
      url: "Please enter a valid URL (e.g. https://…).",
      kurz: "Please enter at least @n characters.",
      sonst: "Please check this entry.",
      feld: "This field",
      titelEins: "There is 1 problem",
      titelViele: "There are @count problems"
    }
  };
  var zaehler6 = 0;
  var KREUZ = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
  var FELD = "input[name], select[name], textarea[name]";
  var wrapperVon = (el) => (
    /** @type {HTMLElement} */
    el.closest(".nc-form-field, .nc-form-block__terms") || el.parentElement
  );
  function beschreibe(el, id, an) {
    const d = (el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
    const i = d.indexOf(id);
    if (an && i < 0) d.push(id);
    if (!an && i >= 0) d.splice(i, 1);
    if (d.length) el.setAttribute("aria-describedby", d.join(" "));
    else el.removeAttribute("aria-describedby");
  }
  function nameVon2(el, t) {
    return (el.getAttribute("data-label") || t.feld).replace(/\s*\*?$/, "");
  }
  function einheitenVon(form2) {
    const aus = [];
    for (
      const g2 of
      /** @type {HTMLElement[]} */
      [...form2.querySelectorAll("[data-neo-form-gruppe]")]
    ) {
      const ziel = (
        /** @type {HTMLElement} */
        g2.querySelector(".nc-multiselect__trigger") || g2
      );
      if (!g2.id) g2.id = `nc-form-gruppe-${++zaehler6}`;
      aus.push({ ziel, wrapper: g2, gruppe: g2, fehlerId: `${g2.id}-err` });
    }
    for (
      const el of
      /** @type {HTMLElement[]} */
      [...form2.querySelectorAll(FELD)]
    ) {
      if (el.closest(".nc-form-hp, [data-neo-form-gruppe]")) continue;
      if (
        /** @type {HTMLInputElement} */
        el.type === "hidden"
      ) continue;
      if (!el.id) el.id = `nc-form-feld-${++zaehler6}`;
      aus.push({ ziel: el, wrapper: wrapperVon(el), gruppe: null, fehlerId: `${el.id}-err` });
    }
    return aus.sort((a, b) => a.wrapper.compareDocumentPosition(b.wrapper) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  }
  function meldung(e, t) {
    const eigen = e.ziel.getAttribute("data-error") || e.gruppe && e.gruppe.getAttribute("data-error") || "";
    if (e.gruppe) {
      if (!e.gruppe.hasAttribute("data-required")) return "";
      const n = e.gruppe.querySelectorAll('input[type="checkbox"]:checked').length;
      return n ? "" : eigen || t.auswahl;
    }
    const el = (
      /** @type {HTMLInputElement} */
      e.ziel
    );
    const v = el.validity;
    if (!v || v.valid) return "";
    if (v.valueMissing) {
      if (el.type === "checkbox") return eigen || t.bestaetigen;
      return eigen || t.fehlt.replace("@label", nameVon2(el, t));
    }
    if (v.typeMismatch && el.type === "email") return t.email;
    if (v.typeMismatch && el.type === "url") return t.url;
    if (v.tooShort) return t.kurz.replace("@n", String(el.minLength));
    return eigen || t.sonst;
  }
  var form = {
    id: "form",
    selektor: "form[data-neo-form]",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const formEl = (
        /** @type {HTMLFormElement} */
        wurzel
      );
      const t = TEXTE8[spracheVon(formEl)];
      const dok = formEl.ownerDocument;
      const einheiten = einheitenVon(formEl);
      if (!einheiten.length) return;
      const fehlerhaft = /* @__PURE__ */ new Set();
      const angelegt = [];
      function zeige(e, text2) {
        let p = (
          /** @type {HTMLElement|null} */
          dok.getElementById(e.fehlerId)
        );
        if (text2) {
          if (!p) {
            p = dok.createElement("p");
            p.className = "nc-form-error";
            p.id = e.fehlerId;
            e.wrapper.appendChild(p);
            angelegt.push(p);
          }
          p.textContent = text2;
          e.wrapper.classList.add("nc-form-field--invalid");
          e.ziel.setAttribute("aria-invalid", "true");
          beschreibe(e.ziel, e.fehlerId, true);
          fehlerhaft.add(e);
        } else {
          if (p) p.remove();
          e.wrapper.classList.remove("nc-form-field--invalid");
          e.ziel.removeAttribute("aria-invalid");
          beschreibe(e.ziel, e.fehlerId, false);
          fehlerhaft.delete(e);
        }
      }
      const pruefe = (e) => {
        const m = meldung(e, t);
        zeige(e, m);
        return m;
      };
      const einheitVon = (el) => {
        if (!el || /** @type {Node} */
        el.nodeType !== 1) return null;
        const knoten = (
          /** @type {Node} */
          el
        );
        return einheiten.find((e) => e.gruppe ? e.gruppe.contains(knoten) : e.ziel === knoten) || null;
      };
      formEl.addEventListener("focusout", (ev) => {
        const e = einheitVon(ev.target);
        if (!e) return;
        const naechst = (
          /** @type {Node|null} */
          ev.relatedTarget
        );
        if (e.gruppe && naechst && e.gruppe.contains(naechst)) return;
        pruefe(e);
      }, { signal });
      const live = (ev) => {
        const e = einheitVon(ev.target);
        if (!e) return;
        const kaestchen = (
          /** @type {HTMLInputElement} */
          ev.target.type === "checkbox"
        );
        if (fehlerhaft.has(e) || kaestchen && !e.gruppe) pruefe(e);
      };
      formEl.addEventListener("input", live, { signal });
      formEl.addEventListener("change", live, { signal });
      let box = (
        /** @type {HTMLElement|null} */
        formEl.querySelector(":scope > .nc-validation-summary")
      );
      let boxAngelegt = false;
      function zusammenfassung(liste) {
        if (!box) {
          box = dok.createElement("div");
          box.className = "nc-validation-summary nc-validation-summary--hidden";
          formEl.insertBefore(box, formEl.firstChild);
          boxAngelegt = true;
        }
        const b = box;
        if (!b.id) b.id = `nc-validation-summary-${++zaehler6}`;
        b.setAttribute("role", "alert");
        b.setAttribute("tabindex", "-1");
        b.setAttribute("aria-labelledby", `${b.id}-titel`);
        const titel = liste.length === 1 ? t.titelEins : t.titelViele.replace("@count", String(liste.length));
        b.innerHTML = '<span class="nc-validation-summary__icon" aria-hidden="true">' + KREUZ + "</span>";
        const inhalt = dok.createElement("div");
        const kopf = dok.createElement("strong");
        kopf.className = "nc-validation-summary__title";
        kopf.id = `${b.id}-titel`;
        kopf.textContent = titel;
        const ul = dok.createElement("ul");
        ul.className = "nc-validation-summary__list";
        for (const { e, text: text2 } of liste) {
          const li = dok.createElement("li");
          li.className = "nc-validation-summary__item";
          const a = dok.createElement("a");
          a.href = `#${e.ziel.id || e.wrapper.id}`;
          a.textContent = text2;
          li.appendChild(a);
          ul.appendChild(li);
        }
        inhalt.append(kopf, ul);
        b.appendChild(inhalt);
        b.classList.toggle("nc-validation-summary--hidden", !liste.length);
        if (!liste.length) b.removeAttribute("role");
      }
      formEl.addEventListener("click", (ev) => {
        var _a, _b;
        const a = (
          /** @type {HTMLElement} */
          (_b = (_a = ev.target).closest) == null ? void 0 : _b.call(_a, '.nc-validation-summary a[href^="#"]')
        );
        if (!a) return;
        const ziel = dok.getElementById(a.getAttribute("href").slice(1));
        if (!ziel) return;
        ev.preventDefault();
        const fokus = (
          /** @type {HTMLElement} */
          ziel.matches("fieldset") ? ziel.querySelector("input") : ziel
        );
        fokus == null ? void 0 : fokus.focus();
      }, { signal });
      formEl.addEventListener("submit", (ev) => {
        const liste = [];
        for (const e of einheiten) {
          const text2 = pruefe(e);
          if (text2) liste.push({ e, text: text2 });
        }
        if (liste.length) {
          ev.preventDefault();
          zusammenfassung(liste);
          formEl.dispatchEvent(new CustomEvent("form-submit", { bubbles: true, cancelable: true, detail: { valid: false, errors: liste.length } }));
          box == null ? void 0 : box.focus();
          return;
        }
        if (box) zusammenfassung([]);
        const weiter = formEl.dispatchEvent(new CustomEvent("form-submit", { bubbles: true, cancelable: true, detail: { valid: true, errors: 0 } }));
        if (!weiter) ev.preventDefault();
      }, { signal });
      signal.addEventListener("abort", () => {
        for (const e of [...fehlerhaft]) zeige(e, "");
        for (const p of angelegt) p.remove();
        if (box && boxAngelegt) box.remove();
        else if (box) {
          box.innerHTML = "";
          box.classList.add("nc-validation-summary--hidden");
          box.removeAttribute("role");
        }
      });
    }
  };

  // packages/neo-behaviors/einblenden.js
  var EINBLENDEN_RECIPES = Object.freeze(["card-grid", "bento-grid", "logo-wall", "hero"]);
  function artVon(wurzel) {
    if (wurzel.classList.contains("nc-logo-wall--fadein")) {
      let schritt = null;
      return {
        glieder: () => (
          /** @type {HTMLElement[]} */
          [...wurzel.querySelectorAll(".nc-logo-pill")]
        ),
        /** @param {HTMLElement} el @param {number} i */
        staffeln: (el, i) => {
          if (schritt === null) schritt = dauerAus(wurzel, "--nc-logo-wall-fadein-delay-step", 80) / 1e3;
          el.style.transitionDelay = `${+(i * schritt).toFixed(3)}s`;
        },
        /** @param {HTMLElement} el */
        zeige: (el) => el.classList.add("is-visible")
      };
    }
    if (wurzel.getAttribute("data-animation") === "reverse-domino") {
      return {
        glieder: () => (
          /** @type {HTMLElement[]} */
          [...wurzel.children].filter((c) => c.classList.contains("nc-card"))
        ),
        /** @param {HTMLElement} el @param {number} i */
        staffeln: (el, i) => el.style.setProperty("--card-delay", `${+(i * 0.1).toFixed(1)}s`),
        zeige: () => {
        }
      };
    }
    if (wurzel.classList.contains("nc-hero__media")) {
      return {
        glieder: () => (
          /** @type {HTMLElement[]} */
          [...wurzel.querySelectorAll(":scope > .nc-hero__media-secondary")]
        ),
        staffeln: () => {
        },
        zeige: () => {
        }
      };
    }
    return {
      glieder: () => (
        /** @type {HTMLElement[]} */
        [...wurzel.querySelectorAll(".nc-bento-grid__cell")]
      ),
      staffeln: () => {
      },
      zeige: () => {
      }
    };
  }
  var einblenden = {
    id: "einblenden",
    selektor: '[data-animation="reverse-domino"], [data-animation="reveal"], .nc-logo-wall--fadein:not(.nc-logo-wall--marquee), .nc-hero__media[data-animation="fly-in-right"], .nc-hero__media[data-animation="fly-in-bottom"]',
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    recipes: EINBLENDEN_RECIPES,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const art2 = artVon(wurzel);
      const ansicht = wurzel.ownerDocument.defaultView || window;
      const Beobachter = (
        /** @type {any} */
        globalThis.IntersectionObserver || /** @type {any} */
        ansicht.IntersectionObserver
      );
      const Wache = (
        /** @type {any} */
        globalThis.MutationObserver || /** @type {any} */
        ansicht.MutationObserver
      );
      const beobachter = [];
      signal.addEventListener("abort", () => {
        for (const b of beobachter) b.disconnect();
      });
      const endzustand = (gestaffelt) => {
        art2.glieder().forEach((el, i) => {
          if (gestaffelt) art2.staffeln(el, i);
          art2.zeige(el);
        });
        wurzel.classList.add("is-revealed");
      };
      if (wurzel.classList.contains("is-revealed")) {
        endzustand(false);
        return;
      }
      if (reduzierteBewegung(wurzel) || typeof Beobachter !== "function") {
        endzustand(false);
        sende(wurzel, "einblenden", { reason: reduzierteBewegung(wurzel) ? "reduzierte-bewegung" : "ohne-beobachter" });
        return;
      }
      const beobachte = () => {
        const io = new Beobachter((es) => {
          if (!es.some((e) => e.isIntersecting)) return;
          io.disconnect();
          endzustand(true);
          sende(wurzel, "einblenden", { reason: "sicht" });
        }, { threshold: 0.15 });
        beobachter.push(io);
        io.observe(wurzel);
      };
      if (art2.glieder().length || typeof Wache !== "function") {
        beobachte();
        return;
      }
      const wache = new Wache(() => {
        if (!art2.glieder().length) return;
        wache.disconnect();
        beobachte();
      });
      beobachter.push(wache);
      wache.observe(wurzel, { childList: true, subtree: true });
    }
  };

  // packages/neo-behaviors/content-feed.js
  var contentFeed = {
    id: "content-feed",
    selektor: ".nc-content-feed",
    // Website component: in Drupal only via drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /**
     * Fallback: open the page like the plain link would.
     * @param {Window} ansicht @param {string} href
     */
    navigiere(ansicht, href) {
      ansicht.location.assign(href);
    },
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const ansicht = (
        /** @type {Window} */
        wurzel.ownerDocument.defaultView || window
      );
      let laedt = false;
      wurzel.addEventListener("click", (e) => {
        var _a;
        const ziel = (
          /** @type {Element} */
          e.target
        );
        const link = (
          /** @type {HTMLAnchorElement|null} */
          (_a = ziel.closest) == null ? void 0 : _a.call(ziel, "[data-feed-more]")
        );
        if (!link || !wurzel.contains(link)) return;
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const href = link.getAttribute("href") || "";
        if (!href || href.startsWith("#")) return;
        e.preventDefault();
        if (laedt) return;
        laedt = true;
        void lade(link, href).finally(() => {
          laedt = false;
        });
      }, { signal });
      const lade = async (link, href) => {
        var _a;
        const liste = wurzel.querySelector(".nc-content-feed__list");
        link.setAttribute("aria-disabled", "true");
        liste == null ? void 0 : liste.setAttribute("aria-busy", "true");
        const ende = () => {
          link.removeAttribute("aria-disabled");
          liste == null ? void 0 : liste.removeAttribute("aria-busy");
        };
        try {
          const holen = (
            /** @type {any} */
            ansicht.fetch || globalThis.fetch
          );
          const antwort = await holen(href, { headers: { Accept: "text/html" }, credentials: "same-origin" });
          if (!antwort.ok) throw new Error(`HTTP ${antwort.status}`);
          const Leser = (
            /** @type {any} */
            ansicht.DOMParser || globalThis.DOMParser
          );
          const dok = new Leser().parseFromString(await antwort.text(), "text/html");
          const quelle = wurzel.id && dok.getElementById(wurzel.id) || dok.querySelector(".nc-content-feed");
          const neu = quelle ? [...quelle.querySelectorAll(".nc-content-feed__item")] : [];
          if (!liste || !neu.length) throw new Error("keine Karten");
          const angehaengt = neu.map((el) => {
            const kopie = (
              /** @type {HTMLElement} */
              wurzel.ownerDocument.importNode(el, true)
            );
            kopie.classList.remove("nc-content-feed__item--lead");
            liste.append(kopie);
            return kopie;
          });
          const weiter = ((_a = quelle == null ? void 0 : quelle.querySelector("[data-feed-more]")) == null ? void 0 : _a.getAttribute("href")) || "";
          ende();
          if (weiter) link.setAttribute("href", weiter);
          else (link.closest(".nc-content-feed__footer") || link).remove();
          const status = wurzel.querySelector('[role="status"]');
          if (status) status.textContent = (status.getAttribute("data-feed-geladen") || "{anzahl}").replace("{anzahl}", String(angehaengt.length));
          const erste = (
            /** @type {HTMLElement|null} */
            angehaengt[0].matches("a[href]") ? angehaengt[0] : angehaengt[0].querySelector("a[href], button")
          );
          erste == null ? void 0 : erste.focus();
          sende(wurzel, "content-feed-mehr", { anzahl: angehaengt.length, ende: !weiter });
        } catch {
          ende();
          contentFeed.navigiere(ansicht, href);
        }
      };
    }
  };

  // packages/neo-behaviors/teilen.js
  var RUHE = 300;
  var RAND = 8;
  var ABSTAND2 = 10;
  var DAUER2 = 2e3;
  var MIN_WOERTER = 3;
  var KURZ = 80;
  var RANDWOERTER = 4;
  var TEXT = {
    kopieren: "Link kopieren",
    kopiert: "Link kopiert",
    fehler: "Link konnte nicht kopiert werden. Bitte kopieren Sie die Adresse aus der Adresszeile.",
    zitat: "Zitat teilen",
    blase: "Textstelle teilen"
  };
  var BELEGT = /* @__PURE__ */ new WeakSet();
  var kodiere = (s) => encodeURIComponent(s).replace(/-/g, "%2D");
  function textFragment(roh) {
    const text2 = roh.replace(/\s+/g, " ").trim();
    const woerter = text2.split(" ");
    const absaetze = /\n/.test(roh.trim());
    if (!absaetze && text2.length <= KURZ || woerter.length < 2) return `#:~:text=${kodiere(text2)}`;
    const n = woerter.length >= 2 * RANDWOERTER ? RANDWOERTER : Math.ceil(woerter.length / 2);
    const anfang = woerter.slice(0, n).join(" ");
    const ende = woerter.slice(woerter.length >= 2 * RANDWOERTER ? -n : n).join(" ");
    return `#:~:text=${kodiere(anfang)},${kodiere(ende)}`;
  }
  var linkedin = (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  var teilen = {
    id: "share-bar",
    selektor: ".nc-share-bar",
    // Website-Bauteil: in Drupal nur per drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    textFragment,
    /**
     * LinkedIn in neuem Tab (ohne Web Share). Eigene Methode, damit Tests sie
     * ersetzen koennen.
     * @param {Window} ansicht @param {string} url
     */
    oeffne(ansicht, url) {
      ansicht.open(url, "_blank", "noopener,noreferrer");
    },
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      const dok = wurzel.ownerDocument;
      const ansicht = (
        /** @type {Window} */
        dok.defaultView || window
      );
      const nav = (
        /** @type {any} */
        ansicht.navigator || {}
      );
      const kannTeilen = () => typeof nav.share === "function";
      const titel = () => wurzel.getAttribute("data-teilen-titel") || dok.title;
      const adresse = () => wurzel.getAttribute("data-teilen-url") || ansicht.location.href.split("#")[0];
      const zeile = statuszeile(wurzel, signal);
      const uhren = /* @__PURE__ */ new Set();
      const spaeter = (fn, ms) => {
        const t = setTimeout(() => {
          uhren.delete(t);
          fn();
        }, ms);
        uhren.add(t);
        return t;
      };
      signal.addEventListener("abort", () => {
        for (const t of uhren) clearTimeout(t);
      });
      const teilenKnopf = (
        /** @type {HTMLElement|null} */
        wurzel.querySelector("[data-teilen]")
      );
      if (teilenKnopf) {
        const vorher = teilenKnopf.hidden;
        teilenKnopf.hidden = !kannTeilen();
        signal.addEventListener("abort", () => {
          teilenKnopf.hidden = vorher;
        });
      }
      const teile = async (daten, quelle) => {
        let ok = false;
        try {
          await nav.share(daten);
          ok = true;
        } catch {
        }
        if (!signal.aborted) sende(wurzel, "share-bar-share", { quelle, ok });
      };
      const kopiere = async (url, quelle, zeigen) => {
        var _a;
        let ok = false;
        try {
          if (typeof ((_a = nav.clipboard) == null ? void 0 : _a.writeText) === "function") {
            await nav.clipboard.writeText(url);
            ok = true;
          }
        } catch {
        }
        if (signal.aborted) return;
        ansagen(zeile, ok ? TEXT.kopiert : TEXT.fehler);
        zeigen == null ? void 0 : zeigen(ok);
        sende(wurzel, "share-bar-copy", { quelle, ok });
      };
      wurzel.addEventListener("click", (e) => {
        var _a;
        const ziel = (
          /** @type {Element} */
          e.target
        );
        const knopf = (
          /** @type {HTMLElement|null} */
          (_a = ziel.closest) == null ? void 0 : _a.call(ziel, "[data-teilen], [data-teilen-kopieren]")
        );
        if (!knopf || !wurzel.contains(knopf)) return;
        if (knopf.hasAttribute("data-teilen")) {
          if (kannTeilen()) void teile({ title: titel(), url: adresse() }, "leiste");
          return;
        }
        void kopiere(adresse(), "leiste", (ok) => {
          if (!ok) return;
          knopf.setAttribute("aria-label", TEXT.kopiert);
          spaeter(() => knopf.setAttribute("aria-label", TEXT.kopieren), DAUER2);
        });
      }, { signal });
      const bereich = wurzel.closest("[data-teilen-bereich], article");
      const text2 = (
        /** @type {HTMLElement|null} */
        (bereich == null ? void 0 : bereich.querySelector("[data-teilen-text]")) || null
      );
      if (!text2 || BELEGT.has(text2)) return;
      BELEGT.add(text2);
      signal.addEventListener("abort", () => BELEGT.delete(text2));
      let blase = null;
      let auswahl2 = null;
      let gesperrt2 = null;
      let rueck = null;
      let maus = false;
      let warte = (
        /** @type {ReturnType<typeof setTimeout>|undefined} */
        void 0
      );
      signal.addEventListener("abort", () => {
        clearTimeout(warte);
        blase == null ? void 0 : blase.remove();
      });
      const offen = () => !!blase && !blase.hidden;
      const fragmentAdresse = () => adresse() + textFragment((auswahl2 == null ? void 0 : auswahl2.roh) || "");
      const gleich = (a, b) => a.startContainer === b.startContainer && a.startOffset === b.startOffset && a.endContainer === b.endContainer && a.endOffset === b.endOffset;
      const baue = () => {
        const el = dok.createElement("div");
        el.className = "nc-share-bar__popover";
        el.setAttribute("role", "group");
        el.setAttribute("aria-label", TEXT.blase);
        el.hidden = true;
        const knopf = (inhalt, attr) => {
          const k = dok.createElement("button");
          k.type = "button";
          k.className = "nc-button nc-button--ghost nc-button--xs";
          k.setAttribute(attr, "");
          k.textContent = inhalt;
          return k;
        };
        el.append(knopf(TEXT.zitat, "data-teilen-zitat"), knopf(TEXT.kopieren, "data-teilen-link"));
        el.addEventListener("mousedown", (e) => e.preventDefault());
        el.addEventListener("click", (e) => {
          var _a, _b;
          const k = (
            /** @type {Element} */
            (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "button")
          );
          if (!k || !auswahl2) return;
          if (k.hasAttribute("data-teilen-zitat")) {
            const url = fragmentAdresse();
            if (kannTeilen()) void teile({ title: titel(), text: `„${auswahl2.text}“`, url }, "auswahl");
            else {
              teilen.oeffne(ansicht, linkedin(url));
              sende(wurzel, "share-bar-share", { quelle: "auswahl", ok: true });
            }
            return;
          }
          void kopiere(fragmentAdresse(), "auswahl", (ok) => {
            if (!ok) return;
            k.textContent = TEXT.kopiert;
            spaeter(() => {
              k.textContent = TEXT.kopieren;
            }, DAUER2);
          });
        });
        el.addEventListener("focusout", (e) => {
          const neu = (
            /** @type {Node|null} */
            e.relatedTarget
          );
          if (neu && !el.contains(neu)) schliesse();
        });
        text2.after(el);
        return el;
      };
      const setze = (range) => {
        if (!blase) return;
        blase.style.position = "absolute";
        blase.style.margin = "0";
        const r = range.getBoundingClientRect();
        const breite = blase.offsetWidth;
        const hoehe = blase.offsetHeight;
        const sicht = dok.documentElement.clientWidth || ansicht.innerWidth;
        let oben = r.top - hoehe - ABSTAND2;
        if (oben < RAND) oben = r.bottom + ABSTAND2;
        const mitte = r.left + r.width / 2;
        const links = Math.max(RAND, Math.min(mitte - breite / 2, sicht - breite - RAND));
        const bezug = (
          /** @type {HTMLElement|null} */
          blase.offsetParent
        );
        let dx = ansicht.scrollX;
        let dy = ansicht.scrollY;
        if (bezug && bezug !== dok.body && bezug !== dok.documentElement) {
          const b = bezug.getBoundingClientRect();
          dx = bezug.scrollLeft - b.left - bezug.clientLeft;
          dy = bezug.scrollTop - b.top - bezug.clientTop;
        }
        blase.style.left = `${Math.round(links + dx)}px`;
        blase.style.top = `${Math.round(oben + dy)}px`;
      };
      const oeffne = () => {
        if (!auswahl2) return;
        if (!blase) blase = baue();
        const neu = blase.hidden;
        if (neu) {
          const link = blase.querySelector("[data-teilen-link]");
          if (link) link.textContent = TEXT.kopieren;
        }
        blase.hidden = false;
        setze(auswahl2.range);
        if (neu) sende(wurzel, "share-bar-popover", { open: true });
      };
      const schliesse = ({ zurueck = false } = {}) => {
        var _a;
        if (!blase || blase.hidden) return;
        const drin = blase.contains(dok.activeElement);
        blase.hidden = true;
        if (zurueck && auswahl2) {
          gesperrt2 = auswahl2.range.cloneRange();
          if (drin) {
            if (rueck && rueck.isConnected && rueck !== dok.body) rueck.focus();
            else {
              const aktiv = (
                /** @type {HTMLElement|null} */
                dok.activeElement
              );
              (_a = aktiv == null ? void 0 : aktiv.blur) == null ? void 0 : _a.call(aktiv);
              const sel = dok.getSelection();
              sel == null ? void 0 : sel.removeAllRanges();
              sel == null ? void 0 : sel.addRange(gesperrt2.cloneRange());
            }
          }
        }
        rueck = null;
        sende(wurzel, "share-bar-popover", { open: false });
      };
      const pruefe = () => {
        if (maus || signal.aborted) return;
        if (blase && blase.contains(dok.activeElement)) return;
        const sel = dok.getSelection();
        if (!sel || !sel.rangeCount || sel.isCollapsed) {
          gesperrt2 = null;
          schliesse();
          return;
        }
        const range = sel.getRangeAt(0);
        if (!text2.contains(range.startContainer) || !text2.contains(range.endContainer)) {
          schliesse();
          return;
        }
        const roh = sel.toString();
        const sauber = roh.replace(/\s+/g, " ").trim();
        if (sauber.split(" ").filter(Boolean).length < MIN_WOERTER) {
          schliesse();
          return;
        }
        if (gesperrt2 && gleich(gesperrt2, range)) return;
        gesperrt2 = null;
        auswahl2 = { text: sauber, roh, range: range.cloneRange() };
        oeffne();
      };
      const plane = () => {
        clearTimeout(warte);
        warte = setTimeout(pruefe, RUHE);
      };
      dok.addEventListener("selectionchange", plane, { signal });
      dok.addEventListener("pointerdown", (e) => {
        const ziel = (
          /** @type {Node} */
          e.target
        );
        if (offen() && blase && !blase.contains(ziel)) schliesse();
        if (
          /** @type {MouseEvent} */
          e.button === 0
        ) {
          maus = true;
          gesperrt2 = null;
        }
      }, { signal, capture: true });
      dok.addEventListener("pointerup", () => {
        if (!maus) return;
        maus = false;
        plane();
      }, { signal, capture: true });
      dok.addEventListener("pointercancel", () => {
        maus = false;
      }, { signal });
      dok.addEventListener("keydown", (e) => {
        if (!offen() || !blase) return;
        if (e.key === "Escape") {
          e.preventDefault();
          schliesse({ zurueck: true });
          return;
        }
        if (e.key === "Tab" && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey && !blase.contains(dok.activeElement)) {
          e.preventDefault();
          const aktiv = (
            /** @type {HTMLElement|null} */
            dok.activeElement
          );
          rueck = aktiv && aktiv !== dok.body ? aktiv : null;
          const erster = (
            /** @type {HTMLElement|null} */
            blase.querySelector("button")
          );
          erster == null ? void 0 : erster.focus();
        }
      }, { signal });
      ansicht.addEventListener("resize", () => {
        if (offen() && auswahl2) setze(auswahl2.range);
      }, { signal });
    }
  };

  // packages/neo-behaviors/_zoom.js
  function rand(breite) {
    return breite < 600 ? 16 : 48;
  }
  function einpassen(bild, flaeche, abstand) {
    const k = Math.min((flaeche.breite - 2 * abstand) / bild.breite, (flaeche.hoehe - 2 * abstand) / bild.hoehe);
    return Math.max(0.01, Math.min(1, k));
  }
  function grenzen(eingepasst) {
    return { min: eingepasst, max: Math.max(4 * eingepasst, 1.6) };
  }
  function begrenzen(z, bild, flaeche) {
    const achse = (pos, laenge, platz) => {
      const gross = Math.round(laenge * z.k * 1e3) / 1e3;
      if (gross <= platz) return (platz - gross) / 2;
      return Math.min(0, Math.max(platz - gross, pos));
    };
    return { k: z.k, x: achse(z.x, bild.breite, flaeche.breite), y: achse(z.y, bild.hoehe, flaeche.hoehe) };
  }
  function zoomAm(z, k, px, py) {
    return { k, x: px - (px - z.x) / z.k * k, y: py - (py - z.y) / z.k * k };
  }

  // packages/neo-behaviors/lightbox.js
  var SCHRITT = 1.5;
  var DOPPEL = 2.5;
  var RAD = 18e-4;
  var WISCHEN = 60;
  var ZIEHEN_ZU = 100;
  var DOPPELTIPP_MS = 300;
  var TIPP_PX = 10;
  var MORPH_MS = 520;
  var PUNKT_ZOOM = 2.6;
  var TAKT = 100;
  var AUTOPLAY_MS = 6e3;
  var SYMBOL4 = {
    play: ["M7 4v16l13 -8l-13 -8"],
    pause: ["M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12", "M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12"]
  };
  var ZAEHLER = {
    de: (i, n) => `Bild ${i} von ${n}`,
    en: (i, n) => `Image ${i} of ${n}`
  };
  function groessteStufe(srcset, src) {
    let beste = src;
    let breite = -1;
    for (const teil of (srcset || "").split(",")) {
      const [url, angabe] = teil.trim().split(/\s+/);
      if (!url) continue;
      const w = parseFloat(angabe || "0");
      if (w > breite) {
        breite = w;
        beste = url;
      }
    }
    return beste;
  }
  var lightbox = {
    id: "lightbox",
    selektor: "dialog.nc-lightbox",
    // Website-Bauteil: in Drupal nur ueber drupalSettings.neoBehaviors.nur
    nurAusdruecklich: true,
    /** @param {HTMLElement} wurzel @param {AbortSignal} signal */
    binde(wurzel, signal) {
      var _a;
      const d = (
        /** @type {HTMLDialogElement} */
        wurzel
      );
      if (typeof d.showModal !== "function") return;
      const dok = d.ownerDocument;
      const ansicht = (
        /** @type {Window & typeof globalThis} */
        dok.defaultView || window
      );
      const buehne = (
        /** @type {HTMLElement|null} */
        d.querySelector(".nc-lightbox__stage")
      );
      const ebene = (
        /** @type {HTMLElement|null} */
        d.querySelector(".nc-lightbox__layer")
      );
      const bild = (
        /** @type {HTMLImageElement|null} */
        d.querySelector(".nc-lightbox__image")
      );
      if (!buehne || !ebene || !bild) return;
      const knopf = (a) => (
        /** @type {HTMLButtonElement|null} */
        d.querySelector(`[data-lightbox-action="${a}"]`)
      );
      const zaehler7 = d.querySelector(".nc-lightbox__count");
      const stufeAnzeige = d.querySelector(".nc-lightbox__zoom-level");
      const anker = d.hasAttribute("data-lightbox-anker") ? d.dataset.lightboxAnker || "" : "story";
      const sprache = (((_a = d.closest("[lang]")) == null ? void 0 : _a.getAttribute("lang")) || dok.documentElement.lang || "de").slice(0, 2) === "en" ? "en" : "de";
      let liste = [];
      let index = 0;
      let masse = { breite: 1600, hoehe: 1e3 };
      let z = { k: 1, x: 0, y: 0 };
      let fit = 1;
      let film = null;
      let steuer = null;
      let punkte = [];
      let aktiv = -1;
      let morphUhr = 0;
      const minikarte = (
        /** @type {HTMLElement|null} */
        d.querySelector(".nc-lightbox__minimap")
      );
      const hinweis = (
        /** @type {HTMLElement|null} */
        d.querySelector(".nc-lightbox__hint")
      );
      const streifen = d.querySelector(".nc-lightbox__filmstrip");
      const nummer = d.querySelector(".nc-lightbox__number");
      let uhr = 0;
      let seit = 0;
      const ausloeser = () => (
        /** @type {HTMLElement[]} */
        [...dok.querySelectorAll("[data-lightbox-src][aria-controls]")].filter((e) => d.id && e.getAttribute("aria-controls") === d.id && !d.contains(e) && !e.closest('[aria-hidden="true"]'))
      );
      const reduziert = () => {
        var _a2, _b;
        return ((_b = (_a2 = ansicht.matchMedia) == null ? void 0 : _a2.call(ansicht, "(prefers-reduced-motion: reduce)")) == null ? void 0 : _b.matches) === true;
      };
      const flaeche = () => {
        const r = buehne.getBoundingClientRect();
        return { breite: r.width, hoehe: r.height, links: r.left, oben: r.top };
      };
      const stufe2 = () => z.k / fit;
      const setze = (neu, { gleiten = false, still = false } = {}) => {
        const vorher = stufe2();
        z = begrenzen(neu, masse, flaeche());
        ebene.classList.toggle("is-animated", gleiten && !reduziert());
        ebene.style.transform = `translate(${z.x}px, ${z.y}px) scale(${z.k})`;
        ebene.style.setProperty("--_lightbox-inv", (1 / z.k).toFixed(3));
        const s = stufe2();
        if (stufeAnzeige) stufeAnzeige.textContent = `${Math.round(s * 100)} %`;
        buehne.classList.toggle("is-zoomed", s > 1.001);
        const minus = knopf("zoom-out");
        const plus = knopf("zoom-in");
        const ganzKlein = s <= 1.001;
        const ganzGross = z.k >= grenzen(fit).max - 1e-6;
        if (minus && ganzKlein && dok.activeElement === minus) plus == null ? void 0 : plus.focus();
        if (plus && ganzGross && dok.activeElement === plus) minus == null ? void 0 : minus.focus();
        if (minus) minus.disabled = ganzKlein;
        if (plus) plus.disabled = ganzGross;
        const rahmen = (
          /** @type {HTMLElement|null} */
          minikarte == null ? void 0 : minikarte.querySelector(".nc-lightbox__minimap-frame")
        );
        minikarte == null ? void 0 : minikarte.classList.toggle("is-visible", s >= 1.05);
        if (minikarte) minikarte.hidden = s < 1.05;
        if (rahmen) {
          const f = flaeche();
          const bw = masse.breite * z.k;
          const bh = masse.hoehe * z.k;
          const pz = (v) => `${Math.round(Math.min(100, Math.max(0, v)) * 100) / 100}%`;
          rahmen.style.left = pz(-z.x / bw * 100);
          rahmen.style.top = pz(-z.y / bh * 100);
          rahmen.style.width = pz(f.breite / bw * 100);
          rahmen.style.height = pz(f.hoehe / bh * 100);
        }
        if (!still && Math.abs(s - vorher) > 1e-6) sende(d, "lightbox-zoom", { stufe: s });
      };
      const einpasse = (o) => {
        verstecke();
        const f = flaeche();
        fit = einpassen(masse, f, rand(f.breite));
        setze({ k: fit, x: 0, y: 0 }, o);
      };
      const klemme = (k) => {
        const g2 = grenzen(fit);
        return Math.min(g2.max, Math.max(g2.min, k));
      };
      const zoomeAuf = (k, px, py, gleiten = false) => {
        const f = flaeche();
        setze(zoomAm(z, klemme(k), px != null ? px : f.breite / 2, py != null ? py : f.hoehe / 2), { gleiten });
      };
      const doppel = (px, py) => {
        if (stufe2() > 1.001) einpasse({ gleiten: true });
        else zoomeAuf(DOPPEL * fit, px, py, true);
      };
      const filmPause = () => {
        if (film && !film.hidden) film.pause();
      };
      const setzeAnker = () => {
        if (!d.open || !anker) return;
        ansicht.history.replaceState(ansicht.history.state, "", `#${anker}-${index + 1}`);
      };
      const loescheAnker = () => {
        if (!anker || !new RegExp(`^#${anker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-\\d+$`).test(ansicht.location.hash)) return;
        ansicht.history.replaceState(ansicht.history.state, "", ansicht.location.pathname + ansicht.location.search);
      };
      const zeige = (i) => {
        var _a2;
        const n = liste.length;
        if (!n) return;
        filmPause();
        index = (i % n + n) % n;
        const el = liste[index];
        const daten = el.dataset;
        masse = { breite: Number(daten.lightboxBreite) || 1600, hoehe: Number(daten.lightboxHoehe) || 1e3 };
        const ohneMasse = !Number(daten.lightboxBreite) || !Number(daten.lightboxHoehe);
        ebene.style.cssText = `inset-inline-start: 0; inset-block-start: 0; inline-size: ${masse.breite}px; block-size: ${masse.hoehe}px;`;
        if (daten.lightboxVideo) {
          if (!film) {
            film = dok.createElement("video");
            film.className = "nc-lightbox__video";
            film.controls = true;
            film.playsInline = true;
            film.preload = "metadata";
            bild.after(film);
          }
          film.muted = false;
          film.setAttribute("src", daten.lightboxVideo);
          film.hidden = false;
          bild.hidden = true;
        } else {
          if (film) film.hidden = true;
          bild.hidden = false;
          bild.removeAttribute("srcset");
          bild.setAttribute("src", groessteStufe(daten.lightboxSrcset, daten.lightboxSrc || ""));
          bild.setAttribute("width", String(masse.breite));
          bild.setAttribute("height", String(masse.hoehe));
          bild.setAttribute("alt", daten.lightboxAlt || daten.lightboxTitel || "");
          if (ohneMasse) {
            bild.addEventListener("load", () => {
              if (!bild.naturalWidth || liste[index] !== el) return;
              masse = { breite: bild.naturalWidth, hoehe: bild.naturalHeight };
              ebene.style.inlineSize = `${masse.breite}px`;
              ebene.style.blockSize = `${masse.hoehe}px`;
              einpasse({ still: true });
            }, { once: true, signal });
          }
        }
        (_a2 = minikarte == null ? void 0 : minikarte.querySelector("img")) == null ? void 0 : _a2.setAttribute("src", bild.getAttribute("src") || "");
        try {
          punkte = JSON.parse(daten.lightboxPunkte || "[]");
        } catch {
          punkte = [];
        }
        punkte = (Array.isArray(punkte) ? punkte : []).filter((p) => p && typeof p.text === "string" && p.text.trim() && [p.x, p.y].every((v) => typeof v === "number" && v >= 0 && v <= 100)).slice(0, 3);
        ebene.querySelectorAll(".nc-lightbox__punkt").forEach((p) => p.remove());
        punkte.forEach((p, i2) => {
          const k = dok.createElement("button");
          k.type = "button";
          k.className = "nc-lightbox__punkt";
          k.style.left = `${p.x}%`;
          k.style.top = `${p.y}%`;
          k.dataset.punkt = String(i2);
          k.setAttribute("aria-label", `Detail ${i2 + 1}: ${p.text}`);
          ebene.append(k);
        });
        const pk = knopf("punkte");
        if (pk) pk.disabled = !punkte.length;
        verstecke();
        if (zaehler7) zaehler7.textContent = ZAEHLER[sprache](index + 1, n);
        if (nummer) nummer.textContent = `${index + 1} / ${n}`;
        d.querySelectorAll(".nc-lightbox__heading").forEach((t) => {
          t.textContent = daten.lightboxTitel || "";
        });
        d.querySelectorAll(".nc-lightbox__text").forEach((t) => {
          t.textContent = daten.lightboxText || "";
        });
        markiere();
        for (const j of new Set([index - 1, index + 1].map((k) => (k % n + n) % n))) {
          const nb = liste[j].dataset;
          if (j !== index && !nb.lightboxVideo && typeof ansicht.Image === "function") {
            new ansicht.Image().src = groessteStufe(nb.lightboxSrcset, nb.lightboxSrc || "");
          }
        }
      };
      function markiere() {
        streifen == null ? void 0 : streifen.querySelectorAll(".nc-lightbox__thumb").forEach((t, i) => t.setAttribute("aria-current", String(i === index)));
      }
      function verstecke() {
        aktiv = -1;
        hinweis == null ? void 0 : hinweis.classList.remove("is-visible");
        if (hinweis) hinweis.hidden = true;
        ebene.querySelectorAll(".nc-lightbox__punkt.is-active").forEach((p) => p.classList.remove("is-active"));
      }
      const zeigePunkt = (i) => {
        var _a2;
        const p = punkte[i];
        if (!p) return;
        const f = flaeche();
        const k = klemme(PUNKT_ZOOM * fit);
        setze({ k, x: f.breite / 2 - p.x / 100 * masse.breite * k, y: f.hoehe / 2 - p.y / 100 * masse.hoehe * k }, { gleiten: true });
        verstecke();
        aktiv = i;
        (_a2 = ebene.querySelectorAll(".nc-lightbox__punkt")[i]) == null ? void 0 : _a2.classList.add("is-active");
        const t = hinweis == null ? void 0 : hinweis.querySelector(".nc-lightbox__hint-text");
        if (t) t.textContent = `${i + 1}/${punkte.length} · ${p.text}`;
        hinweis == null ? void 0 : hinweis.classList.add("is-visible");
        if (hinweis) hinweis.hidden = false;
        sende(d, "lightbox-punkt", { index: i });
      };
      const kartenbild = (el) => {
        var _a2, _b, _c;
        return (
          /** @type {HTMLElement|null} */
          (_c = (_b = el == null ? void 0 : el.querySelector("img")) != null ? _b : (_a2 = el == null ? void 0 : el.parentElement) == null ? void 0 : _a2.querySelector("img")) != null ? _c : null
        );
      };
      const kartenRahmen = () => {
        const el = liste[index];
        if (!el || reduziert() || istTheater()) return null;
        for (const k of [kartenbild(el), el]) {
          const r = k == null ? void 0 : k.getBoundingClientRect();
          if (r && r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < ansicht.innerHeight && r.left < ansicht.innerWidth) return r;
        }
        return null;
      };
      const anKarte = (r) => {
        const f = flaeche();
        ebene.style.transform = `translate(${r.left - f.links}px, ${r.top - f.oben}px) scale(${r.width / masse.breite})`;
      };
      const fliege = (klasse) => {
        const kb = kartenbild(liste[index]);
        if (kb) kb.style.visibility = "hidden";
        d.classList.add(klasse);
        ansicht.clearTimeout(morphUhr);
        morphUhr = ansicht.setTimeout(() => {
          d.classList.remove(klasse);
          if (kb) kb.style.visibility = "";
        }, MORPH_MS);
      };
      const blaettere = (schritt) => {
        if (liste.length < 2) return;
        zeige(index + schritt);
        einpasse({ still: true });
        setzeAnker();
        sende(d, "lightbox-change", { index });
      };
      const istTheater = () => d.classList.contains("nc-lightbox--theater");
      const setzeTheater = (an) => {
        d.classList.toggle("nc-lightbox--theater", an);
        const t = knopf("theater");
        if (t) {
          t.setAttribute("aria-label", an ? "Browser-Vollbild" : "Ganze Galerie im Vollbild");
          t.hidden = an && typeof d.requestFullscreen !== "function";
          if (an) t.setAttribute("aria-pressed", String(dok.fullscreenElement === d));
          else t.removeAttribute("aria-pressed");
        }
        for (const a of ["play", "zoom-out", "zoom-in", "fit"]) {
          const k = knopf(a);
          if (k) k.hidden = a === "play" !== an;
        }
        if (streifen) {
          streifen.replaceChildren(...(an ? liste : []).map((el, i) => {
            const k = dok.createElement("button");
            k.type = "button";
            k.className = "nc-lightbox__thumb";
            k.dataset.bild = String(i);
            k.setAttribute("aria-label", `Bild ${i + 1}: ${el.dataset.lightboxTitel || ""}`);
            const b = dok.createElement("img");
            b.src = el.dataset.lightboxSrc || "";
            b.alt = "";
            b.loading = "lazy";
            k.append(b);
            return k;
          }));
          markiere();
        }
        if (!an) halte();
      };
      const vollbild = () => {
        var _a2, _b, _c, _d;
        if (dok.fullscreenElement === d) (_a2 = dok.exitFullscreen) == null ? void 0 : _a2.call(dok);
        else (_d = (_c = (_b = d.requestFullscreen) == null ? void 0 : _b.call(d)) == null ? void 0 : _c.catch) == null ? void 0 : _d.call(_c, () => {
        });
      };
      const balken = (v) => d.style.setProperty("--_lightbox-progress", String(v));
      const spiele = (an) => {
        const k = knopf("play");
        if (k) {
          k.setAttribute("aria-pressed", String(an));
          k.setAttribute("aria-label", an ? "Anhalten" : "Automatisch weiterblättern");
          const svg = k.querySelector("svg");
          if (svg) svg.innerHTML = SYMBOL4[an ? "pause" : "play"].map((p) => `<path d="${p}"/>`).join("");
        }
        sende(d, "lightbox-play", { laeuft: an });
      };
      const starte = () => {
        if (uhr) return;
        seit = 0;
        uhr = ansicht.setInterval(() => {
          seit += TAKT;
          if (seit >= AUTOPLAY_MS) {
            seit = 0;
            blaettere(1);
          }
          if (!reduziert()) balken(seit / AUTOPLAY_MS);
        }, TAKT);
        spiele(true);
      };
      signal.addEventListener("abort", () => {
        ansicht.clearInterval(uhr);
        uhr = 0;
      });
      function halte() {
        if (!uhr) return;
        ansicht.clearInterval(uhr);
        uhr = 0;
        balken(0);
        spiele(false);
      }
      const punkteUmschalten = () => {
        var _a2;
        const an = !buehne.classList.contains("is-punkte");
        buehne.classList.toggle("is-punkte", an);
        (_a2 = knopf("punkte")) == null ? void 0 : _a2.setAttribute("aria-pressed", String(an));
      };
      dialogBehavior({
        id: "lightbox",
        selektor: "dialog.nc-lightbox",
        praefix: "lightbox",
        schliessen: '[data-lightbox-action="close"]',
        hintergrundSchliesst: () => false,
        // Theater: Fokus auf Autoplay, damit die Leertaste dort startet
        fokusZiel: () => knopf(istTheater() ? "play" : "close"),
        vorOeffnen: (_dialog, aus) => {
          liste = ausloeser();
          let i = aus ? liste.indexOf(aus) : -1;
          if (i < 0 && (aus == null ? void 0 : aus.dataset.lightboxSrc)) i = liste.findIndex((e) => e.dataset.lightboxSrc === aus.dataset.lightboxSrc);
          zeige(i < 0 ? 0 : i);
          setzeTheater((aus == null ? void 0 : aus.dataset.lightboxAnsicht) === "theater");
        },
        oeffnenDetail: () => ({ index, view: d.classList.contains("nc-lightbox--theater") ? "theater" : "lightbox" }),
        verbinde: (_dialog, s) => {
          steuer = s;
        },
        vorSchliessen: () => {
          const r = kartenRahmen();
          if (!r) return 0;
          filmPause();
          verstecke();
          ebene.classList.add("is-animated");
          anKarte(r);
          fliege("is-closing");
          return MORPH_MS;
        }
      }).binde(d, signal);
      d.addEventListener("lightbox-open", (e) => {
        if (e.target !== d) return;
        const r = kartenRahmen();
        if (r) {
          anKarte(r);
          ebene.classList.remove("is-animated");
          void ebene.offsetWidth;
          einpasse({ still: true, gleiten: true });
          fliege("is-opening");
        } else {
          einpasse({ still: true });
          if (!reduziert()) {
            d.classList.add("is-pop");
            ansicht.setTimeout(() => d.classList.remove("is-pop"), MORPH_MS);
          }
        }
        setzeAnker();
      }, { signal });
      d.addEventListener("close", () => {
        var _a2;
        halte();
        if (dok.fullscreenElement === d) (_a2 = dok.exitFullscreen) == null ? void 0 : _a2.call(dok);
        filmPause();
        ebene.classList.remove("is-animated");
        loescheAnker();
      }, { signal });
      ansicht.addEventListener("resize", () => {
        if (d.open) einpasse({ still: true });
      }, { signal });
      dok.addEventListener("fullscreenchange", () => {
        var _a2;
        if (istTheater()) (_a2 = knopf("theater")) == null ? void 0 : _a2.setAttribute("aria-pressed", String(dok.fullscreenElement === d));
      }, { signal });
      const tippAus = (k) => {
        if (!(k instanceof ansicht.HTMLElement) || k.hasAttribute("data-tooltip-aus")) return;
        k.setAttribute("data-tooltip-aus", "");
        const frei = () => {
          if (k === dok.activeElement || k.matches(":hover")) return;
          k.removeAttribute("data-tooltip-aus");
          k.removeEventListener("pointerleave", frei);
          k.removeEventListener("blur", frei);
        };
        k.addEventListener("pointerleave", frei, { signal });
        k.addEventListener("blur", frei, { signal });
      };
      const istAusloeser = (k) => k.getAttribute("aria-controls") === d.id && !d.contains(k);
      dok.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || d.open || !d.id) return;
        for (const k of [...dok.querySelectorAll("[aria-controls]")]) {
          if (istAusloeser(k) && (k === dok.activeElement || k.matches(":hover"))) tippAus(k);
        }
      }, { signal });
      d.addEventListener("lightbox-open", (e) => {
        if (e.target === d && d.contains(dok.activeElement)) tippAus(dok.activeElement);
      }, { signal });
      d.addEventListener("close", () => {
        ansicht.setTimeout(() => {
          const f = dok.activeElement;
          if (f && d.id && istAusloeser(f)) tippAus(f);
        }, 0);
      }, { signal });
      d.addEventListener("pointerdown", (e) => {
        var _a2, _b;
        if (!/** @type {Element} */
        ((_b = (_a2 = e.target).closest) == null ? void 0 : _b.call(_a2, '[data-lightbox-action="play"]'))) halte();
      }, { signal });
      d.addEventListener("click", (e) => {
        var _a2, _b, _c, _d, _e;
        const ziel = (
          /** @type {Element} */
          e.target
        );
        const punkt = (
          /** @type {HTMLElement|null} */
          (_a2 = ziel.closest) == null ? void 0 : _a2.call(ziel, ".nc-lightbox__punkt")
        );
        if (punkt) {
          zeigePunkt(Number(punkt.dataset.punkt));
          return;
        }
        const bildchen = (
          /** @type {HTMLElement|null} */
          (_b = ziel.closest) == null ? void 0 : _b.call(ziel, ".nc-lightbox__thumb")
        );
        if (bildchen) {
          const i = Number(bildchen.dataset.bild);
          if (i !== index) blaettere(i - index);
          return;
        }
        if ((_c = ziel.closest) == null ? void 0 : _c.call(ziel, ".nc-lightbox__hint-next")) {
          zeigePunkt((aktiv + 1) % punkte.length);
          return;
        }
        if (minikarte && ((_d = ziel.closest) == null ? void 0 : _d.call(ziel, ".nc-lightbox__minimap"))) {
          const r = minikarte.getBoundingClientRect();
          const me = (
            /** @type {MouseEvent} */
            e
          );
          const f = flaeche();
          const fx = (me.clientX - r.left) / (r.width || 1);
          const fy = (me.clientY - r.top) / (r.height || 1);
          setze({ k: z.k, x: f.breite / 2 - fx * masse.breite * z.k, y: f.hoehe / 2 - fy * masse.hoehe * z.k }, { gleiten: true });
          return;
        }
        const k = (
          /** @type {HTMLButtonElement|null} */
          (_e = ziel.closest) == null ? void 0 : _e.call(ziel, "[data-lightbox-action]")
        );
        if (!k || !d.contains(k) || k.disabled) return;
        switch (k.dataset.lightboxAction) {
          case "zoom-in":
            zoomeAuf(z.k * SCHRITT, void 0, void 0, true);
            break;
          case "zoom-out":
            zoomeAuf(z.k / SCHRITT, void 0, void 0, true);
            break;
          case "fit":
            einpasse({ gleiten: true });
            break;
          case "punkte":
            punkteUmschalten();
            break;
          case "next":
            blaettere(1);
            break;
          case "previous":
            blaettere(-1);
            break;
          case "theater":
            if (istTheater()) vollbild();
            else {
              setzeTheater(true);
              einpasse({ still: true });
            }
            break;
          case "play":
            if (uhr) halte();
            else starte();
            break;
        }
      }, { signal });
      d.addEventListener("keydown", (e) => {
        var _a2, _b, _c, _d;
        if (e.key !== " " && !/** @type {Element} */
        ((_b = (_a2 = e.target).closest) == null ? void 0 : _b.call(_a2, '[data-lightbox-action="play"]'))) halte();
        if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
        const handle = () => e.preventDefault();
        switch (e.key) {
          // Auf Knoepfen loest die Leertaste den Knopf aus (Fokus im Theater: Autoplay)
          case " ":
            if (istTheater() && !/** @type {Element} */
            ((_d = (_c = e.target).closest) == null ? void 0 : _d.call(_c, "button"))) {
              handle();
              if (uhr) halte();
              else starte();
            }
            break;
          case "ArrowRight":
            handle();
            blaettere(1);
            break;
          case "ArrowLeft":
            handle();
            blaettere(-1);
            break;
          case "+":
          case "=":
            handle();
            zoomeAuf(z.k * SCHRITT, void 0, void 0, true);
            break;
          case "-":
            handle();
            zoomeAuf(z.k / SCHRITT, void 0, void 0, true);
            break;
          case "0":
            handle();
            einpasse({ gleiten: true });
            break;
          case "h":
          case "H":
            handle();
            punkteUmschalten();
            break;
        }
      }, { signal });
      const oeffneStill = (aus) => {
        aus.setAttribute("data-lightbox-still", "");
        steuer == null ? void 0 : steuer.oeffne(aus);
        d.addEventListener("close", () => {
          const frei = () => aus.removeAttribute("data-lightbox-still");
          if (aus === dok.activeElement) aus.addEventListener("blur", frei, { once: true, signal });
          else frei();
        }, { once: true, signal });
      };
      dok.addEventListener("click", (e) => {
        var _a2;
        const ziel = (
          /** @type {Element} */
          e.target
        );
        const f = (_a2 = ziel.closest) == null ? void 0 : _a2.call(ziel, "[data-lightbox-flaeche]");
        const bedien = ziel.closest("a, button, input, select, textarea, label, video[controls], [tabindex]");
        if (!f || d.open || !ziel.closest("img, video") || bedien && f.contains(bedien)) return;
        const aus = (
          /** @type {HTMLElement|undefined} */
          [...f.querySelectorAll("[data-lightbox-src][aria-controls]")].find((x) => x.getAttribute("aria-controls") === d.id)
        );
        if (!aus) return;
        oeffneStill(aus);
      }, { signal });
      const punktIn = (e) => {
        const f = flaeche();
        return { x: e.clientX - f.links, y: e.clientY - f.oben };
      };
      const aufKnopf = (t) => {
        var _a2;
        return !!/** @type {Element} */
        ((_a2 = t == null ? void 0 : t.closest) == null ? void 0 : _a2.call(t, "button, a, video"));
      };
      buehne.addEventListener("wheel", (e) => {
        e.preventDefault();
        const p = punktIn(e);
        zoomeAuf(z.k * Math.exp(-e.deltaY * RAD), p.x, p.y);
      }, { signal, passive: false });
      let zeigerArt = "mouse";
      let gezogen = false;
      buehne.addEventListener("click", (e) => {
        if (!ebene.contains(
          /** @type {Node} */
          e.target
        ) || aufKnopf(e.target) || zeigerArt !== "mouse" || gezogen || e.detail > 1 || film && !film.hidden) return;
        const p = punktIn(e);
        doppel(p.x, p.y);
      }, { signal });
      const zeiger = /* @__PURE__ */ new Map();
      let start = null;
      let kneifen = null;
      let warKneifen = false;
      let letzterTipp = { zeit: 0, x: 0, y: 0 };
      const abstand = () => {
        const [a, b] = [...zeiger.values()];
        return Math.hypot(a.x - b.x, a.y - b.y) || 1;
      };
      const mitte = () => {
        const [a, b] = [...zeiger.values()];
        return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      };
      buehne.addEventListener("pointerdown", (e) => {
        var _a2, _b;
        zeigerArt = e.pointerType || "mouse";
        gezogen = false;
        if (aufKnopf(e.target) || e.pointerType === "mouse" && e.button !== 0) return;
        zeiger.set(e.pointerId, punktIn(e));
        try {
          (_b = (_a2 = ebene.contains(
            /** @type {Node} */
            e.target
          ) ? ebene : buehne).setPointerCapture) == null ? void 0 : _b.call(_a2, e.pointerId);
        } catch {
        }
        if (zeiger.size === 1) {
          const p = punktIn(e);
          start = { x: p.x, y: p.y, zx: z.x, zy: z.y, gezoomt: stufe2() > 1.001, bewegt: false, typ: e.pointerType };
          warKneifen = false;
        } else if (zeiger.size === 2) {
          kneifen = { abstand: abstand(), k: z.k };
          warKneifen = true;
        }
      }, { signal });
      buehne.addEventListener("pointermove", (e) => {
        if (!zeiger.has(e.pointerId)) return;
        const p = punktIn(e);
        zeiger.set(e.pointerId, p);
        if (kneifen && zeiger.size >= 2) {
          const m = mitte();
          setze(zoomAm(z, klemme(kneifen.k * abstand() / kneifen.abstand), m.x, m.y));
          return;
        }
        if (!start || warKneifen) return;
        const dx = p.x - start.x;
        const dy = p.y - start.y;
        if (Math.hypot(dx, dy) > TIPP_PX) {
          start.bewegt = true;
          gezogen = true;
        }
        buehne.classList.toggle("is-dragging", start.gezoomt && start.bewegt);
        if (start.gezoomt) setze({ k: z.k, x: start.zx + dx, y: start.zy + dy });
      }, { signal });
      const ende = (e) => {
        if (!zeiger.has(e.pointerId)) return;
        const p = punktIn(e);
        zeiger.delete(e.pointerId);
        if (zeiger.size < 2) kneifen = null;
        if (zeiger.size || !start) return;
        buehne.classList.remove("is-dragging");
        const s = start;
        start = null;
        if (warKneifen || e.type === "pointercancel") return;
        const dx = p.x - s.x;
        const dy = p.y - s.y;
        if (!s.gezoomt && Math.abs(dx) > WISCHEN && Math.abs(dx) > Math.abs(dy)) {
          blaettere(dx < 0 ? 1 : -1);
          return;
        }
        if (!s.gezoomt && dy > ZIEHEN_ZU && dy > Math.abs(dx)) {
          steuer == null ? void 0 : steuer.schliesse("swipe");
          return;
        }
        if (s.bewegt || s.typ === "mouse") return;
        const jetzt = Date.now();
        if (jetzt - letzterTipp.zeit < DOPPELTIPP_MS && Math.hypot(p.x - letzterTipp.x, p.y - letzterTipp.y) < 3 * TIPP_PX) {
          letzterTipp = { zeit: 0, x: 0, y: 0 };
          doppel(p.x, p.y);
        } else letzterTipp = { zeit: jetzt, x: p.x, y: p.y };
      };
      buehne.addEventListener("pointerup", ende, { signal });
      buehne.addEventListener("pointercancel", ende, { signal });
      const treffer = anker && ansicht.location.hash.match(new RegExp(`^#${anker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-(\\d+)$`));
      if (treffer) {
        const ziel = ausloeser()[Number(treffer[1]) - 1];
        if (ziel) oeffneStill(ziel);
      }
    }
  };

  // packages/neo-behaviors/index.js
  var BEHAVIORS = Object.freeze({
    tabs,
    accordion: akkordeon,
    select,
    search: suche,
    "segmented-control": segmentedControl,
    "toggle-group": toggleGroup,
    switch: schalter,
    // vor Toolbar/Gruppen: Umschaltknoepfe sind innere Bauteile
    button,
    rating,
    input: eingabe,
    // Website-Bauteil (Entscheidung 06.10.2026): in Drupal nur per nur
    multiselect,
    "dropdown-menu": dropdownMenu,
    popover,
    tooltip,
    modal,
    drawer,
    "alert-dialog": alertDialog,
    // Website-Bauteile aus dem Drupal-Theme (Entscheidung 06.10.2026): binden
    // in Drupal nur, wenn drupalSettings.neoBehaviors.nur sie nennt
    "mobile-drawer": mobileDrawer,
    "table-info-modal": tableInfoModal,
    // Website-Bauteil (Plan v4, Phase 5, 12.10.2026): Tabellen-Block —
    // Scroll-Grenze, benannte Scroll-Region bei Ueberlauf, Schatten. Die
    // Tabelle rendert neo_fe im Twig. In Drupal nur per nur
    "table-block": tableBlock,
    breadcrumb,
    treeview,
    "navigation-menu": navigationMenu,
    toolbar,
    sidebar,
    "navigation-tab-mega": navigationTabMega,
    // Website-Bauteil (Entscheidung 06.10.2026): in Drupal nur per nur
    "chapter-nav": chapterNav,
    // Website-Bauteil (Entscheidung Abschluss 08.10.2026): in Drupal nur per nur
    "reference-page": referencePage,
    "expanding-panels": expandingPanels,
    "feature-accordion": featureAccordion,
    // Website-Bauteil (Plan v4, Phase 1, 09.10.2026): Solution-Tabs und
    // Tab-Nav (gleiche Wurzel). Nach den Inhaltsmodulen der Tab-Nav
    // (expanding-panels, multiselect) — aeussere Bauteile zuletzt. In Drupal
    // nur per nur
    "solution-tabs": solutionTabs,
    // Website-Bauteile (Plan v4, Phase 2, 12.10.2026): Galerie (Blaettern,
    // Punkte als Tabs, Autoplay-Knopf) und Laufband (Pause-Knopf; auch das
    // Logo-Laufband der logo-wall). In Drupal nur per nur
    gallery,
    marquee,
    // Website component (22.11.2026): sector filter of the logo wall. In
    // Drupal only via nur
    "logo-filter": logoFilter,
    // Website component (I30, 02.12.2026): industry filter of the
    // success-story grid. In Drupal only via nur
    "story-filter": storyFilter,
    // Website-Bauteile (Plan v4, Phase 6a, 12.10.2026): Ueberblend-Galerie
    // (Tabs-Muster) und Karussell (Punkte mit aria-current, Nachfuehren beim
    // Wischen) — die beiden Darstellungen des Blocks neo_fade_gallery. In
    // Drupal nur per nur
    "fade-gallery": fadeGallery,
    carousel,
    // Website-Bauteil (Plan v4, Phase 6a, 12.10.2026, E8 = a): Product-Showcase
    // mit zwei Modi — Auswahl (Optionen, seit Phase 7 Akkordeon-Muster) und
    // Stationen (Geraete-Strecke, vorher neo-device-scroll.js). In Drupal nur
    // per nur
    "product-showcase": productShowcase,
    // Website-Bauteil (Plan v4, Phase 6a, 12.10.2026): Karussell des
    // Testimonial-Grids (Vor/Zurueck, Enden gesperrt). In Drupal nur per nur
    "testimonial-grid": testimonialGrid,
    // Website-Bauteil (Plan v4, Phase 3, 12.10.2026, E5): dekorative
    // Hintergrundvideos mit Pause-Knopf und Video-Fassade (click-to-play).
    // Vor den Bloecken, die es enthalten, ohne eigene Tastatur. In Drupal nur
    // per nur
    video,
    // Website-Bauteile (Plan v4, Phase 6b, 12.10.2026): Verhalten an fertigem
    // Markup aus neo-theme.js. In Drupal nur per nur
    timeline,
    "hero-tom": heroTom,
    // Website-Bauteil (I19 Phase 2, 24.11.2026): Hero-Variante Wortwechsel —
    // Takt, Laufleiste, Start/Pause, Rahmen-Ausgleich und Fuellen. Soll im
    // Recipe hero (BEHAVIORS['hero-wortwechsel'].recipes). In Drupal nur per nur
    "hero-wortwechsel": heroWortwechsel,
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
    "content-feed": contentFeed,
    // Website-Bauteil (I15 Phase 3, 22.11.2026): Teilen-Leiste — Web Share,
    // Link kopieren und die Blase an einer markierten Textstelle. In Drupal
    // nur per nur
    "share-bar": teilen,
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
    "code-snippet": codeSnippet,
    // zuletzt: die Shell ist das aeusserste Bauteil (Drawer der Mobil-Lage)
    shell
  });
  var MIT_VERHALTEN = Object.freeze(Object.keys(BEHAVIORS));
  var NUR_AUSDRUECKLICH = Object.freeze(Object.keys(BEHAVIORS).filter((id) => (
    /** @type {any} */
    BEHAVIORS[id].nurAusdruecklich === true
  )));
  function anbinden(bereich, nur) {
    return bindeAlle(bereich, waehle(nur));
  }
  function abbinden(bereich, nur) {
    loeseAlle(bereich, waehle(nur));
  }
  function waehle(nur) {
    return Object.keys(BEHAVIORS).filter((id) => !nur || nur.includes(id)).map((id) => BEHAVIORS[id]);
  }

  // packages/neo-behaviors/package.json
  var package_default = {
    name: "neo-behaviors",
    version: "0.32.2",
    private: true,
    description: "Verhalten der NEO-Bauteile (Tabs, Akkordeon, Select, Suche, Formular-Bauteile, Overlays, Navigation) — eine Quelle fuer Drupal, Doku und Theme-Konfigurator",
    type: "module",
    main: "index.js",
    exports: {
      ".": "./index.js"
    }
  };

  // packages/neo-behaviors/drupal.js
  var NeoBehaviors = Object.freeze({ anbinden, abbinden, BEHAVIORS, MIT_VERHALTEN, NUR_AUSDRUECKLICH, shotAufbauen, shotSchaerfe, shotKasten, version: package_default.version });
  var STANDARD = MIT_VERHALTEN.filter((id) => !NUR_AUSDRUECKLICH.includes(id));
  function nurListe(nur) {
    if (Array.isArray(nur)) return nur.filter((id) => typeof id === "string");
    if (!nur || typeof nur !== "object") return null;
    const ids = [];
    for (const [schluessel, wert] of Object.entries(nur)) {
      if (typeof wert === "string") ids.push(wert);
      else if (wert) ids.push(schluessel);
    }
    return [...new Set(ids)];
  }
  var g = (
    /** @type {any} */
    globalThis
  );
  g.NeoBehaviors = NeoBehaviors;
  if (g.Drupal && g.Drupal.behaviors) {
    g.Drupal.behaviors.neoBehaviors = {
      attach(context, settings) {
        var _a;
        const s = settings && settings.neoBehaviors || {};
        if (s.aus) return;
        anbinden(context || document, (_a = nurListe(s.nur)) != null ? _a : STANDARD);
      },
      detach(context, settings, trigger) {
        if (trigger === "unload") abbinden(context || document);
      }
    };
  }
  var drupal_default = NeoBehaviors;
})();
