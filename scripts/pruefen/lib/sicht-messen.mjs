// Messregeln der Sichtprüfung (pruefen:sicht, 14.12.2026). Läuft im Browser und
// misst klar erkennbare grafische Fehler an der gerenderten Seite: nichts davon
// ist Geschmack. Übernommen aus der Prüfung des digitalen Zwillings, dort seit
// 13.12.2026 an 70 Seiten erprobt; jede Regel geht auf einen Fehler zurück, den
// Frank oder eine Sichtabnahme gefunden hat.
//
// Geprüft wird der Inhalt in <main>. Kopf und Fuß prüft nur „Seite rollt quer“.
// Die Funktion wird als Ganzes in die Seite geschickt: keine Importe, keine
// Bezüge nach außen. Zu jeder Regel gehört ein Fall in sicht-selbsttest.mjs.

/**
 * @returns {Promise<{ befunde: Array<{ regel: string, stelle: string, text: string, wert: string|number }>,
 *   kontrast: { gemessen: number, unbestimmbar: number, verdeckt: number } }>}
 */
export async function messen() {
  const V = innerWidth,
    f = [],
    D = document,
    R = (e) => e.getBoundingClientRect(),
    cs = getComputedStyle
  const melde = (regel, e, wert) =>
    f.push({
      regel,
      stelle:
        (e.closest('section,[class*="nc-"]')?.className || '').toString().split(' ').slice(0, 2).join('.') +
        ' > ' +
        e.tagName.toLowerCase(),
      text: (e.alt || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 45),
      wert,
    })
  const sichtbar = (e) =>
    e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) &&
    R(e).width > 2 &&
    R(e).height > 2 &&
    !e.closest('[aria-hidden="true"],dialog:not([open]),.visually-hidden,.sr-only')
  // Inhalt in Bildlaufbaendern darf am Rand angeschnitten sein. Ein Behaelter mit
  // overflow hidden ist nur dann ein Band, wenn eine Reihe (Flex oder Grid) ueber
  // seinen Rand laeuft. Ueberstand allein genuegt nicht: Die Karten schneiden eine
  // breite Schmuckflaeche ab, ihr Text blieb dadurch ungeprueft (14.12.2026).
  const reihe = new Map()
  const laeuft = (p) => {
    if (!reihe.has(p)) {
      const r = R(p)
      reihe.set(
        p,
        [p, ...p.querySelectorAll('*')].some(
          (x) =>
            x.childElementCount > 1 &&
            /flex|grid/.test(cs(x).display) &&
            [...x.children].some((k) => R(k).width > 2 && (R(k).right > r.right + 4 || R(k).left < r.left - 4)),
        ),
      )
    }
    return reihe.get(p)
  }
  const band = (e) => {
    for (let p = e.parentElement; p && p !== D.body; p = p.parentElement) {
      const o = cs(p)
      if (/auto|scroll/.test(o.overflowX) && p.scrollWidth > p.clientWidth + 4) return true
      if (/hidden|clip/.test(o.overflowX) && p.scrollWidth > p.clientWidth + 4 && laeuft(p)) return true
      if (o.animationName !== 'none' && o.animationIterationCount === 'infinite') return true
    }
    return false
  }
  const eigen = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())
  const versteckt = (e) => {
    for (let p = e; p && p !== D.body; p = p.parentElement) {
      const o = cs(p)
      if (
        (o.clipPath !== 'none' && R(p).width < 3) ||
        (o.position === 'absolute' && R(p).width < 3 && o.overflow !== 'visible')
      )
        return true
    }
    return false
  }
  const zeilen = (e) => {
    const w = D.createTreeWalker(e, 4),
      a = []
    for (let n; (n = w.nextNode());) {
      if (!n.data.trim() || versteckt(n.parentElement)) continue
      const g = D.createRange()
      g.selectNodeContents(n)
      a.push(...[...g.getClientRects()].filter((q) => q.width > 1 && q.height > 1))
    }
    return a
  }
  // Zeilen ohne den Rest, den ein Behaelter wegschneidet: Mit line-clamp gekuerzte
  // Kartentitel laufen unsichtbar ueber den Text darunter (14.12.2026)
  const lesbar = (e) => {
    let q = zeilen(e)
    for (let p = e; p && p !== D.body; p = p.parentElement)
      if (cs(p).overflowY !== 'visible') {
        const k = R(p)
        q = q.filter((z) => z.top + z.height / 2 < k.bottom && z.top + z.height / 2 > k.top)
      }
    return q
  }
  // sichtbarer Teil eines Elements, beschnitten durch Behaelter
  const teil = (e) => {
    let { top, bottom } = R(e)
    for (let p = e.parentElement; p && p !== D.body; p = p.parentElement)
      if (cs(p).overflowY !== 'visible') {
        const k = R(p)
        top = Math.max(top, k.top)
        bottom = Math.min(bottom, k.bottom)
      }
    return { top, bottom }
  }
  const farbe = (e) => {
    for (; e; e = e.parentElement) {
      const c = cs(e).backgroundColor
      if (c && !/^(transparent|rgba\(.*, 0\))$/.test(c)) return c
    }
    return 'weiss'
  }
  const main = D.querySelector('main') || D.body,
    // jedes Element mit eigenem Text, auch <strong> und <div> (15.12.2026)
    texte = [...main.querySelectorAll('*')].filter(
      (e) => !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION|TEXTAREA)$/.test(e.tagName) && !e.ownerSVGElement && eigen(e) && sichtbar(e),
    ),
    mitText = new Set(texte)
  const imText = (e) => {
    for (let p = e.parentElement; p && p !== main; p = p.parentElement) if (mitText.has(p)) return true
    return false
  }
  const rand = V < 600 ? 12 : V < 1200 ? 20 : 32
  // 1 Text klebt am Fensterrand
  for (const e of texte) {
    if (imText(e)) continue
    const q = zeilen(e)
    if (!q.length) continue
    const l = Math.min(...q.map((x) => x.left)),
      re = Math.max(...q.map((x) => x.right))
    if ((l < rand - 1 || re > V - rand + 1) && re > 0 && l < V && !band(e))
      melde('Text am Fensterrand', e, Math.round(l) + '/' + Math.round(V - re))
  }
  // 2 Abschnittsueberschrift verlaesst die Seitenkante
  const koepfe = [...main.querySelectorAll('h1,h2')].filter((e) => sichtbar(e) && !band(e)),
    links = {}
  const lk = (e) => Math.round(Math.min(...zeilen(e).map((x) => x.left)))
  const start = koepfe.filter((e) => cs(e).textAlign !== 'center' && zeilen(e).length)
  const je = new Set()
  start.forEach((e) => {
    const s = e.closest('section') || e
    if (je.has(s)) return
    je.add(s)
    const k = lk(e)
    links[k] = (links[k] || 0) + 1
  })
  const kante = +(Object.entries(links).sort((a, b) => b[1] - a[1] || a[0] - b[0])[0] || [NaN])[0]
  if (start.length > 2)
    for (const e of start) {
      const d = lk(e) - kante
      if (Math.abs(d) > 3 && lk(e) < V * 0.3)
        melde('Überschrift neben der Seitenkante', e, d + ' px, Kante ' + kante)
    }
  // 2b Inhalt unter der Ueberschrift ist leicht eingerueckt; Absicht waere deutlich, 6 bis 60 px ist ein Versehen
  const gesehen = new Set()
  for (const e of start) {
    const s = e.closest('section')
    if (!s || gesehen.has(s)) continue
    gesehen.add(s)
    const h = R(e),
      rest = [...s.querySelectorAll('h3,p,li,table,img,figure,a')].filter(
        (x) => sichtbar(x) && !band(x) && !versteckt(x) && R(x).top >= h.bottom - 2 && !e.contains(x),
      )
    if (
      !rest.length ||
      [...s.querySelectorAll('h3,img')].some((x) => sichtbar(x) && band(x)) ||
      s.querySelector('[class*=timeline]')
    )
      continue
    const linien = rest.map((x) => {
      let k = R(x).left
      for (let p = x; p && p !== s; p = p.parentElement) {
        const o = cs(p),
          r = R(p)
        if (p.tagName === 'UL' || p.tagName === 'OL') continue
        if (
          (parseFloat(o.borderTopWidth) && !/, 0\)$/.test(o.borderTopColor)) ||
          o.boxShadow !== 'none' ||
          farbe(p) !== farbe(s)
        )
          k = Math.min(k, r.left)
      }
      return k
    })
    const d = Math.round(Math.min(...linien) - lk(e))
    if (d > 5 && d <= 60) melde('Inhalt gegen die Überschrift eingerückt', e, d + ' px')
  }
  // 2e Zeitstrahl und Tabellen beginnen auf der Seitenkante
  for (const x of main.querySelectorAll('ol[class*=timeline],table')) {
    if (!sichtbar(x) || band(x)) continue
    const s = x.closest('section'),
      h = s && start.find((e) => s.contains(e) && R(e).bottom <= R(x).top + 2)
    if (h && Math.abs(R(x).left - lk(h)) > 5 && !h.closest('[class*=split]'))
      melde('Block neben der Überschriftkante', x, Math.round(R(x).left - lk(h)) + ' px')
  }
  // 2f Linie eines Zeitstrahls laeuft durch die Mitte seiner Kreise
  for (const x of main.querySelectorAll('ol.nc-timeline--rail')) {
    const k = x.querySelector(':scope > * > [class*=node]')
    if (!k || !k.checkVisibility() || R(k).width < 8) continue
    const c = getComputedStyle(x, '::before')
    if (c.content === 'none' || c.position !== 'absolute' || !(parseFloat(c.width) < 6)) continue
    const l =
        R(x).left +
        x.clientLeft +
        parseFloat(c.left) +
        parseFloat(c.width) / 2 +
        (c.transform === 'none' ? 0 : new DOMMatrix(c.transform).e),
      m = R(k).left + R(k).width / 2
    if (Math.abs(l - m) > 2) melde('Linie neben der Kreismitte', x, Math.round(l - m) + ' px')
  }
  // 2g Tabelle mit hoechstens drei Spalten muss ohne seitliches Wischen passen
  for (const t of main.querySelectorAll('table')) {
    if (!sichtbar(t) || !t.rows.length || t.rows[0].cells.length > 3) continue
    let b = t.parentElement
    while (b && b !== main && b.clientWidth >= b.scrollWidth - 1) b = b.parentElement
    const z = Math.max(...[...t.rows[0].cells].map((x) => R(x).right)),
      g = V - rand
    if (z > g + 1 || (b && b !== main && z > R(b).right + 1) || t.scrollWidth > t.clientWidth + 1)
      melde('Kleine Tabelle passt nicht', t, Math.round(z) + ' px')
  }
  // 2h Wort in einer Ueberschrift bricht ohne Trennstrich
  for (const h of main.querySelectorAll('h1,h2,h3,h4')) {
    if (!sichtbar(h) || cs(h).hyphens === 'auto') continue
    const w = D.createTreeWalker(h, 4),
      g = D.createRange()
    let n,
      weg = false
    while (!weg && (n = w.nextNode()))
      for (const m of n.data.matchAll(/[\p{L}\u00ad]{5,}/gu)) {
        let y = null
        for (let i = m.index; i < m.index + m[0].length; i++) {
          if (n.data[i] === '\u00ad') {
            y = null
            continue
          }
          g.setStart(n, i)
          g.setEnd(n, i + 1)
          const c = [...g.getClientRects()].pop()
          if (!c || !c.width) continue
          if (y !== null && c.top - y > c.height * 0.5) {
            melde('Wort ohne Trennstrich gebrochen', h, m[0])
            weg = true
            break
          }
          y = c.top
        }
        if (weg) break
      }
  }
  // 2i Inhalt klebt direkt unter einer Ueberschrift
  for (const h of koepfe) {
    const r = R(h)
    let b = null
    for (const e of main.querySelectorAll('p,ul,ol,table,h2,h3,h4')) {
      if (h.contains(e) || e.contains(h) || !sichtbar(e) || band(e)) continue
      const q = R(e)
      if (
        q.top < r.bottom - 2 ||
        q.left >= r.right ||
        q.right <= r.left ||
        e.closest('section') !== h.closest('section')
      )
        continue
      if (b === null || q.top < b) b = q.top
    }
    if (b !== null && b - r.bottom < 4)
      melde('Inhalt klebt unter der Überschrift', h, Math.round(b - r.bottom) + ' px')
  }
  // 2c Aufzaehlungspunkt haengt vor einer Trennlinie
  for (const l of main.querySelectorAll('li'))
    if (
      sichtbar(l) &&
      cs(l).display === 'list-item' &&
      cs(l).listStyleType !== 'none' &&
      parseFloat(cs(l).borderTopWidth)
    ) {
      melde('Punkt vor der Trennlinie', l, '')
      break
    }
  // 2d ganzer Abschnitt steht ohne Nachbar neben der Seitenkante
  for (const e of start) {
    const s = e.closest('section'),
      d = lk(e) - kante
    if (
      s &&
      d >= V * 0.04 &&
      lk(e) >= V * 0.3 - 1 &&
      ![...s.querySelectorAll('h1,h2,h3,p,img,a,figure')].some(
        (x) => sichtbar(x) && !versteckt(x) && R(x).left < lk(e) - 8,
      )
    )
      melde('Abschnitt neben der Seitenkante', e, d + ' px')
  }
  // 3 Text ueberlappt Text
  const kisten = texte
    .filter((e) => /^(H\d|P|A|BUTTON|SUMMARY|LI|DT|DD|LABEL|STRONG|B|EM|DIV|BLOCKQUOTE)$/.test(e.tagName) && !imText(e) && !band(e))
    .map((e) => [e, lesbar(e)])
  for (let i = 0; i < kisten.length; i++)
    for (let j = i + 1; j < Math.min(kisten.length, i + 12); j++) {
      const [a, x] = kisten[i],
        [b, y] = kisten[j]
      if (a.contains(b) || b.contains(a)) continue
      if (
        x.some((p) =>
          y.some(
            (q) =>
              Math.min(p.right, q.right) - Math.max(p.left, q.left) > 4 &&
              Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > Math.min(p.height, q.height) * 0.45,
          ),
        )
      )
        melde('Text überlappt Text', a, '× ' + b.textContent.trim().slice(0, 25))
    }
  // 4 Text abgeschnitten
  for (const e of texte)
    for (let p = e; p && p !== main; p = p.parentElement) {
      const o = cs(p)
      if (o.overflow === 'visible') continue
      if (o.webkitLineClamp !== 'none' || o.textOverflow === 'ellipsis' || /auto|scroll/.test(o.overflow))
        break
      const k = R(p),
        q = zeilen(e)
      if (band(e)) break
      if (q.some((z) => z.right > k.right + 3 || z.bottom > k.bottom + z.height * 0.35) && k.height > 4) {
        melde('Text abgeschnitten', e, '')
      }
      break
    }
  // 5 Querrollen
  if (D.documentElement.scrollWidth > V + 1)
    f.push({ regel: 'Seite rollt quer', stelle: 'html', text: '', wert: D.documentElement.scrollWidth - V })
  // 6 Bilder fehlen oder verzerrt
  for (const i of main.querySelectorAll('img')) {
    if (!sichtbar(i)) continue
    if (
      i.complete &&
      !i.naturalWidth &&
      !(await new Promise((ok, scheitert) => {
        const p = new Image()
        p.onload = () => ok(true)
        p.onerror = () => ok(false)
        p.src = i.currentSrc || i.src
        // zu langsam ist nicht dasselbe wie fehlend: Ansicht wiederholen
        setTimeout(() => scheitert(new Error('Bild antwortet nicht: ' + p.src)), 8000)
      }))
    )
      melde('Bild fehlt', i, i.src.split('/').pop())
    else if (i.naturalWidth && cs(i).objectFit === 'fill' && !/\.svg/.test(i.currentSrc)) {
      const v = R(i).width / R(i).height / (i.naturalWidth / i.naturalHeight)
      if (v < 0.97 || v > 1.03) melde('Bild verzerrt', i, v.toFixed(2))
    }
  }
  // 7 Flaechenkante: Text ohne Luft an einer Farbkante
  const ab = [...main.querySelectorAll('section')].filter(
    (s) => sichtbar(s) && R(s).width > V * 0.95 && !s.parentElement.closest('section'),
  )
  ab.forEach((s, i) => {
    const v = ab[i - 1],
      n = ab[i + 1],
      q = [...s.querySelectorAll('h1,h2,h3,p,a,li,img')]
        .filter((e) => sichtbar(e) && !versteckt(e))
        .map(teil)
        .filter((x) => x.bottom > x.top)
    if (!q.length) return
    const o = Math.min(...q.map((x) => x.top)) - R(s).top,
      u = R(s).bottom - Math.max(...q.map((x) => x.bottom))
    if (v && farbe(v) !== farbe(s) && o < 24 && o > -2 && !s.querySelector('img'))
      melde('Keine Luft über dem Inhalt', s, Math.round(o))
    if (n && farbe(n) !== farbe(s) && u < 24 && u > -2 && !s.querySelector('img'))
      melde('Keine Luft unter dem Inhalt', s, Math.round(u))
  })
  // 8 Abschnitte ohne jede Trennung
  ab.forEach((s, i) => {
    const v = ab[i - 1]
    if (!v || farbe(v) !== farbe(s)) return
    const t = (a) =>
        [...a.querySelectorAll('h1,h2,h3,p,a,li,img')]
          .filter((e) => sichtbar(e) && !versteckt(e))
          .map(teil)
          .filter((x) => x.bottom > x.top),
      a = t(v),
      b = t(s)
    if (a.length && b.length) {
      const d = Math.min(...b.map((x) => x.top)) - Math.max(...a.map((x) => x.bottom))
      if (d < 24) melde('Abschnitte kleben aneinander', s, Math.round(d))
    }
  })
  // 9 Schrift hebt sich zu wenig von ihrer Flaeche ab (WCAG 1.4.3: 4,5:1, grosse Schrift 3:1)
  // Gerechnet wird mit dem, was an der Textstelle wirklich uebereinander liegt.
  // Liegt ein Bild, Verlauf oder Video darunter, ist die Farbe nicht bestimmbar: keine Meldung.
  const pinsel = Object.assign(D.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })
  const rgba = new Map()
  const lies = (c) => {
    if (!rgba.has(c)) {
      pinsel.clearRect(0, 0, 1, 1)
      pinsel.fillStyle = c
      pinsel.fillRect(0, 0, 1, 1)
      const [r, g, b, al] = pinsel.getImageData(0, 0, 1, 1).data
      rgba.set(c, [r, g, b, al / 255])
    }
    return rgba.get(c)
  }
  const ueber = (o, u) => [0, 1, 2].map((i) => o[i] * o[3] + u[i] * (1 - o[3]))
  const hell = (c) => {
    const [r, g, b] = c.map((x) => ((x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const deckung = (e) => {
    let d = 1
    for (let p = e; p; p = p.parentElement) d *= parseFloat(cs(p).opacity)
    return d
  }
  // Flaeche unter dem Punkt, null ohne eine einzige Farbe, undefined wenn der Text dort nicht liegt
  const flaeche = (e, x, y) => {
    const stapel = D.elementsFromPoint(x, y),
      ab = stapel.indexOf(e)
    if (ab < 0) return undefined
    const lagen = []
    for (const p of stapel.slice(ab)) {
      const o = cs(p)
      if (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME|svg)$/.test(p.tagName) || p.ownerSVGElement) return null
      if (o.backgroundImage !== 'none' || o.mixBlendMode !== 'normal' || o.backdropFilter !== 'none') return null
      for (const s of ['::before', '::after']) {
        const q = getComputedStyle(p, s)
        if (q.content !== 'none' && q.position === 'absolute' && (q.backgroundImage !== 'none' || lies(q.backgroundColor)[3]) && parseFloat(q.width) > 40 && parseFloat(q.height) > 12) return null
      }
      const [r, g, b, al] = lies(o.backgroundColor),
        a = al * deckung(p)
      if (a) lagen.push([r, g, b, a])
      if (a > 0.99) break
    }
    return lagen.reduceRight((u, o) => ueber(o, u), [255, 255, 255])
  }
  const alles = D.createElement('style')
  alles.textContent = '*{pointer-events:auto!important}'
  D.head.append(alles)
  const oben = scrollY,
    kontrast = { gemessen: 0, unbestimmbar: 0, verdeckt: 0 }
  for (const e of texte) {
    const o = cs(e)
    if (versteckt(e) || e.matches(':disabled,[aria-disabled="true"]') || o.webkitBackgroundClip === 'text') continue
    if (!lesbar(e).length) continue
    scrollTo({ top: scrollY + R(e).top - innerHeight / 2, behavior: 'instant' })
    const z = lesbar(e)[0],
      x = z && z.left + z.width / 2
    // verdeckt: Textstelle liegt ausserhalb des Fensters (Wischband) oder unter etwas anderem
    const grund = z && x > 0 && x < V ? flaeche(e, x, z.top + z.height / 2) : undefined
    if (!grund) {
      kontrast[grund === null ? 'unbestimmbar' : 'verdeckt']++
      continue
    }
    kontrast.gemessen++
    const [r, g, b, al] = lies(o.webkitTextFillColor || o.color),
      a = hell(ueber([r, g, b, al * deckung(e)], grund)),
      u = hell(grund),
      k = (Math.max(a, u) + 0.05) / (Math.min(a, u) + 0.05),
      px = parseFloat(o.fontSize),
      soll = px >= 24 || (px >= 18.66 && o.fontWeight >= 700) ? 3 : 4.5
    if (k < soll - 0.05) melde('Kontrast zu schwach', e, k.toFixed(1) + ' statt ' + soll)
  }
  scrollTo({ top: oben, behavior: 'instant' })
  alles.remove()
  return { befunde: f, kontrast }
}
