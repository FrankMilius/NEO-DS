// AUTO-GENERATED from data/design-tokens.json — DO NOT EDIT DIRECTLY.
// Token Contract v2.0.0 — Theme Configurator App Data Model
// Generated: 2026-12-17

// ==========================================================================
// NEO Theme Configurator — Token Data Model (Generated)
// ==========================================================================
// 3-Tier Token System:
//   Level 1: Primitives (raw values)
//   Level 2: Semantic (intent-based)
//   Level 3: Component (usage-specific)
// ==========================================================================

// ---------------------------------------------------------------------------
// Level 1: Primitives
// ---------------------------------------------------------------------------

// --- Main Palettes (Brand) ---
export const primitiveColors = {
  "primary": {
    "label": "Graphit (Primary)",
    "base": "#909390",
    "shades": {
      "50": "#f9fbf9",
      "100": "#f1f3f1",
      "200": "#e4e6e4",
      "300": "#d2d4d2",
      "400": "#afb2af",
      "500": "#909390",
      "600": "#727572",
      "700": "#595c59",
      "800": "#414341",
      "900": "#292b29",
      "950": "#161816"
    },
    "alias": "{primitives.neutralleitern.graphit}"
  },
  "secondary": {
    "label": "Graphit (Secondary, vorerst gleich Primary)",
    "base": "#909390",
    "shades": {
      "50": "#f9fbf9",
      "100": "#f1f3f1",
      "200": "#e4e6e4",
      "300": "#d2d4d2",
      "400": "#afb2af",
      "500": "#909390",
      "600": "#727572",
      "700": "#595c59",
      "800": "#414341",
      "900": "#292b29",
      "950": "#161816"
    },
    "alias": "{primitives.neutralleitern.graphit}"
  },
  "accent": {
    "label": "Neo Lime",
    "base": "#37e93d",
    "shades": {
      "50": "#f0ffef",
      "100": "#d0ffcd",
      "200": "#a4ff9f",
      "300": "#61ff61",
      "400": "#3df643",
      "500": "#37e93d",
      "600": "#00c01a",
      "700": "#009612",
      "800": "#006f0a",
      "900": "#004904",
      "950": "#002801"
    },
    "alias": "{primitives.neutralleitern.lime}"
  }
}

// --- Supporting Palettes ---
export const supportingPalettes = {
  "neo-darkblue": {
    "label": "Neo Darkblue — Reserve fuer das Backend-Theme",
    "base": "#002049",
    "shades": {
      "100": "#ccd2db",
      "200": "#99a6b6",
      "300": "#667992",
      "400": "#334d6d",
      "500": "#002049",
      "600": "#001a3a",
      "700": "#00132c",
      "800": "#000d1d",
      "900": "#00060f",
      "950": "#000307"
    }
  },
  "neo-blue": {
    "label": "Neo Blue — Reserve fuer das Backend-Theme",
    "base": "#009ee3",
    "shades": {
      "100": "#ccecf9",
      "200": "#99d8f4",
      "300": "#66c5ee",
      "400": "#33b1e9",
      "500": "#009ee3",
      "600": "#007eb6",
      "700": "#005f88",
      "800": "#003f5b",
      "900": "#00202d",
      "950": "#001017"
    }
  },
  "chartreuse": {
    "label": "Chartreuse",
    "base": "#E6FF9E",
    "shades": {
      "100": "#faffec",
      "200": "#f5ffd8",
      "300": "#f0ffc5",
      "400": "#ebffb1",
      "500": "#E6FF9E",
      "600": "#b8cc7e",
      "700": "#8a995f",
      "800": "#5c663f",
      "900": "#2e3320",
      "950": "#171a10"
    }
  },
  "pink": {
    "label": "Pink",
    "base": "#FF53CB",
    "shades": {
      "100": "#ffddf5",
      "200": "#ffbaea",
      "300": "#ff98e0",
      "400": "#ff75d5",
      "500": "#FF53CB",
      "600": "#cc42a2",
      "700": "#99327a",
      "800": "#662151",
      "900": "#331129",
      "950": "#1a0814"
    }
  },
  "aqua": {
    "label": "Aqua",
    "base": "#C0E8E8",
    "shades": {
      "100": "#f2fafa",
      "200": "#e6f6f6",
      "300": "#d9f1f1",
      "400": "#cdeded",
      "500": "#C0E8E8",
      "600": "#9ababa",
      "700": "#738b8b",
      "800": "#4d5d5d",
      "900": "#262e2e",
      "950": "#131717"
    }
  },
  "cyan": {
    "label": "Cyan",
    "base": "#00FFFF",
    "shades": {
      "100": "#ccffff",
      "200": "#99ffff",
      "300": "#66ffff",
      "400": "#33ffff",
      "500": "#00FFFF",
      "600": "#00cccc",
      "700": "#009999",
      "800": "#006666",
      "900": "#003333",
      "950": "#001a1a"
    }
  },
  "burgundy": {
    "label": "Burgundy",
    "base": "#800020",
    "shades": {
      "100": "#e6ccd2",
      "200": "#cc99a6",
      "300": "#b36679",
      "400": "#99334d",
      "500": "#800020",
      "600": "#66001a",
      "700": "#4d0013",
      "800": "#33000d",
      "900": "#1a0006",
      "950": "#0d0003"
    }
  },
  "medien-gruen": {
    "label": "Medien Gruen",
    "base": "#99f5c0",
    "shades": {
      "100": "#ebfdf2",
      "200": "#d6fbe6",
      "300": "#c2f9d9",
      "400": "#adf7cd",
      "500": "#99f5c0",
      "600": "#7ac49a",
      "700": "#5c9373",
      "800": "#3d624d",
      "900": "#1f3126",
      "950": "#0f1913"
    }
  },
  "coral": {
    "label": "Coral",
    "base": "#e06060",
    "shades": {
      "100": "#f9dfdf",
      "200": "#f3bfbf",
      "300": "#eca0a0",
      "400": "#e68080",
      "500": "#e06060",
      "600": "#b34d4d",
      "700": "#863a3a",
      "800": "#5a2626",
      "900": "#2d1313",
      "950": "#160a0a"
    }
  },
  "mustard": {
    "label": "Mustard",
    "base": "#FFCE1B",
    "shades": {
      "100": "#fff5d1",
      "200": "#ffeba4",
      "300": "#ffe276",
      "400": "#ffd849",
      "500": "#FFCE1B",
      "600": "#cca516",
      "700": "#997c10",
      "800": "#66520b",
      "900": "#332905",
      "950": "#1a1503"
    }
  },
  "old-gold": {
    "label": "Old Gold",
    "base": "#CFB53B",
    "shades": {
      "100": "#f5f0d8",
      "200": "#ece1b1",
      "300": "#e2d389",
      "400": "#d9c462",
      "500": "#CFB53B",
      "600": "#a6912f",
      "700": "#7c6d23",
      "800": "#534818",
      "900": "#29240c",
      "950": "#151206"
    }
  },
  "dark-orange": {
    "label": "Dark Orange",
    "base": "#FF8C00",
    "shades": {
      "100": "#ffe8cc",
      "200": "#ffd199",
      "300": "#ffba66",
      "400": "#ffa333",
      "500": "#FF8C00",
      "600": "#cc7000",
      "700": "#995400",
      "800": "#663800",
      "900": "#331c00",
      "950": "#1a0e00"
    }
  }
}

// --- Foundation Palettes (Black / White Transparency) ---
export const foundationPalettes = {
  "black": {
    "label": "Foundation Black",
    "base": "#000000",
    "shades": {
      "10": "rgba(0,0,0,0.1)",
      "20": "rgba(0,0,0,0.2)",
      "30": "rgba(0,0,0,0.3)",
      "40": "rgba(0,0,0,0.4)",
      "50": "rgba(0,0,0,0.5)",
      "60": "rgba(0,0,0,0.6)",
      "70": "rgba(0,0,0,0.7)",
      "80": "rgba(0,0,0,0.8)",
      "90": "rgba(0,0,0,0.9)",
      "100": "#000000"
    }
  },
  "white": {
    "label": "Foundation White",
    "base": "#ffffff",
    "shades": {
      "10": "rgba(255,255,255,0.1)",
      "20": "rgba(255,255,255,0.2)",
      "30": "rgba(255,255,255,0.3)",
      "40": "rgba(255,255,255,0.4)",
      "50": "rgba(255,255,255,0.5)",
      "60": "rgba(255,255,255,0.6)",
      "70": "rgba(255,255,255,0.7)",
      "80": "rgba(255,255,255,0.8)",
      "90": "rgba(255,255,255,0.9)",
      "100": "#ffffff"
    }
  }
}

// --- Neutral Palette ---
export const neutralPalette = {
  "neutral": {
    "label": "Neutral",
    "base": "#7a7a7a",
    "shades": {
      "100": "#e4e4e4",
      "200": "#cacaca",
      "300": "#afafaf",
      "400": "#959595",
      "500": "#7a7a7a",
      "600": "#626262",
      "700": "#494949",
      "800": "#313131",
      "900": "#181818",
      "950": "#0c0c0c"
    }
  }
}

// --- Leitern (Markenbuch 04.2): sechs Papiere, zwei Reserveleitern, Forest, Lime ---
export const paperLadders = {
  "graphit": {
    "label": "Graphit",
    "base": "#909390",
    "shades": {
      "50": "#f9fbf9",
      "100": "#f1f3f1",
      "200": "#e4e6e4",
      "300": "#d2d4d2",
      "400": "#afb2af",
      "500": "#909390",
      "600": "#727572",
      "700": "#595c59",
      "800": "#414341",
      "900": "#292b29",
      "950": "#161816"
    }
  },
  "blau": {
    "label": "Blaustichig",
    "base": "#8a939d",
    "shades": {
      "50": "#f6fbff",
      "100": "#edf3f9",
      "200": "#e0e6ec",
      "300": "#cdd4dc",
      "400": "#aab2ba",
      "500": "#8a939d",
      "600": "#6c7680",
      "700": "#535c65",
      "800": "#3c434b",
      "900": "#252b31",
      "950": "#13181c"
    }
  },
  "beige": {
    "label": "Beige",
    "base": "#989185",
    "shades": {
      "50": "#fef9f2",
      "100": "#f6f2ea",
      "200": "#eae4dc",
      "300": "#d8d3ca",
      "400": "#b7b0a6",
      "500": "#989185",
      "600": "#7b7366",
      "700": "#615a4e",
      "800": "#474138",
      "900": "#2e2922",
      "950": "#1a1710"
    }
  },
  "salbei": {
    "label": "Salbei",
    "base": "#8d948d",
    "shades": {
      "50": "#f7fcf7",
      "100": "#eff4ef",
      "200": "#e2e7e1",
      "300": "#d0d5cf",
      "400": "#adb3ac",
      "500": "#8d948d",
      "600": "#6f776f",
      "700": "#565d56",
      "800": "#3e443e",
      "900": "#272c27",
      "950": "#151814"
    }
  },
  "ivory": {
    "label": "Ivory",
    "base": "#939386",
    "shades": {
      "50": "#fbfbf3",
      "100": "#f3f3ea",
      "200": "#e6e6dd",
      "300": "#d4d4ca",
      "400": "#b2b2a6",
      "500": "#939386",
      "600": "#757567",
      "700": "#5c5c4f",
      "800": "#434339",
      "900": "#2b2b23",
      "950": "#181810"
    }
  },
  "warm-taupe": {
    "label": "Warm Taupe",
    "base": "#9a9086",
    "shades": {
      "50": "#fff9f4",
      "100": "#f8f1eb",
      "200": "#ebe4dd",
      "300": "#dad2ca",
      "400": "#b8afa7",
      "500": "#9a9086",
      "600": "#7d7267",
      "700": "#63594f",
      "800": "#494139",
      "900": "#2f2923",
      "950": "#1c1611"
    }
  },
  "pearl-white": {
    "label": "Pearl White",
    "base": "#929292",
    "shades": {
      "50": "#fafafa",
      "100": "#f2f2f2",
      "200": "#e5e5e5",
      "300": "#d3d3d3",
      "400": "#b1b1b1",
      "500": "#929292",
      "600": "#747474",
      "700": "#5b5b5b",
      "800": "#424242",
      "900": "#2a2a2a",
      "950": "#171717"
    }
  },
  "mint": {
    "label": "Mint",
    "base": "#839b74",
    "shades": {
      "50": "#f3ffec",
      "100": "#e9f8e0",
      "200": "#dbecd1",
      "300": "#c8dabe",
      "400": "#a4b998",
      "500": "#839b74",
      "600": "#637d53",
      "700": "#4b633c",
      "800": "#36492b",
      "900": "#212f17",
      "950": "#0e1c05"
    }
  },
  "forest": {
    "label": "Forest",
    "base": "#497174",
    "shades": {
      "50": "#f3f6f6",
      "100": "#e7eced",
      "200": "#ced9da",
      "300": "#aabdbe",
      "400": "#799799",
      "500": "#497174",
      "600": "#29585c",
      "700": "#16494d",
      "800": "#0c4146",
      "900": "#082e31",
      "950": "#051d20"
    }
  },
  "lime": {
    "label": "Lime",
    "base": "#37e93d",
    "shades": {
      "50": "#f0ffef",
      "100": "#d0ffcd",
      "200": "#a4ff9f",
      "300": "#61ff61",
      "400": "#3df643",
      "500": "#37e93d",
      "600": "#00c01a",
      "700": "#009612",
      "800": "#006f0a",
      "900": "#004904",
      "950": "#002801"
    }
  }
}

// --- Papiere: Bereich, Charakter, Kanaele je Papier ---
export const papers = {
  "_notiz": "Die sechs Bereichspapiere aus Kapitel 04.2 (seit 09.09.2026 mit Mint fuer Wissen und Lernen, vorlaeufig). Ein Papier je Abschnitt, gesetzt als data-bg-paper auf <html>; Stufe 100 der Leiter ist das Papier. Namen = Schluessel in primitives.neutralleitern. bereiche = die Zuordnungstabelle aus 4.2 — eine Quelle fuer Website (Drupal-Feld field_bg_paper), PowerPoint-Master und Print.",
  "liste": [
    "graphit",
    "beige",
    "ivory",
    "warm-taupe",
    "pearl-white",
    "mint"
  ],
  "gruende": [
    "graphit.950",
    "forest.800"
  ],
  "stufe": 100,
  "attribut": "data-bg-paper",
  "bereiche": {
    "graphit": {
      "bereich": "Produkt und Funktion",
      "charakter": "neutral — das Produkt spricht selbst",
      "website": "Produkte",
      "praesentation": "Funktionsübersichten",
      "print": "Produktdatenblatt",
      "voreinstellung": true
    },
    "beige": {
      "bereich": "Lösung und Anwendung",
      "charakter": "einladend — hier kommt jemand mit einer Frage an",
      "website": "Lösungen",
      "praesentation": "Anwendungsfälle, Use Cases",
      "print": "Branchenflyer"
    },
    "ivory": {
      "bereich": "Menschen und Geschichten",
      "charakter": "andere erzählen, nicht wir",
      "website": "Inside",
      "praesentation": "Kundenstories, Referenzen",
      "print": "Magazin"
    },
    "warm-taupe": {
      "bereich": "Unternehmen",
      "charakter": "repräsentativ statt einladend",
      "website": "Unternehmen",
      "praesentation": "Über uns, Team",
      "print": "Imagebroschüre"
    },
    "pearl-white": {
      "bereich": "Zahlen und Konditionen",
      "charakter": "nichts soll eine Stimmung machen",
      "website": "Editionen & Preise",
      "praesentation": "Angebot, Projektablauf",
      "print": "Angebotsmappe"
    },
    "mint": {
      "bereich": "Wissen und Lernen",
      "charakter": "frisch — hier wird gelernt, nicht verkauft",
      "website": "Wissen, Akademie, Hilfe",
      "praesentation": "Schulung, Workshop",
      "print": "Leitfaden, Handout",
      "vorlaeufig": true
    }
  },
  "reserve": [
    "salbei",
    "blau"
  ]
}

// --- Praesentation: Folien-Grammatik (Bereich Praesentation) ---
export const praesentation = {
  "format": {
    "breite_zoll": 13.333,
    "hoehe_zoll": 7.5
  },
  "raster_mm": {
    "rand": 16,
    "steg": 8,
    "feld": 44.45,
    "felder": 6
  },
  "figma": {
    "format": {
      "breite": "1920px",
      "hoehe": "1080px"
    },
    "raster": {
      "rand": "80px",
      "feld": "260px",
      "steg": "40px",
      "felder": 6,
      "inhalt_breite": "1760px"
    },
    "zonen": {
      "kicker_y": "80px",
      "titel_y": "140px",
      "haarlinie_y": "300px",
      "inhalt_von_y": "330px",
      "inhalt_bis_y": "930px",
      "fuss_y": "980px"
    },
    "schrift": {
      "kicker": {
        "familie": "mono",
        "groesse": "22px"
      },
      "titel": {
        "familie": "heading",
        "groesse": "72px",
        "gewicht": 700
      },
      "text": {
        "familie": "body",
        "groesse": "34px"
      },
      "spalten": {
        "familie": "body",
        "groesse": "28px"
      }
    },
    "farbe": {
      "titel": "black.100",
      "text": "neutral.700",
      "mono": "graphit.600"
    }
  },
  "dichtestufen": {
    "vortrag": {
      "label": "Vortrag",
      "dateiname": "NEO-Master-Vortrag",
      "titelzone_mm": 40,
      "titel_pt": 36,
      "text_pt": 22,
      "kicker_pt": 11,
      "fuss_pt": 9,
      "woerter_max": 25
    },
    "versand": {
      "label": "Versand",
      "dateiname": "NEO-Master-Versand",
      "titelzone_mm": 32,
      "titel_pt": 30,
      "text_pt": 17,
      "kicker_pt": 10,
      "fuss_pt": 9,
      "woerter_max": null
    }
  },
  "status": {
    "bedeutung": {
      "gruen": "Im Plan",
      "gelb": "Maßnahme läuft",
      "rot": "Entscheidung nötig"
    },
    "hell": {
      "gruen": {
        "marke": "success.600",
        "text": "success.700"
      },
      "gelb": {
        "marke": "warning.600",
        "text": "warning.700"
      },
      "rot": {
        "marke": "danger.600",
        "text": "danger.700"
      }
    },
    "tief": {
      "gruen": {
        "marke": "success.500",
        "text": "success.500"
      },
      "gelb": {
        "marke": "warning.500",
        "text": "warning.500"
      },
      "rot": {
        "marke": "danger.500",
        "text": "danger.500"
      }
    }
  },
  "diagramm": {
    "farbfolge": [
      "graphit.400",
      "graphit.300",
      "graphit.200",
      "lime.500",
      "graphit.600",
      "graphit.700"
    ],
    "hervorhebung": "lime.500",
    "achse": "graphit.400",
    "beschriftung": "graphit.700"
  },
  "gruenfamilie": {
    "forest": {
      "quelle": "primitives.neutralleitern.forest"
    },
    "mint": {
      "quelle": "primitives.neutralleitern.mint"
    },
    "rollen": {
      "papier": "mint.100",
      "grund": "forest.800",
      "grund_tief": "forest.950",
      "signal": "lime.500",
      "text_auf_forest": [
        "mint.100",
        "lime.200",
        "graphit.100"
      ],
      "mono_auf_forest": "forest.300",
      "text_auf_mint": [
        "graphit.950",
        "forest.600"
      ],
      "mono_auf_mint": "forest.600",
      "flaeche_auf_mint": "mint.200",
      "flaeche_auf_forest": "forest.700"
    },
    "proportion": {
      "forest": [
        "forest.800",
        "mint.100",
        "lime.500"
      ],
      "mint": [
        "mint.100",
        "forest.800",
        "lime.500"
      ]
    }
  },
  "welten": {
    "menschen": {
      "ebene": "#f39100",
      "hell": "mustard.100",
      "satt": "dark-orange.500",
      "tief": "dark-orange.900"
    },
    "wissen": {
      "ebene": "#a1c513",
      "hell": "mint.100",
      "satt": "lime.500",
      "tief": "forest.800"
    },
    "systeme": {
      "ebene": "#e5007d",
      "hell": "pink.100",
      "satt": "pink.500",
      "tief": "burgundy.500"
    },
    "daten": {
      "ebene": "#009ee3",
      "hell": "neo-blue.100",
      "satt": "neo-blue.500",
      "tief": "neo-darkblue.500"
    }
  },
  "papiere": {
    "liste": [
      "graphit",
      "beige",
      "ivory",
      "warm-taupe",
      "pearl-white",
      "mint"
    ],
    "gruende": [
      "graphit.950",
      "forest.800"
    ],
    "stufe": 100,
    "attribut": "data-bg-paper",
    "bereiche": {
      "graphit": {
        "bereich": "Produkt und Funktion",
        "charakter": "neutral — das Produkt spricht selbst",
        "website": "Produkte",
        "praesentation": "Funktionsübersichten",
        "print": "Produktdatenblatt",
        "voreinstellung": true
      },
      "beige": {
        "bereich": "Lösung und Anwendung",
        "charakter": "einladend — hier kommt jemand mit einer Frage an",
        "website": "Lösungen",
        "praesentation": "Anwendungsfälle, Use Cases",
        "print": "Branchenflyer"
      },
      "ivory": {
        "bereich": "Menschen und Geschichten",
        "charakter": "andere erzählen, nicht wir",
        "website": "Inside",
        "praesentation": "Kundenstories, Referenzen",
        "print": "Magazin"
      },
      "warm-taupe": {
        "bereich": "Unternehmen",
        "charakter": "repräsentativ statt einladend",
        "website": "Unternehmen",
        "praesentation": "Über uns, Team",
        "print": "Imagebroschüre"
      },
      "pearl-white": {
        "bereich": "Zahlen und Konditionen",
        "charakter": "nichts soll eine Stimmung machen",
        "website": "Editionen & Preise",
        "praesentation": "Angebot, Projektablauf",
        "print": "Angebotsmappe"
      },
      "mint": {
        "bereich": "Wissen und Lernen",
        "charakter": "frisch — hier wird gelernt, nicht verkauft",
        "website": "Wissen, Akademie, Hilfe",
        "praesentation": "Schulung, Workshop",
        "print": "Leitfaden, Handout",
        "vorlaeufig": true
      }
    },
    "reserve": [
      "salbei",
      "blau"
    ]
  }
}

// --- Fluide Schriftskala (Typografie-Editor) ---
export const typographyScale = {
  "fluid": {
    "viewport_min": 320,
    "viewport_max": 1920,
    "base_min_px": 16,
    "base_max_px": 18,
    "ratio_min": 1.15,
    "ratio_max": 1.2,
    "fixed_steps": {
      "2xs": {
        "min": 14,
        "max": 14
      },
      "xs": {
        "min": 14,
        "max": 15
      },
      "sm": {
        "min": 14,
        "max": 16
      }
    }
  },
  "floor_px": 12,
  "semantic_steps": {
    "2xs": -3,
    "xs": -2,
    "sm": -1,
    "base": 0,
    "lg": 1,
    "xl": 2,
    "2xl": 3,
    "3xl": 4,
    "4xl": 5,
    "5xl": 6,
    "6xl": 7,
    "7xl": 8,
    "8xl": 9,
    "9xl": 10
  },
  "semantic_sizes_px": {
    "2xs": {
      "min": 14,
      "max": 14
    },
    "xs": {
      "min": 14,
      "max": 15
    },
    "sm": {
      "min": 14,
      "max": 16
    },
    "base": {
      "min": 16,
      "max": 18
    },
    "lg": {
      "min": 18.4,
      "max": 21.6
    },
    "xl": {
      "min": 21.16,
      "max": 25.92
    },
    "2xl": {
      "min": 24.334,
      "max": 31.104
    },
    "3xl": {
      "min": 27.984,
      "max": 37.325
    },
    "4xl": {
      "min": 32.182,
      "max": 44.79
    },
    "5xl": {
      "min": 37.009,
      "max": 53.748
    },
    "6xl": {
      "min": 42.56,
      "max": 64.497
    },
    "7xl": {
      "min": 48.944,
      "max": 77.397
    },
    "8xl": {
      "min": 56.286,
      "max": 92.876
    },
    "9xl": {
      "min": 64.729,
      "max": 111.451
    }
  },
  "line_height": {
    "tight": 1.05,
    "heading": 1.15,
    "body": 1.6
  },
  "mappings": {
    "heading": {
      "xxs": "base",
      "xs": "lg",
      "s": "xl",
      "m": "2xl",
      "l": "3xl",
      "xl": "4xl"
    },
    "paragraph": {
      "s": "xs",
      "m": "sm",
      "l": "base",
      "xl": "lg"
    },
    "display": {
      "s": {
        "min_rem": 1.5,
        "max_rem": 2
      },
      "m": {
        "min_rem": 2.25,
        "max_rem": 3
      },
      "l": {
        "min_rem": 3,
        "max_rem": 4
      }
    }
  },
  "roles": {
    "display": {
      "s": {
        "font_size": "clamp(1.5rem, 1.4rem + 0.5vw, 2rem)",
        "line_height": "calc(clamp(1.5rem, 1.4rem + 0.5vw, 2rem) * 1.15)",
        "letter_spacing": "-0.02em"
      },
      "m": {
        "font_size": "clamp(2.25rem, 2.1rem + 0.75vw, 3rem)",
        "line_height": "calc(clamp(2.25rem, 2.1rem + 0.75vw, 3rem) * 1.15)",
        "letter_spacing": "-0.02em"
      },
      "l": {
        "font_size": "clamp(3rem, 2.8rem + 1vw, 4rem)",
        "line_height": "calc(clamp(3rem, 2.8rem + 1vw, 4rem) * 1.15)",
        "letter_spacing": "-0.02em"
      },
      "xl": {
        "font_size": "clamp(3.5rem, 3.2rem + 1.5vw, 5rem)",
        "line_height": "calc(clamp(3.5rem, 3.2rem + 1.5vw, 5rem) * 1.15)",
        "letter_spacing": "-0.03em"
      },
      "2xl": {
        "font_size": "clamp(4rem, 3.6rem + 2vw, 6rem)",
        "line_height": "calc(clamp(4rem, 3.6rem + 2vw, 6rem) * 1.15)",
        "letter_spacing": "-0.03em"
      }
    },
    "heading": {
      "xxs": {
        "font_size": "var(--fs-base)",
        "line_height": "calc(var(--fs-base) * 1.15)",
        "letter_spacing": "0"
      },
      "xs": {
        "font_size": "var(--fs-lg)",
        "line_height": "calc(var(--fs-lg) * 1.15)",
        "letter_spacing": "0"
      },
      "s": {
        "font_size": "var(--fs-xl)",
        "line_height": "calc(var(--fs-xl) * 1.15)",
        "letter_spacing": "-0.01em"
      },
      "m": {
        "font_size": "var(--fs-2xl)",
        "line_height": "calc(var(--fs-2xl) * 1.15)",
        "letter_spacing": "-0.01em"
      },
      "l": {
        "font_size": "var(--fs-3xl)",
        "line_height": "calc(var(--fs-3xl) * 1.15)",
        "letter_spacing": "-0.02em"
      },
      "xl": {
        "font_size": "var(--fs-4xl)",
        "line_height": "calc(var(--fs-4xl) * 1.15)",
        "letter_spacing": "-0.02em"
      },
      "2xl": {
        "font_size": "var(--fs-5xl)",
        "line_height": "calc(var(--fs-5xl) * 1.15)",
        "letter_spacing": "-0.02em"
      }
    },
    "paragraph": {
      "xs": {
        "font_size": "var(--fs-2xs)",
        "line_height": "calc(var(--fs-2xs) * 1.6)",
        "letter_spacing": "0.01em"
      },
      "s": {
        "font_size": "var(--fs-xs)",
        "line_height": "calc(var(--fs-xs) * 1.6)",
        "letter_spacing": "0"
      },
      "m": {
        "font_size": "var(--fs-sm)",
        "line_height": "calc(var(--fs-sm) * 1.6)",
        "letter_spacing": "0"
      },
      "l": {
        "font_size": "var(--fs-base)",
        "line_height": "calc(var(--fs-base) * 1.6)",
        "letter_spacing": "0"
      },
      "xl": {
        "font_size": "var(--fs-lg)",
        "line_height": "calc(var(--fs-lg) * 1.6)",
        "letter_spacing": "0"
      }
    }
  },
  "tracking": {
    "tighter": "-0.03em",
    "tight": "-0.02em",
    "snug": "-0.01em",
    "normal": "0em",
    "wide": "0.02em",
    "wider": "0.05em",
    "widest": "0.1em",
    "ultra": "0.2em"
  }
}

// --- System Palettes (Feedback / Status with shade scales) ---
export const systemPalettes = {
  "neutral": {
    "label": "Neutral",
    "base": "#7a7a7a",
    "shades": {
      "100": "#e4e4e4",
      "200": "#cacaca",
      "300": "#afafaf",
      "400": "#959595",
      "500": "#7a7a7a",
      "600": "#626262",
      "700": "#494949",
      "800": "#313131",
      "900": "#181818",
      "950": "#0c0c0c"
    }
  },
  "info": {
    "label": "Info",
    "base": "#4589ff",
    "shades": {
      "100": "#dae7ff",
      "200": "#b5d0ff",
      "300": "#8fb8ff",
      "400": "#6aa1ff",
      "500": "#4589ff",
      "600": "#376ecc",
      "700": "#295299",
      "800": "#1c3766",
      "900": "#0e1b33",
      "950": "#070e1a"
    }
  },
  "success": {
    "label": "Success",
    "base": "#24a148",
    "shades": {
      "100": "#d3ecda",
      "200": "#a7d9b6",
      "300": "#7cc791",
      "400": "#50b46d",
      "500": "#24a148",
      "600": "#1d813a",
      "700": "#16612b",
      "800": "#0e401d",
      "900": "#07200e",
      "950": "#041007"
    }
  },
  "warning": {
    "label": "Warning",
    "base": "#d4a400",
    "shades": {
      "100": "#f6edcc",
      "200": "#eedb99",
      "300": "#e5c866",
      "400": "#ddb633",
      "500": "#d4a400",
      "600": "#aa8300",
      "700": "#7f6200",
      "800": "#554200",
      "900": "#2a2100",
      "950": "#151000"
    }
  },
  "danger": {
    "label": "Danger",
    "base": "#fa4d56",
    "shades": {
      "100": "#fedbdd",
      "200": "#fdb8bb",
      "300": "#fc949a",
      "400": "#fb7178",
      "500": "#fa4d56",
      "600": "#c83e45",
      "700": "#962e34",
      "800": "#641f22",
      "900": "#320f11",
      "950": "#190809"
    }
  }
}

// ---------------------------------------------------------------------------
// Level 2: Semantic Tokens (all 4 themes)
// ---------------------------------------------------------------------------

export const semanticTokenGroups = [
  {
    "id": "text",
    "label": "Text",
    "icon": "typography",
    "tokens": [
      {
        "id": "text-primary",
        "label": "Primary Text",
        "description": "Haupt-Textfarbe für Überschriften, Body-Text und Labels. Höchster Kontrast."
      },
      {
        "id": "text-secondary",
        "label": "Secondary Text",
        "description": "Ergänzender Text: Untertitel, Beschreibungen, Metadaten. Mittlerer Kontrast."
      },
      {
        "id": "text-tertiary",
        "label": "Tertiary Text",
        "description": "Dezenter Text: Platzhalter, Hilfstexte, deaktivierte Labels. Niedriger Kontrast."
      },
      {
        "id": "text-inverse",
        "label": "Inverse Text",
        "description": "Text auf dunklen/invertierten Flächen (z.B. Banner, Footer, Tooltips)."
      },
      {
        "id": "text-disabled",
        "label": "Disabled Text",
        "description": "Deaktivierter Text in Formularen, Buttons und Listen."
      },
      {
        "id": "text-on-interactive",
        "label": "On Interactive",
        "description": "Text auf interaktiven Flächen (Primary Buttons, aktive Tabs, Selected States)."
      },
      {
        "id": "text-link",
        "label": "Link",
        "description": "Standard-Linkfarbe in Fließtext und Navigation."
      },
      {
        "id": "text-link-hover",
        "label": "Link Hover",
        "description": "Linkfarbe bei Hover — leicht abgedunkelt/aufgehellt für visuelles Feedback."
      },
      {
        "id": "text-success",
        "label": "Success Text",
        "description": "Erfolgsmeldungen, Validierungs-Hinweise, positive Status-Labels."
      },
      {
        "id": "text-danger",
        "label": "Danger Text",
        "description": "Fehlermeldungen, Pflichtfeld-Hinweise, negative Status-Labels."
      },
      {
        "id": "text-warning",
        "label": "Warning Text",
        "description": "Warnhinweise, Achtung-Labels, eingeschränkte Verfügbarkeit."
      },
      {
        "id": "text-info",
        "label": "Info Text",
        "description": "Informationshinweise, Hilfe-Texte, neutrale Status-Labels."
      },
      {
        "id": "text-accent",
        "label": "Accent Text",
        "description": "Akzent-/Markentextfarbe (z.B. grüner Akzent-Text). Kontrastsicher pro Theme — NICHT die Akzentfläche (background-accent)."
      }
    ]
  },
  {
    "id": "background",
    "label": "Background",
    "icon": "layout",
    "tokens": [
      {
        "id": "background-base",
        "label": "Base",
        "description": "Haupt-Hintergrund der Seite (body). Basis für alle Inhalte."
      },
      {
        "id": "background-secondary",
        "label": "Secondary",
        "description": "Zweite Ebene: Sidebar, Karten-Hintergründe, Formular-Bereiche."
      },
      {
        "id": "background-tertiary",
        "label": "Tertiary",
        "description": "Dritte Ebene: Hover-Zustände, deaktivierte Felder, Tabellenstreifen."
      },
      {
        "id": "background-quaternary",
        "label": "Quaternary",
        "description": "Vierte Ebene: Trennlinien, Input-Divider, subtile Hervorhebungen."
      },
      {
        "id": "background-inverse",
        "label": "Inverse",
        "description": "Invertierter Hintergrund für Banner, Tooltips, Dropdown-Hervorhebungen."
      },
      {
        "id": "background-disabled",
        "label": "Disabled",
        "description": "Hintergrund deaktivierter Felder und Buttons."
      },
      {
        "id": "background-hover",
        "label": "Hover",
        "description": "Hover-Fläche für Listeneinträge, Menüpunkte, Tabellenzeilen."
      },
      {
        "id": "background-active",
        "label": "Active",
        "description": "Aktiver/gedrückter Zustand von Flächen (Buttons, Tabs, Menüpunkte)."
      },
      {
        "id": "background-accent",
        "label": "Accent",
        "description": "Akzent-Hintergrund für Badges, Tags, hervorgehobene Bereiche."
      },
      {
        "id": "background-accent-secondary",
        "label": "Accent Secondary",
        "description": "Sekundärer Akzent: alternative Badge-Farbe, Kategorie-Markierungen."
      },
      {
        "id": "background-success",
        "label": "Success BG",
        "description": "Hintergrund für Erfolgs-Alerts, validierte Formularfelder, Status-Indikatoren."
      },
      {
        "id": "background-danger",
        "label": "Danger BG",
        "description": "Hintergrund für Fehler-Alerts, ungültige Formularfelder, Warnbereiche."
      },
      {
        "id": "background-warning",
        "label": "Warning BG",
        "description": "Hintergrund für Warn-Alerts, Hinweisbanner, eingeschränkte Zustände."
      },
      {
        "id": "background-info",
        "label": "Info BG",
        "description": "Hintergrund für Info-Alerts, Hinweiskästen, Hilfe-Bereiche."
      }
    ]
  },
  {
    "id": "paper",
    "label": "Papier",
    "icon": "file",
    "tokens": [
      {
        "id": "paper",
        "label": "Papier (aktiv)",
        "description": "Die Grundfläche der Seite: Stufe 100 der aktiven Leiter. Gewählt über data-bg-paper auf <html>; im dunklen Thema Graphit 950. background-base zeigt darauf."
      },
      {
        "id": "paper-graphit",
        "label": "Papier Graphit",
        "description": "Produkt und Funktion — Voreinstellung. #f1f3f1"
      },
      {
        "id": "paper-beige",
        "label": "Papier Beige",
        "description": "Lösung und Anwendung — einladend. #f6f2ea"
      },
      {
        "id": "paper-ivory",
        "label": "Papier Ivory",
        "description": "Menschen und Geschichten — andere erzählen. #f3f3ea"
      },
      {
        "id": "paper-warm-taupe",
        "label": "Papier Warm Taupe",
        "description": "Unternehmen — repräsentativ. #f8f1eb"
      },
      {
        "id": "paper-pearl-white",
        "label": "Papier Pearl White",
        "description": "Zahlen und Konditionen — kein Unterton. #f2f2f2"
      },
      {
        "id": "paper-mint",
        "label": "Papier Mint",
        "description": "Wissen und Lernen — frisch. #e9f8e0 (vorläufige Zuordnung, 09.09.2026)"
      }
    ]
  },
  {
    "id": "border",
    "label": "Border",
    "icon": "square",
    "tokens": [
      {
        "id": "border-primary",
        "label": "Primary",
        "description": "Standard-Rahmenfarbe für Inputs, Karten, Trennlinien. Mittlerer Kontrast."
      },
      {
        "id": "border-secondary",
        "label": "Secondary",
        "description": "Dezenter Rahmen: Abschnitte, Divider, inaktive Elemente. Niedriger Kontrast."
      },
      {
        "id": "border-strong",
        "label": "Strong",
        "description": "Starker Rahmen: fokussierte Inputs, aktive Tabs, hervorgehobene Karten."
      },
      {
        "id": "border-inverse",
        "label": "Inverse",
        "description": "Rahmen auf dunklen Flächen (Tooltip-Borders, inverse Karten)."
      },
      {
        "id": "border-disabled",
        "label": "Disabled",
        "description": "Rahmen deaktivierter Inputs und Buttons."
      },
      {
        "id": "border-success",
        "label": "Success",
        "description": "Rahmen für Erfolgs-Indikatoren, validierte Felder."
      },
      {
        "id": "border-danger",
        "label": "Danger",
        "description": "Rahmen für Fehler-Indikatoren, ungültige Felder."
      },
      {
        "id": "border-warning",
        "label": "Warning",
        "description": "Rahmen für Warn-Indikatoren, Achtung-Felder."
      },
      {
        "id": "border-info",
        "label": "Info",
        "description": "Rahmen für Info-Indikatoren, Hinweis-Felder."
      }
    ]
  },
  {
    "id": "interactive",
    "label": "Interactive",
    "icon": "click",
    "tokens": [
      {
        "id": "interactive-default",
        "label": "Default",
        "description": "Grundfarbe aller primären interaktiven Elemente: Buttons, Links, Toggles, Checkboxen."
      },
      {
        "id": "interactive-hover",
        "label": "Hover",
        "description": "Hover-Zustand interaktiver Elemente — leicht abweichend für visuelles Feedback."
      },
      {
        "id": "interactive-active",
        "label": "Active",
        "description": "Aktiver/gedrückter Zustand interaktiver Elemente."
      },
      {
        "id": "interactive-visited",
        "label": "Visited",
        "description": "Bereits besuchte Links — visuell abgesetzt von Standard-Links."
      },
      {
        "id": "interactive-focus",
        "label": "Focus",
        "description": "Fokus-Ring-Farbe für Tastatur-Navigation (alle fokussierbaren Elemente)."
      }
    ]
  },
  {
    "id": "feedback",
    "label": "Feedback",
    "icon": "alert-circle",
    "tokens": [
      {
        "id": "feedback-info",
        "label": "Info",
        "description": "Farbe für Info-Icons, Badges und Status-Symbole in Feedback-Komponenten."
      },
      {
        "id": "feedback-success",
        "label": "Success",
        "description": "Farbe für Erfolgs-Icons, Checkmarks und positive Status-Symbole."
      },
      {
        "id": "feedback-warning",
        "label": "Warning",
        "description": "Farbe für Warn-Icons, Ausrufezeichen und Achtung-Symbole."
      },
      {
        "id": "feedback-danger",
        "label": "Danger",
        "description": "Farbe für Fehler-Icons, X-Symbole und negative Status-Symbole."
      }
    ]
  },
  {
    "id": "layer",
    "label": "Surface / Layer",
    "icon": "stack-2",
    "tokens": [
      {
        "id": "layer-01",
        "label": "Surface 01",
        "description": "Erste Oberflächen-Ebene: Karten, Panels, Sidebar-Hintergrund auf base."
      },
      {
        "id": "layer-02",
        "label": "Surface 02",
        "description": "Zweite Oberflächen-Ebene: Elemente auf layer-01 (z.B. Input in einer Karte)."
      },
      {
        "id": "layer-03",
        "label": "Surface 03",
        "description": "Dritte Oberflächen-Ebene: verschachtelte Elemente (z.B. Dropdown in Modal)."
      }
    ]
  },
  {
    "id": "on-color",
    "label": "On-Color",
    "icon": "contrast",
    "tokens": [
      {
        "id": "on-surface",
        "label": "On Surface",
        "description": "Textfarbe auf neutralen Oberflächen (base, secondary, tertiary)."
      },
      {
        "id": "on-layer-01",
        "label": "On Layer 01",
        "description": "Textfarbe auf layer-01 Oberflächen (Karten, Panels)."
      },
      {
        "id": "on-layer-02",
        "label": "On Layer 02",
        "description": "Textfarbe auf layer-02 Oberflächen (verschachtelte Elemente)."
      },
      {
        "id": "on-accent",
        "label": "On Accent",
        "description": "Textfarbe auf Akzent-Hintergründen (accent Badges, Tags)."
      },
      {
        "id": "on-success",
        "label": "On Success",
        "description": "Textfarbe auf Erfolgs-Hintergründen (Alerts, Status-Karten)."
      },
      {
        "id": "on-warning",
        "label": "On Warning",
        "description": "Textfarbe auf Warn-Hintergründen (Alerts, Hinweisbanner)."
      },
      {
        "id": "on-danger",
        "label": "On Danger",
        "description": "Textfarbe auf Fehler-Hintergründen (Alerts, Fehlerkarten)."
      },
      {
        "id": "on-info",
        "label": "On Info",
        "description": "Textfarbe auf Info-Hintergründen (Alerts, Hinweiskästen)."
      }
    ]
  },
  {
    "id": "surface",
    "label": "Flächen",
    "icon": "layout",
    "tokens": [
      {
        "id": "surface-stage",
        "label": "Bühne",
        "description": "Der Grund, auf dem Karten liegen. Modell C, Website."
      },
      {
        "id": "surface-card",
        "label": "Karte",
        "description": "Was auf der Bühne liegt. Getrennt durch Rahmen, nicht durch Füllung."
      },
      {
        "id": "surface-base",
        "label": "Grund",
        "description": "Modell A, Anwendung: die unterste Ebene."
      },
      {
        "id": "surface-01",
        "label": "Ebene 01",
        "description": "Erste Schachtelung."
      },
      {
        "id": "surface-02",
        "label": "Ebene 02",
        "description": "Zweite Schachtelung."
      },
      {
        "id": "surface-03",
        "label": "Ebene 03",
        "description": "Dritte Schachtelung."
      },
      {
        "id": "surface-sunken",
        "label": "Vertiefung",
        "description": "Eingelassene Fläche, etwa hinter einem Bildplatzhalter."
      }
    ]
  },
  {
    "id": "accent",
    "label": "Akzent",
    "icon": "sparkles",
    "tokens": [
      {
        "id": "accent-surface",
        "label": "Akzentfläche",
        "description": "Die Marke. Markiert die eine Handlung, die zählt."
      },
      {
        "id": "accent-surface-hover",
        "label": "Akzent überfahren",
        "description": "Im Hellen dunkler, im Dunkeln heller — immer vom Grund weg."
      },
      {
        "id": "accent-surface-active",
        "label": "Akzent gedrückt"
      },
      {
        "id": "accent-on",
        "label": "Schrift auf Akzent",
        "description": "Schwarz: der Markenwert ist zu hell für weiße Schrift."
      },
      {
        "id": "accent-line",
        "label": "Akzentlinie",
        "description": "Rahmen und Unterstrich. Erfüllt 3:1 nach WCAG 1.4.11."
      },
      {
        "id": "accent-underline",
        "label": "Akzent-Unterstrich",
        "description": "Unterstrich unter Schrift. Trägt den Markenwert — sein Signal ist sein Vorhandensein, nicht sein Kontrast. Für Rahmen gilt das nicht, dafür gibt es Akzentlinie."
      },
      {
        "id": "accent-text",
        "label": "Akzentschrift",
        "description": "Nur wo Schrift zwingend im Akzent stehen muss."
      }
    ]
  },
  {
    "id": "border-roles",
    "label": "Rahmen nach Aufgabe",
    "icon": "border-style",
    "tokens": [
      {
        "id": "border-subtle",
        "label": "Trennlinie",
        "description": "Gliedert. Von WCAG 1.4.11 ausgenommen, darf blass sein."
      },
      {
        "id": "border-control",
        "label": "Bedienrahmen",
        "description": "Macht ein Bedienelement erkennbar. Erfüllt 3:1 in beiden Themen."
      },
      {
        "id": "border-emphasis",
        "label": "Betonter Rahmen",
        "description": "Hervorhebung, höchster Kontrast."
      }
    ]
  },
  {
    "id": "elevation",
    "label": "Erhebung",
    "icon": "shadow",
    "tokens": [
      {
        "id": "elevation-0",
        "label": "Liegt auf",
        "description": "Keine Erhebung."
      },
      {
        "id": "elevation-1",
        "label": "Erhebung 1",
        "description": "Karte in Ruhe."
      },
      {
        "id": "elevation-2",
        "label": "Erhebung 2",
        "description": "Karte berührt, Screenshot."
      },
      {
        "id": "elevation-3",
        "label": "Erhebung 3",
        "description": "Dialog, Menü."
      }
    ]
  },
  {
    "id": "focus",
    "label": "Fokus",
    "icon": "target",
    "tokens": [
      {
        "id": "focus-inner",
        "label": "Fokus innen",
        "description": "Dunkler Innenring — trägt auf hellen Flächen."
      },
      {
        "id": "focus-outer",
        "label": "Fokus außen",
        "description": "Heller Außenring — trägt auf dunklen Flächen und auf dem Akzentknopf."
      }
    ]
  }
]

// Default semantic values for all 4 themes
export const semanticDefaults = {
  "neo-light": {
    "paper": "#f1f3f1",
    "background-base": "#f1f3f1",
    "background-secondary": "#e4e6e4",
    "background-tertiary": "#d2d4d2",
    "background-quaternary": "#afb2af",
    "background-quinary": "#909390",
    "background-hover": "#e4e6e4",
    "background-active": "#d2d4d2",
    "background-disabled": "#e4e6e4",
    "background-inverse": "#161816",
    "surface-elevated": "#ffffff",
    "background-skeleton": "#e4e6e4",
    "background-skeleton-element": "#d2d4d2",
    "background-overlay": "#1618168c",
    "background-transparency-low": "#1618160a",
    "background-transparency-mid": "#16181614",
    "layer-01": "#ffffff",
    "layer-02": "#f1f3f1",
    "layer-03": "#ffffff",
    "text-primary": "#161816",
    "text-secondary": "#595c59",
    "text-tertiary": "#595c59",
    "text-disabled": "#909390",
    "text-inverse": "#f9fbf9",
    "text-difference": "#ffffff",
    "text-transparency-low": "#1618168c",
    "text-transparency-mid": "#161816bf",
    "text-link": "#161816",
    "text-link-hover": "#414341",
    "interactive-default": "#292b29",
    "interactive-hover": "#414341",
    "interactive-active": "#161816",
    "interactive-visited": "#414341",
    "interactive-focus": "#161816",
    "text-on-interactive": "#f9fbf9",
    "background-accent": "#37e93d",
    "background-accent-secondary": "#00c01a",
    "on-accent": "#000000",
    "accent-underline": "#37e93d",
    "text-accent": "#006f0a",
    "border-primary": "#d2d4d2",
    "border-secondary": "#e4e6e4",
    "border-hairline": "#e4e6e4",
    "border-mid-dark": "#727572",
    "border-disabled": "#e4e6e4",
    "border-strong": "#161816",
    "border-inverse": "#ffffff",
    "border-control": "#727572",
    "feedback-success": "#24a148",
    "feedback-warning": "#d4a400",
    "feedback-danger": "#fa4d56",
    "feedback-info": "#4589ff",
    "text-success": "#00717a",
    "text-warning": "#92500a",
    "text-danger": "#a31f1f",
    "text-info": "#2563eb",
    "border-success": "#00717a",
    "border-warning": "#92500a",
    "border-danger": "#a31f1f",
    "border-info": "#2563eb",
    "background-success": "#dbfcff",
    "background-warning": "#fff2e8",
    "background-danger": "#fff1ef",
    "background-info": "#eff5ff",
    "on-success": "#000000",
    "on-warning": "#000000",
    "on-danger": "#000000",
    "on-info": "#000000",
    "on-surface": "#161816",
    "on-layer-01": "#161816",
    "on-layer-02": "#161816",
    "scrollbar-track": "#f1f3f1",
    "scrollbar-thumb": "#afb2af",
    "selection-bg": "#37e93d",
    "selection-color": "#000000",
    "paper-graphit": "#f1f3f1",
    "paper-beige": "#f6f2ea",
    "paper-ivory": "#f3f3ea",
    "paper-warm-taupe": "#f8f1eb",
    "paper-pearl-white": "#f2f2f2",
    "paper-mint": "#e9f8e0",
    "surface-stage": "#f1f3f1",
    "surface-card": "#ffffff",
    "surface-base": "#ffffff",
    "surface-01": "#f9fbf9",
    "surface-02": "#f1f3f1",
    "surface-03": "#e4e6e4",
    "surface-sunken": "#f1f3f1",
    "border-subtle": "#e4e6e4",
    "border-emphasis": "#161816",
    "accent-surface": "#37e93d",
    "accent-surface-hover": "#00c01a",
    "accent-surface-active": "#009612",
    "accent-on": "#000000",
    "accent-line": "#009612",
    "accent-text": "#006f0a",
    "focus-inner": "#161816",
    "focus-outer": "#f9fbf9"
  },
  "neo-dark": {
    "paper": "#161816",
    "background-base": "#161816",
    "background-secondary": "#292b29",
    "background-tertiary": "#414341",
    "background-quaternary": "#595c59",
    "background-quinary": "#727572",
    "background-hover": "#292b29",
    "background-active": "#414341",
    "background-disabled": "#414341",
    "background-inverse": "#f9fbf9",
    "surface-elevated": "#292b29",
    "background-skeleton": "#414341",
    "background-skeleton-element": "#595c59",
    "background-overlay": "#000000b3",
    "background-transparency-low": "#f9fbf90f",
    "background-transparency-mid": "#f9fbf91f",
    "layer-01": "#292b29",
    "layer-02": "#414341",
    "layer-03": "#595c59",
    "text-primary": "#f1f3f1",
    "text-secondary": "#afb2af",
    "text-tertiary": "#909390",
    "text-disabled": "#727572",
    "text-inverse": "#161816",
    "text-difference": "#ffffff",
    "text-transparency-low": "#f9fbf98c",
    "text-transparency-mid": "#f9fbf9bf",
    "text-link": "#f1f3f1",
    "text-link-hover": "#ffffff",
    "interactive-default": "#f1f3f1",
    "interactive-hover": "#ffffff",
    "interactive-active": "#d2d4d2",
    "interactive-visited": "#d2d4d2",
    "interactive-focus": "#f9fbf9",
    "text-on-interactive": "#161816",
    "background-accent": "#37e93d",
    "background-accent-secondary": "#3df643",
    "on-accent": "#000000",
    "accent-underline": "#37e93d",
    "text-accent": "#37e93d",
    "border-primary": "#414341",
    "border-secondary": "#414341",
    "border-hairline": "#414341",
    "border-mid-dark": "#727572",
    "border-disabled": "#414341",
    "border-strong": "#f9fbf9",
    "border-inverse": "#161816",
    "border-control": "#727572",
    "feedback-success": "#24a148",
    "feedback-warning": "#d4a400",
    "feedback-danger": "#fa4d56",
    "feedback-info": "#4589ff",
    "text-success": "#0098a4",
    "text-warning": "#e0a94e",
    "text-danger": "#f08a8a",
    "text-info": "#60a5fa",
    "border-success": "#0098a4",
    "border-warning": "#e0a94e",
    "border-danger": "#f08a8a",
    "border-info": "#60a5fa",
    "background-success": "#002124",
    "background-warning": "#261904",
    "background-danger": "#2c1414",
    "background-info": "#0e1c2e",
    "on-success": "#000000",
    "on-warning": "#000000",
    "on-danger": "#000000",
    "on-info": "#000000",
    "on-surface": "#f1f3f1",
    "on-layer-01": "#f1f3f1",
    "on-layer-02": "#f1f3f1",
    "scrollbar-track": "#292b29",
    "scrollbar-thumb": "#595c59",
    "selection-bg": "#37e93d",
    "selection-color": "#000000",
    "paper-graphit": "#f1f3f1",
    "paper-beige": "#f6f2ea",
    "paper-ivory": "#f3f3ea",
    "paper-warm-taupe": "#f8f1eb",
    "paper-pearl-white": "#f2f2f2",
    "paper-mint": "#e9f8e0",
    "surface-stage": "#161816",
    "surface-card": "#292b29",
    "surface-base": "#161816",
    "surface-01": "#292b29",
    "surface-02": "#414341",
    "surface-03": "#595c59",
    "surface-sunken": "#000000",
    "border-subtle": "#414341",
    "border-emphasis": "#f9fbf9",
    "accent-surface": "#37e93d",
    "accent-surface-hover": "#3df643",
    "accent-surface-active": "#3df643",
    "accent-on": "#000000",
    "accent-line": "#00c01a",
    "accent-text": "#37e93d",
    "focus-inner": "#161816",
    "focus-outer": "#f9fbf9"
  },
  "customer-light": {
    "paper": "#e4e6e4",
    "background-base": "#e4e6e4",
    "background-secondary": "#d2d4d2",
    "background-tertiary": "#afb2af",
    "background-quaternary": "#afb2af",
    "background-quinary": "#909390",
    "background-hover": "#e4e6e4",
    "background-active": "#d2d4d2",
    "background-disabled": "#e4e6e4",
    "background-inverse": "#161816",
    "surface-elevated": "#ffffff",
    "background-skeleton": "#e4e6e4",
    "background-skeleton-element": "#d2d4d2",
    "background-overlay": "#1618168c",
    "background-transparency-low": "#1618160a",
    "background-transparency-mid": "#16181614",
    "layer-01": "#ffffff",
    "layer-02": "#e4e6e4",
    "layer-03": "#ffffff",
    "text-primary": "#161816",
    "text-secondary": "#595c59",
    "text-tertiary": "#595c59",
    "text-disabled": "#909390",
    "text-inverse": "#f9fbf9",
    "text-difference": "#ffffff",
    "text-transparency-low": "#1618168c",
    "text-transparency-mid": "#161816bf",
    "text-link": "#161816",
    "text-link-hover": "#414341",
    "interactive-default": "#292b29",
    "interactive-hover": "#414341",
    "interactive-active": "#161816",
    "interactive-visited": "#414341",
    "interactive-focus": "#161816",
    "text-on-interactive": "#f9fbf9",
    "background-accent": "#37e93d",
    "background-accent-secondary": "#00c01a",
    "on-accent": "#000000",
    "accent-underline": "#37e93d",
    "text-accent": "#006f0a",
    "border-primary": "#d2d4d2",
    "border-secondary": "#e4e6e4",
    "border-hairline": "#e4e6e4",
    "border-mid-dark": "#727572",
    "border-disabled": "#e4e6e4",
    "border-strong": "#161816",
    "border-inverse": "#ffffff",
    "border-control": "#727572",
    "feedback-success": "#24a148",
    "feedback-warning": "#d4a400",
    "feedback-danger": "#fa4d56",
    "feedback-info": "#4589ff",
    "text-success": "#00717a",
    "text-warning": "#92500a",
    "text-danger": "#a31f1f",
    "text-info": "#2563eb",
    "border-success": "#00717a",
    "border-warning": "#92500a",
    "border-danger": "#a31f1f",
    "border-info": "#2563eb",
    "background-success": "#dbfcff",
    "background-warning": "#fff2e8",
    "background-danger": "#fff1ef",
    "background-info": "#eff5ff",
    "on-success": "#000000",
    "on-warning": "#000000",
    "on-danger": "#000000",
    "on-info": "#000000",
    "on-surface": "#161816",
    "on-layer-01": "#161816",
    "on-layer-02": "#161816",
    "scrollbar-track": "#f1f3f1",
    "scrollbar-thumb": "#afb2af",
    "selection-bg": "#37e93d",
    "selection-color": "#000000",
    "paper-graphit": "#f1f3f1",
    "paper-beige": "#f6f2ea",
    "paper-ivory": "#f3f3ea",
    "paper-warm-taupe": "#f8f1eb",
    "paper-pearl-white": "#f2f2f2",
    "paper-mint": "#e9f8e0"
  },
  "customer-dark": {
    "paper": "#161816",
    "background-base": "#161816",
    "background-secondary": "#292b29",
    "background-tertiary": "#414341",
    "background-quaternary": "#595c59",
    "background-quinary": "#727572",
    "background-hover": "#292b29",
    "background-active": "#414341",
    "background-disabled": "#414341",
    "background-inverse": "#f9fbf9",
    "surface-elevated": "#292b29",
    "background-skeleton": "#414341",
    "background-skeleton-element": "#595c59",
    "background-overlay": "#000000b3",
    "background-transparency-low": "#f9fbf90f",
    "background-transparency-mid": "#f9fbf91f",
    "layer-01": "#292b29",
    "layer-02": "#414341",
    "layer-03": "#595c59",
    "text-primary": "#f1f3f1",
    "text-secondary": "#afb2af",
    "text-tertiary": "#909390",
    "text-disabled": "#727572",
    "text-inverse": "#161816",
    "text-difference": "#ffffff",
    "text-transparency-low": "#f9fbf98c",
    "text-transparency-mid": "#f9fbf9bf",
    "text-link": "#f1f3f1",
    "text-link-hover": "#ffffff",
    "interactive-default": "#f1f3f1",
    "interactive-hover": "#ffffff",
    "interactive-active": "#d2d4d2",
    "interactive-visited": "#d2d4d2",
    "interactive-focus": "#f9fbf9",
    "text-on-interactive": "#161816",
    "background-accent": "#37e93d",
    "background-accent-secondary": "#3df643",
    "on-accent": "#000000",
    "accent-underline": "#37e93d",
    "text-accent": "#37e93d",
    "border-primary": "#414341",
    "border-secondary": "#414341",
    "border-hairline": "#414341",
    "border-mid-dark": "#727572",
    "border-disabled": "#414341",
    "border-strong": "#f9fbf9",
    "border-inverse": "#161816",
    "border-control": "#727572",
    "feedback-success": "#24a148",
    "feedback-warning": "#d4a400",
    "feedback-danger": "#fa4d56",
    "feedback-info": "#4589ff",
    "text-success": "#0098a4",
    "text-warning": "#e0a94e",
    "text-danger": "#f08a8a",
    "text-info": "#60a5fa",
    "border-success": "#0098a4",
    "border-warning": "#e0a94e",
    "border-danger": "#f08a8a",
    "border-info": "#60a5fa",
    "background-success": "#002124",
    "background-warning": "#261904",
    "background-danger": "#2c1414",
    "background-info": "#0e1c2e",
    "on-success": "#000000",
    "on-warning": "#000000",
    "on-danger": "#000000",
    "on-info": "#000000",
    "on-surface": "#f1f3f1",
    "on-layer-01": "#f1f3f1",
    "on-layer-02": "#f1f3f1",
    "scrollbar-track": "#292b29",
    "scrollbar-thumb": "#595c59",
    "selection-bg": "#37e93d",
    "selection-color": "#000000",
    "paper-graphit": "#f1f3f1",
    "paper-beige": "#f6f2ea",
    "paper-ivory": "#f3f3ea",
    "paper-warm-taupe": "#f8f1eb",
    "paper-pearl-white": "#f2f2f2",
    "paper-mint": "#e9f8e0"
  }
}

// ---------------------------------------------------------------------------
// Level 3: Component Tokens
// ---------------------------------------------------------------------------

export const componentTokenGroups = [
  {
    "id": "accordion",
    "label": "Accordion",
    "icon": "layout-list",
    "tokens": [
      {
        "id": "nc-accordion-border",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-accordion-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-04) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-accordion-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-accordion-transition-duration",
        "label": "Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-accordion-trigger-font-weight",
        "label": "Trigger Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-accordion-trigger-color",
        "label": "Trigger Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-accordion-content-color",
        "label": "Content Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-accordion-icon-color",
        "label": "Icon Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-accordion-trigger-hover-bg",
        "label": "Trigger Hover BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-primary) 4%, transparent)"
      },
      {
        "id": "nc-accordion-content-font-size",
        "label": "Content Font Size",
        "type": "size",
        "default": "var(--nc-role-text)"
      },
      {
        "id": "nc-accordion-content-font-size-compact",
        "label": "Content Font Size Compact",
        "type": "size",
        "default": "var(--fnd-typography-paragraph-s-font-size)"
      },
      {
        "id": "nc-accordion-item-gap",
        "label": "Item Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-accordion-item-radius",
        "label": "Item Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-accordion-item-shadow",
        "label": "Item Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-sm)"
      },
      {
        "id": "nc-accordion-item-bg",
        "label": "Item BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-accordion-elevated-shadow",
        "label": "Elevated Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-md)"
      },
      {
        "id": "nc-accordion-media-radius",
        "label": "Media Radius",
        "type": "radius",
        "default": "var(--nc-accordion-item-radius)"
      },
      {
        "id": "nc-accordion-media-max-height",
        "label": "Media Max Height",
        "type": "size",
        "default": "200px"
      },
      {
        "id": "nc-accordion-media-gap",
        "label": "Media Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-accordion-nested-indent",
        "label": "Nested Indent",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-accordion-nested-border-width",
        "label": "Nested Border Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-accordion-nested-icon-size",
        "label": "Nested Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-accordion-selection-border-active",
        "label": "Selection Border Active",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-accordion-selection-bg-active",
        "label": "Selection BG Active",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-interactive-default) 5%, transparent)"
      },
      {
        "id": "nc-accordion-selection-indicator-size",
        "label": "Selection Indicator Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-accordion-actions-gap",
        "label": "Actions Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-accordion-actions-space",
        "label": "Actions Space",
        "type": "spacing",
        "default": "5rem"
      },
      {
        "id": "nc-accordion-actions-color",
        "label": "Actions Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-accordion-actions-hover-color",
        "label": "Actions Hover Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-accordion-trigger-sticky-z",
        "label": "Trigger Sticky Z",
        "type": "generic",
        "default": "2"
      },
      {
        "id": "nc-accordion-trigger-sticky-bg",
        "label": "Trigger Sticky BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-accordion-footer-padding",
        "label": "Footer Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-accordion-footer-border",
        "label": "Footer Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-accordion-trigger-family",
        "label": "Trigger Family",
        "type": "fontFamily",
        "default": "var(--font-heading)"
      },
      {
        "id": "nc-accordion-trigger-size",
        "label": "Trigger Size",
        "type": "size",
        "default": "var(--nc-role-small)"
      },
      {
        "id": "nc-accordion-trigger-lh",
        "label": "Trigger Lh",
        "type": "generic",
        "default": "1.3"
      },
      {
        "id": "nc-accordion-trigger-tracking",
        "label": "Trigger Tracking",
        "type": "size",
        "default": "var(--fnd-tracking-snug)"
      },
      {
        "id": "nc-accordion-kicker-family",
        "label": "Kicker Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-accordion-kicker-size",
        "label": "Kicker Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-accordion-kicker-weight",
        "label": "Kicker Weight",
        "type": "fontWeight",
        "default": "var(--nc-mono-label-weight-strong)"
      },
      {
        "id": "nc-accordion-kicker-tracking",
        "label": "Kicker Tracking",
        "type": "size",
        "default": "var(--nc-mono-tracking-caps)"
      },
      {
        "id": "nc-accordion-kicker-color",
        "label": "Kicker Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-accordion-kicker-gap",
        "label": "Kicker Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-accordion-content-lh",
        "label": "Content Lh",
        "type": "generic",
        "default": "1.55"
      },
      {
        "id": "nc-accordion-content-measure",
        "label": "Content Measure",
        "type": "size",
        "default": "62ch"
      },
      {
        "id": "nc-accordion-gutter",
        "label": "Gutter",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-accordion-register-columns",
        "label": "Register Columns",
        "type": "generic",
        "default": "2"
      },
      {
        "id": "nc-accordion-register-gap",
        "label": "Register Gap",
        "type": "spacing",
        "default": "0 var(--fnd-spacing-08)"
      },
      {
        "id": "nc-accordion-lese-trigger-size",
        "label": "Lese Trigger Size",
        "type": "size",
        "default": "var(--nc-type-heading-m-size)"
      },
      {
        "id": "nc-accordion-lese-content-size",
        "label": "Lese Content Size",
        "type": "size",
        "default": "var(--nc-type-body-l-size)"
      },
      {
        "id": "nc-accordion-lese-measure",
        "label": "Lese Measure",
        "type": "size",
        "default": "66ch"
      },
      {
        "id": "nc-accordion-lese-media-max",
        "label": "Lese Media Max",
        "type": "size",
        "default": "clamp(280px, 42vh, 460px)"
      },
      {
        "id": "nc-accordion-target-marker",
        "label": "Target Marker",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-accordion-target-width",
        "label": "Target Width",
        "type": "size",
        "default": "3px"
      },
      {
        "id": "nc-accordion-cols",
        "label": "Cols",
        "type": "generic",
        "default": "minmax(0, 5fr) minmax(0, 7fr)"
      },
      {
        "id": "nc-accordion-voll-measure",
        "label": "Voll Measure",
        "type": "size",
        "default": "62ch"
      },
      {
        "id": "nc-accordion-padding-block",
        "label": "Padding Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-accordion-padding-inline",
        "label": "Padding Inline",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-accordion-lese-padding-block",
        "label": "Lese Padding Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-accordion-padding-compact-block",
        "label": "Padding Compact Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-accordion-padding-compact-inline",
        "label": "Padding Compact Inline",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-accordion-padding-spacious-block",
        "label": "Padding Spacious Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-accordion-padding-spacious-inline",
        "label": "Padding Spacious Inline",
        "type": "spacing",
        "default": "var(--fnd-spacing-07)"
      }
    ],
    "subGroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-accordion-border",
          "nc-accordion-padding",
          "nc-accordion-icon-size"
        ]
      },
      {
        "id": "animation",
        "label": "Animation",
        "tokenIds": [
          "nc-accordion-transition-duration"
        ]
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-accordion-item-gap",
          "nc-accordion-item-radius",
          "nc-accordion-media-radius",
          "nc-accordion-media-max-height",
          "nc-accordion-media-gap",
          "nc-accordion-nested-indent",
          "nc-accordion-nested-border-width",
          "nc-accordion-nested-icon-size",
          "nc-accordion-selection-indicator-size",
          "nc-accordion-actions-gap",
          "nc-accordion-actions-space",
          "nc-accordion-footer-padding",
          "nc-accordion-trigger-size",
          "nc-accordion-kicker-size",
          "nc-accordion-kicker-gap",
          "nc-accordion-register-gap",
          "nc-accordion-lese-trigger-size",
          "nc-accordion-lese-content-size",
          "nc-accordion-lese-media-max",
          "nc-accordion-target-width",
          "nc-accordion-padding-block",
          "nc-accordion-padding-inline",
          "nc-accordion-lese-padding-block",
          "nc-accordion-padding-compact-block",
          "nc-accordion-padding-compact-inline",
          "nc-accordion-padding-spacious-block",
          "nc-accordion-padding-spacious-inline"
        ],
        "tokens": []
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-accordion-trigger-font-weight",
          "nc-accordion-content-font-size",
          "nc-accordion-content-font-size-compact",
          "nc-accordion-trigger-tracking",
          "nc-accordion-kicker-weight",
          "nc-accordion-kicker-tracking"
        ],
        "tokens": []
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-accordion-trigger-color",
          "nc-accordion-content-color",
          "nc-accordion-icon-color",
          "nc-accordion-trigger-hover-bg",
          "nc-accordion-item-shadow",
          "nc-accordion-item-bg",
          "nc-accordion-elevated-shadow",
          "nc-accordion-selection-border-active",
          "nc-accordion-selection-bg-active",
          "nc-accordion-actions-color",
          "nc-accordion-actions-hover-color",
          "nc-accordion-trigger-sticky-bg",
          "nc-accordion-footer-border",
          "nc-accordion-kicker-color"
        ],
        "tokens": []
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-accordion-trigger-sticky-z"
        ],
        "tokens": []
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-accordion-trigger-family",
          "nc-accordion-trigger-lh",
          "nc-accordion-kicker-family",
          "nc-accordion-content-lh",
          "nc-accordion-content-measure",
          "nc-accordion-gutter",
          "nc-accordion-register-columns",
          "nc-accordion-lese-measure",
          "nc-accordion-target-marker",
          "nc-accordion-cols",
          "nc-accordion-voll-measure"
        ],
        "tokens": []
      }
    ]
  },
  {
    "id": "alert",
    "label": "Alert",
    "icon": "alert-triangle",
    "tokens": [
      {
        "id": "nc-alert-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-04) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-alert-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-alert-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-alert-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-alert-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-alert-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--fnd-typography-paragraph-s-font-size)"
      },
      {
        "id": "nc-alert-line-height",
        "label": "Line Height",
        "type": "generic",
        "default": "var(--lh-relaxed)"
      },
      {
        "id": "nc-alert-info-bg",
        "label": "Info BG",
        "type": "color",
        "default": "var(--fnd-color-background-info)"
      },
      {
        "id": "nc-alert-info-color",
        "label": "Info Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-alert-info-border",
        "label": "Info Border",
        "type": "color",
        "default": "var(--fnd-color-feedback-info)"
      },
      {
        "id": "nc-alert-info-icon-color",
        "label": "Info Icon Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-info)"
      },
      {
        "id": "nc-alert-success-bg",
        "label": "Success BG",
        "type": "color",
        "default": "var(--fnd-color-background-success)"
      },
      {
        "id": "nc-alert-success-color",
        "label": "Success Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-alert-success-border",
        "label": "Success Border",
        "type": "color",
        "default": "var(--fnd-color-border-success)"
      },
      {
        "id": "nc-alert-success-icon-color",
        "label": "Success Icon Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-success)"
      },
      {
        "id": "nc-alert-warning-bg",
        "label": "Warning BG",
        "type": "color",
        "default": "var(--fnd-color-background-warning)"
      },
      {
        "id": "nc-alert-warning-color",
        "label": "Warning Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-alert-warning-border",
        "label": "Warning Border",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-alert-warning-icon-color",
        "label": "Warning Icon Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-alert-danger-bg",
        "label": "Danger BG",
        "type": "color",
        "default": "var(--fnd-color-background-danger)"
      },
      {
        "id": "nc-alert-danger-color",
        "label": "Danger Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-alert-danger-border",
        "label": "Danger Border",
        "type": "color",
        "default": "var(--fnd-color-border-danger)"
      },
      {
        "id": "nc-alert-danger-icon-color",
        "label": "Danger Icon Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-danger)"
      },
      {
        "id": "nc-alert-title-font-weight",
        "label": "Title Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-alert-description-opacity",
        "label": "Description Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-subtle)"
      },
      {
        "id": "nc-alert-inline-gap",
        "label": "Inline Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-alert-inline-font-size",
        "label": "Inline Font Size",
        "type": "size",
        "default": "var(--fnd-typography-paragraph-s-font-size)"
      },
      {
        "id": "nc-alert-details-margin-top",
        "label": "Details Margin Top",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-alert-details-font-size",
        "label": "Details Font Size",
        "type": "size",
        "default": "var(--fnd-typography-paragraph-s-font-size)"
      }
    ],
    "subGroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-alert-padding",
          "nc-alert-radius",
          "nc-alert-border-width",
          "nc-alert-icon-size",
          "nc-alert-gap"
        ]
      },
      {
        "id": "info",
        "label": "Info",
        "tokenIds": [
          "nc-alert-info-bg",
          "nc-alert-info-color",
          "nc-alert-info-border",
          "nc-alert-info-icon-color"
        ]
      },
      {
        "id": "success",
        "label": "Success",
        "tokenIds": [
          "nc-alert-success-bg",
          "nc-alert-success-color",
          "nc-alert-success-border",
          "nc-alert-success-icon-color"
        ]
      },
      {
        "id": "warning",
        "label": "Warning",
        "tokenIds": [
          "nc-alert-warning-bg",
          "nc-alert-warning-color",
          "nc-alert-warning-border",
          "nc-alert-warning-icon-color"
        ]
      },
      {
        "id": "danger",
        "label": "Danger",
        "tokenIds": [
          "nc-alert-danger-bg",
          "nc-alert-danger-color",
          "nc-alert-danger-border",
          "nc-alert-danger-icon-color"
        ]
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-alert-inline-gap",
          "nc-alert-details-margin-top"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-alert-font-size",
          "nc-alert-line-height",
          "nc-alert-title-font-weight",
          "nc-alert-inline-font-size",
          "nc-alert-details-font-size"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-alert-description-opacity"
        ]
      }
    ]
  },
  {
    "id": "app-store",
    "label": "App-Store-Verweise",
    "icon": "square",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-app-store-gap",
          "nc-app-store-badge-gap",
          "nc-app-store-badge-pad",
          "nc-app-store-badge-radius",
          "nc-app-store-badge-border-width",
          "nc-app-store-kicker-size",
          "nc-app-store-name-size",
          "nc-app-store-icon-size",
          "nc-app-store-qr-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "tokenIds": [
          "nc-app-store-badge-border",
          "nc-app-store-badge-border-hover",
          "nc-app-store-badge-bg",
          "nc-app-store-badge-bg-hover",
          "nc-app-store-badge-color"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-app-store-gap",
        "label": "Abstand",
        "type": "size",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-app-store-badge-gap",
        "label": "Abzeichen — Abstand",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-app-store-badge-pad",
        "label": "Abzeichen — Polsterung",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-app-store-badge-radius",
        "label": "Abzeichen — Radius",
        "type": "size",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-app-store-badge-border-width",
        "label": "Abzeichen — Randstärke",
        "type": "size",
        "default": "var(--fnd-border-width-sm)"
      },
      {
        "id": "nc-app-store-kicker-size",
        "label": "Kicker — Größe",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-app-store-name-size",
        "label": "Name — Größe",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-app-store-icon-size",
        "label": "Symbolgröße",
        "type": "size",
        "default": "clamp(22px, calc(22px + (28px - 22px) * var(--fluid-bp)), 28px)"
      },
      {
        "id": "nc-app-store-qr-size",
        "label": "QR-Code — Größe",
        "type": "size",
        "default": "clamp(96px, calc(96px + (128px - 96px) * var(--fluid-bp)), 128px)"
      },
      {
        "id": "nc-app-store-badge-border",
        "label": "Abzeichen — Rand",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-app-store-badge-border-hover",
        "label": "Abzeichen — Rand beim Überfahren",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-app-store-badge-bg",
        "label": "Abzeichen — Fläche",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-app-store-badge-bg-hover",
        "label": "Abzeichen — Fläche beim Überfahren",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-app-store-badge-color",
        "label": "Abzeichen — Schrift",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      }
    ]
  },
  {
    "id": "aspect-ratio",
    "label": "Aspect Ratio",
    "icon": "components",
    "subgroups": [
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-aspect-ratio-ratio"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-aspect-ratio-ratio",
        "label": "Ratio",
        "type": "generic",
        "default": "var(--fnd-media-ratio-16-9)"
      }
    ]
  },
  {
    "id": "avatar",
    "label": "Avatar",
    "icon": "user-circle",
    "tokens": [
      {
        "id": "nc-avatar-size-xs",
        "label": "Size XS",
        "type": "size",
        "ref": "size-xs"
      },
      {
        "id": "nc-avatar-size-sm",
        "label": "Size SM",
        "type": "size",
        "ref": "size-sm"
      },
      {
        "id": "nc-avatar-size-md",
        "label": "Size MD",
        "type": "size",
        "ref": "size-md"
      },
      {
        "id": "nc-avatar-size-lg",
        "label": "Size LG",
        "type": "size",
        "ref": "size-lg"
      },
      {
        "id": "nc-avatar-size-xl",
        "label": "Size XL",
        "type": "size",
        "ref": "size-xl"
      },
      {
        "id": "nc-avatar-font-size-xs",
        "label": "Font XS",
        "type": "font-size",
        "default": "0.625rem"
      },
      {
        "id": "nc-avatar-font-size-sm",
        "label": "Font SM",
        "type": "font-size",
        "default": "0.75rem"
      },
      {
        "id": "nc-avatar-font-size-md",
        "label": "Font MD",
        "type": "font-size",
        "default": "0.875rem"
      },
      {
        "id": "nc-avatar-font-size-lg",
        "label": "Font LG",
        "type": "font-size",
        "default": "1rem"
      },
      {
        "id": "nc-avatar-font-size-xl",
        "label": "Font XL",
        "type": "font-size",
        "default": "1.25rem"
      },
      {
        "id": "nc-avatar-font-weight",
        "label": "Font Weight",
        "type": "font-weight",
        "ref": "font-weight-semibold"
      },
      {
        "id": "nc-avatar-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-avatar-color",
        "label": "Text Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-avatar-ring-width",
        "label": "Ring Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-avatar-ring-color",
        "label": "Ring Color",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-avatar-radius",
        "label": "Radius",
        "type": "border-radius",
        "ref": "radius-full"
      },
      {
        "id": "nc-avatar-radius-square",
        "label": "Radius Square",
        "type": "border-radius",
        "ref": "radius-sm"
      },
      {
        "id": "nc-avatar-badge-size",
        "label": "Badge Size",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-avatar-badge-border-width",
        "label": "Badge Border Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-avatar-badge-border-color",
        "label": "Badge Border Color",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-avatar-badge-online",
        "label": "Badge Online",
        "type": "color",
        "ref": "feedback-success"
      },
      {
        "id": "nc-avatar-badge-offline",
        "label": "Badge Offline",
        "type": "color",
        "ref": "text-disabled"
      },
      {
        "id": "nc-avatar-badge-busy",
        "label": "Badge Busy",
        "type": "color",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-avatar-badge-away",
        "label": "Badge Away",
        "type": "color",
        "ref": "feedback-warning"
      },
      {
        "id": "nc-avatar-group-spacing",
        "label": "Group Spacing",
        "type": "spacing",
        "default": "-8px"
      },
      {
        "id": "nc-avatar-group-ring-width",
        "label": "Group Ring Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-avatar-group-ring-color",
        "label": "Group Ring Color",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-avatar-ring-shadow",
        "label": "Ring Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-xs)"
      },
      {
        "id": "nc-avatar-badge-verified",
        "label": "Badge Verified",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-avatar-hover-scale",
        "label": "Hover Scale",
        "type": "generic",
        "default": "1.05"
      },
      {
        "id": "nc-avatar-hover-shadow",
        "label": "Hover Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-sm)"
      },
      {
        "id": "nc-avatar-active-scale",
        "label": "Active Scale",
        "type": "generic",
        "default": "0.97"
      },
      {
        "id": "nc-avatar-focus-ring-width",
        "label": "Focus Ring Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-avatar-focus-ring-color",
        "label": "Focus Ring Color",
        "type": "color",
        "ref": "interactive-focus"
      },
      {
        "id": "nc-avatar-focus-ring-offset",
        "label": "Focus Ring Offset",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-avatar-image-fade-duration",
        "label": "Image Fade Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-300)"
      },
      {
        "id": "nc-avatar-hash-bg",
        "label": "Hash BG",
        "type": "color",
        "default": "var(--nc-avatar-bg)"
      },
      {
        "id": "nc-avatar-hash-color",
        "label": "Hash Color",
        "type": "color",
        "default": "var(--nc-avatar-color)"
      },
      {
        "id": "nc-avatar-size",
        "label": "Size",
        "type": "size",
        "default": "var(--nc-avatar-size-lg)"
      },
      {
        "id": "nc-avatar-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--nc-avatar-font-size-md)"
      }
    ],
    "subgroups": [
      {
        "id": "sizing",
        "label": "Sizing",
        "tokenIds": [
          "nc-avatar-size-xs",
          "nc-avatar-size-sm",
          "nc-avatar-size-md",
          "nc-avatar-size-lg",
          "nc-avatar-size-xl"
        ]
      },
      {
        "id": "typography",
        "label": "Typography",
        "tokenIds": [
          "nc-avatar-font-size-xs",
          "nc-avatar-font-size-sm",
          "nc-avatar-font-size-md",
          "nc-avatar-font-size-lg",
          "nc-avatar-font-size-xl",
          "nc-avatar-font-weight",
          "nc-avatar-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-avatar-bg",
          "nc-avatar-color",
          "nc-avatar-ring-shadow",
          "nc-avatar-hover-shadow",
          "nc-avatar-focus-ring-color",
          "nc-avatar-hash-bg",
          "nc-avatar-hash-color"
        ]
      },
      {
        "id": "shape",
        "label": "Shape",
        "tokenIds": [
          "nc-avatar-radius",
          "nc-avatar-radius-square"
        ]
      },
      {
        "id": "ring",
        "label": "Ring",
        "tokenIds": [
          "nc-avatar-ring-width",
          "nc-avatar-ring-color"
        ]
      },
      {
        "id": "badge",
        "label": "Badge",
        "tokenIds": [
          "nc-avatar-badge-size",
          "nc-avatar-badge-border-width",
          "nc-avatar-badge-border-color",
          "nc-avatar-badge-online",
          "nc-avatar-badge-offline",
          "nc-avatar-badge-busy",
          "nc-avatar-badge-away"
        ]
      },
      {
        "id": "group",
        "label": "Group",
        "tokenIds": [
          "nc-avatar-group-spacing",
          "nc-avatar-group-ring-width",
          "nc-avatar-group-ring-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Interaction",
        "tokenIds": [
          "nc-avatar-hover-scale",
          "nc-avatar-active-scale",
          "nc-avatar-image-fade-duration"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-avatar-focus-ring-width",
          "nc-avatar-focus-ring-offset",
          "nc-avatar-size"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-avatar-badge-verified"
        ]
      }
    ]
  },
  {
    "id": "badge",
    "label": "Badge",
    "icon": "badge",
    "tokens": [
      {
        "id": "nc-badge-height-sm",
        "label": "Height SM",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-badge-height-md",
        "label": "Height MD",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-badge-radius",
        "label": "Radius",
        "type": "size",
        "default": "9999px"
      },
      {
        "id": "nc-badge-padding-x-sm",
        "label": "Padding X SM",
        "type": "size",
        "default": "6px"
      },
      {
        "id": "nc-badge-padding-x-md",
        "label": "Padding X MD",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-badge-padding-y",
        "label": "Padding Y",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-badge-gap",
        "label": "Gap",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-badge-font-size-sm",
        "label": "Font Size SM",
        "type": "size",
        "default": "11px"
      },
      {
        "id": "nc-badge-font-size-md",
        "label": "Font Size MD",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-badge-font-weight",
        "label": "Font Weight",
        "type": "size",
        "default": "600"
      },
      {
        "id": "nc-badge-letter-spacing",
        "label": "Letter Spacing",
        "type": "size",
        "default": "0.01em"
      },
      {
        "id": "nc-badge-line-height",
        "label": "Line Height",
        "type": "size",
        "default": "1"
      },
      {
        "id": "nc-badge-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "0"
      },
      {
        "id": "nc-badge-border-color",
        "label": "Border Color",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-badge-label-max-width",
        "label": "Label Max Width",
        "type": "size",
        "default": "20ch"
      },
      {
        "id": "nc-badge-default-bg",
        "label": "Default BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-badge-default-color",
        "label": "Default Text",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-badge-secondary-bg",
        "label": "Secondary BG",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-badge-secondary-color",
        "label": "Secondary Text",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-badge-success-bg",
        "label": "Success BG",
        "type": "color",
        "ref": "background-success",
        "default": "var(--nc-tag-success-bg)"
      },
      {
        "id": "nc-badge-success-color",
        "label": "Success Text",
        "type": "color",
        "ref": "text-success"
      },
      {
        "id": "nc-badge-error-bg",
        "label": "Error BG",
        "type": "color",
        "ref": "background-danger",
        "default": "var(--nc-tag-error-bg)"
      },
      {
        "id": "nc-badge-error-color",
        "label": "Error Text",
        "type": "color",
        "ref": "text-danger"
      },
      {
        "id": "nc-badge-info-bg",
        "label": "Info BG",
        "type": "color",
        "default": "var(--nc-tag-info-bg)"
      },
      {
        "id": "nc-badge-info-color",
        "label": "Info Text",
        "type": "color",
        "ref": "text-info"
      },
      {
        "id": "nc-badge-warning-bg",
        "label": "Warning BG",
        "type": "color",
        "default": "var(--nc-tag-warning-bg)"
      },
      {
        "id": "nc-badge-warning-color",
        "label": "Warning Text",
        "type": "color",
        "ref": "text-warning"
      },
      {
        "id": "nc-badge-default-border",
        "label": "Default Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-badge-secondary-border",
        "label": "Secondary Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-badge-success-border",
        "label": "Success Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-badge-warning-border",
        "label": "Warning Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-badge-error-border",
        "label": "Error Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-badge-info-border",
        "label": "Info Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-badge-outline-bg",
        "label": "Outline BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-badge-outline-color",
        "label": "Outline Text",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-badge-outline-border",
        "label": "Outline Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-badge-dot-size",
        "label": "Dot Size",
        "type": "size",
        "default": "6px"
      },
      {
        "id": "nc-badge-dot-radius",
        "label": "Dot Radius",
        "type": "size",
        "default": "50%"
      },
      {
        "id": "nc-badge-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "14px"
      },
      {
        "id": "nc-badge-top-offset",
        "label": "Top Offset",
        "type": "size",
        "default": "-4px"
      },
      {
        "id": "nc-badge-right-offset",
        "label": "Right Offset",
        "type": "size",
        "default": "-4px"
      },
      {
        "id": "nc-badge-ring-width",
        "label": "Ring Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-badge-ring-color",
        "label": "Ring Color",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-badge-pulse-duration",
        "label": "Pulse Duration",
        "type": "duration",
        "default": "1.5s"
      },
      {
        "id": "nc-badge-pulse-scale",
        "label": "Pulse Scale",
        "type": "generic",
        "default": "1.8"
      },
      {
        "id": "nc-badge-pulse-opacity",
        "label": "Pulse Opacity",
        "type": "opacity",
        "default": "0"
      },
      {
        "id": "nc-badge-status-font-weight",
        "label": "Status Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-badge-soft-opacity",
        "label": "Soft Opacity",
        "type": "opacity",
        "default": "40%"
      },
      {
        "id": "nc-badge-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-ui)"
      }
    ],
    "subgroups": [
      {
        "id": "core-geometry",
        "label": "Geometry",
        "category": "core",
        "tokenIds": [
          "nc-badge-height-sm",
          "nc-badge-height-md",
          "nc-badge-radius",
          "nc-badge-padding-x-sm",
          "nc-badge-padding-x-md",
          "nc-badge-padding-y",
          "nc-badge-gap"
        ]
      },
      {
        "id": "core-typography",
        "label": "Typography",
        "category": "core",
        "tokenIds": [
          "nc-badge-font-size-sm",
          "nc-badge-font-size-md",
          "nc-badge-font-weight",
          "nc-badge-letter-spacing",
          "nc-badge-line-height",
          "nc-badge-label-max-width"
        ]
      },
      {
        "id": "core-extras",
        "label": "Extras",
        "category": "core",
        "tokenIds": [
          "nc-badge-dot-size",
          "nc-badge-dot-radius",
          "nc-badge-icon-size"
        ]
      },
      {
        "id": "tone-default",
        "label": "Default",
        "category": "tone",
        "tokenIds": [
          "nc-badge-default-bg",
          "nc-badge-default-color",
          "nc-badge-default-border"
        ]
      },
      {
        "id": "tone-secondary",
        "label": "Secondary",
        "category": "tone",
        "tokenIds": [
          "nc-badge-secondary-bg",
          "nc-badge-secondary-color",
          "nc-badge-secondary-border"
        ]
      },
      {
        "id": "tone-success",
        "label": "Success",
        "category": "tone",
        "tokenIds": [
          "nc-badge-success-bg",
          "nc-badge-success-color",
          "nc-badge-success-border"
        ]
      },
      {
        "id": "tone-error",
        "label": "Error",
        "category": "tone",
        "tokenIds": [
          "nc-badge-error-bg",
          "nc-badge-error-color",
          "nc-badge-error-border"
        ]
      },
      {
        "id": "tone-info",
        "label": "Info",
        "category": "tone",
        "tokenIds": [
          "nc-badge-info-bg",
          "nc-badge-info-color",
          "nc-badge-info-border"
        ]
      },
      {
        "id": "tone-warning",
        "label": "Warning",
        "category": "tone",
        "tokenIds": [
          "nc-badge-warning-bg",
          "nc-badge-warning-color",
          "nc-badge-warning-border"
        ]
      },
      {
        "id": "emphasis-outline",
        "label": "Outline",
        "category": "emphasis",
        "tokenIds": [
          "nc-badge-outline-bg",
          "nc-badge-outline-color",
          "nc-badge-outline-border",
          "nc-badge-border-width"
        ]
      },
      {
        "id": "emphasis-soft",
        "label": "Soft",
        "category": "emphasis",
        "tokenIds": []
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-badge-top-offset",
          "nc-badge-right-offset",
          "nc-badge-ring-width"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-badge-status-font-weight",
          "nc-badge-font-family"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-badge-ring-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-badge-pulse-duration",
          "nc-badge-pulse-scale",
          "nc-badge-pulse-opacity",
          "nc-badge-soft-opacity"
        ]
      }
    ]
  },
  {
    "id": "badge-row",
    "label": "Badge Row",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-badge-row-gap",
          "nc-badge-row-hero-size",
          "nc-badge-row-hero-pad-x",
          "nc-badge-row-hero-pad-y",
          "nc-badge-row-hero-family",
          "nc-badge-row-hero-tracking"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-badge-row-hero-bg",
          "nc-badge-row-hero-color",
          "nc-badge-row-hero-border",
          "nc-badge-row-hero-on-dark-bg",
          "nc-badge-row-hero-on-dark-color",
          "nc-badge-row-hero-on-dark-border",
          "nc-badge-row-hero-on-light-bg",
          "nc-badge-row-hero-on-light-color",
          "nc-badge-row-hero-on-light-border"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-badge-row-hero-spacing"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-badge-row-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-badge-row-hero-bg",
        "label": "Hero BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 18%, transparent)"
      },
      {
        "id": "nc-badge-row-hero-color",
        "label": "Hero Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-badge-row-hero-border",
        "label": "Hero Border",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 32%, transparent)"
      },
      {
        "id": "nc-badge-row-hero-spacing",
        "label": "Hero Spacing",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-badge-row-hero-on-dark-bg",
        "label": "Hero dunkel — Schleier",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 18%, transparent)"
      },
      {
        "id": "nc-badge-row-hero-on-dark-color",
        "label": "Hero dunkel — Schrift",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-badge-row-hero-on-dark-border",
        "label": "Hero dunkel — Kante",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 32%, transparent)"
      },
      {
        "id": "nc-badge-row-hero-on-light-bg",
        "label": "Hero hell — Schleier",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 10%, transparent)"
      },
      {
        "id": "nc-badge-row-hero-on-light-color",
        "label": "Hero hell — Schrift",
        "type": "color",
        "default": "var(--fnd-neutral-950)"
      },
      {
        "id": "nc-badge-row-hero-on-light-border",
        "label": "Hero hell — Kante",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 24%, transparent)"
      },
      {
        "id": "nc-badge-row-hero-size",
        "label": "Hero-Badge — Größe (fluid)",
        "type": "size",
        "default": "clamp(0.75rem, calc(0.75rem + (1rem - 0.75rem) * var(--fluid-bp)), 1rem)"
      },
      {
        "id": "nc-badge-row-hero-pad-x",
        "label": "Hero-Badge — Polsterung X",
        "type": "size",
        "default": "clamp(8px, calc(8px + (16px - 8px) * var(--fluid-bp)), 16px)"
      },
      {
        "id": "nc-badge-row-hero-pad-y",
        "label": "Hero-Badge — Polsterung Y",
        "type": "size",
        "default": "clamp(3px, calc(3px + (7px - 3px) * var(--fluid-bp)), 7px)"
      },
      {
        "id": "nc-badge-row-hero-family",
        "label": "Hero-Badge — Schriftfamilie",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-badge-row-hero-tracking",
        "label": "Hero-Badge — Laufweite",
        "type": "size",
        "default": "0.01em"
      }
    ]
  },
  {
    "id": "banner",
    "label": "Banner",
    "icon": "speakerphone",
    "tokens": [
      {
        "id": "nc-banner-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-banner-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-banner-z-index",
        "label": "Z-Index",
        "type": "other",
        "default": "var(--fnd-z-notification)"
      },
      {
        "id": "nc-banner-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-banner-font-weight",
        "label": "Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-banner-info-bg",
        "label": "Info Background",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-banner-info-color",
        "label": "Info Color",
        "type": "color",
        "default": "var(--fnd-color-text-on-interactive)"
      },
      {
        "id": "nc-banner-warning-bg",
        "label": "Warning Background",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-banner-warning-color",
        "label": "Warning Color",
        "type": "color",
        "default": "var(--fnd-color-on-warning)"
      },
      {
        "id": "nc-banner-danger-bg",
        "label": "Danger Background",
        "type": "color",
        "default": "var(--fnd-color-feedback-danger)"
      },
      {
        "id": "nc-banner-danger-color",
        "label": "Danger Color",
        "type": "color",
        "default": "var(--fnd-color-on-danger)"
      },
      {
        "id": "nc-banner-success-bg",
        "label": "Success Background",
        "type": "color",
        "default": "var(--fnd-color-feedback-success)"
      },
      {
        "id": "nc-banner-success-color",
        "label": "Success Color",
        "type": "color",
        "default": "var(--fnd-color-on-success)"
      },
      {
        "id": "nc-banner-close-size",
        "label": "Close Button Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-banner-close-radius",
        "label": "Close Button Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-banner-close-opacity",
        "label": "Close Button Opacity",
        "type": "other",
        "default": "var(--fnd-opacity-medium)"
      },
      {
        "id": "nc-banner-close-opacity-hover",
        "label": "Close Button Hover Opacity",
        "type": "other",
        "default": "1"
      },
      {
        "id": "nc-banner-link-weight",
        "label": "Link Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-banner-link-underline",
        "label": "Link Underline",
        "type": "other",
        "default": "underline"
      },
      {
        "id": "nc-banner-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-banner-accent-border-width",
        "label": "Accent Border Width",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-banner-accent-border-color",
        "label": "Accent Border Color",
        "type": "color",
        "default": "currentColor"
      },
      {
        "id": "nc-banner-dismiss-duration",
        "label": "Dismiss Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-300)"
      },
      {
        "id": "nc-banner-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-banner-icon-size",
          "nc-banner-accent-border-width"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-banner-title-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-banner-accent-border-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-banner-dismiss-duration"
        ]
      }
    ]
  },
  {
    "id": "bento-grid",
    "label": "Bento Grid",
    "icon": "components",
    "subgroups": [
      {
        "id": "layout",
        "label": "Layout",
        "tokenIds": [
          "nc-bento-grid-gap",
          "nc-bento-grid-columns",
          "nc-bento-grid-cell-min",
          "nc-bento-grid-padding",
          "nc-bento-grid-radius"
        ]
      },
      {
        "id": "surface",
        "label": "Surface & Border",
        "tokenIds": [
          "nc-bento-grid-surface",
          "nc-bento-grid-border",
          "nc-bento-grid-border-hover"
        ]
      },
      {
        "id": "accent",
        "label": "Accent & Text",
        "tokenIds": [
          "nc-bento-grid-accent",
          "nc-bento-grid-title",
          "nc-bento-grid-text"
        ]
      },
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-bento-grid-scrim-background",
          "nc-bento-grid-cell-box-shadow",
          "nc-bento-grid-cell-hover-box-shadow"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-bento-grid-gap",
        "label": "Gap",
        "type": "size",
        "default": "clamp(0.75rem, 1.6vw, 1.5rem)"
      },
      {
        "id": "nc-bento-grid-columns",
        "label": "Columns",
        "type": "number",
        "default": "4"
      },
      {
        "id": "nc-bento-grid-cell-min",
        "label": "Cell Min",
        "type": "size",
        "default": "11.25rem"
      },
      {
        "id": "nc-bento-grid-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--fnd-radius-4xl)"
      },
      {
        "id": "nc-bento-grid-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-07)"
      },
      {
        "id": "nc-bento-grid-surface",
        "label": "Surface",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-bento-grid-border",
        "label": "Border",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-bento-grid-border-hover",
        "label": "Border Hover",
        "type": "color",
        "default": "var(--nc-card-hover-border)"
      },
      {
        "id": "nc-bento-grid-accent",
        "label": "Accent",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-bento-grid-title",
        "label": "Title",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-bento-grid-text",
        "label": "Text",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      }
    ]
  },
  {
    "id": "breadcrumb",
    "label": "Breadcrumb",
    "icon": "arrows-right",
    "tokens": [
      {
        "id": "nc-breadcrumb-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-breadcrumb-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-breadcrumb-color",
        "label": "Link Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-breadcrumb-color-current",
        "label": "Current Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-breadcrumb-color-hover",
        "label": "Hover Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-breadcrumb-separator-color",
        "label": "Separator Color",
        "type": "color",
        "default": "var(--fnd-color-text-disabled)"
      },
      {
        "id": "nc-breadcrumb-separator-size",
        "label": "Separator Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-breadcrumb-separator-custom",
        "label": "Custom Separator Content",
        "type": "string",
        "default": "'·'"
      },
      {
        "id": "nc-breadcrumb-dropdown-min-width",
        "label": "Dropdown Min Width",
        "type": "size",
        "default": "160px"
      },
      {
        "id": "nc-breadcrumb-font-size-sm",
        "label": "Font Size SM",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-breadcrumb-separator-opacity",
        "label": "Separator Opacity",
        "type": "opacity",
        "default": "0.4"
      },
      {
        "id": "nc-breadcrumb-separator-min-width",
        "label": "Separator Min Width",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-breadcrumb-ghost-color",
        "label": "Ghost Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-breadcrumb-ghost-color-hover",
        "label": "Ghost Color Hover",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-breadcrumb-back-icon-size",
        "label": "Back Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-breadcrumb-back-gap",
        "label": "Back Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-breadcrumb-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-ui)"
      }
    ],
    "subGroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-breadcrumb-gap",
          "nc-breadcrumb-font-size",
          "nc-breadcrumb-separator-size",
          "nc-breadcrumb-separator-custom"
        ]
      },
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-breadcrumb-color",
          "nc-breadcrumb-color-current",
          "nc-breadcrumb-color-hover",
          "nc-breadcrumb-separator-color"
        ]
      },
      {
        "id": "dropdown",
        "label": "Dropdown",
        "tokenIds": [
          "nc-breadcrumb-dropdown-min-width"
        ]
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-breadcrumb-separator-min-width",
          "nc-breadcrumb-back-icon-size",
          "nc-breadcrumb-back-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-breadcrumb-font-size-sm",
          "nc-breadcrumb-font-family"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-breadcrumb-ghost-color",
          "nc-breadcrumb-ghost-color-hover"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-breadcrumb-separator-opacity"
        ]
      }
    ]
  },
  {
    "id": "button",
    "label": "Button",
    "icon": "rectangle",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-button-height-xs",
          "nc-button-height-sm",
          "nc-button-height-md",
          "nc-button-height-lg",
          "nc-button-padding-x-xs",
          "nc-button-padding-x-sm",
          "nc-button-padding-x-md",
          "nc-button-padding-x-lg",
          "nc-button-padding-y-xs",
          "nc-button-padding-y-sm",
          "nc-button-padding-y-md",
          "nc-button-padding-y-lg",
          "nc-button-radius-xs",
          "nc-button-radius-sm",
          "nc-button-radius-md",
          "nc-button-radius-lg",
          "nc-button-radius-full",
          "nc-button-border-width-sm",
          "nc-button-border-width-lg",
          "nc-button-touch-target-min",
          "nc-button-fab-size",
          "nc-button-fab-radius"
        ]
      },
      {
        "id": "typography",
        "label": "Typography",
        "tokenIds": [
          "nc-button-font-size-xs",
          "nc-button-font-size-sm",
          "nc-button-font-size-md",
          "nc-button-font-size-lg",
          "nc-button-line-height",
          "nc-button-font-weight",
          "nc-button-gap",
          "nc-button-min-width",
          "nc-button-label-compact",
          "nc-button-label-expressive",
          "nc-button-font-family"
        ]
      },
      {
        "id": "icon-sizing",
        "label": "Icon Sizing",
        "category": "patterns",
        "tokenIds": [
          "nc-button-icon-size-xs",
          "nc-button-icon-size-sm",
          "nc-button-icon-size-md",
          "nc-button-icon-size-lg",
          "nc-button-icon-gap-xs",
          "nc-button-icon-gap-sm",
          "nc-button-icon-gap-md",
          "nc-button-icon-gap-lg"
        ]
      },
      {
        "id": "interaction",
        "label": "Interaction",
        "category": "state",
        "tokenIds": [
          "nc-button-transition-duration",
          "nc-button-scale-active",
          "nc-button-opacity-disabled"
        ]
      },
      {
        "id": "primary",
        "label": "Primary",
        "category": "main",
        "tokenIds": [
          "nc-button-primary-bg",
          "nc-button-primary-bg-hover",
          "nc-button-primary-bg-active",
          "nc-button-primary-color",
          "nc-button-primary-border"
        ]
      },
      {
        "id": "secondary",
        "label": "Secondary",
        "category": "main",
        "tokenIds": [
          "nc-button-secondary-bg",
          "nc-button-secondary-bg-hover",
          "nc-button-secondary-bg-active",
          "nc-button-secondary-color",
          "nc-button-secondary-border"
        ]
      },
      {
        "id": "accent",
        "label": "Accent",
        "category": "main",
        "tokenIds": [
          "nc-button-accent-bg",
          "nc-button-accent-bg-hover",
          "nc-button-accent-bg-active",
          "nc-button-accent-color",
          "nc-button-accent-border"
        ]
      },
      {
        "id": "outline",
        "label": "Outline",
        "category": "supporting",
        "tokenIds": [
          "nc-button-outline-bg",
          "nc-button-outline-bg-hover",
          "nc-button-outline-bg-active",
          "nc-button-outline-color",
          "nc-button-outline-border"
        ]
      },
      {
        "id": "ghost",
        "label": "Ghost",
        "category": "supporting",
        "tokenIds": [
          "nc-button-ghost-bg",
          "nc-button-ghost-bg-hover",
          "nc-button-ghost-bg-active",
          "nc-button-ghost-color",
          "nc-button-ghost-border"
        ]
      },
      {
        "id": "success",
        "label": "Success",
        "category": "system",
        "tokenIds": [
          "nc-button-success-bg",
          "nc-button-success-bg-hover",
          "nc-button-success-bg-active",
          "nc-button-success-color",
          "nc-button-success-border"
        ]
      },
      {
        "id": "warning",
        "label": "Warning",
        "category": "system",
        "tokenIds": [
          "nc-button-warning-bg",
          "nc-button-warning-bg-hover",
          "nc-button-warning-bg-active",
          "nc-button-warning-color",
          "nc-button-warning-border"
        ]
      },
      {
        "id": "info",
        "label": "Info",
        "category": "system",
        "tokenIds": [
          "nc-button-info-bg",
          "nc-button-info-bg-hover",
          "nc-button-info-bg-active",
          "nc-button-info-color",
          "nc-button-info-border"
        ]
      },
      {
        "id": "error",
        "label": "Error",
        "category": "system",
        "tokenIds": [
          "nc-button-error-bg",
          "nc-button-error-bg-hover",
          "nc-button-error-bg-active",
          "nc-button-error-color",
          "nc-button-error-border"
        ]
      },
      {
        "id": "disabled",
        "label": "Disabled",
        "category": "state",
        "tokenIds": [
          "nc-button-disabled-bg",
          "nc-button-disabled-color",
          "nc-button-disabled-border"
        ]
      },
      {
        "id": "spinner",
        "label": "Spinner / Loading",
        "category": "patterns",
        "tokenIds": [
          "nc-button-spinner-size",
          "nc-button-spinner-border-width"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-button-inverted-color",
          "nc-button-inverted-border",
          "nc-button-soft-color",
          "nc-button-soft-border",
          "nc-button-fab-shadow",
          "nc-button-fab-shadow-hover"
        ]
      }
    ],
    "arenaConfig": {
      "type": "variants-matrix",
      "variants": [
        {
          "id": "primary",
          "label": "Primary",
          "category": "main"
        },
        {
          "id": "secondary",
          "label": "Secondary",
          "category": "main"
        },
        {
          "id": "accent",
          "label": "Accent",
          "category": "main"
        },
        {
          "id": "outline",
          "label": "Outline",
          "category": "supporting"
        },
        {
          "id": "ghost",
          "label": "Ghost",
          "category": "supporting"
        },
        {
          "id": "success",
          "label": "Success",
          "category": "system"
        },
        {
          "id": "warning",
          "label": "Warning",
          "category": "system"
        },
        {
          "id": "info",
          "label": "Info",
          "category": "system"
        },
        {
          "id": "error",
          "label": "Error",
          "category": "system"
        }
      ],
      "sizes": [
        "xs",
        "sm",
        "md",
        "lg"
      ],
      "tokenPattern": {
        "background": "nc-button-{variant}-bg",
        "backgroundHover": "nc-button-{variant}-bg-hover",
        "backgroundActive": "nc-button-{variant}-bg-active",
        "color": "nc-button-{variant}-color",
        "borderColor": "nc-button-{variant}-border",
        "height": "nc-button-height-{size}",
        "radius": "nc-button-radius-{size}",
        "fontSize": "nc-button-font-size-{size}",
        "paddingX": "nc-button-padding-x-{size}",
        "paddingY": "nc-button-padding-y-{size}"
      },
      "states": [
        "default",
        "hover",
        "active",
        "disabled"
      ],
      "specimens": [
        {
          "id": "with-icon",
          "label": "With Icon",
          "renderType": "button-with-icon"
        },
        {
          "id": "icon-only",
          "label": "Icon Only",
          "renderType": "button-icon-only"
        },
        {
          "id": "loading",
          "label": "Loading",
          "renderType": "button-loading"
        },
        {
          "id": "group",
          "label": "Button Group",
          "renderType": "button-group"
        },
        {
          "id": "toggle",
          "label": "Toggle",
          "renderType": "button-toggle"
        },
        {
          "id": "link",
          "label": "Link as Button",
          "renderType": "button-link"
        }
      ]
    },
    "tokens": [
      {
        "id": "nc-button-height-xs",
        "label": "Height XS",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-button-height-sm",
        "label": "Height SM",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-button-height-md",
        "label": "Height MD",
        "type": "size",
        "default": "40px"
      },
      {
        "id": "nc-button-height-lg",
        "label": "Height LG",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-button-padding-x-xs",
        "label": "Padding X — XS",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-button-padding-x-sm",
        "label": "Padding X — SM",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-button-padding-x-md",
        "label": "Padding X — MD",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-button-padding-x-lg",
        "label": "Padding X — LG",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-button-padding-y-xs",
        "label": "Padding Y — XS",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-button-padding-y-sm",
        "label": "Padding Y — SM",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-button-padding-y-md",
        "label": "Padding Y — MD",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-button-padding-y-lg",
        "label": "Padding Y — LG",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-button-radius-xs",
        "label": "Radius XS",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-button-radius-sm",
        "label": "Radius SM",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-button-radius-md",
        "label": "Radius MD",
        "type": "size",
        "default": "6px"
      },
      {
        "id": "nc-button-radius-lg",
        "label": "Radius LG",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-button-radius-full",
        "label": "Radius Pill",
        "type": "size",
        "default": "9999px"
      },
      {
        "id": "nc-button-font-size-xs",
        "label": "Font Size XS",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-button-font-size-sm",
        "label": "Font Size SM",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-button-font-size-md",
        "label": "Font Size MD",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-button-font-size-lg",
        "label": "Font Size LG",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-button-line-height",
        "label": "Line Height",
        "type": "generic",
        "default": "1.25"
      },
      {
        "id": "nc-button-font-weight",
        "label": "Font Weight",
        "type": "generic",
        "default": "600"
      },
      {
        "id": "nc-button-gap",
        "label": "Icon Gap",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-button-min-width",
        "label": "Min Width",
        "type": "size",
        "default": "64px"
      },
      {
        "id": "nc-button-label-compact",
        "label": "Label Compact (XS/SM)",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-button-label-expressive",
        "label": "Label Expressive (MD/LG)",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-button-border-width-sm",
        "label": "Border Width SM",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-button-border-width-lg",
        "label": "Border Width LG",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-button-transition-duration",
        "label": "Transition Duration",
        "type": "generic",
        "default": "200ms"
      },
      {
        "id": "nc-button-scale-active",
        "label": "Scale Active",
        "type": "generic",
        "default": "0.98"
      },
      {
        "id": "nc-button-opacity-disabled",
        "label": "Opacity Disabled",
        "type": "generic",
        "default": "0.5"
      },
      {
        "id": "nc-button-icon-gap-xs",
        "label": "Icon Gap XS",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-button-icon-gap-sm",
        "label": "Icon Gap SM",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-button-icon-gap-md",
        "label": "Icon Gap MD",
        "type": "size",
        "default": "var(--nc-button-gap)"
      },
      {
        "id": "nc-button-icon-gap-lg",
        "label": "Icon Gap LG",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-button-icon-size-xs",
        "label": "Icon Size XS",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-button-icon-size-sm",
        "label": "Icon Size SM",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-button-icon-size-md",
        "label": "Icon Size MD",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-button-icon-size-lg",
        "label": "Icon Size LG",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-button-primary-bg",
        "label": "Primary BG",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-button-primary-bg-hover",
        "label": "Primary BG Hover",
        "type": "color",
        "ref": "interactive-hover"
      },
      {
        "id": "nc-button-primary-bg-active",
        "label": "Primary BG Active",
        "type": "color",
        "ref": "interactive-active"
      },
      {
        "id": "nc-button-primary-color",
        "label": "Primary Text",
        "type": "color",
        "ref": "text-on-interactive"
      },
      {
        "id": "nc-button-primary-border",
        "label": "Primary Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-secondary-bg",
        "label": "Secondary BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-secondary-bg-hover",
        "label": "Secondary BG Hover",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-button-secondary-bg-active",
        "label": "Secondary BG Active",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-button-secondary-color",
        "label": "Secondary Text",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-button-secondary-border",
        "label": "Secondary Border",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-button-accent-bg",
        "label": "Accent BG",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-button-accent-bg-hover",
        "label": "Accent BG Hover",
        "type": "color",
        "ref": "background-accent-secondary"
      },
      {
        "id": "nc-button-accent-bg-active",
        "label": "Accent BG Active",
        "type": "color",
        "default": "#00c01a",
        "darkDefault": "#3df643"
      },
      {
        "id": "nc-button-accent-color",
        "label": "Accent Text",
        "type": "color",
        "default": "#000000"
      },
      {
        "id": "nc-button-accent-border",
        "label": "Accent Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-outline-bg",
        "label": "Outline BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-outline-bg-hover",
        "label": "Outline BG Hover",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-button-outline-bg-active",
        "label": "Outline BG Active",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-button-outline-color",
        "label": "Outline Text",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-button-outline-border",
        "label": "Outline Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-button-ghost-bg",
        "label": "Ghost BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-ghost-bg-hover",
        "label": "Ghost BG Hover",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-button-ghost-bg-active",
        "label": "Ghost BG Active",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-button-ghost-color",
        "label": "Ghost Text",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-button-ghost-border",
        "label": "Ghost Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-success-bg",
        "label": "Success BG",
        "type": "color",
        "ref": "feedback-success"
      },
      {
        "id": "nc-button-success-bg-hover",
        "label": "Success BG Hover",
        "type": "color",
        "default": "#1f893d",
        "darkDefault": "#45af63"
      },
      {
        "id": "nc-button-success-bg-active",
        "label": "Success BG Active",
        "type": "color",
        "default": "#1b7936",
        "darkDefault": "#5bb976"
      },
      {
        "id": "nc-button-success-color",
        "label": "Success Text",
        "type": "color",
        "default": "#ffffff"
      },
      {
        "id": "nc-button-success-border",
        "label": "Success Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-warning-bg",
        "label": "Warning BG",
        "type": "color",
        "ref": "feedback-warning"
      },
      {
        "id": "nc-button-warning-bg-hover",
        "label": "Warning BG Hover",
        "type": "color",
        "default": "#b48b00",
        "darkDefault": "#dab226"
      },
      {
        "id": "nc-button-warning-bg-active",
        "label": "Warning BG Active",
        "type": "color",
        "default": "#9f7b00",
        "darkDefault": "#dfbb40"
      },
      {
        "id": "nc-button-warning-color",
        "label": "Warning Text",
        "type": "color",
        "default": "#000000"
      },
      {
        "id": "nc-button-warning-border",
        "label": "Warning Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-info-bg",
        "label": "Info BG",
        "type": "color",
        "ref": "feedback-info"
      },
      {
        "id": "nc-button-info-bg-hover",
        "label": "Info BG Hover",
        "type": "color",
        "default": "#3b74d9",
        "darkDefault": "#619bff"
      },
      {
        "id": "nc-button-info-bg-active",
        "label": "Info BG Active",
        "type": "color",
        "default": "#3467bf",
        "darkDefault": "#74a7ff"
      },
      {
        "id": "nc-button-info-color",
        "label": "Info Text",
        "type": "color",
        "default": "#ffffff"
      },
      {
        "id": "nc-button-info-border",
        "label": "Info Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-error-bg",
        "label": "Error BG",
        "type": "color",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-button-error-bg-hover",
        "label": "Error BG Hover",
        "type": "color",
        "default": "#d54149",
        "darkDefault": "#fb686f"
      },
      {
        "id": "nc-button-error-bg-active",
        "label": "Error BG Active",
        "type": "color",
        "default": "#bc3a41",
        "darkDefault": "#fb7a80"
      },
      {
        "id": "nc-button-error-color",
        "label": "Error Text",
        "type": "color",
        "default": "#ffffff"
      },
      {
        "id": "nc-button-error-border",
        "label": "Error Border",
        "type": "color",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-button-disabled-bg",
        "label": "Disabled BG",
        "type": "color",
        "ref": "background-disabled"
      },
      {
        "id": "nc-button-disabled-color",
        "label": "Disabled Text",
        "type": "color",
        "ref": "text-disabled"
      },
      {
        "id": "nc-button-disabled-border",
        "label": "Disabled Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-button-spinner-size",
        "label": "Spinner Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-button-spinner-border-width",
        "label": "Spinner Border Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-button-touch-target-min",
        "label": "Touch Target Min",
        "type": "size",
        "default": "var(--fnd-size-touch-target)"
      },
      {
        "id": "nc-button-inverted-color",
        "label": "Inverted Color",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-button-inverted-border",
        "label": "Inverted Border",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-button-soft-color",
        "label": "Soft Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-button-soft-border",
        "label": "Soft Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-button-fab-size",
        "label": "Fab Size",
        "type": "size",
        "default": "56px"
      },
      {
        "id": "nc-button-fab-radius",
        "label": "Fab Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-button-fab-shadow",
        "label": "Fab Shadow",
        "type": "color",
        "default": "var(--fnd-elevation-overlay)"
      },
      {
        "id": "nc-button-fab-shadow-hover",
        "label": "Fab Shadow Hover",
        "type": "color",
        "default": "var(--fnd-elevation-floating)"
      },
      {
        "id": "nc-button-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-ui)"
      }
    ]
  },
  {
    "id": "card",
    "label": "Card",
    "icon": "id",
    "subgroups": [
      {
        "id": "basis",
        "label": "Basis",
        "tokenIds": [
          "nc-card-bg",
          "nc-card-color",
          "nc-card-border",
          "nc-card-radius",
          "nc-card-padding",
          "nc-card-shadow",
          "nc-card-shadow-hover",
          "nc-card-border-width",
          "nc-card-disabled-opacity"
        ]
      },
      {
        "id": "spacing",
        "label": "Abstände",
        "tokenIds": [
          "nc-card-header-gap",
          "nc-card-content-padding",
          "nc-card-footer-padding",
          "nc-card-footer-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-card-title-font-size",
          "nc-card-title-font-weight",
          "nc-card-title-color",
          "nc-card-title-line-height",
          "nc-card-description-font-size",
          "nc-card-description-color",
          "nc-card-description-line-height",
          "nc-card-label-weight",
          "nc-card-label-tracking",
          "nc-card-label-transform",
          "nc-card-link-hover-decoration"
        ]
      },
      {
        "id": "interactive",
        "label": "Interaktiv",
        "tokenIds": [
          "nc-card-hover-border",
          "nc-card-nav-hover-border"
        ]
      },
      {
        "id": "selectable",
        "label": "Auswählbar",
        "tokenIds": [
          "nc-card-selected-border",
          "nc-card-selected-bg",
          "nc-card-selected-ring-width"
        ]
      },
      {
        "id": "expandable",
        "label": "Aufklappbar",
        "tokenIds": [
          "nc-card-summary-font-weight",
          "nc-card-summary-padding",
          "nc-card-details-content-padding",
          "nc-card-expand-icon-size"
        ]
      },
      {
        "id": "status",
        "label": "Status",
        "tokenIds": [
          "nc-card-status-border-width",
          "nc-card-status-success-border",
          "nc-card-status-warning-border",
          "nc-card-status-danger-border",
          "nc-card-status-info-border"
        ]
      },
      {
        "id": "preview",
        "label": "Preview",
        "tokenIds": [
          "nc-card-preview-media-ratio",
          "nc-card-preview-title-size"
        ]
      },
      {
        "id": "summary",
        "label": "Summary",
        "tokenIds": [
          "nc-card-summary-avatar-size",
          "nc-card-summary-avatar-radius"
        ]
      },
      {
        "id": "action",
        "label": "Aktion",
        "tokenIds": [
          "nc-card-action-icon-size"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-card-label-size",
          "nc-card-summary-icon-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-card-label-color",
          "nc-card-hover-surface",
          "nc-card-hover-glow",
          "nc-card-summary-icon-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-card-hover-glow-opacity",
          "nc-card-hover-duration",
          "nc-card-hover-glow-duration",
          "nc-card-hover-ease"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-card-label-family",
          "nc-card-hover-lift",
          "nc-card-summary-icon-spacing"
        ]
      },
      {
        "id": "date-badge",
        "label": "Datums-Abzeichen",
        "tokenIds": [
          "nc-card-date-badge-bg",
          "nc-card-date-badge-color",
          "nc-card-date-badge-radius",
          "nc-card-date-badge-padding",
          "nc-card-date-badge-offset",
          "nc-card-date-badge-shadow",
          "nc-card-date-badge-day-size"
        ]
      },
      {
        "id": "medien",
        "label": "Bilder einfärben",
        "tokenIds": [
          "nc-card-medien-ton-gruen",
          "nc-card-medien-ton-aqua",
          "nc-card-medien-ton-lime",
          "nc-card-medien-ton-forest",
          "nc-card-medien-schwarzpunkt"
        ]
      },
      {
        "id": "story",
        "label": "Story (Success Stories)",
        "tokenIds": [
          "nc-card-story-media-ratio",
          "nc-card-story-media-bg",
          "nc-card-story-motto-color",
          "nc-card-story-metric-rule",
          "nc-card-story-metric-rule-width",
          "nc-card-story-metric-value-family",
          "nc-card-story-metric-value-size",
          "nc-card-story-metric-value-weight",
          "nc-card-story-metric-value-color",
          "nc-card-story-metric-label-size",
          "nc-card-story-metric-label-color"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-card-bg",
        "label": "Background",
        "type": "color",
        "group": "basis",
        "ref": "background-base"
      },
      {
        "id": "nc-card-color",
        "label": "Text Color",
        "type": "color",
        "group": "basis",
        "ref": "text-primary"
      },
      {
        "id": "nc-card-border",
        "label": "Border Color",
        "type": "color",
        "group": "basis",
        "ref": "border-secondary"
      },
      {
        "id": "nc-card-radius",
        "label": "Radius",
        "type": "size",
        "group": "basis",
        "default": "16px"
      },
      {
        "id": "nc-card-padding",
        "label": "Padding",
        "type": "spacing",
        "group": "basis",
        "ref": "spacing-06"
      },
      {
        "id": "nc-card-shadow",
        "label": "Shadow",
        "type": "shadow",
        "group": "basis",
        "default": "xs"
      },
      {
        "id": "nc-card-shadow-hover",
        "label": "Shadow (Hover)",
        "type": "shadow",
        "group": "basis",
        "default": "xs"
      },
      {
        "id": "nc-card-border-width",
        "label": "Border Width",
        "type": "size",
        "group": "basis",
        "ref": "border-width-xs"
      },
      {
        "id": "nc-card-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "group": "basis",
        "ref": "opacity-disabled"
      },
      {
        "id": "nc-card-header-gap",
        "label": "Header Gap",
        "type": "spacing",
        "group": "spacing",
        "default": "var(--nc-role-gap-tight)"
      },
      {
        "id": "nc-card-content-padding",
        "label": "Content Padding",
        "type": "spacing",
        "group": "spacing",
        "ref": "spacing-06"
      },
      {
        "id": "nc-card-footer-padding",
        "label": "Footer Padding",
        "type": "spacing",
        "group": "spacing",
        "ref": "spacing-06"
      },
      {
        "id": "nc-card-footer-gap",
        "label": "Footer Gap",
        "type": "spacing",
        "group": "spacing",
        "ref": "spacing-03"
      },
      {
        "id": "nc-card-title-font-size",
        "label": "Title Font Size",
        "type": "size",
        "group": "typography",
        "default": "var(--nc-block-subtitle-size, var(--nc-role-block))"
      },
      {
        "id": "nc-card-title-font-weight",
        "label": "Title Font Weight",
        "type": "fontWeight",
        "group": "typography",
        "ref": "font-weight-semibold"
      },
      {
        "id": "nc-card-title-color",
        "label": "Title Color",
        "type": "color",
        "group": "typography",
        "ref": "text-primary"
      },
      {
        "id": "nc-card-title-line-height",
        "label": "Title Line Height",
        "type": "number",
        "group": "typography",
        "default": "var(--nc-block-subtitle-lh, 1.2)"
      },
      {
        "id": "nc-card-description-font-size",
        "label": "Description Font Size",
        "type": "size",
        "group": "typography",
        "default": "var(--nc-role-text)"
      },
      {
        "id": "nc-card-description-color",
        "label": "Description Color",
        "type": "color",
        "group": "typography",
        "ref": "text-secondary"
      },
      {
        "id": "nc-card-description-line-height",
        "label": "Description Line Height",
        "type": "number",
        "group": "typography",
        "default": "1.55"
      },
      {
        "id": "nc-card-hover-border",
        "label": "Hover Border Color",
        "type": "color",
        "group": "interactive",
        "ref": "border-control"
      },
      {
        "id": "nc-card-selected-border",
        "label": "Selected Border",
        "type": "color",
        "group": "selectable",
        "ref": "interactive-default"
      },
      {
        "id": "nc-card-selected-bg",
        "label": "Selected Background",
        "type": "color",
        "group": "selectable",
        "default": "color-mix(in srgb, var(--fnd-color-interactive-default) 8%, transparent)"
      },
      {
        "id": "nc-card-selected-ring-width",
        "label": "Selected Ring Width",
        "type": "size",
        "group": "selectable",
        "default": "2px"
      },
      {
        "id": "nc-card-summary-font-weight",
        "label": "Summary Font Weight",
        "type": "fontWeight",
        "group": "expandable",
        "ref": "font-weight-semibold"
      },
      {
        "id": "nc-card-summary-padding",
        "label": "Summary Padding",
        "type": "spacing",
        "group": "expandable",
        "ref": "spacing-06"
      },
      {
        "id": "nc-card-details-content-padding",
        "label": "Details Content Padding",
        "type": "spacing",
        "group": "expandable",
        "ref": "spacing-06"
      },
      {
        "id": "nc-card-expand-icon-size",
        "label": "Expand Icon Size",
        "type": "size",
        "group": "expandable",
        "default": "20px"
      },
      {
        "id": "nc-card-status-border-width",
        "label": "Status Border Width",
        "type": "size",
        "group": "status",
        "ref": "border-width-sm"
      },
      {
        "id": "nc-card-status-success-border",
        "label": "Status Success",
        "type": "color",
        "group": "status",
        "ref": "feedback-success"
      },
      {
        "id": "nc-card-status-warning-border",
        "label": "Status Warning",
        "type": "color",
        "group": "status",
        "ref": "feedback-warning"
      },
      {
        "id": "nc-card-status-danger-border",
        "label": "Status Danger",
        "type": "color",
        "group": "status",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-card-status-info-border",
        "label": "Status Info",
        "type": "color",
        "group": "status",
        "ref": "feedback-info"
      },
      {
        "id": "nc-card-preview-media-ratio",
        "label": "Preview Media Ratio",
        "type": "ratio",
        "group": "preview",
        "ref": "media-ratio-3-2"
      },
      {
        "id": "nc-card-preview-title-size",
        "label": "Preview Title Size",
        "type": "size",
        "group": "preview",
        "default": "var(--nc-block-subtitle-size, var(--fs-xl))"
      },
      {
        "id": "nc-card-summary-avatar-size",
        "label": "Summary Avatar Size",
        "type": "size",
        "group": "summary",
        "default": "96px"
      },
      {
        "id": "nc-card-summary-avatar-radius",
        "label": "Summary Avatar Radius",
        "type": "size",
        "group": "summary",
        "ref": "radius-full"
      },
      {
        "id": "nc-card-action-icon-size",
        "label": "Action Icon Size",
        "type": "size",
        "group": "action",
        "default": "48px"
      },
      {
        "id": "nc-card-label-family",
        "label": "Label Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-card-label-size",
        "label": "Label Size",
        "type": "size",
        "default": "var(--nc-role-kicker)"
      },
      {
        "id": "nc-card-label-weight",
        "label": "Label Weight",
        "type": "fontWeight",
        "default": "var(--nc-mono-label-weight)"
      },
      {
        "id": "nc-card-label-tracking",
        "label": "Label Tracking",
        "type": "size",
        "default": ".01em"
      },
      {
        "id": "nc-card-label-transform",
        "label": "Label Transform",
        "type": "size",
        "default": "none"
      },
      {
        "id": "nc-card-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-card-footer-label-size",
        "label": "Footer Label Size",
        "type": "size",
        "default": "var(--nc-role-text)"
      },
      {
        "id": "nc-card-footer-label-weight",
        "label": "Footer Label Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-card-hover-surface",
        "label": "Hover Surface",
        "type": "color",
        "default": "color-mix(in srgb, var(--nc-card-color) 4%, transparent)"
      },
      {
        "id": "nc-card-hover-lift",
        "label": "Hover Lift",
        "type": "size",
        "default": "0px"
      },
      {
        "id": "nc-card-hover-glow",
        "label": "Hover Glow",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-card-hover-glow-opacity",
        "label": "Hover Glow Opacity",
        "type": "color",
        "default": "0"
      },
      {
        "id": "nc-card-hover-duration",
        "label": "Hover Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-300)"
      },
      {
        "id": "nc-card-hover-glow-duration",
        "label": "Hover Glow Duration",
        "type": "color",
        "default": "var(--fnd-motion-duration-450)"
      },
      {
        "id": "nc-card-hover-ease",
        "label": "Hover Ease",
        "type": "generic",
        "default": "var(--fnd-motion-ease-informative)"
      },
      {
        "id": "nc-card-nav-hover-border",
        "label": "Navigational Hover Border",
        "type": "color",
        "group": "interactive",
        "ref": "border-strong"
      },
      {
        "id": "nc-card-link-hover-decoration",
        "label": "Link Hover Decoration",
        "type": "size",
        "default": "none"
      },
      {
        "id": "nc-card-summary-icon-size",
        "label": "Summary Icon Size",
        "type": "size",
        "default": "60px"
      },
      {
        "id": "nc-card-summary-icon-color",
        "label": "Summary Icon Color",
        "type": "color",
        "default": "var(--fnd-neutral-800)"
      },
      {
        "id": "nc-card-summary-icon-spacing",
        "label": "Summary Icon Spacing",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-card-date-badge-bg",
        "label": "Datums-Abzeichen — Fläche",
        "type": "color",
        "ref": "background-base",
        "group": "date-badge"
      },
      {
        "id": "nc-card-date-badge-color",
        "label": "Datums-Abzeichen — Text",
        "type": "color",
        "ref": "text-primary",
        "group": "date-badge"
      },
      {
        "id": "nc-card-date-badge-radius",
        "label": "Datums-Abzeichen — Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)",
        "group": "date-badge"
      },
      {
        "id": "nc-card-date-badge-padding",
        "label": "Datums-Abzeichen — Innenabstand",
        "type": "spacing",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)",
        "group": "date-badge"
      },
      {
        "id": "nc-card-date-badge-offset",
        "label": "Datums-Abzeichen — Abstand zum Rand",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)",
        "group": "date-badge"
      },
      {
        "id": "nc-card-date-badge-shadow",
        "label": "Datums-Abzeichen — Schatten",
        "type": "shadow",
        "default": "var(--fnd-elevation-raised)",
        "group": "date-badge"
      },
      {
        "id": "nc-card-date-badge-day-size",
        "label": "Datums-Abzeichen — Größe Tag",
        "type": "size",
        "default": "var(--fs-xl)",
        "group": "date-badge"
      },
      {
        "id": "nc-card-medien-ton-gruen",
        "label": "Bilder einfärben — Ton Grün",
        "type": "color",
        "default": "var(--fnd-primitive-medien-gruen-500)",
        "group": "medien"
      },
      {
        "id": "nc-card-medien-ton-aqua",
        "label": "Bilder einfärben — Ton Aqua",
        "type": "color",
        "default": "var(--fnd-primitive-aqua-500)",
        "group": "medien"
      },
      {
        "id": "nc-card-medien-ton-lime",
        "label": "Bilder einfärben — Ton Lime",
        "type": "color",
        "default": "var(--fnd-accent-200)",
        "group": "medien"
      },
      {
        "id": "nc-card-medien-ton-forest",
        "label": "Bilder einfärben — Ton Forest",
        "type": "color",
        "default": "var(--fnd-primitive-forest-300)",
        "group": "medien"
      },
      {
        "id": "nc-card-medien-schwarzpunkt",
        "label": "Bilder einfärben — Schwarzpunkt",
        "type": "number",
        "default": "0.26",
        "group": "medien"
      },
      {
        "id": "nc-card-story-media-ratio",
        "label": "Story Media Ratio",
        "type": "ratio",
        "default": "16 / 10"
      },
      {
        "id": "nc-card-story-media-bg",
        "label": "Story Media BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-card-story-motto-color",
        "label": "Story Motto Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-card-story-metric-rule",
        "label": "Story Metric Rule",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-card-story-metric-rule-width",
        "label": "Story Metric Rule Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-card-story-metric-value-family",
        "label": "Story Metric Value Family",
        "type": "fontFamily",
        "default": "var(--font-heading)"
      },
      {
        "id": "nc-card-story-metric-value-size",
        "label": "Story Metric Value Size",
        "type": "size",
        "default": "var(--fs-3xl)"
      },
      {
        "id": "nc-card-story-metric-value-weight",
        "label": "Story Metric Value Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-card-story-metric-value-color",
        "label": "Story Metric Value Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-card-story-metric-label-size",
        "label": "Story Metric Label Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-card-story-metric-label-color",
        "label": "Story Metric Label Color",
        "type": "color",
        "ref": "text-secondary"
      }
    ]
  },
  {
    "id": "card-grid",
    "label": "Card Grid",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-card-grid-gap"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-card-grid-anim-duration",
          "nc-card-grid-anim-translate-y"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-card-grid-columns"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-card-grid-columns",
        "label": "Columns",
        "type": "size",
        "default": "repeat(auto-fill, minmax(300px, 1fr))"
      },
      {
        "id": "nc-card-grid-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-card-grid-anim-duration",
        "label": "Anim Duration",
        "type": "duration",
        "default": "0.5s"
      },
      {
        "id": "nc-card-grid-anim-translate-y",
        "label": "Anim Translate Y",
        "type": "size",
        "default": "2rem"
      }
    ]
  },
  {
    "id": "content-feed",
    "label": "Content Feed",
    "icon": "news",
    "subgroups": [
      {
        "id": "abstaende",
        "label": "Abstände",
        "tokenIds": [
          "nc-content-feed-gap",
          "nc-content-feed-filter-gap"
        ]
      },
      {
        "id": "wischleiste",
        "label": "Wischleiste (Handy)",
        "tokenIds": [
          "nc-content-feed-track-item",
          "nc-content-feed-track-gap"
        ]
      },
      {
        "id": "magazin",
        "label": "Magazin",
        "tokenIds": [
          "nc-content-feed-magazin-title-size",
          "nc-content-feed-magazin-intro-color",
          "nc-content-feed-magazin-intro-width",
          "nc-content-feed-magazin-rule-width",
          "nc-content-feed-magazin-rule-color",
          "nc-content-feed-magazin-feature-width",
          "nc-content-feed-magazin-feature-title-size",
          "nc-content-feed-magazin-top-gap",
          "nc-content-feed-magazin-side-gap",
          "nc-content-feed-magazin-side-media-size",
          "nc-content-feed-magazin-side-title-size",
          "nc-content-feed-magazin-subhead-size"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-content-feed-gap",
        "label": "Abstand zwischen Kopf, Filter, Karten und Fuß",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-content-feed-filter-gap",
        "label": "Abstand der Filterreiter",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-content-feed-track-item",
        "label": "Kartenbreite in der Wischleiste",
        "type": "size",
        "default": "80%"
      },
      {
        "id": "nc-content-feed-track-gap",
        "label": "Abstand in der Wischleiste",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-content-feed-magazin-title-size",
        "label": "Titel im Kopf — Schriftgröße",
        "type": "size",
        "default": "var(--fs-5xl)"
      },
      {
        "id": "nc-content-feed-magazin-intro-color",
        "label": "Einleitung — Farbe",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-content-feed-magazin-intro-width",
        "label": "Einleitung — größte Breite",
        "type": "size",
        "default": "44ch"
      },
      {
        "id": "nc-content-feed-magazin-rule-width",
        "label": "Linie unter dem Kopf — Stärke",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-content-feed-magazin-rule-color",
        "label": "Linie unter dem Kopf — Farbe",
        "type": "color",
        "default": "var(--fnd-color-border-strong)"
      },
      {
        "id": "nc-content-feed-magazin-feature-width",
        "label": "Aufmacher — Anteil an der Breite",
        "type": "size",
        "default": "60%"
      },
      {
        "id": "nc-content-feed-magazin-feature-title-size",
        "label": "Aufmacher — Titelgröße",
        "type": "size",
        "default": "var(--fs-2xl)"
      },
      {
        "id": "nc-content-feed-magazin-top-gap",
        "label": "Abstand Aufmacher zu Nebenbeiträgen",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-content-feed-magazin-side-gap",
        "label": "Abstand zwischen den Nebenbeiträgen",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-content-feed-magazin-side-media-size",
        "label": "Nebenbeitrag — Bildbreite",
        "type": "size",
        "default": "6rem"
      },
      {
        "id": "nc-content-feed-magazin-side-title-size",
        "label": "Nebenbeitrag — Titelgröße",
        "type": "size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-content-feed-magazin-subhead-size",
        "label": "Zwischentitel „Neueste Artikel“ — Schriftgröße",
        "type": "size",
        "default": "var(--fs-xl)"
      }
    ]
  },
  {
    "id": "byline",
    "label": "Byline",
    "icon": "user-circle",
    "subgroups": [
      {
        "id": "foto",
        "label": "Foto",
        "tokenIds": [
          "nc-byline-gap",
          "nc-byline-photo-size",
          "nc-byline-photo-size-sm",
          "nc-byline-initials-size",
          "nc-byline-initials-size-sm"
        ]
      },
      {
        "id": "text",
        "label": "Name und Angaben",
        "tokenIds": [
          "nc-byline-font-size",
          "nc-byline-font-size-sm",
          "nc-byline-name-color",
          "nc-byline-name-weight",
          "nc-byline-meta-color"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-byline-gap",
        "label": "Abstand Foto zu Text",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)",
        "group": "foto"
      },
      {
        "id": "nc-byline-photo-size",
        "label": "Fotogröße",
        "type": "size",
        "default": "var(--nc-avatar-size-md)",
        "group": "foto"
      },
      {
        "id": "nc-byline-photo-size-sm",
        "label": "Fotogröße (Karte)",
        "type": "size",
        "default": "var(--nc-avatar-size-sm)",
        "group": "foto"
      },
      {
        "id": "nc-byline-initials-size",
        "label": "Schriftgröße Initialen",
        "type": "size",
        "default": "var(--nc-avatar-font-size-md)",
        "group": "foto"
      },
      {
        "id": "nc-byline-initials-size-sm",
        "label": "Schriftgröße Initialen (Karte)",
        "type": "size",
        "default": "var(--nc-avatar-font-size-sm)",
        "group": "foto"
      },
      {
        "id": "nc-byline-font-size",
        "label": "Schriftgröße",
        "type": "size",
        "default": "var(--fs-sm)",
        "group": "text"
      },
      {
        "id": "nc-byline-font-size-sm",
        "label": "Schriftgröße (Karte)",
        "type": "size",
        "default": "var(--fs-xs)",
        "group": "text"
      },
      {
        "id": "nc-byline-name-color",
        "label": "Name — Farbe",
        "type": "color",
        "ref": "text-primary",
        "group": "text"
      },
      {
        "id": "nc-byline-name-weight",
        "label": "Name — Schriftstärke",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)",
        "group": "text"
      },
      {
        "id": "nc-byline-meta-color",
        "label": "Lesezeit und Datum — Farbe",
        "type": "color",
        "ref": "text-secondary",
        "group": "text"
      }
    ]
  },
  {
    "id": "share-bar",
    "label": "Teilen-Leiste",
    "icon": "share",
    "subgroups": [
      {
        "id": "leiste",
        "label": "Leiste",
        "tokenIds": [
          "nc-share-bar-gap",
          "nc-share-bar-padding-block",
          "nc-share-bar-border-width",
          "nc-share-bar-border-color",
          "nc-share-bar-label-color",
          "nc-share-bar-icon-color"
        ]
      },
      {
        "id": "blase",
        "label": "Blase an der Textstelle",
        "tokenIds": [
          "nc-share-bar-popover-bg",
          "nc-share-bar-popover-color",
          "nc-share-bar-popover-radius",
          "nc-share-bar-popover-padding",
          "nc-share-bar-popover-shadow",
          "nc-share-bar-popover-arrow"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-share-bar-gap",
        "label": "Abstand der Knöpfe",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)",
        "group": "leiste"
      },
      {
        "id": "nc-share-bar-padding-block",
        "label": "Innenabstand oben und unten",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)",
        "group": "leiste"
      },
      {
        "id": "nc-share-bar-border-width",
        "label": "Leistenrahmen — Stärke",
        "type": "size",
        "default": "1px",
        "group": "leiste"
      },
      {
        "id": "nc-share-bar-border-color",
        "label": "Leistenrahmen — Farbe",
        "type": "color",
        "default": "var(--fnd-color-border-hairline)",
        "group": "leiste"
      },
      {
        "id": "nc-share-bar-label-color",
        "label": "Beschriftung — Farbe",
        "type": "color",
        "ref": "text-secondary",
        "group": "leiste"
      },
      {
        "id": "nc-share-bar-icon-color",
        "label": "Symbole — Farbe",
        "type": "color",
        "ref": "text-secondary",
        "group": "leiste"
      },
      {
        "id": "nc-share-bar-popover-bg",
        "label": "Blase — Fläche",
        "type": "color",
        "ref": "background-inverse",
        "group": "blase"
      },
      {
        "id": "nc-share-bar-popover-color",
        "label": "Blase — Text",
        "type": "color",
        "ref": "text-inverse",
        "group": "blase"
      },
      {
        "id": "nc-share-bar-popover-radius",
        "label": "Blase — Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)",
        "group": "blase"
      },
      {
        "id": "nc-share-bar-popover-padding",
        "label": "Blase — Innenabstand",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)",
        "group": "blase"
      },
      {
        "id": "nc-share-bar-popover-shadow",
        "label": "Blase — Schatten",
        "type": "shadow",
        "default": "var(--fnd-elevation-floating)",
        "group": "blase"
      },
      {
        "id": "nc-share-bar-popover-arrow",
        "label": "Blase — Größe der Spitze",
        "type": "size",
        "default": "6px",
        "group": "blase"
      }
    ]
  },
  {
    "id": "blog-article",
    "label": "Blog-Artikel",
    "icon": "article",
    "subgroups": [
      {
        "id": "fliesstext",
        "label": "Fließtext und Spalte",
        "tokenIds": [
          "nc-blog-article-font-size",
          "nc-blog-article-line-height",
          "nc-blog-article-measure",
          "nc-blog-article-gap"
        ]
      },
      {
        "id": "kopf",
        "label": "Kopf",
        "tokenIds": [
          "nc-blog-article-category-color",
          "nc-blog-article-subtitle-size",
          "nc-blog-article-subtitle-color"
        ]
      },
      {
        "id": "bild-zitat",
        "label": "Bild, Zitat und Markierung",
        "tokenIds": [
          "nc-blog-article-figure-bleed",
          "nc-blog-article-caption-color",
          "nc-blog-article-quote-size",
          "nc-blog-article-quote-border-width",
          "nc-blog-article-quote-border-color",
          "nc-blog-article-mark-bg",
          "nc-blog-article-mark-color"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-blog-article-font-size",
        "label": "Fließtext — Schriftgröße",
        "type": "size",
        "default": "var(--fs-lg)",
        "group": "fliesstext"
      },
      {
        "id": "nc-blog-article-line-height",
        "label": "Fließtext — Zeilenabstand",
        "type": "number",
        "default": "1.75",
        "group": "fliesstext"
      },
      {
        "id": "nc-blog-article-measure",
        "label": "Spaltenbreite (52ch ≈ 65 Zeichen je Zeile)",
        "type": "size",
        "default": "52ch",
        "group": "fliesstext"
      },
      {
        "id": "nc-blog-article-gap",
        "label": "Abstand der Teile",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)",
        "group": "fliesstext"
      },
      {
        "id": "nc-blog-article-category-color",
        "label": "Kategorie — Farbe",
        "type": "color",
        "ref": "text-link",
        "group": "kopf"
      },
      {
        "id": "nc-blog-article-subtitle-size",
        "label": "Untertitel — Schriftgröße",
        "type": "size",
        "default": "var(--fs-xl)",
        "group": "kopf"
      },
      {
        "id": "nc-blog-article-subtitle-color",
        "label": "Untertitel — Farbe",
        "type": "color",
        "ref": "text-secondary",
        "group": "kopf"
      },
      {
        "id": "nc-blog-article-figure-bleed",
        "label": "Hauptbild — Überstand je Seite",
        "type": "spacing",
        "default": "var(--fnd-spacing-12)",
        "group": "bild-zitat"
      },
      {
        "id": "nc-blog-article-caption-color",
        "label": "Bildunterschrift — Farbe",
        "type": "color",
        "ref": "text-secondary",
        "group": "bild-zitat"
      },
      {
        "id": "nc-blog-article-quote-size",
        "label": "Zitat — Schriftgröße",
        "type": "size",
        "default": "var(--fs-xl)",
        "group": "bild-zitat"
      },
      {
        "id": "nc-blog-article-quote-border-width",
        "label": "Zitat — Linienstärke",
        "type": "size",
        "default": "3px",
        "group": "bild-zitat"
      },
      {
        "id": "nc-blog-article-quote-border-color",
        "label": "Zitat — Linienfarbe",
        "type": "color",
        "ref": "text-primary",
        "group": "bild-zitat"
      },
      {
        "id": "nc-blog-article-mark-bg",
        "label": "Markierung — Fläche",
        "type": "color",
        "ref": "selection-bg",
        "group": "bild-zitat"
      },
      {
        "id": "nc-blog-article-mark-color",
        "label": "Markierung — Text",
        "type": "color",
        "ref": "selection-color",
        "group": "bild-zitat"
      }
    ]
  },
  {
    "id": "card-grid-cta",
    "label": "Card Grid Cta",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-card-grid-cta-gap",
          "nc-card-grid-cta-padding",
          "nc-card-grid-cta-radius"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-card-grid-cta-columns"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-card-grid-cta-columns",
        "label": "Columns",
        "type": "generic",
        "default": "3"
      },
      {
        "id": "nc-card-grid-cta-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-card-grid-cta-padding",
        "label": "Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-card-grid-cta-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      }
    ]
  },
  {
    "id": "chapternav",
    "label": "Kapitelnavigation",
    "icon": "list",
    "subgroups": [
      {
        "id": "leiste",
        "label": "Kapitelleiste",
        "tokenIds": []
      },
      {
        "id": "verzeichnis",
        "label": "Verzeichnis",
        "tokenIds": []
      },
      {
        "id": "anker",
        "label": "Sprungziel",
        "tokenIds": []
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": []
      }
    ],
    "tokens": []
  },
  {
    "id": "checkbox",
    "label": "Checkbox",
    "icon": "checkbox",
    "tokens": [
      {
        "id": "nc-checkbox-size-sm",
        "label": "Size SM",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-checkbox-size-md",
        "label": "Size MD",
        "type": "size",
        "default": "18px"
      },
      {
        "id": "nc-checkbox-size-lg",
        "label": "Size LG",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-checkbox-radius",
        "label": "Radius",
        "type": "border-radius",
        "ref": "radius-sm"
      },
      {
        "id": "nc-checkbox-border-width",
        "label": "Border Width",
        "type": "size",
        "ref": "border-width-sm"
      },
      {
        "id": "nc-checkbox-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-checkbox-border",
        "label": "Border",
        "type": "color",
        "ref": "border-strong"
      },
      {
        "id": "nc-checkbox-border-hover",
        "label": "Border Hover",
        "type": "color",
        "ref": "interactive-hover"
      },
      {
        "id": "nc-checkbox-bg-checked",
        "label": "BG Checked",
        "type": "color",
        "ref": "interactive-default",
        "default": "var(--nc-button-primary-bg)"
      },
      {
        "id": "nc-checkbox-border-checked",
        "label": "Border Checked",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-checkbox-bg-indeterminate",
        "label": "BG Indeterminate",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-checkbox-disabled-bg",
        "label": "Disabled BG",
        "type": "color",
        "ref": "background-disabled"
      },
      {
        "id": "nc-checkbox-disabled-border",
        "label": "Disabled Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-checkbox-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "ref": "opacity-disabled"
      },
      {
        "id": "nc-checkbox-label-gap",
        "label": "Label Gap",
        "type": "spacing",
        "default": "calc(var(--fnd-spacing-02) + 2px)"
      },
      {
        "id": "nc-checkbox-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-checkbox-border-error",
        "label": "Border Error",
        "type": "color",
        "ref": "border-danger"
      },
      {
        "id": "nc-checkbox-transition-duration",
        "label": "Transition",
        "type": "duration",
        "ref": "motion-duration-150"
      },
      {
        "id": "nc-checkbox-focus-ring-offset",
        "label": "Focus Ring Offset",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-checkbox-card-bg",
        "label": "Card BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-checkbox-card-bg-checked",
        "label": "Card BG Checked",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-checkbox-card-border",
        "label": "Card Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-checkbox-card-border-checked",
        "label": "Card Border Checked",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-checkbox-card-border-hover",
        "label": "Card Border Hover",
        "type": "color",
        "ref": "border-strong"
      },
      {
        "id": "nc-checkbox-card-radius",
        "label": "Card Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-checkbox-card-padding",
        "label": "Card Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-checkbox-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--nc-form-control-font-size)"
      },
      {
        "id": "nc-checkbox-line-height",
        "label": "Line Height",
        "type": "number",
        "default": "1.45"
      },
      {
        "id": "nc-checkbox-min-height",
        "label": "Min Height",
        "type": "size",
        "default": "32px"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-checkbox-size-sm",
          "nc-checkbox-size-md",
          "nc-checkbox-size-lg",
          "nc-checkbox-radius",
          "nc-checkbox-border-width",
          "nc-checkbox-card-radius",
          "nc-checkbox-card-padding"
        ]
      },
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-checkbox-bg",
          "nc-checkbox-border",
          "nc-checkbox-border-hover",
          "nc-checkbox-card-bg",
          "nc-checkbox-card-bg-checked",
          "nc-checkbox-card-border",
          "nc-checkbox-card-border-checked",
          "nc-checkbox-card-border-hover"
        ]
      },
      {
        "id": "checked",
        "label": "Checked",
        "tokenIds": [
          "nc-checkbox-bg-checked",
          "nc-checkbox-border-checked",
          "nc-checkbox-bg-indeterminate"
        ]
      },
      {
        "id": "disabled",
        "label": "Disabled",
        "tokenIds": [
          "nc-checkbox-disabled-bg",
          "nc-checkbox-disabled-border",
          "nc-checkbox-disabled-opacity"
        ]
      },
      {
        "id": "label",
        "label": "Label",
        "tokenIds": [
          "nc-checkbox-label-gap",
          "nc-checkbox-label-color"
        ]
      },
      {
        "id": "error",
        "label": "Error",
        "tokenIds": [
          "nc-checkbox-border-error"
        ]
      },
      {
        "id": "interaction",
        "label": "Interaction",
        "tokenIds": [
          "nc-checkbox-transition-duration",
          "nc-checkbox-focus-ring-offset"
        ]
      }
    ]
  },
  {
    "id": "chip",
    "label": "Chip",
    "icon": "badge",
    "tokens": [
      {
        "id": "nc-chip-height-sm",
        "label": "Height SM",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-chip-height-md",
        "label": "Height MD",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-chip-height-lg",
        "label": "Height LG",
        "type": "size",
        "default": "40px"
      },
      {
        "id": "nc-chip-padding-x",
        "label": "Padding X",
        "type": "spacing",
        "ref": "spacing-03"
      },
      {
        "id": "nc-chip-padding-y",
        "label": "Padding Y",
        "type": "spacing",
        "ref": "spacing-01"
      },
      {
        "id": "nc-chip-radius",
        "label": "Radius",
        "type": "border-radius",
        "ref": "radius-full"
      },
      {
        "id": "nc-chip-font-size",
        "label": "Font Size",
        "type": "font-size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-chip-font-size-sm",
        "label": "Font Size SM",
        "type": "font-size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-chip-font-size-lg",
        "label": "Font Size LG",
        "type": "font-size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-chip-font-weight",
        "label": "Font Weight",
        "type": "font-weight",
        "ref": "font-weight-semibold"
      },
      {
        "id": "nc-chip-gap",
        "label": "Gap",
        "type": "spacing",
        "ref": "spacing-02"
      },
      {
        "id": "nc-chip-transition-duration",
        "label": "Transition",
        "type": "duration",
        "ref": "motion-duration-200"
      },
      {
        "id": "nc-chip-scale-active",
        "label": "Scale Active",
        "type": "number",
        "default": "0.98"
      },
      {
        "id": "nc-chip-default-bg",
        "label": "Default BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-chip-default-color",
        "label": "Default Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-chip-default-border",
        "label": "Default Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-chip-default-bg-hover",
        "label": "Default BG Hover",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-chip-selected-bg",
        "label": "Selected BG",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-chip-selected-color",
        "label": "Selected Color",
        "type": "color",
        "ref": "text-on-interactive"
      },
      {
        "id": "nc-chip-selected-border",
        "label": "Selected Border",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-chip-selected-bg-hover",
        "label": "Selected BG Hover",
        "type": "color",
        "ref": "interactive-hover"
      },
      {
        "id": "nc-chip-remove-size",
        "label": "Remove Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-chip-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-chip-avatar-size",
        "label": "Avatar Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-chip-disabled-bg",
        "label": "Disabled BG",
        "type": "color",
        "ref": "background-disabled"
      },
      {
        "id": "nc-chip-disabled-color",
        "label": "Disabled Color",
        "type": "color",
        "ref": "text-disabled"
      },
      {
        "id": "nc-chip-disabled-border",
        "label": "Disabled Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-chip-opacity-disabled",
        "label": "Disabled Opacity",
        "type": "opacity",
        "ref": "opacity-disabled"
      },
      {
        "id": "nc-chip-touch-target-min",
        "label": "Touch Target Min",
        "type": "size",
        "default": "var(--fnd-size-touch-target)"
      },
      {
        "id": "nc-chip-padding-avatar",
        "label": "Padding Avatar",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-chip-outline-bg",
        "label": "Outline BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-chip-outline-color",
        "label": "Outline Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-chip-outline-border",
        "label": "Outline Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-chip-outline-bg-hover",
        "label": "Outline BG Hover",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-chip-ghost-bg",
        "label": "Ghost BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-chip-ghost-color",
        "label": "Ghost Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-chip-ghost-border",
        "label": "Ghost Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-chip-ghost-bg-hover",
        "label": "Ghost BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-primary) 6%, transparent)"
      },
      {
        "id": "nc-chip-count-font-size",
        "label": "Count Font Size",
        "type": "size",
        "default": "var(--nc-mono-label-size-sm)"
      },
      {
        "id": "nc-chip-count-height",
        "label": "Count Height",
        "type": "size",
        "default": "22px"
      },
      {
        "id": "nc-chip-count-min-width",
        "label": "Count Min Width",
        "type": "size",
        "default": "22px"
      },
      {
        "id": "nc-chip-count-padding-x",
        "label": "Count Padding X",
        "type": "size",
        "default": "6px"
      },
      {
        "id": "nc-chip-count-bg",
        "label": "Count BG",
        "type": "color",
        "default": "color-mix(in srgb, currentColor 15%, transparent)"
      },
      {
        "id": "nc-chip-count-radius",
        "label": "Count Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-chip-group-gap",
        "label": "Group Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-chip-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-ui)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-chip-height-sm",
          "nc-chip-height-md",
          "nc-chip-height-lg",
          "nc-chip-padding-x",
          "nc-chip-padding-y",
          "nc-chip-radius",
          "nc-chip-touch-target-min",
          "nc-chip-padding-avatar",
          "nc-chip-count-height",
          "nc-chip-count-min-width",
          "nc-chip-count-padding-x",
          "nc-chip-count-radius",
          "nc-chip-group-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typography",
        "tokenIds": [
          "nc-chip-font-size",
          "nc-chip-font-size-sm",
          "nc-chip-font-size-lg",
          "nc-chip-font-weight",
          "nc-chip-count-font-size",
          "nc-chip-font-family"
        ]
      },
      {
        "id": "default-colors",
        "label": "Default Colors",
        "tokenIds": [
          "nc-chip-default-bg",
          "nc-chip-default-color",
          "nc-chip-default-border",
          "nc-chip-default-bg-hover"
        ]
      },
      {
        "id": "selected",
        "label": "Selected",
        "tokenIds": [
          "nc-chip-selected-bg",
          "nc-chip-selected-color",
          "nc-chip-selected-border",
          "nc-chip-selected-bg-hover"
        ]
      },
      {
        "id": "elements",
        "label": "Elements",
        "tokenIds": [
          "nc-chip-icon-size",
          "nc-chip-avatar-size",
          "nc-chip-remove-size"
        ]
      },
      {
        "id": "disabled",
        "label": "Disabled",
        "tokenIds": [
          "nc-chip-disabled-bg",
          "nc-chip-disabled-color",
          "nc-chip-disabled-border",
          "nc-chip-opacity-disabled"
        ]
      },
      {
        "id": "interaction",
        "label": "Interaction",
        "tokenIds": [
          "nc-chip-gap",
          "nc-chip-transition-duration",
          "nc-chip-scale-active"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-chip-outline-bg",
          "nc-chip-outline-color",
          "nc-chip-outline-border",
          "nc-chip-outline-bg-hover",
          "nc-chip-ghost-bg",
          "nc-chip-ghost-color",
          "nc-chip-ghost-border",
          "nc-chip-ghost-bg-hover",
          "nc-chip-count-bg"
        ]
      }
    ]
  },
  {
    "id": "code-snippet",
    "label": "Code Snippet",
    "icon": "code",
    "subgroups": [
      {
        "id": "layout",
        "label": "Layout",
        "tokenIds": [
          "nc-cs-bg",
          "nc-cs-color",
          "nc-cs-border",
          "nc-cs-border-width",
          "nc-cs-radius",
          "nc-cs-padding",
          "nc-cs-padding-inline"
        ]
      },
      {
        "id": "typography",
        "label": "Typography",
        "tokenIds": [
          "nc-cs-font-family",
          "nc-cs-font-size",
          "nc-cs-line-height",
          "nc-cs-font-weight",
          "nc-cs-tab-size",
          "nc-cs-header-font-size",
          "nc-cs-header-font-weight",
          "nc-cs-line-numbers-width",
          "nc-cs-line-numbers-padding",
          "nc-cs-line-highlight-width",
          "nc-cs-copy-tooltip-font-size"
        ]
      },
      {
        "id": "inline",
        "label": "Inline Variant",
        "tokenIds": [
          "nc-cs-inline-bg",
          "nc-cs-inline-color",
          "nc-cs-inline-radius",
          "nc-cs-inline-padding-x",
          "nc-cs-inline-padding-y",
          "nc-cs-inline-font-size"
        ]
      },
      {
        "id": "copy-button",
        "label": "Copy Button",
        "tokenIds": [
          "nc-cs-copy-size",
          "nc-cs-copy-bg",
          "nc-cs-copy-bg-hover",
          "nc-cs-copy-color",
          "nc-cs-copy-color-hover",
          "nc-cs-copy-border",
          "nc-cs-copy-radius",
          "nc-cs-copy-icon-size"
        ]
      },
      {
        "id": "show-more",
        "label": "Show More",
        "tokenIds": [
          "nc-cs-multi-max-height",
          "nc-cs-show-more-bg",
          "nc-cs-show-more-color",
          "nc-cs-show-more-font-size",
          "nc-cs-show-more-height"
        ]
      },
      {
        "id": "syntax",
        "label": "Syntax Highlighting",
        "tokenIds": [
          "nc-cs-syntax-comment",
          "nc-cs-syntax-keyword",
          "nc-cs-syntax-string",
          "nc-cs-syntax-number",
          "nc-cs-syntax-function",
          "nc-cs-syntax-operator",
          "nc-cs-syntax-class",
          "nc-cs-syntax-property",
          "nc-cs-syntax-tag",
          "nc-cs-syntax-attr-name",
          "nc-cs-syntax-attr-value",
          "nc-cs-syntax-selector",
          "nc-cs-syntax-punctuation"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-cs-header-height",
          "nc-cs-header-padding",
          "nc-cs-header-dot-size",
          "nc-cs-header-dot-gap",
          "nc-cs-copy-tooltip-radius"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-cs-header-bg",
          "nc-cs-header-color",
          "nc-cs-header-border",
          "nc-cs-line-numbers-color",
          "nc-cs-line-numbers-border",
          "nc-cs-line-highlight-bg",
          "nc-cs-line-highlight-border",
          "nc-cs-copy-tooltip-bg",
          "nc-cs-copy-tooltip-color",
          "nc-cs-copy-success-color"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-cs-header-dot-close",
          "nc-cs-header-dot-minimize",
          "nc-cs-header-dot-maximize"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-cs-bg",
        "label": "Background",
        "type": "color",
        "ref": "layer-01"
      },
      {
        "id": "nc-cs-color",
        "label": "Text Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-cs-border",
        "label": "Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-cs-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-cs-radius",
        "label": "Radius",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-cs-padding",
        "label": "Padding Block",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-cs-padding-inline",
        "label": "Padding Inline",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-cs-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-cs-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "0.875rem"
      },
      {
        "id": "nc-cs-line-height",
        "label": "Line Height",
        "type": "generic",
        "default": "1.6"
      },
      {
        "id": "nc-cs-font-weight",
        "label": "Font Weight",
        "type": "generic",
        "default": "var(--fnd-font-weight-regular)"
      },
      {
        "id": "nc-cs-tab-size",
        "label": "Tab Size",
        "type": "generic",
        "default": "2"
      },
      {
        "id": "nc-cs-inline-bg",
        "label": "Inline BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-cs-inline-color",
        "label": "Inline Text",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-cs-inline-radius",
        "label": "Inline Radius",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-cs-inline-padding-x",
        "label": "Inline Padding X",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-cs-inline-padding-y",
        "label": "Inline Padding Y",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-cs-inline-font-size",
        "label": "Inline Font Size",
        "type": "size",
        "default": "0.875em"
      },
      {
        "id": "nc-cs-copy-size",
        "label": "Copy Button Size",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-cs-copy-bg",
        "label": "Copy BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-cs-copy-bg-hover",
        "label": "Copy BG Hover",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-cs-copy-color",
        "label": "Copy Icon",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-cs-copy-color-hover",
        "label": "Copy Icon Hover",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-cs-copy-border",
        "label": "Copy Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-cs-copy-radius",
        "label": "Copy Radius",
        "type": "size",
        "default": "var(--nc-button-radius-sm)"
      },
      {
        "id": "nc-cs-copy-icon-size",
        "label": "Copy Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-cs-multi-max-height",
        "label": "Max Height",
        "type": "size",
        "default": "240px"
      },
      {
        "id": "nc-cs-show-more-bg",
        "label": "Show More BG",
        "type": "color",
        "ref": "layer-01"
      },
      {
        "id": "nc-cs-show-more-color",
        "label": "Show More Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-cs-show-more-font-size",
        "label": "Show More Font",
        "type": "size",
        "default": "0.875rem"
      },
      {
        "id": "nc-cs-show-more-height",
        "label": "Show More Height",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-cs-syntax-comment",
        "label": "Comment",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-cs-syntax-keyword",
        "label": "Keyword",
        "type": "color",
        "default": "#8b5cf6"
      },
      {
        "id": "nc-cs-syntax-string",
        "label": "String",
        "type": "color",
        "default": "#059669"
      },
      {
        "id": "nc-cs-syntax-number",
        "label": "Number",
        "type": "color",
        "default": "#d97706"
      },
      {
        "id": "nc-cs-syntax-function",
        "label": "Function",
        "type": "color",
        "default": "#2563eb"
      },
      {
        "id": "nc-cs-syntax-operator",
        "label": "Operator",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-cs-syntax-class",
        "label": "Class",
        "type": "color",
        "default": "#0891b2"
      },
      {
        "id": "nc-cs-syntax-property",
        "label": "Property",
        "type": "color",
        "default": "#dc2626"
      },
      {
        "id": "nc-cs-syntax-tag",
        "label": "Tag",
        "type": "color",
        "default": "#dc2626"
      },
      {
        "id": "nc-cs-syntax-attr-name",
        "label": "Attr Name",
        "type": "color",
        "default": "#d97706"
      },
      {
        "id": "nc-cs-syntax-attr-value",
        "label": "Attr Value",
        "type": "color",
        "default": "#059669"
      },
      {
        "id": "nc-cs-syntax-selector",
        "label": "Selector",
        "type": "color",
        "default": "#8b5cf6"
      },
      {
        "id": "nc-cs-syntax-punctuation",
        "label": "Punctuation",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-cs-header-bg",
        "label": "Nc Cs Header BG",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)",
        "darkDefault": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-cs-header-color",
        "label": "Nc Cs Header Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-cs-header-height",
        "label": "Nc Cs Header Height",
        "type": "size",
        "default": "36px"
      },
      {
        "id": "nc-cs-header-padding",
        "label": "Nc Cs Header Padding",
        "type": "spacing",
        "default": "0 var(--fnd-spacing-04)"
      },
      {
        "id": "nc-cs-header-font-size",
        "label": "Nc Cs Header Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-cs-header-font-weight",
        "label": "Nc Cs Header Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-cs-header-border",
        "label": "Nc Cs Header Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-cs-header-dot-size",
        "label": "Nc Cs Header Dot Size",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-cs-header-dot-gap",
        "label": "Nc Cs Header Dot Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-cs-header-dot-close",
        "label": "Nc Cs Header Dot Close",
        "type": "color",
        "default": "#ff5f57"
      },
      {
        "id": "nc-cs-header-dot-minimize",
        "label": "Nc Cs Header Dot Minimize",
        "type": "color",
        "default": "#febc2e"
      },
      {
        "id": "nc-cs-header-dot-maximize",
        "label": "Nc Cs Header Dot Maximize",
        "type": "color",
        "default": "#28c840"
      },
      {
        "id": "nc-cs-line-numbers-color",
        "label": "Nc Cs Line Numbers Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-cs-line-numbers-width",
        "label": "Nc Cs Line Numbers Width",
        "type": "size",
        "default": "40px"
      },
      {
        "id": "nc-cs-line-numbers-padding",
        "label": "Nc Cs Line Numbers Padding",
        "type": "spacing",
        "default": "0 var(--fnd-spacing-03) 0 var(--fnd-spacing-04)"
      },
      {
        "id": "nc-cs-line-numbers-border",
        "label": "Nc Cs Line Numbers Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-cs-line-highlight-bg",
        "label": "Nc Cs Line Highlight BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-interactive-default) 15%, transparent)",
        "darkDefault": "color-mix(in srgb, var(--fnd-color-interactive-default) 15%, transparent)"
      },
      {
        "id": "nc-cs-line-highlight-border",
        "label": "Nc Cs Line Highlight Border",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-cs-line-highlight-width",
        "label": "Nc Cs Line Highlight Width",
        "type": "size",
        "default": "3px"
      },
      {
        "id": "nc-cs-copy-tooltip-bg",
        "label": "Nc Cs Copy Tooltip BG",
        "type": "color",
        "ref": "background-secondary",
        "darkDefault": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-cs-copy-tooltip-color",
        "label": "Nc Cs Copy Tooltip Color",
        "type": "color",
        "ref": "text-primary",
        "darkDefault": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-cs-copy-tooltip-radius",
        "label": "Nc Cs Copy Tooltip Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xs)"
      },
      {
        "id": "nc-cs-copy-tooltip-font-size",
        "label": "Nc Cs Copy Tooltip Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-cs-copy-success-color",
        "label": "Nc Cs Copy Success Color",
        "type": "color",
        "ref": "feedback-success"
      }
    ]
  },
  {
    "id": "compare-table",
    "label": "Compare Table",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-compare-table-sticky-col-th-first-child-after-background"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-compare-table-sticky-col-th-first-child-after-background",
        "label": "Sticky Col Th First Child After Background",
        "type": "color",
        "default": "linear-gradient(to right, rgba(0,0,0,0.06), transparent)"
      }
    ]
  },
  {
    "id": "container",
    "label": "Container",
    "icon": "box",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-container-max-width",
          "nc-container-max-width-wide",
          "nc-container-padding-inline",
          "nc-container-padding-inline-xxl",
          "nc-container-max-width-narrow",
          "nc-container-padding-inline-constrained",
          "nc-container-padding-block-sm",
          "nc-container-padding-block-md",
          "nc-container-padding-block-lg",
          "nc-container-margin-start",
          "nc-container-margin-end",
          "nc-container-surface-radius"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-container-surface-bg",
          "nc-container-surface-shadow",
          "nc-container-surface-padding"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-container-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "var(--container-xwide)"
      },
      {
        "id": "nc-container-max-width-wide",
        "label": "Max Width (Wide)",
        "type": "size",
        "default": "1600px"
      },
      {
        "id": "nc-container-padding-inline",
        "label": "Padding Inline",
        "type": "size",
        "default": "clamp(16px, 3.5vw, 48px)"
      },
      {
        "id": "nc-container-padding-inline-xxl",
        "label": "Padding Inline (XXL)",
        "type": "size",
        "default": "0px"
      },
      {
        "id": "nc-container-max-width-narrow",
        "label": "Max Width Narrow",
        "type": "size",
        "default": "var(--container-narrow)"
      },
      {
        "id": "nc-container-padding-inline-constrained",
        "label": "Padding Inline Constrained",
        "type": "spacing",
        "default": "var(--fnd-spacing-11)"
      },
      {
        "id": "nc-container-padding-block-sm",
        "label": "Padding Block SM",
        "type": "size",
        "default": "clamp(16px, 2vw, 24px)"
      },
      {
        "id": "nc-container-padding-block-md",
        "label": "Padding Block MD",
        "type": "size",
        "default": "clamp(32px, 4vw, 48px)"
      },
      {
        "id": "nc-container-padding-block-lg",
        "label": "Padding Block LG",
        "type": "size",
        "default": "clamp(48px, 6vw, 80px)"
      },
      {
        "id": "nc-container-margin-start",
        "label": "Margin Start",
        "type": "size",
        "default": "auto"
      },
      {
        "id": "nc-container-margin-end",
        "label": "Margin End",
        "type": "size",
        "default": "auto"
      },
      {
        "id": "nc-container-surface-bg",
        "label": "Surface BG",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-container-surface-radius",
        "label": "Surface Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-container-surface-shadow",
        "label": "Surface Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-sm)"
      },
      {
        "id": "nc-container-surface-padding",
        "label": "Surface Padding",
        "type": "color",
        "default": "clamp(16px, 3vw, 32px)"
      }
    ]
  },
  {
    "id": "content",
    "label": "Content",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-content-grid-gap",
          "nc-content-grid-gap-md",
          "nc-content-grid-gap-lg"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-content-grid-gap",
        "label": "Grid Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-content-grid-gap-md",
        "label": "Grid Gap MD",
        "type": "spacing",
        "default": "var(--fnd-spacing-07)"
      },
      {
        "id": "nc-content-grid-gap-lg",
        "label": "Grid Gap LG",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      }
    ]
  },
  {
    "id": "cta",
    "label": "CTA",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-cta-bg"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-cta-bg",
        "label": "Background",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      }
    ]
  },
  {
    "id": "data-table",
    "label": "Data Table",
    "icon": "table",
    "tokens": [
      {
        "id": "nc-dt-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-dt-border",
        "label": "Border",
        "type": "keyword",
        "default": "var(--fnd-border-width-xs) solid var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-dt-body-bg",
        "label": "Body Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-dt-body-color",
        "label": "Body Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-dt-body-font-size",
        "label": "Body Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-dt-body-font-weight",
        "label": "Body Font Weight",
        "type": "keyword",
        "default": "var(--fnd-font-weight-regular)"
      },
      {
        "id": "nc-dt-row-height-compact",
        "label": "Row Height Compact",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      },
      {
        "id": "nc-dt-row-height-default",
        "label": "Row Height Default",
        "type": "size",
        "default": "var(--fnd-size-md)"
      },
      {
        "id": "nc-dt-row-height-comfortable",
        "label": "Row Height Comfortable",
        "type": "size",
        "default": "var(--fnd-size-lg)"
      },
      {
        "id": "nc-dt-row-height",
        "label": "Row Height",
        "type": "size",
        "default": "var(--nc-dt-row-height-default)"
      },
      {
        "id": "nc-dt-cell-padding-x",
        "label": "Cell Padding X",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-dt-cell-padding-y",
        "label": "Cell Padding Y",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dt-header-height",
        "label": "Header Height",
        "type": "size",
        "default": "44px"
      },
      {
        "id": "nc-dt-header-bg",
        "label": "Header Background",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-dt-header-color",
        "label": "Header Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-dt-header-font-size",
        "label": "Header Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-dt-header-font-weight",
        "label": "Header Font Weight",
        "type": "keyword",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-dt-header-letter-spacing",
        "label": "Header Letter Spacing",
        "type": "keyword",
        "default": "normal"
      },
      {
        "id": "nc-dt-header-border-bottom",
        "label": "Header Border Bottom",
        "type": "keyword",
        "default": "var(--fnd-border-width-sm) solid var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-dt-row-border-bottom",
        "label": "Row Border Bottom",
        "type": "keyword",
        "default": "var(--fnd-border-width-xs) solid var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-dt-row-bg-hover",
        "label": "Row Hover Background",
        "type": "color",
        "default": "var(--fnd-color-background-hover)"
      },
      {
        "id": "nc-dt-row-bg-selected",
        "label": "Row Selected Background",
        "type": "color",
        "default": "var(--fnd-color-layer-02)"
      },
      {
        "id": "nc-dt-row-bg-stripe",
        "label": "Row Stripe Background",
        "type": "color",
        "default": "var(--fnd-color-layer-01)"
      },
      {
        "id": "nc-dt-toolbar-height",
        "label": "Toolbar Height",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-dt-toolbar-padding",
        "label": "Toolbar Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-04)"
      },
      {
        "id": "nc-dt-toolbar-bg",
        "label": "Toolbar Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-dt-toolbar-border-bottom",
        "label": "Toolbar Border Bottom",
        "type": "keyword",
        "default": "var(--fnd-border-width-xs) solid var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-dt-toolbar-gap",
        "label": "Toolbar Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dt-pagination-height",
        "label": "Pagination Height",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-dt-pagination-padding",
        "label": "Pagination Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-04)"
      },
      {
        "id": "nc-dt-pagination-bg",
        "label": "Pagination Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-dt-pagination-border-top",
        "label": "Pagination Border Top",
        "type": "keyword",
        "default": "var(--fnd-border-width-xs) solid var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-dt-pagination-gap",
        "label": "Pagination Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dt-pagination-color",
        "label": "Pagination Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-dt-pagination-font-size",
        "label": "Pagination Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-dt-sort-icon-size",
        "label": "Sort Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-dt-sort-icon-color",
        "label": "Sort Icon Color",
        "type": "color",
        "default": "var(--nc-icon-color-secondary)"
      },
      {
        "id": "nc-dt-sort-icon-color-active",
        "label": "Sort Icon Active Color",
        "type": "color",
        "default": "var(--nc-icon-color-default)"
      },
      {
        "id": "nc-dt-sort-hit-area",
        "label": "Sort Hit Area",
        "type": "size",
        "default": "var(--nc-icon-touch-target)"
      },
      {
        "id": "nc-dt-checkbox-column-width",
        "label": "Checkbox Column Width",
        "type": "size",
        "default": "52px"
      },
      {
        "id": "nc-dt-checkbox-padding-x",
        "label": "Checkbox Padding X",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dt-expand-icon-size",
        "label": "Expand Icon Size",
        "type": "size",
        "default": "var(--nc-icon-size-xs)"
      },
      {
        "id": "nc-dt-expand-column-width",
        "label": "Expand Column Width",
        "type": "size",
        "default": "52px"
      },
      {
        "id": "nc-dt-expand-panel-bg",
        "label": "Expand Panel Background",
        "type": "color",
        "default": "var(--fnd-color-layer-01)"
      },
      {
        "id": "nc-dt-expand-panel-padding",
        "label": "Expand Panel Padding",
        "type": "size",
        "default": "var(--fnd-spacing-04) var(--fnd-spacing-06)"
      },
      {
        "id": "nc-dt-action-column-width",
        "label": "Action Column Width",
        "type": "size",
        "default": "52px"
      },
      {
        "id": "nc-dt-action-icon-size",
        "label": "Action Icon Size",
        "type": "size",
        "default": "var(--nc-icon-size-sm)"
      },
      {
        "id": "nc-dt-batch-bg",
        "label": "Batch Background",
        "type": "color",
        "default": "var(--fnd-color-background-inverse)"
      },
      {
        "id": "nc-dt-batch-color",
        "label": "Batch Color",
        "type": "color",
        "default": "var(--fnd-color-text-inverse)"
      },
      {
        "id": "nc-dt-batch-padding",
        "label": "Batch Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-04)"
      },
      {
        "id": "nc-dt-batch-height",
        "label": "Batch Height",
        "type": "size",
        "default": "var(--nc-dt-toolbar-height)"
      },
      {
        "id": "nc-dt-batch-radius",
        "label": "Batch Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-dt-search-min-width",
        "label": "Search Min Width",
        "type": "size",
        "default": "240px"
      },
      {
        "id": "nc-dt-select-width",
        "label": "Select Width",
        "type": "size",
        "default": "120px"
      },
      {
        "id": "nc-dt-page-select-width",
        "label": "Page Select Width",
        "type": "size",
        "default": "72px"
      },
      {
        "id": "nc-dt-empty-icon-size",
        "label": "Empty Icon Size",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-dt-empty-title-color",
        "label": "Empty Title Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-dt-empty-body-color",
        "label": "Empty Body Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-dt-skeleton-bg",
        "label": "Skeleton Background",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-dt-skeleton-radius",
        "label": "Skeleton Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-dt-skeleton-shimmer",
        "label": "Skeleton Shimmer",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-dt-error-border",
        "label": "Error Border",
        "type": "color",
        "default": "var(--fnd-color-border-danger)"
      },
      {
        "id": "nc-dt-error-color",
        "label": "Error Color",
        "type": "color",
        "default": "var(--fnd-color-text-danger)"
      },
      {
        "id": "nc-dt-scroll-shadow-size",
        "label": "Scroll Shadow Size",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-dt-link-color",
        "label": "Link Color",
        "type": "color",
        "default": "var(--fnd-color-text-link)"
      },
      {
        "id": "nc-dt-link-color-hover",
        "label": "Link Hover Color",
        "type": "color",
        "default": "var(--fnd-color-text-link-hover)"
      },
      {
        "id": "nc-dt-link-icon-size",
        "label": "Link Icon Size",
        "type": "size",
        "default": "14px"
      },
      {
        "id": "nc-dt-link-gap",
        "label": "Link Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-dt-radio-column-width",
        "label": "Radio Column Width",
        "type": "size",
        "default": "52px"
      },
      {
        "id": "nc-dt-radio-padding-x",
        "label": "Radio Padding X",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dt-user-avatar-size",
        "label": "User Avatar Size",
        "type": "size",
        "default": "var(--nc-avatar-size-sm)"
      },
      {
        "id": "nc-dt-user-gap",
        "label": "User Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dt-user-name-font-weight",
        "label": "User Name Font Weight",
        "type": "keyword",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-dt-user-name-color",
        "label": "User Name Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-dt-user-email-font-size",
        "label": "User Email Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-dt-user-email-color",
        "label": "User Email Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-dt-progress-height",
        "label": "Progress Height",
        "type": "size",
        "default": "6px"
      },
      {
        "id": "nc-dt-progress-bg",
        "label": "Progress Background",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-dt-progress-fill",
        "label": "Progress Fill",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-dt-progress-fill-success",
        "label": "Progress Fill Success",
        "type": "color",
        "default": "var(--fnd-color-feedback-success)"
      },
      {
        "id": "nc-dt-progress-fill-warning",
        "label": "Progress Fill Warning",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-dt-progress-fill-danger",
        "label": "Progress Fill Danger",
        "type": "color",
        "default": "var(--fnd-color-feedback-danger)"
      },
      {
        "id": "nc-dt-progress-radius",
        "label": "Progress Radius",
        "type": "size",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-dt-progress-gap",
        "label": "Progress Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-dt-progress-label-width",
        "label": "Progress Label Width",
        "type": "size",
        "default": "36px"
      },
      {
        "id": "nc-dt-progress-label-font-size",
        "label": "Progress Label Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-dt-actions-gap",
        "label": "Actions Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-dt-date-font-feature",
        "label": "Date Font Feature",
        "type": "keyword",
        "default": "'tnum'"
      },
      {
        "id": "nc-dt-title-bar-padding",
        "label": "Title Bar Padding",
        "type": "size",
        "default": "var(--fnd-spacing-04) var(--fnd-spacing-04) 0"
      },
      {
        "id": "nc-dt-title-bar-gap",
        "label": "Title Bar Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-dt-title-font-size",
        "label": "Title Font Size",
        "type": "size",
        "default": "var(--fs-xl)"
      },
      {
        "id": "nc-dt-title-font-weight",
        "label": "Title Font Weight",
        "type": "keyword",
        "default": "var(--nc-block-subtitle-weight, var(--fnd-font-weight-semibold))"
      },
      {
        "id": "nc-dt-title-color",
        "label": "Title Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-dt-title-line-height",
        "label": "Title Line Height",
        "type": "keyword",
        "default": "var(--lh-heading)"
      },
      {
        "id": "nc-dt-description-font-size",
        "label": "Description Font Size",
        "type": "size",
        "default": "var(--fnd-typography-paragraph-m-font-size)"
      },
      {
        "id": "nc-dt-description-color",
        "label": "Description Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-dt-description-line-height",
        "label": "Description Line Height",
        "type": "keyword",
        "default": "1.5"
      },
      {
        "id": "nc-dt-stacked-card-gap",
        "label": "Nc Dt Stacked Card Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dt-stacked-card-padding",
        "label": "Nc Dt Stacked Card Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-dt-stacked-card-radius",
        "label": "Nc Dt Stacked Card Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-dt-stacked-card-border",
        "label": "Nc Dt Stacked Card Border",
        "type": "color",
        "default": "var(--fnd-border-width-xs) solid var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-dt-stacked-label-width",
        "label": "Nc Dt Stacked Label Width",
        "type": "size",
        "default": "120px"
      },
      {
        "id": "nc-dt-stacked-label-color",
        "label": "Nc Dt Stacked Label Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-dt-stacked-label-font-weight",
        "label": "Nc Dt Stacked Label Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-dt-batch-shadow",
        "label": "Nc Dt Batch Shadow",
        "type": "color",
        "default": "var(--fnd-elevation-raised)"
      },
      {
        "id": "nc-dt-batch-count-font-size",
        "label": "Nc Dt Batch Count Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-dt-batch-clear-color",
        "label": "Nc Dt Batch Clear Color",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-inverse) 70%, transparent)"
      },
      {
        "id": "nc-dt-sticky-col-shadow",
        "label": "Nc Dt Sticky Col Shadow",
        "type": "color",
        "default": "4px 0 8px -2px color-mix(in srgb, var(--fnd-color-always-dark) 8%, transparent)"
      },
      {
        "id": "nc-dt-sticky-col-shadow-end",
        "label": "Nc Dt Sticky Col Shadow End",
        "type": "color",
        "default": "-4px 0 8px -2px color-mix(in srgb, var(--fnd-color-always-dark) 8%, transparent)"
      },
      {
        "id": "nc-dt-sticky-col-bg",
        "label": "Nc Dt Sticky Col BG",
        "type": "color",
        "default": "var(--nc-dt-body-bg)"
      },
      {
        "id": "nc-dt-skeleton-width-avatar",
        "label": "Nc Dt Skeleton Width Avatar",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-dt-skeleton-width-numeric",
        "label": "Nc Dt Skeleton Width Numeric",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-dt-skeleton-width-text",
        "label": "Nc Dt Skeleton Width Text",
        "type": "size",
        "default": "75%"
      },
      {
        "id": "nc-dt-card-shadow",
        "label": "Nc Dt Card Shadow",
        "type": "color",
        "default": "var(--nc-card-shadow)"
      },
      {
        "id": "nc-dt-card-bg",
        "label": "Nc Dt Card BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-dt-glass-bg",
        "label": "Nc Dt Glass BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-background-base) 60%, transparent)"
      },
      {
        "id": "nc-dt-glass-header-bg",
        "label": "Nc Dt Glass Header BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-background-secondary) 40%, transparent)"
      },
      {
        "id": "nc-dt-glass-border",
        "label": "Nc Dt Glass Border",
        "type": "color",
        "default": "var(--fnd-border-width-xs) solid color-mix(in srgb, var(--fnd-color-border-secondary) 50%, transparent)"
      },
      {
        "id": "nc-dt-glass-backdrop-blur",
        "label": "Nc Dt Glass Backdrop Blur",
        "type": "size",
        "default": "8px"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-dt-stacked-card-gap",
          "nc-dt-stacked-card-padding",
          "nc-dt-stacked-card-radius",
          "nc-dt-stacked-label-width",
          "nc-dt-skeleton-width-avatar",
          "nc-dt-skeleton-width-numeric",
          "nc-dt-skeleton-width-text"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-dt-stacked-label-font-weight",
          "nc-dt-batch-count-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-dt-stacked-card-border",
          "nc-dt-stacked-label-color",
          "nc-dt-batch-shadow",
          "nc-dt-batch-clear-color",
          "nc-dt-sticky-col-shadow",
          "nc-dt-sticky-col-shadow-end",
          "nc-dt-sticky-col-bg",
          "nc-dt-card-shadow",
          "nc-dt-card-bg",
          "nc-dt-glass-bg",
          "nc-dt-glass-header-bg",
          "nc-dt-glass-border"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-dt-glass-backdrop-blur"
        ]
      }
    ]
  },
  {
    "id": "device",
    "label": "Geräterahmen",
    "icon": "square",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-device-ratio",
          "nc-device-width",
          "nc-device-bezel",
          "nc-device-radius",
          "nc-device-screen-radius",
          "nc-device-notch-width",
          "nc-device-notch-height",
          "nc-device-notch-radius",
          "nc-device-tilt",
          "nc-device-caption-size",
          "nc-device-caption-gap",
          "nc-device-width-per-height",
          "nc-device-figure-name-size",
          "nc-device-figure-text-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "tokenIds": [
          "nc-device-bezel-color",
          "nc-device-shadow",
          "nc-device-caption-color"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-device-ratio",
        "label": "Seitenverhältnis",
        "type": "size",
        "default": "1206 / 2622"
      },
      {
        "id": "nc-device-width",
        "label": "Breite",
        "type": "size",
        "default": "clamp(200px, calc(200px + (300px - 200px) * var(--fluid-bp)), 300px)"
      },
      {
        "id": "nc-device-bezel",
        "label": "Rand",
        "type": "size",
        "default": "clamp(6px, calc(6px + (10px - 6px) * var(--fluid-bp)), 10px)"
      },
      {
        "id": "nc-device-radius",
        "label": "Radius außen",
        "type": "size",
        "default": "clamp(22px, calc(22px + (38px - 22px) * var(--fluid-bp)), 38px)"
      },
      {
        "id": "nc-device-screen-radius",
        "label": "Radius Bildschirm",
        "type": "size",
        "default": "clamp(14px, calc(14px + (26px - 14px) * var(--fluid-bp)), 26px)"
      },
      {
        "id": "nc-device-notch-width",
        "label": "Aussparung — Breite",
        "type": "size",
        "default": "34%"
      },
      {
        "id": "nc-device-notch-height",
        "label": "Aussparung — Höhe",
        "type": "size",
        "default": "clamp(14px, calc(14px + (24px - 14px) * var(--fluid-bp)), 24px)"
      },
      {
        "id": "nc-device-notch-radius",
        "label": "Aussparung — Radius",
        "type": "size",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-device-tilt",
        "label": "Neigung",
        "type": "size",
        "default": "6deg"
      },
      {
        "id": "nc-device-caption-size",
        "label": "Beschriftung — Größe",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-device-caption-gap",
        "label": "Beschriftung — Abstand",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-device-bezel-color",
        "label": "Rand — Farbe",
        "type": "color",
        "default": "var(--fnd-neutral-950)"
      },
      {
        "id": "nc-device-shadow",
        "label": "Schatten",
        "type": "color",
        "default": "var(--fnd-elevation-overlay)"
      },
      {
        "id": "nc-device-caption-color",
        "label": "Beschriftung — Farbe",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-device-width-per-height",
        "label": "Width Per Height",
        "type": "size",
        "default": "0.46"
      },
      {
        "id": "nc-device-figure-name-size",
        "label": "Figure Name Size",
        "type": "size",
        "default": "var(--nc-type-heading-s-size)"
      },
      {
        "id": "nc-device-figure-text-size",
        "label": "Figure Text Size",
        "type": "size",
        "default": "var(--nc-type-body-s-size)"
      }
    ]
  },
  {
    "id": "dialog",
    "label": "Dialog",
    "icon": "layout-bottombar",
    "tokens": [
      {
        "id": "nc-dialog-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "560px"
      },
      {
        "id": "nc-dialog-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-dialog-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--fnd-radius-4xl)"
      },
      {
        "id": "nc-dialog-bg",
        "label": "Background",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-dialog-shadow",
        "label": "Shadow",
        "type": "shadow",
        "default": "var(--fnd-elevation-modal)"
      },
      {
        "id": "nc-dialog-overlay-bg",
        "label": "Overlay Background",
        "type": "color",
        "default": "var(--fnd-color-background-overlay)"
      },
      {
        "id": "nc-dialog-title-font-size",
        "label": "Title Font Size",
        "type": "size",
        "default": "var(--fnd-typography-heading-m-font-size)"
      },
      {
        "id": "nc-dialog-title-font-weight",
        "label": "Title Font Weight",
        "type": "keyword",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-dialog-title-color",
        "label": "Title Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-dialog-description-font-size",
        "label": "Description Font Size",
        "type": "size",
        "default": "var(--fnd-typography-paragraph-m-font-size)"
      },
      {
        "id": "nc-dialog-description-color",
        "label": "Description Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-dialog-footer-gap",
        "label": "Footer Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dialog-header-gap",
        "label": "Header Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-dialog-section-gap",
        "label": "Section Gap",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-dialog-max-height",
        "label": "Max Height",
        "type": "spacing",
        "default": "calc(100vh - var(--fnd-spacing-08))"
      },
      {
        "id": "nc-dialog-header-border-color",
        "label": "Header Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-dialog-footer-border-color",
        "label": "Footer Border Color",
        "type": "color",
        "ref": "border-secondary",
        "default": "var(--nc-dialog-header-border-color)"
      },
      {
        "id": "nc-dialog-close-size",
        "label": "Close Size",
        "type": "size",
        "default": "36px"
      },
      {
        "id": "nc-dialog-close-radius",
        "label": "Close Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-dialog-close-bg",
        "label": "Close BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-dialog-close-bg-hover",
        "label": "Close BG Hover",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-dialog-close-icon-size",
        "label": "Close Icon Size",
        "type": "size",
        "default": "18px"
      },
      {
        "id": "nc-dialog-danger-icon-color",
        "label": "Danger Icon Color",
        "type": "color",
        "ref": "feedback-danger",
        "default": "var(--nc-alert-danger-icon-color)"
      },
      {
        "id": "nc-dialog-danger-action-bg",
        "label": "Danger Action BG",
        "type": "color",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-dialog-danger-action-color",
        "label": "Danger Action Color",
        "type": "color",
        "ref": "on-danger"
      },
      {
        "id": "nc-dialog-mobile-radius",
        "label": "Mobile Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl) var(--fnd-radius-xl) 0 0"
      },
      {
        "id": "nc-dialog-mobile-max-height",
        "label": "Mobile Max Height",
        "type": "size",
        "default": "90vh"
      },
      {
        "id": "nc-dialog-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "24px"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-dialog-max-height",
          "nc-dialog-close-size",
          "nc-dialog-close-radius",
          "nc-dialog-close-icon-size",
          "nc-dialog-mobile-radius",
          "nc-dialog-mobile-max-height",
          "nc-dialog-icon-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-dialog-header-border-color",
          "nc-dialog-footer-border-color",
          "nc-dialog-close-bg",
          "nc-dialog-close-bg-hover",
          "nc-dialog-danger-icon-color",
          "nc-dialog-danger-action-bg",
          "nc-dialog-danger-action-color"
        ]
      }
    ]
  },
  {
    "id": "divider",
    "label": "Divider",
    "icon": "separator-horizontal",
    "tokens": [
      {
        "id": "nc-divider-color",
        "label": "Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-divider-width",
        "label": "Width",
        "type": "size",
        "ref": "border-width-xs"
      },
      {
        "id": "nc-divider-style",
        "label": "Style",
        "type": "string",
        "default": "solid"
      },
      {
        "id": "nc-divider-spacing",
        "label": "Spacing",
        "type": "spacing",
        "ref": "spacing-04"
      },
      {
        "id": "nc-divider-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-divider-label-size",
        "label": "Label Size",
        "type": "font-size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-divider-label-weight",
        "label": "Label Weight",
        "type": "font-weight",
        "ref": "font-weight-medium"
      },
      {
        "id": "nc-divider-label-gap",
        "label": "Label Gap",
        "type": "spacing",
        "ref": "spacing-03"
      },
      {
        "id": "nc-divider-strong-color",
        "label": "Strong Color",
        "type": "color",
        "ref": "border-strong"
      },
      {
        "id": "nc-divider-strong-width",
        "label": "Strong Width",
        "type": "size",
        "ref": "border-width-xs"
      }
    ],
    "subgroups": [
      {
        "id": "core",
        "label": "Core",
        "tokenIds": [
          "nc-divider-color",
          "nc-divider-width",
          "nc-divider-style",
          "nc-divider-spacing"
        ]
      },
      {
        "id": "label",
        "label": "Label",
        "tokenIds": [
          "nc-divider-label-color",
          "nc-divider-label-size",
          "nc-divider-label-weight",
          "nc-divider-label-gap"
        ]
      },
      {
        "id": "strong",
        "label": "Strong",
        "tokenIds": [
          "nc-divider-strong-color",
          "nc-divider-strong-width"
        ]
      }
    ]
  },
  {
    "id": "drawer",
    "label": "Drawer",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-drawer-max-width",
          "nc-drawer-max-height",
          "nc-drawer-width",
          "nc-drawer-side-width",
          "nc-drawer-padding",
          "nc-drawer-radius",
          "nc-drawer-header-gap",
          "nc-drawer-section-gap",
          "nc-drawer-footer-gap",
          "nc-drawer-handle-width",
          "nc-drawer-handle-height",
          "nc-drawer-handle-radius",
          "nc-drawer-close-size",
          "nc-drawer-close-radius",
          "nc-drawer-close-icon-size",
          "nc-drawer-close-offset"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-drawer-title-font-size",
          "nc-drawer-title-font-weight",
          "nc-drawer-desc-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-drawer-bg",
          "nc-drawer-shadow",
          "nc-drawer-overlay-bg",
          "nc-drawer-title-color",
          "nc-drawer-desc-color",
          "nc-drawer-header-border-color",
          "nc-drawer-footer-border-color",
          "nc-drawer-handle-bg",
          "nc-drawer-close-bg",
          "nc-drawer-close-bg-hover"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-drawer-duration",
          "nc-drawer-ease"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-drawer-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "100%"
      },
      {
        "id": "nc-drawer-max-height",
        "label": "Max Height",
        "type": "size",
        "default": "85vh"
      },
      {
        "id": "nc-drawer-width",
        "label": "Width",
        "type": "size",
        "default": "100%"
      },
      {
        "id": "nc-drawer-side-width",
        "label": "Side Width",
        "type": "size",
        "default": "380px"
      },
      {
        "id": "nc-drawer-padding",
        "label": "Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-drawer-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-4xl)"
      },
      {
        "id": "nc-drawer-bg",
        "label": "BG",
        "type": "color",
        "default": "var(--nc-dialog-bg, var(--fnd-color-surface-elevated))"
      },
      {
        "id": "nc-drawer-shadow",
        "label": "Shadow",
        "type": "color",
        "default": "var(--nc-dialog-shadow)"
      },
      {
        "id": "nc-drawer-overlay-bg",
        "label": "Overlay BG",
        "type": "color",
        "default": "var(--nc-dialog-overlay-bg, var(--fnd-color-background-overlay))"
      },
      {
        "id": "nc-drawer-title-font-size",
        "label": "Title Font Size",
        "type": "size",
        "default": "var(--nc-type-heading-l-size)"
      },
      {
        "id": "nc-drawer-title-font-weight",
        "label": "Title Font Weight",
        "type": "fontWeight",
        "default": "var(--nc-block-headline-weight, var(--nc-type-heading-l-weight))"
      },
      {
        "id": "nc-drawer-title-color",
        "label": "Title Color",
        "type": "color",
        "default": "var(--nc-dialog-title-color, var(--fnd-color-text-primary))"
      },
      {
        "id": "nc-drawer-desc-font-size",
        "label": "Desc Font Size",
        "type": "size",
        "default": "var(--nc-dialog-description-font-size, var(--fnd-typography-paragraph-m-font-size))"
      },
      {
        "id": "nc-drawer-desc-color",
        "label": "Desc Color",
        "type": "color",
        "default": "var(--nc-dialog-description-color, var(--fnd-color-text-secondary))"
      },
      {
        "id": "nc-drawer-header-border-color",
        "label": "Header Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-drawer-header-gap",
        "label": "Header Gap",
        "type": "spacing",
        "default": "var(--nc-dialog-header-gap, var(--fnd-spacing-02))"
      },
      {
        "id": "nc-drawer-section-gap",
        "label": "Section Gap",
        "type": "spacing",
        "default": "var(--nc-dialog-section-gap, var(--fnd-spacing-06))"
      },
      {
        "id": "nc-drawer-footer-gap",
        "label": "Footer Gap",
        "type": "spacing",
        "default": "var(--nc-dialog-footer-gap, var(--fnd-spacing-03))"
      },
      {
        "id": "nc-drawer-footer-border-color",
        "label": "Footer Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-drawer-handle-width",
        "label": "Handle Width",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-drawer-handle-height",
        "label": "Handle Height",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-drawer-handle-radius",
        "label": "Handle Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-drawer-handle-bg",
        "label": "Handle BG",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-drawer-close-size",
        "label": "Close Size",
        "type": "size",
        "default": "36px"
      },
      {
        "id": "nc-drawer-close-radius",
        "label": "Close Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-drawer-close-bg",
        "label": "Close BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-drawer-close-bg-hover",
        "label": "Close BG Hover",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-drawer-close-icon-size",
        "label": "Close Icon Size",
        "type": "size",
        "default": "18px"
      },
      {
        "id": "nc-drawer-close-offset",
        "label": "Close Offset",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-drawer-duration",
        "label": "Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-300)"
      },
      {
        "id": "nc-drawer-ease",
        "label": "Ease",
        "type": "generic",
        "default": "cubic-bezier(0.175, 0.885, 0.32, 1.275)"
      }
    ]
  },
  {
    "id": "dropdown-menu",
    "label": "Dropdown Menu",
    "icon": "menu-2",
    "tokens": [
      {
        "id": "nc-dropdown-bg",
        "label": "Background",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-dropdown-border",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-dropdown-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-dropdown-radius",
        "label": "Border Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-dropdown-shadow",
        "label": "Shadow",
        "type": "shadow",
        "default": "var(--fnd-elevation-floating)"
      },
      {
        "id": "nc-dropdown-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-dropdown-min-width",
        "label": "Min Width",
        "type": "size",
        "default": "180px"
      },
      {
        "id": "nc-dropdown-max-height",
        "label": "Max Height",
        "type": "size",
        "default": "320px"
      },
      {
        "id": "nc-dropdown-z-index",
        "label": "Z-Index",
        "type": "other",
        "default": "var(--fnd-z-dropdown)"
      },
      {
        "id": "nc-dropdown-animation-duration",
        "label": "Animation Duration",
        "type": "other",
        "default": "var(--fnd-motion-duration-150)"
      },
      {
        "id": "nc-dropdown-item-height",
        "label": "Item Height",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      },
      {
        "id": "nc-dropdown-item-padding",
        "label": "Item Padding",
        "type": "size",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dropdown-item-radius",
        "label": "Item Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-dropdown-item-color",
        "label": "Item Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-dropdown-item-bg-hover",
        "label": "Item Hover Background",
        "type": "color",
        "default": "var(--fnd-color-background-hover)"
      },
      {
        "id": "nc-dropdown-item-bg-active",
        "label": "Item Active Background",
        "type": "color",
        "default": "var(--fnd-color-background-active)"
      },
      {
        "id": "nc-dropdown-item-color-disabled",
        "label": "Item Disabled Color",
        "type": "color",
        "default": "var(--fnd-color-text-disabled)"
      },
      {
        "id": "nc-dropdown-item-icon-size",
        "label": "Item Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-dropdown-item-icon-color",
        "label": "Item Icon Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-dropdown-item-gap",
        "label": "Item Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-dropdown-item-font-size",
        "label": "Item Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-dropdown-item-font-weight",
        "label": "Item Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-regular)"
      },
      {
        "id": "nc-dropdown-item-danger-color",
        "label": "Danger Item Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-danger)"
      },
      {
        "id": "nc-dropdown-item-danger-bg-hover",
        "label": "Danger Item Hover Background",
        "type": "color",
        "default": "var(--fnd-color-background-danger)"
      },
      {
        "id": "nc-dropdown-group-label-color",
        "label": "Group Label Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-dropdown-group-label-size",
        "label": "Group Label Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-dropdown-group-label-weight",
        "label": "Group Label Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-dropdown-group-label-padding",
        "label": "Group Label Padding",
        "type": "size",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dropdown-separator-color",
        "label": "Separator Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-dropdown-separator-margin",
        "label": "Separator Margin",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      }
    ]
  },
  {
    "id": "empty-state",
    "label": "Empty State",
    "icon": "mood-empty",
    "tokens": [
      {
        "id": "nc-empty-state-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-empty-state-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-empty-state-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "400px"
      },
      {
        "id": "nc-empty-state-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "var(--fnd-size-xl)"
      },
      {
        "id": "nc-empty-state-icon-color",
        "label": "Icon Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-empty-state-title-size",
        "label": "Title Size",
        "type": "size",
        "default": "var(--fs-xl)"
      },
      {
        "id": "nc-empty-state-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--nc-block-subtitle-weight, var(--fnd-font-weight-semibold))"
      },
      {
        "id": "nc-empty-state-title-color",
        "label": "Title Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-empty-state-desc-size",
        "label": "Description Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-empty-state-desc-color",
        "label": "Description Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-empty-state-action-gap",
        "label": "Action Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      }
    ],
    "subgroups": []
  },
  {
    "id": "event",
    "label": "Event",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-event-tag-padding",
          "nc-event-tag-letter-spacing",
          "nc-event-title-line-height"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-event-tag-padding",
        "label": "Tag Padding",
        "type": "spacing",
        "default": "2px 10px"
      },
      {
        "id": "nc-event-tag-letter-spacing",
        "label": "Tag Letter Spacing",
        "type": "size",
        "default": "0.04em"
      },
      {
        "id": "nc-event-title-line-height",
        "label": "Title Line Height",
        "type": "size",
        "default": "1.1"
      }
    ]
  },
  {
    "id": "events",
    "label": "Events",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-events-card-type-letter-spacing",
          "nc-events-card-title-line-height",
          "nc-events-card-meta-item-gap"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-events-card-type-letter-spacing",
        "label": "Card Type Letter Spacing",
        "type": "size",
        "default": "0.04em"
      },
      {
        "id": "nc-events-card-title-line-height",
        "label": "Card Title Line Height",
        "type": "size",
        "default": "1.3"
      },
      {
        "id": "nc-events-card-meta-item-gap",
        "label": "Card Meta Item Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      }
    ]
  },
  {
    "id": "expanding-panels",
    "label": "Expanding Panels",
    "icon": "layout-columns",
    "subgroups": [
      {
        "id": "layout",
        "label": "Layout",
        "tokenIds": [
          "nc-expanding-panels-gap",
          "nc-expanding-panels-height",
          "nc-expanding-panels-radius",
          "nc-expanding-panels-grow"
        ]
      },
      {
        "id": "surface",
        "label": "Surface & Border",
        "tokenIds": [
          "nc-expanding-panels-surface",
          "nc-expanding-panels-border"
        ]
      },
      {
        "id": "accent",
        "label": "Accent & Text",
        "tokenIds": [
          "nc-expanding-panels-accent",
          "nc-expanding-panels-title",
          "nc-expanding-panels-text"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-expanding-panels-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-expanding-panels-height",
        "label": "Height",
        "type": "size",
        "default": "26.25rem"
      },
      {
        "id": "nc-expanding-panels-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--fnd-radius-4xl)"
      },
      {
        "id": "nc-expanding-panels-grow",
        "label": "Grow",
        "type": "number",
        "default": "2.6"
      },
      {
        "id": "nc-expanding-panels-surface",
        "label": "Surface",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-expanding-panels-border",
        "label": "Border",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-expanding-panels-accent",
        "label": "Accent",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-expanding-panels-title",
        "label": "Title",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-expanding-panels-text",
        "label": "Text",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      }
    ]
  },
  {
    "id": "fade-gallery",
    "label": "Fade Gallery",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-fade-gallery-media-is-active-opacity",
          "nc-fade-gallery-tab-aria-selected-true-after-border-radius",
          "nc-fade-gallery-desc-is-visible-opacity"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-fade-gallery-radius",
          "nc-fade-gallery-tab-size",
          "nc-fade-gallery-desc-size",
          "nc-fade-gallery-tab-padding",
          "nc-fade-gallery-nav-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-fade-gallery-tab-weight",
          "nc-fade-gallery-tab-tracking"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-fade-gallery-tab-color",
          "nc-fade-gallery-desc-color"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-fade-gallery-tab-active",
          "nc-fade-gallery-tab-family",
          "nc-fade-gallery-desc-measure"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-fade-gallery-media-is-active-opacity",
        "label": "Media Is Active Opacity",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-fade-gallery-tab-aria-selected-true-after-border-radius",
        "label": "Tab Aria Selected True After Border Radius",
        "type": "radius",
        "default": "var(--fnd-radius-null)"
      },
      {
        "id": "nc-fade-gallery-desc-is-visible-opacity",
        "label": "Desc Is Visible Opacity",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-fade-gallery-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-fade-gallery-tab-size",
        "label": "Tab Size",
        "type": "size",
        "default": "var(--nc-role-small)"
      },
      {
        "id": "nc-fade-gallery-tab-weight",
        "label": "Tab Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-fade-gallery-tab-color",
        "label": "Tab Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-fade-gallery-tab-active",
        "label": "Tab Active",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-fade-gallery-desc-size",
        "label": "Desc Size",
        "type": "size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-fade-gallery-desc-color",
        "label": "Desc Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-fade-gallery-tab-family",
        "label": "Tab Family",
        "type": "fontFamily",
        "default": "var(--font-heading)"
      },
      {
        "id": "nc-fade-gallery-tab-tracking",
        "label": "Tab Tracking",
        "type": "size",
        "default": "var(--fnd-tracking-snug)"
      },
      {
        "id": "nc-fade-gallery-tab-padding",
        "label": "Tab Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-04) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-fade-gallery-desc-measure",
        "label": "Desc Measure",
        "type": "size",
        "default": "62ch"
      },
      {
        "id": "nc-fade-gallery-nav-gap",
        "label": "Nav Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      }
    ]
  },
  {
    "id": "feature-list",
    "label": "Feature List",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-feature-list-icon-margin-top"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-feature-list-device-width"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-feature-list-icon-margin-top",
        "label": "Icon Margin Top",
        "type": "spacing",
        "default": ".1em"
      },
      {
        "id": "nc-feature-list-device-width",
        "label": "Device Width",
        "type": "size",
        "default": "clamp(240px, calc(240px + (360px - 240px) * var(--fluid-bp)), 360px)"
      }
    ]
  },
  {
    "id": "fieldset",
    "label": "Fieldset",
    "icon": "forms",
    "tokens": [
      {
        "id": "nc-fieldset-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-fieldset-border-color",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-fieldset-border-radius",
        "label": "Border Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-fieldset-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-fieldset-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--nc-form-gap)"
      },
      {
        "id": "nc-fieldset-legend-size",
        "label": "Legend Font Size",
        "type": "size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-fieldset-legend-weight",
        "label": "Legend Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-fieldset-legend-color",
        "label": "Legend Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-fieldset-legend-padding",
        "label": "Legend Padding",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-fieldset-helper-size",
        "label": "Helper Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-fieldset-helper-color",
        "label": "Helper Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-fieldset-helper-margin-top",
        "label": "Helper Margin Top",
        "type": "spacing",
        "default": "calc(var(--fnd-spacing-01) * -1)"
      },
      {
        "id": "nc-fieldset-card-bg",
        "label": "Card BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-fieldset-card-shadow",
        "label": "Card Shadow",
        "type": "color",
        "default": "none"
      },
      {
        "id": "nc-fieldset-padding-compact",
        "label": "Padding Compact",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-fieldset-gap-compact",
        "label": "Gap Compact",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-fieldset-padding-loose",
        "label": "Padding Loose",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-fieldset-gap-loose",
        "label": "Gap Loose",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-fieldset-required-color",
        "label": "Required Color",
        "type": "color",
        "ref": "text-danger"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-fieldset-helper-size",
          "nc-fieldset-helper-margin-top",
          "nc-fieldset-padding-compact",
          "nc-fieldset-gap-compact",
          "nc-fieldset-padding-loose",
          "nc-fieldset-gap-loose"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-fieldset-helper-color",
          "nc-fieldset-card-bg",
          "nc-fieldset-card-shadow",
          "nc-fieldset-required-color"
        ]
      }
    ]
  },
  {
    "id": "file-upload",
    "label": "File Upload",
    "icon": "upload",
    "tokens": [
      {
        "id": "nc-file-upload-border",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-file-upload-border-style",
        "label": "Border Style",
        "type": "other",
        "default": "dashed"
      },
      {
        "id": "nc-file-upload-border-hover",
        "label": "Border Hover",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-file-upload-bg",
        "label": "Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-file-upload-bg-hover",
        "label": "Background Hover",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-file-upload-radius",
        "label": "Border Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-file-upload-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-file-upload-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "40px"
      },
      {
        "id": "nc-file-upload-icon-color",
        "label": "Icon Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      }
    ],
    "subgroups": []
  },
  {
    "id": "footer",
    "label": "Footer",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-footer-column-h3-letter-spacing",
          "nc-footer-contact-gap",
          "nc-footer-address-margin",
          "nc-footer-backtotop-gap",
          "nc-footer-backtotop-padding",
          "nc-footer-backtotop-background",
          "nc-footer-backtotop-border-radius"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-footer-padding-block",
          "nc-footer-max-width",
          "nc-footer-col-gap",
          "nc-footer-heading-size",
          "nc-footer-link-size",
          "nc-footer-cta-kicker-size",
          "nc-footer-cta-headline-size",
          "nc-footer-cta-gap",
          "nc-footer-social-icon-size",
          "nc-footer-social-gap",
          "nc-footer-legal-size"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-footer-heading-weight",
          "nc-footer-heading-transform",
          "nc-footer-cta-headline-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-footer-bg",
          "nc-footer-color",
          "nc-footer-separator-color",
          "nc-footer-link-color",
          "nc-footer-link-hover-color",
          "nc-footer-heading-color",
          "nc-footer-social-color",
          "nc-footer-social-hover-color",
          "nc-footer-legal-color",
          "nc-footer-surface-bg",
          "nc-footer-surface-fg"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-footer-cta-kicker-family"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-footer-column-h3-letter-spacing",
        "label": "Column H3 Letter Spacing",
        "type": "size",
        "default": "var(--nc-mono-tracking-code)"
      },
      {
        "id": "nc-footer-contact-gap",
        "label": "Contact Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-footer-address-margin",
        "label": "Address Margin",
        "type": "spacing",
        "default": "0 0 0.25rem"
      },
      {
        "id": "nc-footer-backtotop-gap",
        "label": "Backtotop Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-footer-backtotop-padding",
        "label": "Backtotop Padding",
        "type": "spacing",
        "default": "0.5rem 0.9rem"
      },
      {
        "id": "nc-footer-backtotop-background",
        "label": "Backtotop Background",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-footer-backtotop-border-radius",
        "label": "Backtotop Border Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-footer-bg",
        "label": "BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-footer-color",
        "label": "Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-footer-padding-block",
        "label": "Padding Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-footer-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "var(--container-max-width, 1440px)"
      },
      {
        "id": "nc-footer-separator-color",
        "label": "Separator Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-footer-link-color",
        "label": "Link Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-footer-link-hover-color",
        "label": "Link Hover Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-footer-col-gap",
        "label": "Col Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-footer-heading-size",
        "label": "Heading Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-footer-heading-weight",
        "label": "Heading Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-footer-heading-color",
        "label": "Heading Color",
        "type": "color",
        "ref": "text-primary",
        "default": "var(--nc-footer-surface-fg)"
      },
      {
        "id": "nc-footer-heading-transform",
        "label": "Heading Transform",
        "type": "size",
        "default": "uppercase"
      },
      {
        "id": "nc-footer-link-size",
        "label": "Link Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-footer-cta-kicker-family",
        "label": "Cta Kicker Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-footer-cta-kicker-size",
        "label": "Cta Kicker Size",
        "type": "size",
        "default": "var(--nc-mono-label-size)"
      },
      {
        "id": "nc-footer-cta-headline-size",
        "label": "Cta Headline Size",
        "type": "size",
        "default": "var(--fs-4xl)"
      },
      {
        "id": "nc-footer-cta-headline-weight",
        "label": "Cta Headline Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-footer-cta-gap",
        "label": "Cta Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-footer-social-icon-size",
        "label": "Social Icon Size",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-footer-social-gap",
        "label": "Social Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-footer-social-color",
        "label": "Social Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-footer-social-hover-color",
        "label": "Social Hover Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-footer-legal-size",
        "label": "Legal Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-footer-legal-color",
        "label": "Legal Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-footer-surface-bg",
        "label": "Surface BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-footer-surface-fg",
        "label": "Surface FG",
        "type": "color",
        "ref": "text-primary"
      }
    ]
  },
  {
    "id": "form",
    "label": "Form",
    "icon": "forms",
    "tokens": [
      {
        "id": "nc-form-gap",
        "label": "Field Gap",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-form-section-gap",
        "label": "Section Gap",
        "type": "size",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-form-divider-color",
        "label": "Divider Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-form-actions-gap",
        "label": "Actions Gap",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-form-control-bg",
        "label": "Control BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-form-control-color",
        "label": "Control Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-form-control-border-color",
        "label": "Control Border Color",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-form-control-radius",
        "label": "Control Radius",
        "type": "radius",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-form-control-border-width",
        "label": "Control Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-form-control-placeholder-color",
        "label": "Control Placeholder Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-form-control-border-hover",
        "label": "Control Border Hover",
        "type": "color",
        "ref": "border-strong"
      },
      {
        "id": "nc-form-control-border-focus",
        "label": "Control Border Focus",
        "type": "color",
        "ref": "border-strong"
      },
      {
        "id": "nc-form-control-border-error",
        "label": "Control Border Error",
        "type": "color",
        "ref": "border-danger"
      },
      {
        "id": "nc-form-control-border-success",
        "label": "Control Border Success",
        "type": "color",
        "ref": "border-success"
      },
      {
        "id": "nc-form-control-transition-duration",
        "label": "Control Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-form-control-filled-bg",
        "label": "Control Filled BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-form-control-filled-bg-hover",
        "label": "Control Filled BG Hover",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-form-control-filled-bg-focus",
        "label": "Control Filled BG Focus",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-form-control-filled-border-bottom",
        "label": "Control Filled Border Bottom",
        "type": "color",
        "default": "var(--fnd-border-width-sm)"
      },
      {
        "id": "nc-form-control-filled-underline-color",
        "label": "Control Filled Underline Color",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-form-control-filled-underline-color-focus",
        "label": "Control Filled Underline Color Focus",
        "type": "color",
        "ref": "interactive-focus"
      },
      {
        "id": "nc-form-control-filled-color",
        "label": "Control Filled Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-form-control-minimal-bg-hover",
        "label": "Control Minimal BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-primary) 6%, transparent)"
      },
      {
        "id": "nc-form-control-minimal-border-focus",
        "label": "Control Minimal Border Focus",
        "type": "color",
        "ref": "interactive-focus"
      },
      {
        "id": "nc-form-control-focus-offset",
        "label": "Control Focus Offset",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-form-control-font-size",
        "label": "Control Font Size",
        "type": "size",
        "default": "0.9375rem"
      },
      {
        "id": "nc-form-control-font-size-touch",
        "label": "Control Font Size Touch",
        "type": "size",
        "default": "1rem",
        "description": "Feldtext auf Touch-Geräten, mindestens 16 px gegen das Zoomen in iPhone-Safari (I25)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-form-control-radius",
          "nc-form-control-border-width"
        ]
      },
      {
        "id": "typography",
        "label": "Schrift",
        "tokenIds": [
          "nc-form-control-font-size",
          "nc-form-control-font-size-touch"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-form-control-bg",
          "nc-form-control-color",
          "nc-form-control-border-color",
          "nc-form-control-placeholder-color",
          "nc-form-control-border-hover",
          "nc-form-control-border-focus",
          "nc-form-control-border-error",
          "nc-form-control-border-success",
          "nc-form-control-filled-bg",
          "nc-form-control-filled-bg-hover",
          "nc-form-control-filled-bg-focus",
          "nc-form-control-filled-border-bottom",
          "nc-form-control-filled-underline-color",
          "nc-form-control-filled-underline-color-focus",
          "nc-form-control-filled-color",
          "nc-form-control-minimal-bg-hover",
          "nc-form-control-minimal-border-focus"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-form-control-transition-duration"
        ]
      }
    ]
  },
  {
    "id": "form-block",
    "label": "Form Block",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-form-block-error-margin",
          "nc-form-block-error-padding",
          "nc-form-block-success-gap",
          "nc-form-block-success-icon-border-radius",
          "nc-form-block-success-icon-color",
          "nc-form-block-success-icon-font-size",
          "nc-form-block-success-text-margin",
          "nc-form-block-submit-is-loading-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-form-block-error-margin",
        "label": "Error Margin",
        "type": "spacing",
        "default": "0 0 0.75rem"
      },
      {
        "id": "nc-form-block-error-padding",
        "label": "Error Padding",
        "type": "spacing",
        "default": "0.6rem 0.8rem"
      },
      {
        "id": "nc-form-block-success-gap",
        "label": "Success Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-form-block-success-icon-border-radius",
        "label": "Success Icon Border Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-form-block-success-icon-color",
        "label": "Success Icon Color",
        "type": "color",
        "default": "#fff"
      },
      {
        "id": "nc-form-block-success-icon-font-size",
        "label": "Success Icon Font Size",
        "type": "size",
        "default": "1rem"
      },
      {
        "id": "nc-form-block-success-text-margin",
        "label": "Success Text Margin",
        "type": "spacing",
        "default": "0.2rem 0 0"
      },
      {
        "id": "nc-form-block-submit-is-loading-opacity",
        "label": "Submit Is Loading Opacity",
        "type": "opacity",
        "default": "0.7"
      }
    ]
  },
  {
    "id": "form-error",
    "label": "Form Error",
    "icon": "alert-triangle",
    "tokens": [
      {
        "id": "nc-form-error-font-size",
        "label": "Font Size",
        "type": "size",
        "default": ".875rem"
      },
      {
        "id": "nc-form-error-font-weight",
        "label": "Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-form-error-color",
        "label": "Color",
        "type": "color",
        "default": "var(--fnd-color-text-danger)"
      },
      {
        "id": "nc-form-error-warning-color",
        "label": "Warning Color",
        "type": "color",
        "default": "var(--fnd-color-text-warning)"
      },
      {
        "id": "nc-form-error-success-color",
        "label": "Success Color",
        "type": "color",
        "default": "var(--fnd-color-text-success)"
      },
      {
        "id": "nc-form-error-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-form-error-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      }
    ],
    "subgroups": []
  },
  {
    "id": "form-field",
    "label": "Form Field",
    "icon": "input-search",
    "tokens": [
      {
        "id": "nc-form-field-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      }
    ],
    "subgroups": []
  },
  {
    "id": "form-hint",
    "label": "Form Hint",
    "icon": "info-circle",
    "tokens": [
      {
        "id": "nc-form-hint-font-size",
        "label": "Font Size",
        "type": "size",
        "default": ".875rem"
      },
      {
        "id": "nc-form-hint-color",
        "label": "Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-form-hint-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-form-hint-link-color",
        "label": "Link Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-form-hint-muted-color",
        "label": "Muted Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-form-hint-list-gap",
        "label": "List Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-form-hint-list-gap"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-form-hint-link-color",
          "nc-form-hint-muted-color"
        ]
      }
    ]
  },
  {
    "id": "form-label",
    "label": "Form Label",
    "icon": "tag",
    "tokens": [
      {
        "id": "nc-form-label-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--nc-form-control-font-size)"
      },
      {
        "id": "nc-form-label-font-weight",
        "label": "Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-form-label-color",
        "label": "Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-form-label-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-form-label-required-color",
        "label": "Required Color",
        "type": "color",
        "default": "var(--fnd-color-text-danger)"
      },
      {
        "id": "nc-form-label-optional-color",
        "label": "Optional Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-form-label-padding-block",
        "label": "Padding Block",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-form-label-min-height",
        "label": "Min Height",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-form-label-info-color",
        "label": "Info Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-form-label-inline-max-width",
        "label": "Inline Max Width",
        "type": "size",
        "default": "200px"
      },
      {
        "id": "nc-form-label-inline-padding-top",
        "label": "Inline Padding Top",
        "type": "size",
        "default": "var(--nc-input-padding-y-md, 8px)"
      },
      {
        "id": "nc-form-label-sm-font-size",
        "label": "SM Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-form-label-sm-font-weight",
        "label": "SM Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-form-label-emphasis-font-size",
        "label": "Emphasis Font Size",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-form-label-emphasis-font-weight",
        "label": "Emphasis Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-form-label-padding-block",
          "nc-form-label-min-height",
          "nc-form-label-inline-max-width",
          "nc-form-label-inline-padding-top"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-form-label-sm-font-size",
          "nc-form-label-sm-font-weight",
          "nc-form-label-emphasis-font-size",
          "nc-form-label-emphasis-font-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-form-label-info-color"
        ]
      }
    ]
  },
  {
    "id": "gallery",
    "label": "Gallery",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-gallery-height",
          "nc-gallery-min-height",
          "nc-gallery-max-height",
          "nc-gallery-padding-block",
          "nc-gallery-padding-inline",
          "nc-gallery-content-inset",
          "nc-gallery-content-max-width",
          "nc-gallery-content-gap",
          "nc-gallery-stage-max-width",
          "nc-gallery-media-max-width",
          "nc-gallery-media-radius",
          "nc-gallery-media-gap",
          "nc-gallery-media-padding-inline",
          "nc-gallery-media-padding-block",
          "nc-gallery-title-size",
          "nc-gallery-desc-size",
          "nc-gallery-desc-max-width",
          "nc-gallery-tag-size",
          "nc-gallery-tag-radius",
          "nc-gallery-tag-padding",
          "nc-gallery-logo-max-height",
          "nc-gallery-logo-max-width",
          "nc-gallery-dot-size",
          "nc-gallery-dot-gap",
          "nc-gallery-dot-target-size",
          "nc-gallery-dot-radius",
          "nc-gallery-paddle-size",
          "nc-gallery-paddle-radius"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-gallery-content-align",
          "nc-gallery-title-weight",
          "nc-gallery-title-line-height",
          "nc-gallery-desc-line-height",
          "nc-gallery-tag-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-gallery-media-shadow",
          "nc-gallery-overlay-start",
          "nc-gallery-overlay-end",
          "nc-gallery-overlay-direction",
          "nc-gallery-title-color",
          "nc-gallery-desc-color",
          "nc-gallery-tag-bg",
          "nc-gallery-tag-color",
          "nc-gallery-dot-color",
          "nc-gallery-dot-color-active",
          "nc-gallery-paddle-bg",
          "nc-gallery-paddle-bg-hover",
          "nc-gallery-paddle-color",
          "nc-gallery-autoplay-progress-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-gallery-animation-duration",
          "nc-gallery-animation-easing"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-gallery-media-ratio",
          "nc-gallery-autoplay-interval"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-gallery-height",
        "label": "Height",
        "type": "size",
        "default": "inherit"
      },
      {
        "id": "nc-gallery-min-height",
        "label": "Min Height",
        "type": "size",
        "default": "400px"
      },
      {
        "id": "nc-gallery-max-height",
        "label": "Max Height",
        "type": "size",
        "default": "none"
      },
      {
        "id": "nc-gallery-padding-block",
        "label": "Padding Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-gallery-padding-inline",
        "label": "Padding Inline",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-gallery-content-inset",
        "label": "Content Inset",
        "type": "spacing",
        "default": "var(--fnd-spacing-12)"
      },
      {
        "id": "nc-gallery-content-max-width",
        "label": "Content Max Width",
        "type": "size",
        "default": "600px"
      },
      {
        "id": "nc-gallery-content-gap",
        "label": "Content Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-gallery-content-align",
        "label": "Content Align",
        "type": "size",
        "default": "flex-start"
      },
      {
        "id": "nc-gallery-stage-max-width",
        "label": "Stage Max Width",
        "type": "size",
        "default": "var(--nc-container-max-width)"
      },
      {
        "id": "nc-gallery-media-max-width",
        "label": "Media Max Width",
        "type": "size",
        "default": "50%"
      },
      {
        "id": "nc-gallery-media-ratio",
        "label": "Media Ratio",
        "type": "generic",
        "default": "var(--fnd-media-ratio-16-9)"
      },
      {
        "id": "nc-gallery-media-radius",
        "label": "Media Radius",
        "type": "radius",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-gallery-media-shadow",
        "label": "Media Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-lg)"
      },
      {
        "id": "nc-gallery-media-gap",
        "label": "Media Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-gallery-media-padding-inline",
        "label": "Media Padding Inline",
        "type": "size",
        "default": "var(--nc-gallery-content-inset)"
      },
      {
        "id": "nc-gallery-media-padding-block",
        "label": "Media Padding Block",
        "type": "size",
        "default": "var(--nc-gallery-content-inset)"
      },
      {
        "id": "nc-gallery-overlay-start",
        "label": "Overlay Start",
        "type": "color",
        "default": "rgba(0, 0, 0, 0.6)"
      },
      {
        "id": "nc-gallery-overlay-end",
        "label": "Overlay End",
        "type": "color",
        "default": "rgba(0, 0, 0, 0.1)"
      },
      {
        "id": "nc-gallery-overlay-direction",
        "label": "Overlay Direction",
        "type": "color",
        "default": "to right"
      },
      {
        "id": "nc-gallery-title-size",
        "label": "Title Size",
        "type": "size",
        "default": "var(--fs-4xl)"
      },
      {
        "id": "nc-gallery-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-gallery-title-color",
        "label": "Title Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-gallery-title-line-height",
        "label": "Title Line Height",
        "type": "size",
        "default": "var(--lh-heading)"
      },
      {
        "id": "nc-gallery-desc-size",
        "label": "Desc Size",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-gallery-desc-color",
        "label": "Desc Color",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 80%, transparent)"
      },
      {
        "id": "nc-gallery-desc-max-width",
        "label": "Desc Max Width",
        "type": "size",
        "default": "50ch"
      },
      {
        "id": "nc-gallery-desc-line-height",
        "label": "Desc Line Height",
        "type": "size",
        "default": "var(--lh-body)"
      },
      {
        "id": "nc-gallery-tag-size",
        "label": "Tag Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-gallery-tag-weight",
        "label": "Tag Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-gallery-tag-bg",
        "label": "Tag BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 15%, transparent)"
      },
      {
        "id": "nc-gallery-tag-color",
        "label": "Tag Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-gallery-tag-radius",
        "label": "Tag Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-gallery-tag-padding",
        "label": "Tag Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-01) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-gallery-logo-max-height",
        "label": "Logo Max Height",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-gallery-logo-max-width",
        "label": "Logo Max Width",
        "type": "size",
        "default": "200px"
      },
      {
        "id": "nc-gallery-dot-size",
        "label": "Dot Size",
        "type": "size",
        "default": "10px"
      },
      {
        "id": "nc-gallery-dot-gap",
        "label": "Dot Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-gallery-dot-target-size",
        "label": "Dot Target Size",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-gallery-dot-color",
        "label": "Dot Color",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 40%, transparent)"
      },
      {
        "id": "nc-gallery-dot-color-active",
        "label": "Dot Color Active",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-gallery-dot-radius",
        "label": "Dot Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-gallery-paddle-size",
        "label": "Paddle Size",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-gallery-paddle-bg",
        "label": "Paddle BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 30%, transparent)"
      },
      {
        "id": "nc-gallery-paddle-bg-hover",
        "label": "Paddle BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 50%, transparent)"
      },
      {
        "id": "nc-gallery-paddle-color",
        "label": "Paddle Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-gallery-paddle-radius",
        "label": "Paddle Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-gallery-animation-duration",
        "label": "Animation Duration",
        "type": "duration",
        "default": "0.6s"
      },
      {
        "id": "nc-gallery-animation-easing",
        "label": "Animation Easing",
        "type": "generic",
        "default": "cubic-bezier(0.16, 1, 0.3, 1)"
      },
      {
        "id": "nc-gallery-autoplay-interval",
        "label": "Autoplay Interval",
        "type": "generic",
        "default": "6s"
      },
      {
        "id": "nc-gallery-autoplay-progress-color",
        "label": "Autoplay Progress Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      }
    ]
  },
  {
    "id": "grid",
    "label": "Grid",
    "icon": "layout-grid",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-grid-columns",
          "nc-grid-gap",
          "nc-grid-gap-sm",
          "nc-grid-gap-lg"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-grid-mobile-columns",
          "nc-grid-tablet-columns"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-grid-columns",
        "label": "Columns",
        "type": "number",
        "default": "12"
      },
      {
        "id": "nc-grid-gap",
        "label": "Gap",
        "type": "size",
        "default": "clamp(12px, 1.5vw, 24px)"
      },
      {
        "id": "nc-grid-gap-sm",
        "label": "Gap Small",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-grid-gap-lg",
        "label": "Gap Large",
        "type": "size",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-grid-mobile-columns",
        "label": "Mobile Columns",
        "type": "generic",
        "default": "4"
      },
      {
        "id": "nc-grid-tablet-columns",
        "label": "Tablet Columns",
        "type": "generic",
        "default": "8"
      }
    ]
  },
  {
    "id": "hero",
    "label": "Hero",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-hero-min-height",
          "nc-hero-padding-block",
          "nc-hero-gap",
          "nc-hero-radius",
          "nc-hero-kicker-size",
          "nc-hero-kicker-radius",
          "nc-hero-kicker-padding",
          "nc-hero-highlights-gap",
          "nc-hero-highlights-size",
          "nc-hero-title-size",
          "nc-hero-title-max-width",
          "nc-hero-subtitle-size",
          "nc-hero-subtitle-max-width",
          "nc-hero-actions-gap",
          "nc-hero-actions-margin-top",
          "nc-hero-mark-thickness",
          "nc-hero-footer-margin-top",
          "nc-hero-footer-gap",
          "nc-hero-cards-gap",
          "nc-hero-split-columns",
          "nc-hero-split-media-min-height",
          "nc-hero-split-gap",
          "nc-hero-mockup-width",
          "nc-hero-mockup-ratio",
          "nc-hero-mockup-radius",
          "nc-hero-mockup-padding",
          "nc-hero-mockup-gap",
          "nc-hero-cards-kicker-size",
          "nc-hero-cards-value-size",
          "nc-hero-cards-label-size",
          "nc-hero-cards-stack",
          "nc-hero-cards-rule-width-sm",
          "nc-hero-cards-rule-width-md",
          "nc-hero-cards-rule-width-lg",
          "nc-hero-cards-rule-inset",
          "nc-hero-cards-radius",
          "nc-hero-cards-pad",
          "nc-hero-cards-rule-width"
        ]
      },
      {
        "id": "secondary",
        "label": "Zweites Medium",
        "tokenIds": [
          "nc-hero-secondary-width",
          "nc-hero-secondary-width-mobile",
          "nc-hero-secondary-offset-inline",
          "nc-hero-secondary-offset-inline-mobile",
          "nc-hero-secondary-offset-block",
          "nc-hero-secondary-radius",
          "nc-hero-secondary-shadow",
          "nc-hero-secondary-motion-distance",
          "nc-hero-secondary-motion-duration",
          "nc-hero-secondary-motion-delay",
          "nc-hero-secondary-motion-easing"
        ]
      },
      {
        "id": "wortwechsel",
        "label": "Wortwechsel",
        "tokenIds": [
          "nc-hero-ww-viewport",
          "nc-hero-ww-accent",
          "nc-hero-ww-claim-size",
          "nc-hero-ww-claim-size-mobile",
          "nc-hero-ww-claim-weight",
          "nc-hero-ww-claim-tracking",
          "nc-hero-ww-claim-line-height",
          "nc-hero-ww-kicker-size",
          "nc-hero-ww-kicker-tracking",
          "nc-hero-ww-kicker-weight",
          "nc-hero-ww-kicker-color",
          "nc-hero-ww-sub-size",
          "nc-hero-ww-sub-weight",
          "nc-hero-ww-sub-line-height",
          "nc-hero-ww-sub-color",
          "nc-hero-ww-sub-max-width",
          "nc-hero-ww-text-gap",
          "nc-hero-ww-text-gap-mobile",
          "nc-hero-ww-columns",
          "nc-hero-ww-column-gap",
          "nc-hero-ww-row-gap-mobile",
          "nc-hero-ww-bar-gap",
          "nc-hero-ww-bar-height",
          "nc-hero-ww-bar-zone",
          "nc-hero-ww-frame",
          "nc-hero-ww-frame-mobile",
          "nc-hero-ww-top-mobile",
          "nc-hero-ww-stage-ratio",
          "nc-hero-ww-stage-width",
          "nc-hero-ww-web-width",
          "nc-hero-ww-web-ratio",
          "nc-hero-ww-web-radius",
          "nc-hero-ww-web-bg",
          "nc-hero-ww-web-shadow",
          "nc-hero-ww-ring",
          "nc-hero-ww-app-width",
          "nc-hero-ww-phone-ratio",
          "nc-hero-ww-phone-radius",
          "nc-hero-ww-phone-border",
          "nc-hero-ww-phone-frame",
          "nc-hero-ww-phone-shadow",
          "nc-hero-ww-seg-width",
          "nc-hero-ww-seg-height",
          "nc-hero-ww-seg-gap",
          "nc-hero-ww-seg-line",
          "nc-hero-ww-seg-track",
          "nc-hero-ww-seg-done"
        ]
      },
      {
        "id": "wortwechsel-bewegung",
        "label": "Wortwechsel · Bewegung",
        "tokenIds": [
          "nc-hero-ww-duration",
          "nc-hero-ww-ease",
          "nc-hero-ww-ease-app",
          "nc-hero-ww-letter-duration",
          "nc-hero-ww-letter-delay",
          "nc-hero-ww-letter-delay-step",
          "nc-hero-ww-word-fade-duration",
          "nc-hero-ww-fade-duration",
          "nc-hero-ww-shot-duration",
          "nc-hero-ww-shot-delay",
          "nc-hero-ww-app-duration",
          "nc-hero-ww-app-delay",
          "nc-hero-ww-phone-delay",
          "nc-hero-ww-intro-duration",
          "nc-hero-ww-rise-duration",
          "nc-hero-ww-rise-delay"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-hero-kicker-weight",
          "nc-hero-kicker-tracking",
          "nc-hero-kicker-transform",
          "nc-hero-title-weight",
          "nc-hero-title-line-height",
          "nc-hero-subtitle-line-height",
          "nc-hero-cards-kicker-weight",
          "nc-hero-cards-kicker-family",
          "nc-hero-cards-kicker-tracking",
          "nc-hero-cards-value-family",
          "nc-hero-cards-value-weight",
          "nc-hero-cards-value-lh",
          "nc-hero-cards-label-lh"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-hero-bg",
          "nc-hero-color",
          "nc-hero-overlay-visible",
          "nc-hero-overlay-start",
          "nc-hero-overlay-end",
          "nc-hero-overlay-direction",
          "nc-hero-kicker-bg",
          "nc-hero-kicker-color",
          "nc-hero-highlights-color",
          "nc-hero-title-color",
          "nc-hero-subtitle-color",
          "nc-hero-surface-dark-bg",
          "nc-hero-surface-dark-fg",
          "nc-hero-surface-light-bg",
          "nc-hero-surface-light-fg",
          "nc-hero-surface-muted-bg",
          "nc-hero-mark-on-light",
          "nc-hero-mark-on-dark",
          "nc-hero-mark-color",
          "nc-hero-mark-tint",
          "nc-hero-mark-tint-on-light",
          "nc-hero-mark-tint-on-dark",
          "nc-hero-cards-rule-color",
          "nc-hero-cards-rule-accent",
          "nc-hero-cards-rule-on-dark",
          "nc-hero-cards-rule-on-light",
          "nc-hero-cards-bg",
          "nc-hero-cards-fg",
          "nc-hero-cards-fg-muted"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-hero-kicker-family",
          "nc-hero-highlights-marker"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-hero-bg",
        "label": "BG",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-hero-color",
        "label": "Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-hero-min-height",
        "label": "Min Height",
        "type": "size",
        "default": "60dvh"
      },
      {
        "id": "nc-hero-padding-block",
        "label": "Padding Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-12)"
      },
      {
        "id": "nc-hero-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-hero-radius",
        "label": "Radius",
        "type": "radius",
        "default": "0"
      },
      {
        "id": "nc-hero-overlay-visible",
        "label": "Overlay Visible",
        "type": "color",
        "default": "1"
      },
      {
        "id": "nc-hero-overlay-start",
        "label": "Overlay Start",
        "type": "color",
        "default": "rgba(0, 0, 0, 0.7)"
      },
      {
        "id": "nc-hero-overlay-end",
        "label": "Overlay End",
        "type": "color",
        "default": "rgba(0, 0, 0, 0.2)"
      },
      {
        "id": "nc-hero-overlay-direction",
        "label": "Overlay Direction",
        "type": "color",
        "default": "90deg"
      },
      {
        "id": "nc-hero-kicker-family",
        "label": "Kicker Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-hero-kicker-size",
        "label": "Kicker Size",
        "type": "size",
        "default": "var(--nc-role-kicker)"
      },
      {
        "id": "nc-hero-kicker-weight",
        "label": "Kicker Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-hero-kicker-tracking",
        "label": "Kicker Tracking",
        "type": "size",
        "default": ".01em"
      },
      {
        "id": "nc-hero-kicker-transform",
        "label": "Kicker Transform",
        "type": "size",
        "default": "none"
      },
      {
        "id": "nc-hero-kicker-bg",
        "label": "Kicker BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-hero-kicker-color",
        "label": "Kicker Color",
        "type": "color",
        "default": "var(--nc-hero-subtitle-color)"
      },
      {
        "id": "nc-hero-kicker-radius",
        "label": "Kicker Radius",
        "type": "radius",
        "default": "0"
      },
      {
        "id": "nc-hero-kicker-padding",
        "label": "Kicker Padding",
        "type": "spacing",
        "default": "0"
      },
      {
        "id": "nc-hero-highlights-gap",
        "label": "Highlights Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-hero-highlights-color",
        "label": "Highlights Color",
        "type": "color",
        "default": "color-mix(in srgb, var(--nc-hero-color) 70%, transparent)"
      },
      {
        "id": "nc-hero-highlights-marker",
        "label": "Highlights Marker",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-hero-highlights-size",
        "label": "Highlights Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-hero-title-size",
        "label": "Title Size",
        "type": "size",
        "default": "var(--nc-role-page)"
      },
      {
        "id": "nc-hero-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-hero-title-color",
        "label": "Title Color",
        "type": "color",
        "default": "var(--nc-hero-color)"
      },
      {
        "id": "nc-hero-title-max-width",
        "label": "Title Max Width",
        "type": "size",
        "default": "17ch"
      },
      {
        "id": "nc-hero-title-line-height",
        "label": "Title Line Height",
        "type": "size",
        "default": "1.05"
      },
      {
        "id": "nc-hero-title-tracking",
        "label": "Title Tracking",
        "type": "size",
        "default": "-0.025em"
      },
      {
        "id": "nc-hero-subtitle-size",
        "label": "Subtitle Size",
        "type": "size",
        "default": "var(--nc-role-lead)"
      },
      {
        "id": "nc-hero-subtitle-color",
        "label": "Subtitle Color",
        "type": "color",
        "default": "color-mix(in srgb, var(--nc-hero-color) 80%, transparent)"
      },
      {
        "id": "nc-hero-subtitle-max-width",
        "label": "Subtitle Max Width",
        "type": "size",
        "default": "46ch"
      },
      {
        "id": "nc-hero-subtitle-line-height",
        "label": "Subtitle Line Height",
        "type": "size",
        "default": "var(--lh-relaxed)"
      },
      {
        "id": "nc-hero-actions-gap",
        "label": "Actions Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-hero-actions-margin-top",
        "label": "Actions Margin Top",
        "type": "spacing",
        "default": "clamp(1.5rem, 1.3rem + 1vw, 2.5rem)"
      },
      {
        "id": "nc-hero-surface-dark-bg",
        "label": "Fläche dunkel — Grund",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-hero-surface-dark-fg",
        "label": "Fläche dunkel — Schrift",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-hero-surface-light-bg",
        "label": "Fläche hell — Grund",
        "type": "color",
        "default": "var(--fnd-neutral-50)"
      },
      {
        "id": "nc-hero-surface-light-fg",
        "label": "Fläche hell — Schrift",
        "type": "color",
        "default": "var(--fnd-neutral-950)"
      },
      {
        "id": "nc-hero-surface-muted-bg",
        "label": "Fläche getönt — Grund",
        "type": "color",
        "default": "var(--fnd-neutral-100)"
      },
      {
        "id": "nc-hero-mark-on-light",
        "label": "Hervorhebung auf hell",
        "type": "color",
        "default": "var(--fnd-accent-200)"
      },
      {
        "id": "nc-hero-mark-on-dark",
        "label": "Hervorhebung auf dunkel",
        "type": "color",
        "default": "var(--fnd-accent-800)"
      },
      {
        "id": "nc-hero-mark-color",
        "label": "Hervorhebung — Balken",
        "type": "color",
        "default": "var(--nc-hero-mark-on-dark)"
      },
      {
        "id": "nc-hero-mark-tint",
        "label": "Hervorhebung — Tinte",
        "type": "color",
        "default": "var(--nc-hero-mark-tint-on-dark)"
      },
      {
        "id": "nc-hero-mark-tint-on-light",
        "label": "Tinte auf hell",
        "type": "color",
        "default": "var(--fnd-accent-800)"
      },
      {
        "id": "nc-hero-mark-tint-on-dark",
        "label": "Tinte auf dunkel",
        "type": "color",
        "default": "var(--fnd-accent-300)"
      },
      {
        "id": "nc-hero-mark-thickness",
        "label": "Hervorhebung — Balkenhöhe",
        "type": "size",
        "default": "0.34em"
      },
      {
        "id": "nc-hero-footer-margin-top",
        "label": "Fuß — Abstand nach oben",
        "type": "size",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-hero-footer-gap",
        "label": "Fuß — Innenabstand",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-hero-cards-gap",
        "label": "Kennzahlen — Abstand",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-hero-split-columns",
        "label": "Split — Spalten",
        "type": "size",
        "default": "1fr 1fr"
      },
      {
        "id": "nc-hero-split-media-min-height",
        "label": "Split — Mindesthöhe Medium",
        "type": "size",
        "default": "420px"
      },
      {
        "id": "nc-hero-split-gap",
        "label": "Split — Spaltenabstand",
        "type": "size",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-hero-mockup-width",
        "label": "Attrappe — Breite",
        "type": "size",
        "default": "min(420px, 90vw)"
      },
      {
        "id": "nc-hero-mockup-ratio",
        "label": "Attrappe — Seitenverhältnis",
        "type": "size",
        "default": "4 / 5"
      },
      {
        "id": "nc-hero-mockup-radius",
        "label": "Attrappe — Radius",
        "type": "size",
        "default": "var(--fnd-radius-4xl)"
      },
      {
        "id": "nc-hero-mockup-padding",
        "label": "Attrappe — Innenabstand",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-hero-mockup-gap",
        "label": "Attrappe — Abstand innen",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-hero-secondary-width",
        "label": "Zweites Medium — Breite",
        "type": "size",
        "default": "28%"
      },
      {
        "id": "nc-hero-secondary-width-mobile",
        "label": "Zweites Medium — Breite mobil",
        "type": "size",
        "default": "24%"
      },
      {
        "id": "nc-hero-secondary-offset-inline",
        "label": "Zweites Medium — Versatz seitlich",
        "type": "size",
        "default": "-4%"
      },
      {
        "id": "nc-hero-secondary-offset-inline-mobile",
        "label": "Zweites Medium — Versatz seitlich mobil",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-hero-secondary-offset-block",
        "label": "Zweites Medium — Versatz oben/unten",
        "type": "size",
        "default": "-8%"
      },
      {
        "id": "nc-hero-secondary-radius",
        "label": "Zweites Medium — Radius",
        "type": "size",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-hero-secondary-shadow",
        "label": "Zweites Medium — Schatten",
        "type": "shadow",
        "default": "var(--fnd-elevation-overlay)"
      },
      {
        "id": "nc-hero-secondary-motion-distance",
        "label": "Zweites Medium — Einflug-Strecke",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-hero-secondary-motion-duration",
        "label": "Zweites Medium — Einflug-Dauer",
        "type": "duration",
        "default": "0.7s"
      },
      {
        "id": "nc-hero-secondary-motion-delay",
        "label": "Zweites Medium — Einflug-Verzögerung",
        "type": "duration",
        "default": "0.3s"
      },
      {
        "id": "nc-hero-secondary-motion-easing",
        "label": "Zweites Medium — Einflug-Kurve",
        "type": "generic",
        "default": "ease-out"
      },
      {
        "id": "nc-hero-ww-viewport",
        "label": "Wortwechsel — Sichtbare Höhe unter der Kopfzeile",
        "type": "size",
        "default": "calc(100svh - var(--nc-nav-height) - 1px)"
      },
      {
        "id": "nc-hero-ww-accent",
        "label": "Wortwechsel — Akzent (Lime)",
        "type": "color",
        "default": "var(--fnd-color-background-accent)"
      },
      {
        "id": "nc-hero-ww-claim-size",
        "label": "Wortwechsel — Claim — Größe",
        "type": "size",
        "default": "clamp(2.5rem, min(5.8cqi, calc(var(--nc-hero-ww-viewport) * 0.11)), 5.5rem)"
      },
      {
        "id": "nc-hero-ww-claim-size-mobile",
        "label": "Wortwechsel — Claim — Größe mobil",
        "type": "size",
        "default": "clamp(2rem, 9.4cqi, 4.5rem)"
      },
      {
        "id": "nc-hero-ww-claim-weight",
        "label": "Wortwechsel — Claim — Gewicht",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-hero-ww-claim-tracking",
        "label": "Wortwechsel — Claim — Laufweite",
        "type": "generic",
        "default": "-0.045em"
      },
      {
        "id": "nc-hero-ww-claim-line-height",
        "label": "Wortwechsel — Claim — Zeilenhöhe",
        "type": "generic",
        "default": "0.98"
      },
      {
        "id": "nc-hero-ww-kicker-size",
        "label": "Wortwechsel — Kicker — Größe",
        "type": "size",
        "default": "var(--nc-role-kicker)"
      },
      {
        "id": "nc-hero-ww-kicker-tracking",
        "label": "Wortwechsel — Kicker — Laufweite",
        "type": "generic",
        "default": ".01em"
      },
      {
        "id": "nc-hero-ww-kicker-weight",
        "label": "Wortwechsel — Kicker — Gewicht",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-hero-ww-kicker-color",
        "label": "Wortwechsel — Kicker — Farbe",
        "type": "color",
        "default": "var(--nc-hero-subtitle-color)"
      },
      {
        "id": "nc-hero-ww-sub-size",
        "label": "Wortwechsel — Untertitel — Größe",
        "type": "size",
        "default": "var(--nc-role-lead)"
      },
      {
        "id": "nc-hero-ww-sub-weight",
        "label": "Wortwechsel — Untertitel — Gewicht",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-light)"
      },
      {
        "id": "nc-hero-ww-sub-line-height",
        "label": "Wortwechsel — Untertitel — Zeilenhöhe",
        "type": "generic",
        "default": "1.5"
      },
      {
        "id": "nc-hero-ww-sub-color",
        "label": "Wortwechsel — Untertitel — Farbe",
        "type": "color",
        "default": "color-mix(in srgb, var(--nc-hero-color) 74%, transparent)"
      },
      {
        "id": "nc-hero-ww-sub-max-width",
        "label": "Wortwechsel — Untertitel — maximale Breite",
        "type": "size",
        "default": "30em"
      },
      {
        "id": "nc-hero-ww-text-gap",
        "label": "Wortwechsel — Textabstand",
        "type": "spacing",
        "default": "max(var(--fnd-spacing-04), calc(var(--nc-hero-ww-viewport) * 0.026))"
      },
      {
        "id": "nc-hero-ww-text-gap-mobile",
        "label": "Wortwechsel — Textabstand mobil",
        "type": "spacing",
        "default": "18px"
      },
      {
        "id": "nc-hero-ww-columns",
        "label": "Wortwechsel — Spalten Text | Screens",
        "type": "generic",
        "default": "minmax(min-content, 38fr) minmax(0, 62fr)"
      },
      {
        "id": "nc-hero-ww-column-gap",
        "label": "Wortwechsel — Spaltenabstand",
        "type": "spacing",
        "default": "max(28px, 2.5%)"
      },
      {
        "id": "nc-hero-ww-row-gap-mobile",
        "label": "Wortwechsel — Zeilenabstand mobil",
        "type": "spacing",
        "default": "40px"
      },
      {
        "id": "nc-hero-ww-bar-gap",
        "label": "Wortwechsel — Laufleiste — Abstand zu den Screens",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-hero-ww-bar-height",
        "label": "Wortwechsel — Laufleiste — Höhe",
        "type": "size",
        "default": "var(--nc-story-gallery-paddle-size)"
      },
      {
        "id": "nc-hero-ww-bar-zone",
        "label": "Wortwechsel — Laufleiste — Zone (Abstand + Höhe)",
        "type": "size",
        "default": "calc(var(--nc-hero-ww-bar-gap) + var(--nc-hero-ww-bar-height))"
      },
      {
        "id": "nc-hero-ww-frame",
        "label": "Wortwechsel — Rahmen oben und unten",
        "type": "spacing",
        "default": "max(clamp(28px, calc(var(--nc-hero-ww-viewport) * 0.07), 88px), calc(2 * var(--nc-hero-ww-bar-gap)))"
      },
      {
        "id": "nc-hero-ww-frame-mobile",
        "label": "Wortwechsel — Rahmen unten mobil",
        "type": "spacing",
        "default": "max(28px, calc(2 * var(--nc-hero-ww-bar-gap)))"
      },
      {
        "id": "nc-hero-ww-top-mobile",
        "label": "Wortwechsel — Rahmen oben mobil",
        "type": "spacing",
        "default": "28px"
      },
      {
        "id": "nc-hero-ww-stage-ratio",
        "label": "Wortwechsel — Screens — Seitenverhältnis",
        "type": "generic",
        "default": "1.389"
      },
      {
        "id": "nc-hero-ww-stage-width",
        "label": "Wortwechsel — Screens — Breite",
        "type": "size",
        "default": "min(100%, max(260px, calc((var(--nc-hero-ww-viewport) - 2 * var(--nc-hero-ww-frame) - var(--nc-hero-ww-bar-zone)) * var(--nc-hero-ww-stage-ratio))))"
      },
      {
        "id": "nc-hero-ww-web-width",
        "label": "Wortwechsel — Web-Screen — Breite",
        "type": "size",
        "default": "96%"
      },
      {
        "id": "nc-hero-ww-web-ratio",
        "label": "Wortwechsel — Web-Screen — Format",
        "type": "generic",
        "default": "4 / 3"
      },
      {
        "id": "nc-hero-ww-web-radius",
        "label": "Wortwechsel — Web-Screen — Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl)"
      },
      {
        "id": "nc-hero-ww-web-bg",
        "label": "Wortwechsel — Web-Screen — Fläche",
        "type": "color",
        "default": "var(--fnd-neutral-50)"
      },
      {
        "id": "nc-hero-ww-web-shadow",
        "label": "Wortwechsel — Web-Screen — Schatten",
        "type": "shadow",
        "default": "var(--fnd-elevation-overlay)"
      },
      {
        "id": "nc-hero-ww-ring",
        "label": "Wortwechsel — Screens — Haarlinie",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 14%, transparent)"
      },
      {
        "id": "nc-hero-ww-app-width",
        "label": "Wortwechsel — App — Breite",
        "type": "size",
        "default": "28%"
      },
      {
        "id": "nc-hero-ww-phone-ratio",
        "label": "Wortwechsel — App — Format",
        "type": "generic",
        "default": "1206 / 2622"
      },
      {
        "id": "nc-hero-ww-phone-radius",
        "label": "Wortwechsel — App — Radius",
        "type": "generic",
        "default": "16% / 7.4%"
      },
      {
        "id": "nc-hero-ww-phone-border",
        "label": "Wortwechsel — App — Rahmenstärke",
        "type": "size",
        "default": "5px"
      },
      {
        "id": "nc-hero-ww-phone-frame",
        "label": "Wortwechsel — App — Rahmenfarbe",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-hero-ww-phone-shadow",
        "label": "Wortwechsel — App — Schatten",
        "type": "shadow",
        "default": "var(--fnd-elevation-overlay)"
      },
      {
        "id": "nc-hero-ww-seg-width",
        "label": "Wortwechsel — Laufleiste — Segmentbreite",
        "type": "size",
        "default": "34px"
      },
      {
        "id": "nc-hero-ww-seg-height",
        "label": "Wortwechsel — Laufleiste — Segment-Klickhöhe",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-hero-ww-seg-gap",
        "label": "Wortwechsel — Laufleiste — Segmentabstand",
        "type": "spacing",
        "default": "6px"
      },
      {
        "id": "nc-hero-ww-seg-line",
        "label": "Wortwechsel — Laufleiste — Linienstärke",
        "type": "size",
        "default": "3px"
      },
      {
        "id": "nc-hero-ww-seg-track",
        "label": "Wortwechsel — Laufleiste — Spur",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 22%, transparent)"
      },
      {
        "id": "nc-hero-ww-seg-done",
        "label": "Wortwechsel — Laufleiste — erledigt",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 50%, transparent)"
      },
      {
        "id": "nc-hero-ww-duration",
        "label": "Wortwechsel — Dauer je Claim",
        "type": "duration",
        "default": "5s"
      },
      {
        "id": "nc-hero-ww-ease",
        "label": "Wortwechsel — Bewegungskurve",
        "type": "generic",
        "default": "cubic-bezier(0.2, 0.7, 0.1, 1)"
      },
      {
        "id": "nc-hero-ww-ease-app",
        "label": "Wortwechsel — Bewegungskurve der App",
        "type": "generic",
        "default": "cubic-bezier(0.7, 0, 0.2, 1)"
      },
      {
        "id": "nc-hero-ww-letter-duration",
        "label": "Wortwechsel — Buchstaben — Dauer",
        "type": "duration",
        "default": "0.55s"
      },
      {
        "id": "nc-hero-ww-letter-delay",
        "label": "Wortwechsel — Buchstaben — Verzögerung",
        "type": "duration",
        "default": "0.38s"
      },
      {
        "id": "nc-hero-ww-letter-delay-step",
        "label": "Wortwechsel — Buchstaben — Versatz je Buchstabe",
        "type": "duration",
        "default": "42ms"
      },
      {
        "id": "nc-hero-ww-word-fade-duration",
        "label": "Wortwechsel — Wort — Ausblenden",
        "type": "duration",
        "default": "0.35s"
      },
      {
        "id": "nc-hero-ww-fade-duration",
        "label": "Wortwechsel — Überblenden — Dauer",
        "type": "duration",
        "default": "0.7s"
      },
      {
        "id": "nc-hero-ww-shot-duration",
        "label": "Wortwechsel — Web-Screen — Bewegung",
        "type": "duration",
        "default": "0.9s"
      },
      {
        "id": "nc-hero-ww-shot-delay",
        "label": "Wortwechsel — Web-Screen — Verzögerung",
        "type": "duration",
        "default": "0.18s"
      },
      {
        "id": "nc-hero-ww-app-duration",
        "label": "Wortwechsel — App — Einfahren",
        "type": "duration",
        "default": "0.9s"
      },
      {
        "id": "nc-hero-ww-app-delay",
        "label": "Wortwechsel — App — Verzögerung",
        "type": "duration",
        "default": "0.2s"
      },
      {
        "id": "nc-hero-ww-phone-delay",
        "label": "Wortwechsel — App-Bild — Verzögerung",
        "type": "duration",
        "default": "0.3s"
      },
      {
        "id": "nc-hero-ww-intro-duration",
        "label": "Wortwechsel — Auftakt — Dauer",
        "type": "duration",
        "default": "1.4s"
      },
      {
        "id": "nc-hero-ww-rise-duration",
        "label": "Wortwechsel — Screens — Auftauchen",
        "type": "duration",
        "default": "1.6s"
      },
      {
        "id": "nc-hero-ww-rise-delay",
        "label": "Wortwechsel — Screens — Verzögerung",
        "type": "duration",
        "default": "0.4s"
      },
      {
        "id": "nc-hero-cards-kicker-size",
        "label": "Kennzahlen — Kicker-Größe",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-hero-cards-value-size",
        "label": "Kennzahlen — Wert-Größe",
        "type": "size",
        "default": "var(--fs-2xl)"
      },
      {
        "id": "nc-hero-cards-label-size",
        "label": "Kennzahlen — Beschriftungs-Größe",
        "type": "size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-hero-cards-stack",
        "label": "Kennzahlen — Innenabstand",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-hero-cards-rule-width-sm",
        "label": "Trennlinie fein",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-hero-cards-rule-width-md",
        "label": "Trennlinie mittel",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-hero-cards-rule-width-lg",
        "label": "Trennlinie kräftig",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-hero-cards-rule-inset",
        "label": "Trennlinie — Abstand zum Inhalt",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-hero-cards-rule-color",
        "label": "Trennlinie — Farbe",
        "type": "color",
        "default": "var(--nc-hero-cards-rule-on-dark)"
      },
      {
        "id": "nc-hero-cards-rule-accent",
        "label": "Trennlinie — Lime",
        "type": "color",
        "default": "var(--fnd-accent-500)"
      },
      {
        "id": "nc-hero-cards-kicker-weight",
        "label": "Kennzahlen — Kicker-Gewicht",
        "type": "size",
        "default": "var(--nc-mono-label-weight-strong)"
      },
      {
        "id": "nc-hero-cards-kicker-family",
        "label": "Kennzahlen — Kicker-Schrift",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-hero-cards-kicker-tracking",
        "label": "Kennzahlen — Kicker-Laufweite",
        "type": "size",
        "default": "var(--nc-mono-tracking-caps)"
      },
      {
        "id": "nc-hero-cards-value-family",
        "label": "Kennzahlen — Wert-Schrift",
        "type": "fontFamily",
        "default": "var(--font-heading)"
      },
      {
        "id": "nc-hero-cards-value-weight",
        "label": "Kennzahlen — Wert-Gewicht",
        "type": "size",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-hero-cards-value-lh",
        "label": "Kennzahlen — Wert-Zeilenhöhe",
        "type": "size",
        "default": "var(--lh-heading)"
      },
      {
        "id": "nc-hero-cards-label-lh",
        "label": "Kennzahlen — Beschriftungs-Zeilenhöhe",
        "type": "size",
        "default": "var(--lh-snug)"
      },
      {
        "id": "nc-hero-cards-rule-on-dark",
        "label": "Trennlinie auf dunkler Fläche",
        "type": "color",
        "default": "var(--fnd-neutral-100)"
      },
      {
        "id": "nc-hero-cards-rule-on-light",
        "label": "Trennlinie auf heller Fläche",
        "type": "color",
        "default": "var(--fnd-neutral-900)"
      },
      {
        "id": "nc-hero-cards-bg",
        "label": "Kartenfläche",
        "type": "color",
        "default": "inherit"
      },
      {
        "id": "nc-hero-cards-fg",
        "label": "Kartenschrift",
        "type": "color",
        "default": "inherit"
      },
      {
        "id": "nc-hero-cards-fg-muted",
        "label": "Kartenschrift gedämpft",
        "type": "color",
        "default": "inherit"
      },
      {
        "id": "nc-hero-cards-radius",
        "label": "Karten — Radius",
        "type": "size",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-hero-cards-pad",
        "label": "Karten — Polsterung",
        "type": "size",
        "default": "clamp(16px, calc(16px + (28px - 16px) * var(--fluid-bp)), 28px)"
      },
      {
        "id": "nc-hero-cards-rule-width",
        "label": "Cards Rule Width",
        "type": "size",
        "default": "var(--nc-hero-cards-rule-width-sm)"
      }
    ]
  },
  {
    "id": "hero-tmob",
    "label": "Hero Tmob",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-hero-tmob-headline-size",
          "nc-hero-tmob-subtext-size",
          "nc-hero-tmob-subtext-max-width",
          "nc-hero-tmob-content-max-width",
          "nc-hero-tmob-media-max-width",
          "nc-hero-tmob-media-radius",
          "nc-hero-tmob-content-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-hero-tmob-headline-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-hero-tmob-media-shadow"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-hero-tmob-subtext-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-hero-tmob-headline-size",
        "label": "Headline Size",
        "type": "size",
        "default": "var(--nc-type-display-m-size)"
      },
      {
        "id": "nc-hero-tmob-headline-weight",
        "label": "Headline Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-hero-tmob-subtext-size",
        "label": "Subtext Size",
        "type": "size",
        "default": "var(--fs-xl)"
      },
      {
        "id": "nc-hero-tmob-subtext-opacity",
        "label": "Subtext Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-prominent)"
      },
      {
        "id": "nc-hero-tmob-subtext-max-width",
        "label": "Subtext Max Width",
        "type": "size",
        "default": "600px"
      },
      {
        "id": "nc-hero-tmob-content-max-width",
        "label": "Content Max Width",
        "type": "size",
        "default": "var(--nc-container-max-width, 1440px)"
      },
      {
        "id": "nc-hero-tmob-media-max-width",
        "label": "Media Max Width",
        "type": "size",
        "default": "960px"
      },
      {
        "id": "nc-hero-tmob-media-radius",
        "label": "Media Radius",
        "type": "radius",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-hero-tmob-media-shadow",
        "label": "Media Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-lg)"
      },
      {
        "id": "nc-hero-tmob-content-gap",
        "label": "Content Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      }
    ]
  },
  {
    "id": "hero-tom",
    "label": "Hero Tom",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-hero-tom-kicker-size",
          "nc-hero-tom-headline-size",
          "nc-hero-tom-subtext-size",
          "nc-hero-tom-expand-radius",
          "nc-hero-tom-content-max-width"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-hero-tom-kicker-weight",
          "nc-hero-tom-headline-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-hero-tom-scrim-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-hero-tom-subtext-opacity"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-hero-tom-kicker-family"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-hero-tom-kicker-family",
        "label": "Kicker Family",
        "type": "fontFamily",
        "default": "var(--font-body)"
      },
      {
        "id": "nc-hero-tom-kicker-size",
        "label": "Kicker Size",
        "type": "size",
        "default": "var(--nc-type-caption-size)"
      },
      {
        "id": "nc-hero-tom-kicker-weight",
        "label": "Kicker Weight",
        "type": "fontWeight",
        "default": "var(--nc-mono-label-weight-strong)"
      },
      {
        "id": "nc-hero-tom-headline-size",
        "label": "Headline Size",
        "type": "size",
        "default": "var(--nc-type-display-m-size)"
      },
      {
        "id": "nc-hero-tom-headline-weight",
        "label": "Headline Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-hero-tom-subtext-size",
        "label": "Subtext Size",
        "type": "size",
        "default": "var(--fs-xl)"
      },
      {
        "id": "nc-hero-tom-subtext-opacity",
        "label": "Subtext Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-prominent)"
      },
      {
        "id": "nc-hero-tom-scrim-color",
        "label": "Scrim Color",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 40%, transparent)"
      },
      {
        "id": "nc-hero-tom-expand-radius",
        "label": "Expand Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl)"
      },
      {
        "id": "nc-hero-tom-content-max-width",
        "label": "Content Max Width",
        "type": "size",
        "default": "800px"
      }
    ]
  },
  {
    "id": "icon",
    "label": "Icon",
    "icon": "icons",
    "tokens": [
      {
        "id": "nc-icon-size-xs",
        "label": "Size XS",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-icon-size-sm",
        "label": "Size SM",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-icon-size-md",
        "label": "Size MD",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-icon-size-lg",
        "label": "Size LG",
        "type": "size",
        "default": "28px"
      },
      {
        "id": "nc-icon-size-xl",
        "label": "Size XL",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-icon-size-2xl",
        "label": "Size 2XL",
        "type": "size",
        "default": "36px"
      },
      {
        "id": "nc-icon-size-2xs",
        "label": "Size 2XS (deprecated)",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-icon-color-default",
        "label": "Color Default",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-icon-color-secondary",
        "label": "Color Secondary",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-icon-color-tertiary",
        "label": "Color Tertiary",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-icon-color-inverse",
        "label": "Color Inverse",
        "type": "color",
        "default": "var(--fnd-color-text-inverse)"
      },
      {
        "id": "nc-icon-color-disabled",
        "label": "Color Disabled",
        "type": "color",
        "default": "var(--fnd-color-text-disabled)"
      },
      {
        "id": "nc-icon-touch-target",
        "label": "Touch Target",
        "type": "size",
        "default": "var(--fnd-size-touch-target)"
      },
      {
        "id": "nc-icon-button-size",
        "label": "Icon Button Size",
        "type": "size",
        "default": "var(--nc-button-height-lg)"
      },
      {
        "id": "nc-icon-button-padding",
        "label": "Icon Button Padding",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-icon-button-radius",
        "label": "Icon Button Radius",
        "type": "size",
        "default": "var(--nc-button-radius-md)"
      },
      {
        "id": "nc-icon-button-bg",
        "label": "Icon Button BG",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-icon-button-bg-hover",
        "label": "Icon Button BG Hover",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-icon-button-color",
        "label": "Icon Button Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      }
    ],
    "subGroups": [
      {
        "id": "sizing",
        "label": "Sizing",
        "tokenIds": [
          "nc-icon-size-xs",
          "nc-icon-size-sm",
          "nc-icon-size-md",
          "nc-icon-size-lg",
          "nc-icon-size-xl",
          "nc-icon-size-2xl",
          "nc-icon-size-2xs"
        ]
      },
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-icon-color-default",
          "nc-icon-color-secondary",
          "nc-icon-color-tertiary",
          "nc-icon-color-inverse",
          "nc-icon-color-disabled"
        ]
      },
      {
        "id": "interaction",
        "label": "Interaction",
        "tokenIds": [
          "nc-icon-touch-target"
        ]
      },
      {
        "id": "icon-button",
        "label": "Icon Button",
        "tokenIds": [
          "nc-icon-button-size",
          "nc-icon-button-padding",
          "nc-icon-button-radius",
          "nc-icon-button-bg",
          "nc-icon-button-bg-hover",
          "nc-icon-button-color"
        ]
      }
    ],
    "subgroups": []
  },
  {
    "id": "input",
    "label": "Input",
    "icon": "forms",
    "tokens": [
      {
        "id": "nc-input-height-sm",
        "label": "Height SM",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-input-height-md",
        "label": "Height MD",
        "type": "size",
        "default": "40px"
      },
      {
        "id": "nc-input-height-lg",
        "label": "Height LG",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-input-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--nc-form-control-radius)"
      },
      {
        "id": "nc-input-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-input-color",
        "label": "Text Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-input-border",
        "label": "Border Color",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-input-placeholder",
        "label": "Placeholder",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-input-border-hover",
        "label": "Border Hover",
        "type": "color",
        "ref": "border-strong"
      },
      {
        "id": "nc-input-border-focus",
        "label": "Border Focus",
        "type": "color",
        "ref": "interactive-focus"
      },
      {
        "id": "nc-input-border-error",
        "label": "Border Error",
        "type": "color",
        "ref": "border-danger"
      },
      {
        "id": "nc-input-border-success",
        "label": "Border Success",
        "type": "color",
        "ref": "border-success"
      },
      {
        "id": "nc-input-border-width",
        "label": "Border Width",
        "type": "size",
        "ref": "border-width-xs"
      },
      {
        "id": "nc-input-padding-x-sm",
        "label": "Padding X SM",
        "type": "spacing",
        "ref": "spacing-03"
      },
      {
        "id": "nc-input-padding-x-md",
        "label": "Padding X MD",
        "type": "spacing",
        "ref": "spacing-03"
      },
      {
        "id": "nc-input-padding-x-lg",
        "label": "Padding X LG",
        "type": "spacing",
        "ref": "spacing-05"
      },
      {
        "id": "nc-input-padding-y-sm",
        "label": "Padding Y SM",
        "type": "spacing",
        "ref": "spacing-01"
      },
      {
        "id": "nc-input-padding-y-md",
        "label": "Padding Y MD",
        "type": "spacing",
        "default": "calc(var(--fnd-spacing-02) - var(--nc-form-control-border-width))"
      },
      {
        "id": "nc-input-padding-y-lg",
        "label": "Padding Y LG",
        "type": "spacing",
        "ref": "spacing-03"
      },
      {
        "id": "nc-input-font-size-sm",
        "label": "Font Size SM",
        "type": "font-size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-input-font-size-md",
        "label": "Font Size MD",
        "type": "font-size",
        "default": "var(--nc-form-control-font-size)"
      },
      {
        "id": "nc-input-font-size-lg",
        "label": "Font Size LG",
        "type": "font-size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-input-disabled-bg",
        "label": "Disabled BG",
        "type": "color",
        "ref": "background-disabled"
      },
      {
        "id": "nc-input-disabled-color",
        "label": "Disabled Text",
        "type": "color",
        "ref": "text-disabled"
      },
      {
        "id": "nc-input-disabled-border",
        "label": "Disabled Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-input-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "ref": "opacity-disabled"
      },
      {
        "id": "nc-input-bg-readonly",
        "label": "Readonly BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-input-border-readonly",
        "label": "Readonly Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-input-transition-duration",
        "label": "Transition",
        "type": "duration",
        "ref": "motion-duration-200"
      },
      {
        "id": "nc-input-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-input-icon-color",
        "label": "Icon Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-input-filled-bg",
        "label": "Filled BG",
        "type": "color",
        "default": "var(--nc-form-control-filled-bg)"
      },
      {
        "id": "nc-input-filled-bg-hover",
        "label": "Filled BG Hover",
        "type": "color",
        "default": "var(--nc-form-control-filled-bg-hover)"
      },
      {
        "id": "nc-input-filled-bg-focus",
        "label": "Filled BG Focus",
        "type": "color",
        "default": "var(--nc-form-control-filled-bg-focus)"
      },
      {
        "id": "nc-input-filled-underline-width",
        "label": "Filled Underline Width",
        "type": "size",
        "default": "var(--nc-form-control-filled-border-bottom)"
      },
      {
        "id": "nc-input-filled-underline-color",
        "label": "Filled Underline Color",
        "type": "color",
        "default": "var(--nc-form-control-filled-underline-color)"
      },
      {
        "id": "nc-input-borderless-bg-hover",
        "label": "Borderless BG Hover",
        "type": "color",
        "default": "var(--nc-form-control-minimal-bg-hover)"
      },
      {
        "id": "nc-input-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-input-label-color-focus",
        "label": "Label Color Focus",
        "type": "color",
        "ref": "interactive-focus"
      },
      {
        "id": "nc-input-label-font-size",
        "label": "Label Font Size",
        "type": "size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-input-label-font-size-float",
        "label": "Label Font Size Float",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-input-label-offset-y",
        "label": "Label Offset Y",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-input-label-scale",
        "label": "Label Scale",
        "type": "generic",
        "default": "0.75"
      },
      {
        "id": "nc-input-label-padding-top",
        "label": "Label Padding Top",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-input-affix-color",
        "label": "Affix Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-input-affix-font-size",
        "label": "Affix Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-input-affix-padding-x",
        "label": "Affix Padding X",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-input-affix-bg",
        "label": "Affix BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-input-affix-border",
        "label": "Affix Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-input-clear-size",
        "label": "Clear Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-input-clear-color",
        "label": "Clear Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-input-clear-color-hover",
        "label": "Clear Color Hover",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-input-touch-area-min",
        "label": "Touch Area Min",
        "type": "size",
        "default": "44px"
      },
      {
        "id": "nc-form-control-font-family",
        "label": "Control Font Family",
        "type": "fontFamily",
        "default": "var(--font-ui)"
      },
      {
        "id": "nc-input-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--nc-form-control-font-family)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-input-height-sm",
          "nc-input-height-md",
          "nc-input-height-lg",
          "nc-input-radius",
          "nc-input-border-width",
          "nc-input-padding-x-sm",
          "nc-input-padding-x-md",
          "nc-input-padding-x-lg",
          "nc-input-padding-y-sm",
          "nc-input-padding-y-md",
          "nc-input-padding-y-lg",
          "nc-input-filled-underline-width",
          "nc-input-label-offset-y",
          "nc-input-label-padding-top",
          "nc-input-affix-padding-x",
          "nc-input-clear-size",
          "nc-input-touch-area-min"
        ]
      },
      {
        "id": "typography",
        "label": "Typography",
        "tokenIds": [
          "nc-input-font-size-sm",
          "nc-input-font-size-md",
          "nc-input-font-size-lg",
          "nc-input-label-font-size",
          "nc-input-label-font-size-float",
          "nc-input-affix-font-size",
          "nc-form-control-font-family",
          "nc-input-font-family"
        ]
      },
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-input-bg",
          "nc-input-color",
          "nc-input-border",
          "nc-input-placeholder",
          "nc-input-filled-bg",
          "nc-input-filled-bg-hover",
          "nc-input-filled-bg-focus",
          "nc-input-filled-underline-color",
          "nc-input-borderless-bg-hover",
          "nc-input-label-color",
          "nc-input-label-color-focus",
          "nc-input-affix-color",
          "nc-input-affix-bg",
          "nc-input-affix-border",
          "nc-input-clear-color",
          "nc-input-clear-color-hover"
        ]
      },
      {
        "id": "interactive",
        "label": "Interactive",
        "tokenIds": [
          "nc-input-border-hover",
          "nc-input-border-focus",
          "nc-input-border-error",
          "nc-input-border-success"
        ]
      },
      {
        "id": "disabled",
        "label": "Disabled",
        "tokenIds": [
          "nc-input-disabled-bg",
          "nc-input-disabled-color",
          "nc-input-disabled-border",
          "nc-input-disabled-opacity"
        ]
      },
      {
        "id": "readonly",
        "label": "Readonly",
        "tokenIds": [
          "nc-input-bg-readonly",
          "nc-input-border-readonly"
        ]
      },
      {
        "id": "icon",
        "label": "Icon",
        "tokenIds": [
          "nc-input-icon-size",
          "nc-input-icon-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Interaction",
        "tokenIds": [
          "nc-input-transition-duration",
          "nc-input-label-scale"
        ]
      }
    ]
  },
  {
    "id": "input-group",
    "label": "Input Group",
    "icon": "layout-columns",
    "tokens": [
      {
        "id": "nc-input-group-addon-bg",
        "label": "Addon Background",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-input-group-addon-color",
        "label": "Addon Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-input-group-addon-border",
        "label": "Addon Border",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-input-group-addon-padding-x",
        "label": "Addon Padding X",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-input-group-addon-font-size",
        "label": "Addon Font Size",
        "type": "size",
        "default": "var(--nc-input-font-size-md)"
      },
      {
        "id": "nc-input-group-height-sm",
        "label": "Height SM",
        "type": "size",
        "default": "var(--nc-input-height-sm)"
      },
      {
        "id": "nc-input-group-height-md",
        "label": "Height MD",
        "type": "size",
        "default": "var(--nc-input-height-md)"
      },
      {
        "id": "nc-input-group-height-lg",
        "label": "Height LG",
        "type": "size",
        "default": "var(--nc-input-height-lg)"
      },
      {
        "id": "nc-input-group-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--nc-input-radius)"
      },
      {
        "id": "nc-input-group-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--nc-input-border-width)"
      },
      {
        "id": "nc-input-group-addon-hover-bg",
        "label": "Addon Hover BG",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-input-group-addon-active-bg",
        "label": "Addon Active BG",
        "type": "color",
        "ref": "background-quaternary"
      },
      {
        "id": "nc-input-group-addon-border-error",
        "label": "Addon Border Error",
        "type": "color",
        "default": "var(--nc-input-border-error)"
      },
      {
        "id": "nc-input-group-addon-border-success",
        "label": "Addon Border Success",
        "type": "color",
        "default": "var(--nc-input-border-success)"
      },
      {
        "id": "nc-input-group-inner-radius",
        "label": "Inner Radius",
        "type": "radius",
        "default": "var(--fnd-radius-null)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-input-group-height-sm",
          "nc-input-group-height-md",
          "nc-input-group-height-lg",
          "nc-input-group-radius",
          "nc-input-group-border-width",
          "nc-input-group-inner-radius"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-input-group-addon-hover-bg",
          "nc-input-group-addon-active-bg",
          "nc-input-group-addon-border-error",
          "nc-input-group-addon-border-success"
        ]
      }
    ]
  },
  {
    "id": "item",
    "label": "Item",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-item-gap",
          "nc-item-padding-x",
          "nc-item-padding-y",
          "nc-item-radius",
          "nc-item-border-width",
          "nc-item-selected-accent-width",
          "nc-item-accent-width",
          "nc-item-media-size",
          "nc-item-media-radius",
          "nc-item-thumbnail-width",
          "nc-item-thumbnail-radius",
          "nc-item-compact-padding-x",
          "nc-item-compact-padding-y",
          "nc-item-compact-gap",
          "nc-item-compact-media-size",
          "nc-item-loose-padding-x",
          "nc-item-loose-padding-y",
          "nc-item-loose-gap",
          "nc-item-loose-media-size"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-item-align",
          "nc-item-title-font-size",
          "nc-item-title-font-weight",
          "nc-item-title-line-height",
          "nc-item-desc-font-size",
          "nc-item-desc-line-height"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-item-title-color",
          "nc-item-desc-color",
          "nc-item-bg",
          "nc-item-border",
          "nc-item-hover-bg",
          "nc-item-active-bg",
          "nc-item-selected-bg",
          "nc-item-selected-border",
          "nc-item-accent-color",
          "nc-item-media-bg",
          "nc-item-media-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-item-disabled-opacity"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-item-thumbnail-ratio"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-item-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-item-padding-x",
        "label": "Padding X",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-item-padding-y",
        "label": "Padding Y",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-item-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--nc-input-radius)"
      },
      {
        "id": "nc-item-align",
        "label": "Align",
        "type": "size",
        "default": "center"
      },
      {
        "id": "nc-item-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-item-title-font-size",
        "label": "Title Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-item-title-font-weight",
        "label": "Title Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-item-title-line-height",
        "label": "Title Line Height",
        "type": "size",
        "default": "1.4"
      },
      {
        "id": "nc-item-title-color",
        "label": "Title Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-item-desc-font-size",
        "label": "Desc Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-item-desc-line-height",
        "label": "Desc Line Height",
        "type": "size",
        "default": "1.5"
      },
      {
        "id": "nc-item-desc-color",
        "label": "Desc Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-item-bg",
        "label": "BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-item-border",
        "label": "Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-item-hover-bg",
        "label": "Hover BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-item-active-bg",
        "label": "Active BG",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-item-selected-bg",
        "label": "Selected BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-interactive-default) 10%, transparent)"
      },
      {
        "id": "nc-item-selected-border",
        "label": "Selected Border",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-item-selected-accent-width",
        "label": "Selected Accent Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-item-accent-width",
        "label": "Accent Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-item-accent-color",
        "label": "Accent Color",
        "type": "color",
        "ref": "interactive-default",
        "default": "var(--nc-item-selected-border)"
      },
      {
        "id": "nc-item-media-size",
        "label": "Media Size",
        "type": "size",
        "default": "40px"
      },
      {
        "id": "nc-item-media-radius",
        "label": "Media Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-item-media-bg",
        "label": "Media BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-item-media-color",
        "label": "Media Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-item-thumbnail-ratio",
        "label": "Thumbnail Ratio",
        "type": "generic",
        "default": "16 / 9"
      },
      {
        "id": "nc-item-thumbnail-width",
        "label": "Thumbnail Width",
        "type": "size",
        "default": "120px"
      },
      {
        "id": "nc-item-thumbnail-radius",
        "label": "Thumbnail Radius",
        "type": "radius",
        "default": "var(--nc-item-media-radius)"
      },
      {
        "id": "nc-item-compact-padding-x",
        "label": "Compact Padding X",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-item-compact-padding-y",
        "label": "Compact Padding Y",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-item-compact-gap",
        "label": "Compact Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-item-compact-media-size",
        "label": "Compact Media Size",
        "type": "size",
        "default": "28px"
      },
      {
        "id": "nc-item-loose-padding-x",
        "label": "Loose Padding X",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-item-loose-padding-y",
        "label": "Loose Padding Y",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-item-loose-gap",
        "label": "Loose Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-item-loose-media-size",
        "label": "Loose Media Size",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-item-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-disabled)"
      }
    ]
  },
  {
    "id": "kbd",
    "label": "Kbd",
    "icon": "keyboard",
    "tokens": [
      {
        "id": "nc-kbd-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-kbd-color",
        "label": "Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-kbd-border",
        "label": "Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-kbd-border-width",
        "label": "Border Width",
        "type": "size",
        "ref": "border-width-xs"
      },
      {
        "id": "nc-kbd-radius",
        "label": "Radius",
        "type": "border-radius",
        "ref": "radius-xs"
      },
      {
        "id": "nc-kbd-padding-x",
        "label": "Padding X",
        "type": "spacing",
        "ref": "spacing-02"
      },
      {
        "id": "nc-kbd-padding-y",
        "label": "Padding Y",
        "type": "spacing",
        "ref": "spacing-01"
      },
      {
        "id": "nc-kbd-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-kbd-font-size",
        "label": "Font Size",
        "type": "font-size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-kbd-font-weight",
        "label": "Font Weight",
        "type": "font-weight",
        "ref": "font-weight-medium"
      },
      {
        "id": "nc-kbd-line-height",
        "label": "Line Height",
        "type": "number",
        "default": "1"
      },
      {
        "id": "nc-kbd-shadow",
        "label": "Shadow",
        "type": "shadow",
        "default": "var(--fnd-elevation-base)"
      }
    ],
    "subgroups": [
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-kbd-bg",
          "nc-kbd-color",
          "nc-kbd-border"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-kbd-border-width",
          "nc-kbd-radius",
          "nc-kbd-padding-x",
          "nc-kbd-padding-y",
          "nc-kbd-shadow"
        ]
      },
      {
        "id": "typography",
        "label": "Typography",
        "tokenIds": [
          "nc-kbd-font-family",
          "nc-kbd-font-size",
          "nc-kbd-font-weight",
          "nc-kbd-line-height"
        ]
      }
    ]
  },
  {
    "id": "label",
    "label": "Label",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-label-height-xs",
          "nc-label-height-sm",
          "nc-label-height-md",
          "nc-label-padding-x",
          "nc-label-padding-x-xs",
          "nc-label-padding-x-md",
          "nc-label-radius",
          "nc-label-radius-pill",
          "nc-label-gap",
          "nc-label-container-gap",
          "nc-label-icon-size",
          "nc-label-outline-border-width",
          "nc-label-remove-size"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-label-font-size",
          "nc-label-font-size-xs",
          "nc-label-font-size-md",
          "nc-label-font-weight",
          "nc-label-letter-spacing"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-label-default-bg",
          "nc-label-default-color",
          "nc-label-default-border",
          "nc-label-default-bg-hover",
          "nc-label-accent-color",
          "nc-label-accent-border",
          "nc-label-accent-bg-hover",
          "nc-label-success-bg",
          "nc-label-success-color",
          "nc-label-success-border",
          "nc-label-warning-bg",
          "nc-label-warning-color",
          "nc-label-warning-border",
          "nc-label-danger-bg",
          "nc-label-danger-color",
          "nc-label-danger-border",
          "nc-label-info-bg",
          "nc-label-info-color",
          "nc-label-info-border",
          "nc-label-solid-default-bg",
          "nc-label-solid-default-color",
          "nc-label-remove-hover-bg"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-label-disabled-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-label-height-xs",
        "label": "Height XS",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-label-height-sm",
        "label": "Height SM",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-label-height-md",
        "label": "Height MD",
        "type": "size",
        "default": "28px"
      },
      {
        "id": "nc-label-padding-x",
        "label": "Padding X",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-label-padding-x-xs",
        "label": "Padding X XS",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-label-padding-x-md",
        "label": "Padding X MD",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-label-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xs)"
      },
      {
        "id": "nc-label-radius-pill",
        "label": "Radius Pill",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-label-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--fs-2xs)"
      },
      {
        "id": "nc-label-font-size-xs",
        "label": "Font Size XS",
        "type": "size",
        "default": "10px"
      },
      {
        "id": "nc-label-font-size-md",
        "label": "Font Size MD",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-label-font-weight",
        "label": "Font Weight",
        "type": "fontWeight",
        "default": "var(--nc-badge-font-weight)"
      },
      {
        "id": "nc-label-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-label-container-gap",
        "label": "Container Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-label-letter-spacing",
        "label": "Letter Spacing",
        "type": "size",
        "default": "0.01em"
      },
      {
        "id": "nc-label-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-label-default-bg",
        "label": "Default BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-label-default-color",
        "label": "Default Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-label-default-border",
        "label": "Default Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-label-default-bg-hover",
        "label": "Default BG Hover",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-label-accent-color",
        "label": "Accent Color",
        "type": "color",
        "ref": "text-accent"
      },
      {
        "id": "nc-label-accent-border",
        "label": "Accent Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-label-accent-bg-hover",
        "label": "Accent BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-interactive-default) 18%, transparent)"
      },
      {
        "id": "nc-label-success-bg",
        "label": "Success BG",
        "type": "color",
        "ref": "background-success",
        "default": "var(--nc-tag-success-bg)"
      },
      {
        "id": "nc-label-success-color",
        "label": "Success Color",
        "type": "color",
        "ref": "text-success"
      },
      {
        "id": "nc-label-success-border",
        "label": "Success Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-label-warning-bg",
        "label": "Warning BG",
        "type": "color",
        "ref": "background-warning",
        "default": "var(--nc-tag-warning-bg)"
      },
      {
        "id": "nc-label-warning-color",
        "label": "Warning Color",
        "type": "color",
        "ref": "text-warning"
      },
      {
        "id": "nc-label-warning-border",
        "label": "Warning Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-label-danger-bg",
        "label": "Danger BG",
        "type": "color",
        "ref": "background-danger",
        "default": "var(--nc-tag-error-bg)"
      },
      {
        "id": "nc-label-danger-color",
        "label": "Danger Color",
        "type": "color",
        "ref": "text-danger"
      },
      {
        "id": "nc-label-danger-border",
        "label": "Danger Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-label-info-bg",
        "label": "Info BG",
        "type": "color",
        "ref": "background-info",
        "default": "var(--nc-tag-info-bg)"
      },
      {
        "id": "nc-label-info-color",
        "label": "Info Color",
        "type": "color",
        "ref": "text-info"
      },
      {
        "id": "nc-label-info-border",
        "label": "Info Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-label-solid-default-bg",
        "label": "Solid Default BG",
        "type": "color",
        "ref": "background-inverse"
      },
      {
        "id": "nc-label-solid-default-color",
        "label": "Solid Default Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-label-outline-border-width",
        "label": "Outline Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-label-remove-size",
        "label": "Remove Size",
        "type": "size",
        "default": "14px"
      },
      {
        "id": "nc-label-remove-hover-bg",
        "label": "Remove Hover BG",
        "type": "color",
        "default": "color-mix(in srgb, currentColor 15%, transparent)"
      },
      {
        "id": "nc-label-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-disabled)"
      }
    ]
  },
  {
    "id": "logo-wall",
    "label": "Logo Wall",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-logo-wall-gap",
          "nc-logo-wall-padding-block",
          "nc-logo-wall-padding-inline",
          "nc-logo-wall-grid-min",
          "nc-logo-wall-item-border-width",
          "nc-logo-wall-item-radius",
          "nc-logo-wall-item-padding",
          "nc-logo-wall-item-width-sm",
          "nc-logo-wall-item-width-md",
          "nc-logo-wall-item-width-lg",
          "nc-logo-wall-logo-max-height",
          "nc-logo-wall-logo-base",
          "nc-logo-wall-marquee-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-logo-wall-align",
          "nc-logo-wall-font-size",
          "nc-logo-wall-font-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-logo-wall-item-bg",
          "nc-logo-wall-item-border",
          "nc-logo-wall-item-shadow",
          "nc-logo-wall-color",
          "nc-logo-wall-item-hover-shadow",
          "nc-logo-wall-item-hover-border"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-logo-wall-logo-opacity",
          "nc-logo-wall-logo-opacity-hover",
          "nc-logo-wall-fadein-duration",
          "nc-logo-wall-fadein-delay-step",
          "nc-logo-wall-fadein-easing",
          "nc-logo-wall-item-transition"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-logo-wall-item-aspect-ratio",
          "nc-logo-wall-logo-filter",
          "nc-logo-wall-logo-filter-hover",
          "nc-logo-wall-marquee-speed"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-logo-wall-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-logo-wall-padding-block",
        "label": "Padding Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-logo-wall-padding-inline",
        "label": "Padding Inline",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-logo-wall-grid-min",
        "label": "Grid Min",
        "type": "size",
        "default": "var(--nc-logo-wall-item-width-md)"
      },
      {
        "id": "nc-logo-wall-align",
        "label": "Align",
        "type": "size",
        "default": "stretch"
      },
      {
        "id": "nc-logo-wall-item-bg",
        "label": "Item BG",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-logo-wall-item-border",
        "label": "Item Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-logo-wall-item-border-width",
        "label": "Item Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-logo-wall-item-radius",
        "label": "Item Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-logo-wall-item-padding",
        "label": "Item Padding",
        "type": "size",
        "default": "0.75rem 1.25rem"
      },
      {
        "id": "nc-logo-wall-item-aspect-ratio",
        "label": "Item Aspect Ratio",
        "type": "generic",
        "default": "auto"
      },
      {
        "id": "nc-logo-wall-item-shadow",
        "label": "Item Shadow",
        "type": "color",
        "default": "none"
      },
      {
        "id": "nc-logo-wall-item-width-sm",
        "label": "Item Width SM",
        "type": "size",
        "default": "200px"
      },
      {
        "id": "nc-logo-wall-item-width-md",
        "label": "Item Width MD",
        "type": "size",
        "default": "260px"
      },
      {
        "id": "nc-logo-wall-item-width-lg",
        "label": "Item Width LG",
        "type": "size",
        "default": "380px"
      },
      {
        "id": "nc-logo-wall-logo-max-height",
        "label": "Logo Max Height",
        "type": "size",
        "default": "88px"
      },
      {
        "id": "nc-logo-wall-logo-base",
        "label": "Logo Base Size (optical sizing)",
        "type": "size",
        "default": "3.5rem"
      },
      {
        "id": "nc-logo-wall-logo-opacity",
        "label": "Logo Opacity",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-logo-wall-logo-filter",
        "label": "Logo Filter",
        "type": "generic",
        "default": "none"
      },
      {
        "id": "nc-logo-wall-logo-filter-hover",
        "label": "Logo Filter Hover",
        "type": "generic",
        "default": "none"
      },
      {
        "id": "nc-logo-wall-logo-opacity-hover",
        "label": "Logo Opacity Hover",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-logo-wall-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-logo-wall-font-weight",
        "label": "Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-logo-wall-color",
        "label": "Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-logo-wall-marquee-speed",
        "label": "Marquee Speed",
        "type": "generic",
        "default": "30s"
      },
      {
        "id": "nc-logo-wall-marquee-gap",
        "label": "Marquee Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-logo-wall-fadein-duration",
        "label": "Fadein Duration",
        "type": "duration",
        "default": "0.4s"
      },
      {
        "id": "nc-logo-wall-fadein-delay-step",
        "label": "Fadein Delay Step",
        "type": "duration",
        "default": "0.08s"
      },
      {
        "id": "nc-logo-wall-fadein-easing",
        "label": "Fadein Easing",
        "type": "generic",
        "default": "ease-out"
      },
      {
        "id": "nc-logo-wall-item-hover-shadow",
        "label": "Item Hover Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-xs)"
      },
      {
        "id": "nc-logo-wall-item-hover-border",
        "label": "Item Hover Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-logo-wall-item-transition",
        "label": "Item Transition",
        "type": "generic",
        "default": "var(--fnd-motion-duration-200)"
      }
    ]
  },
  {
    "id": "marquee",
    "label": "Marquee",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-marquee-duration"
        ]
      },
      {
        "id": "pause-knopf",
        "label": "Pause-Knopf",
        "tokenIds": [
          "nc-marquee-pause-min-size",
          "nc-marquee-pause-radius",
          "nc-marquee-pause-icon-size",
          "nc-marquee-pause-margin-block",
          "nc-marquee-pause-color",
          "nc-marquee-pause-color-hover",
          "nc-marquee-pause-bg",
          "nc-marquee-pause-bg-hover",
          "nc-marquee-pause-shadow",
          "nc-marquee-pause-shadow-hover"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-marquee-duration",
        "label": "Duration",
        "type": "generic",
        "default": "20s"
      },
      {
        "id": "nc-marquee-pause-min-size",
        "label": "Pause Min Size",
        "type": "size",
        "default": "var(--nc-story-gallery-paddle-size)"
      },
      {
        "id": "nc-marquee-pause-radius",
        "label": "Pause Radius",
        "type": "border-radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-marquee-pause-icon-size",
        "label": "Pause Icon Size",
        "type": "size",
        "default": "1.25rem"
      },
      {
        "id": "nc-marquee-pause-margin-block",
        "label": "Pause Margin Block",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-marquee-pause-color",
        "label": "Pause Color",
        "type": "color",
        "default": "var(--nc-story-gallery-paddle-color)"
      },
      {
        "id": "nc-marquee-pause-color-hover",
        "label": "Pause Color Hover",
        "type": "color",
        "default": "var(--nc-story-gallery-paddle-color)"
      },
      {
        "id": "nc-marquee-pause-bg",
        "label": "Pause-Knopf — Fläche",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-marquee-pause-bg-hover",
        "label": "Pause Bg Hover",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-marquee-pause-shadow",
        "label": "Pause-Knopf — Schatten",
        "type": "shadow",
        "default": "var(--nc-story-gallery-paddle-shadow)"
      },
      {
        "id": "nc-marquee-pause-shadow-hover",
        "label": "Pause-Knopf — Schatten (Hover)",
        "type": "shadow",
        "default": "var(--fnd-shadow-lg)"
      }
    ]
  },
  {
    "id": "media-frame",
    "label": "Media Frame",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-media-frame-border-width",
          "nc-media-frame-radius",
          "nc-surface-muted-radius",
          "nc-surface-muted-padding"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-media-frame-border-color",
          "nc-media-frame-shadow",
          "nc-surface-muted-bg"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-media-frame-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-hairline)"
      },
      {
        "id": "nc-media-frame-border-color",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-hairline)"
      },
      {
        "id": "nc-media-frame-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-media-frame-shadow",
        "label": "Shadow",
        "type": "color",
        "default": "0 1px 2px rgba(0, 0, 0, 0.50),\n        0 8px 20px -6px rgba(0, 0, 0, 0.60),\n        0 30px 60px -24px rgba(0, 0, 0, 0.80)",
        "darkDefault": "0 1px 2px rgba(0, 0, 0, 0.50),\n      0 8px 20px -6px rgba(0, 0, 0, 0.60),\n      0 30px 60px -24px rgba(0, 0, 0, 0.80)"
      },
      {
        "id": "nc-surface-muted-bg",
        "label": "Nc Surface Muted BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-surface-muted-radius",
        "label": "Nc Surface Muted Radius",
        "type": "radius",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-surface-muted-padding",
        "label": "Nc Surface Muted Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      }
    ]
  },
  {
    "id": "metric",
    "label": "Metric",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-metric-radius",
          "nc-metric-padding",
          "nc-metric-gap",
          "nc-metric-trend-gap",
          "nc-metric-trend-icon-size",
          "nc-metric-md-padding",
          "nc-metric-xl-padding"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-metric-value-font-family",
          "nc-metric-value-font-size",
          "nc-metric-value-font-weight",
          "nc-metric-value-line-height",
          "nc-metric-unit-font-size",
          "nc-metric-unit-font-weight",
          "nc-metric-label-font-size",
          "nc-metric-label-font-weight",
          "nc-metric-trend-font-size",
          "nc-metric-trend-font-weight",
          "nc-metric-footer-font-size",
          "nc-metric-md-value-font-size",
          "nc-metric-md-unit-font-size",
          "nc-metric-md-label-font-size",
          "nc-metric-xl-value-font-size",
          "nc-metric-xl-unit-font-size",
          "nc-metric-xl-label-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-metric-bg",
          "nc-metric-color",
          "nc-metric-value-color",
          "nc-metric-unit-color",
          "nc-metric-label-color",
          "nc-metric-trend-up-color",
          "nc-metric-trend-down-color",
          "nc-metric-trend-neutral-color",
          "nc-metric-footer-color",
          "nc-metric-subtle-bg",
          "nc-metric-subtle-color",
          "nc-metric-subtle-value-color",
          "nc-metric-subtle-label-color",
          "nc-metric-subtle-footer-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-metric-label-opacity",
          "nc-metric-footer-opacity",
          "nc-metric-subtle-label-opacity",
          "nc-metric-subtle-footer-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-metric-bg",
        "label": "BG",
        "type": "color",
        "ref": "background-inverse"
      },
      {
        "id": "nc-metric-color",
        "label": "Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-metric-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--nc-card-radius)"
      },
      {
        "id": "nc-metric-padding",
        "label": "Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-metric-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-metric-value-font-family",
        "label": "Value Font Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-metric-value-font-size",
        "label": "Value Font Size",
        "type": "size",
        "default": "min(var(--fs-6xl), 22cqi)"
      },
      {
        "id": "nc-metric-value-font-weight",
        "label": "Value Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-metric-value-color",
        "label": "Value Color",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-metric-value-line-height",
        "label": "Value Line Height",
        "type": "size",
        "default": "1.1"
      },
      {
        "id": "nc-metric-unit-font-size",
        "label": "Unit Font Size",
        "type": "size",
        "default": "var(--fs-xl)"
      },
      {
        "id": "nc-metric-unit-color",
        "label": "Unit Color",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-metric-unit-font-weight",
        "label": "Unit Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-metric-label-font-size",
        "label": "Label Font Size",
        "type": "size",
        "default": "var(--nc-mono-label-size-sm)"
      },
      {
        "id": "nc-metric-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-metric-label-font-weight",
        "label": "Label Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-metric-label-opacity",
        "label": "Label Opacity",
        "type": "opacity",
        "default": "0.75"
      },
      {
        "id": "nc-metric-trend-font-size",
        "label": "Trend Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-metric-trend-font-weight",
        "label": "Trend Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-metric-trend-gap",
        "label": "Trend Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-metric-trend-icon-size",
        "label": "Trend Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-metric-trend-up-color",
        "label": "Trend Up Color",
        "type": "color",
        "ref": "feedback-success"
      },
      {
        "id": "nc-metric-trend-down-color",
        "label": "Trend Down Color",
        "type": "color",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-metric-trend-neutral-color",
        "label": "Trend Neutral Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-metric-footer-font-size",
        "label": "Footer Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-metric-footer-color",
        "label": "Footer Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-metric-footer-opacity",
        "label": "Footer Opacity",
        "type": "opacity",
        "default": "0.5"
      },
      {
        "id": "nc-metric-subtle-bg",
        "label": "Subtle BG",
        "type": "color",
        "ref": "background-secondary",
        "darkDefault": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-metric-subtle-color",
        "label": "Subtle Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-metric-subtle-value-color",
        "label": "Subtle Value Color",
        "type": "color",
        "ref": "interactive-default",
        "darkDefault": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-metric-subtle-label-color",
        "label": "Subtle Label Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-metric-subtle-label-opacity",
        "label": "Subtle Label Opacity",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-metric-subtle-footer-color",
        "label": "Subtle Footer Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-metric-subtle-footer-opacity",
        "label": "Subtle Footer Opacity",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-metric-md-padding",
        "label": "MD Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-metric-md-value-font-size",
        "label": "MD Value Font Size",
        "type": "size",
        "default": "var(--fs-3xl)"
      },
      {
        "id": "nc-metric-md-unit-font-size",
        "label": "MD Unit Font Size",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-metric-md-label-font-size",
        "label": "MD Label Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-metric-xl-padding",
        "label": "XL Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-metric-xl-value-font-size",
        "label": "XL Value Font Size",
        "type": "size",
        "default": "min(var(--fs-8xl), 22cqi)"
      },
      {
        "id": "nc-metric-xl-unit-font-size",
        "label": "XL Unit Font Size",
        "type": "size",
        "default": "var(--fs-3xl)"
      },
      {
        "id": "nc-metric-xl-label-font-size",
        "label": "XL Label Font Size",
        "type": "size",
        "default": "var(--fs-base)"
      }
    ]
  },
  {
    "id": "metric-row",
    "label": "Kennzahl-Leiste",
    "icon": "components",
    "tokens": [
      {
        "id": "nc-metric-row-item-min",
        "label": "Item Min",
        "type": "size",
        "default": "12rem"
      },
      {
        "id": "nc-metric-row-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-metric-row-padding-block",
        "label": "Padding Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-metric-row-padding-inline",
        "label": "Padding Inline",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-metric-row-rule-width",
        "label": "Rule Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-metric-row-rule-color",
        "label": "Rule Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-metric-row-divider-width",
        "label": "Divider Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-metric-row-divider-color",
        "label": "Divider Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-metric-row-label-family",
        "label": "Label Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-metric-row-label-size",
        "label": "Label Size",
        "type": "size",
        "default": "var(--nc-mono-label-size-sm)"
      },
      {
        "id": "nc-metric-row-label-tracking",
        "label": "Label Tracking",
        "type": "size",
        "default": "var(--fnd-tracking-wide)"
      },
      {
        "id": "nc-metric-row-label-transform",
        "label": "Label Transform",
        "type": "keyword",
        "default": "uppercase"
      },
      {
        "id": "nc-metric-row-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-metric-row-value-family",
        "label": "Value Family",
        "type": "fontFamily",
        "default": "var(--font-heading)"
      },
      {
        "id": "nc-metric-row-value-size",
        "label": "Value Size",
        "type": "size",
        "default": "var(--fs-6xl)"
      },
      {
        "id": "nc-metric-row-value-weight",
        "label": "Value Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-metric-row-value-tracking",
        "label": "Value Tracking",
        "type": "size",
        "default": "var(--fnd-tracking-tighter)"
      },
      {
        "id": "nc-metric-row-value-color",
        "label": "Value Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-metric-row-accent-color",
        "label": "Accent Color",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-metric-row-accent-width",
        "label": "Accent Width",
        "type": "size",
        "default": "56px"
      },
      {
        "id": "nc-metric-row-accent-height",
        "label": "Accent Height",
        "type": "size",
        "default": "6px"
      },
      {
        "id": "nc-metric-row-compact-value-size",
        "label": "Compact Value Size",
        "type": "size",
        "default": "var(--fs-4xl)"
      },
      {
        "id": "nc-metric-row-compact-item-min",
        "label": "Compact Item Min",
        "type": "size",
        "default": "7rem"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-metric-row-item-min",
          "nc-metric-row-gap",
          "nc-metric-row-padding-block",
          "nc-metric-row-padding-inline",
          "nc-metric-row-rule-width",
          "nc-metric-row-divider-width",
          "nc-metric-row-accent-width",
          "nc-metric-row-accent-height",
          "nc-metric-row-compact-item-min"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-metric-row-label-family",
          "nc-metric-row-label-size",
          "nc-metric-row-label-tracking",
          "nc-metric-row-label-transform",
          "nc-metric-row-value-family",
          "nc-metric-row-value-size",
          "nc-metric-row-value-weight",
          "nc-metric-row-value-tracking",
          "nc-metric-row-compact-value-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "tokenIds": [
          "nc-metric-row-rule-color",
          "nc-metric-row-divider-color",
          "nc-metric-row-label-color",
          "nc-metric-row-value-color",
          "nc-metric-row-accent-color"
        ],
        "category": "main"
      }
    ]
  },
  {
    "id": "facts",
    "label": "Facts / Steckbrief",
    "icon": "list",
    "tokens": [
      {
        "id": "nc-facts-padding",
        "label": "Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-facts-bg",
        "label": "BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-facts-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl)"
      },
      {
        "id": "nc-facts-shadow",
        "label": "Shadow",
        "type": "shadow",
        "default": "var(--fnd-elevation-raised)"
      },
      {
        "id": "nc-facts-term-weight",
        "label": "Term Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-facts-desc-color",
        "label": "Desc Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-facts-steckbrief-bg",
        "label": "Steckbrief BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-facts-steckbrief-radius",
        "label": "Steckbrief Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl)"
      },
      {
        "id": "nc-facts-steckbrief-padding",
        "label": "Steckbrief Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-facts-steckbrief-border",
        "label": "Steckbrief Border",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-facts-steckbrief-border-width",
        "label": "Steckbrief Border Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-facts-steckbrief-gap",
        "label": "Steckbrief Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-facts-steckbrief-term-color",
        "label": "Steckbrief Term Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-facts-steckbrief-desc-color",
        "label": "Steckbrief Desc Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-facts-sticky-top",
        "label": "Sticky Top",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-facts-padding",
          "nc-facts-radius",
          "nc-facts-shadow",
          "nc-facts-steckbrief-radius",
          "nc-facts-steckbrief-padding",
          "nc-facts-steckbrief-border-width",
          "nc-facts-steckbrief-gap",
          "nc-facts-sticky-top"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-facts-term-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "tokenIds": [
          "nc-facts-bg",
          "nc-facts-desc-color",
          "nc-facts-steckbrief-bg",
          "nc-facts-steckbrief-border",
          "nc-facts-steckbrief-term-color",
          "nc-facts-steckbrief-desc-color"
        ],
        "category": "main"
      }
    ]
  },
  {
    "id": "story-feature",
    "label": "Leitgeschichte",
    "icon": "components",
    "tokens": [
      {
        "id": "nc-story-feature-bg",
        "label": "BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-story-feature-color",
        "label": "Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-story-feature-muted",
        "label": "Muted",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-story-feature-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl)"
      },
      {
        "id": "nc-story-feature-padding",
        "label": "Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-09)"
      },
      {
        "id": "nc-story-feature-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-story-feature-kicker-family",
        "label": "Kicker Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-story-feature-kicker-size",
        "label": "Kicker Size",
        "type": "size",
        "default": "var(--nc-role-kicker)"
      },
      {
        "id": "nc-story-feature-kicker-tracking",
        "label": "Kicker Tracking",
        "type": "size",
        "default": ".01em"
      },
      {
        "id": "nc-story-feature-title-size",
        "label": "Title Size",
        "type": "size",
        "default": "var(--nc-block-headline-size, var(--nc-type-heading-l-size))"
      },
      {
        "id": "nc-story-feature-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--nc-block-headline-weight, var(--nc-type-heading-l-weight))"
      },
      {
        "id": "nc-story-feature-media-bg",
        "label": "Media BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-story-feature-media-inset",
        "label": "Media Inset",
        "type": "spacing",
        "default": "var(--fnd-spacing-09)"
      },
      {
        "id": "nc-story-feature-media-min-height",
        "label": "Media Min Height",
        "type": "size",
        "default": "27.5rem"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-story-feature-radius",
          "nc-story-feature-padding",
          "nc-story-feature-gap",
          "nc-story-feature-media-inset",
          "nc-story-feature-media-min-height"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-story-feature-kicker-family",
          "nc-story-feature-kicker-size",
          "nc-story-feature-kicker-tracking",
          "nc-story-feature-title-size",
          "nc-story-feature-title-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "tokenIds": [
          "nc-story-feature-bg",
          "nc-story-feature-color",
          "nc-story-feature-muted",
          "nc-story-feature-media-bg"
        ],
        "category": "main"
      }
    ]
  },
  {
    "id": "story-raster",
    "label": "Wirkungs-Raster",
    "icon": "layout-grid",
    "tokens": [
      {
        "id": "nc-story-raster-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-story-raster-grid-gap",
        "label": "Grid Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-story-raster-label-family",
        "label": "Label Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-story-raster-label-size",
        "label": "Label Size",
        "type": "size",
        "default": "var(--nc-role-kicker)"
      },
      {
        "id": "nc-story-raster-label-tracking",
        "label": "Label Tracking",
        "type": "size",
        "default": ".01em"
      },
      {
        "id": "nc-story-raster-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-story-raster-chip-min-height",
        "label": "Chip Min Height",
        "type": "size",
        "default": "44px"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-story-raster-gap",
          "nc-story-raster-grid-gap",
          "nc-story-raster-chip-min-height"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-story-raster-label-family",
          "nc-story-raster-label-size",
          "nc-story-raster-label-tracking"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "tokenIds": [
          "nc-story-raster-label-color"
        ],
        "category": "main"
      }
    ]
  },
  {
    "id": "story-page",
    "label": "Story-Seite",
    "icon": "file-text",
    "tokens": [
      {
        "id": "nc-story-page-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "var(--nc-container-max-width)"
      },
      {
        "id": "nc-story-page-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-12)"
      },
      {
        "id": "nc-story-page-header-gap",
        "label": "Header Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-story-page-kicker-family",
        "label": "Kicker Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-story-page-kicker-size",
        "label": "Kicker Size",
        "type": "size",
        "default": "var(--nc-role-kicker)"
      },
      {
        "id": "nc-story-page-kicker-tracking",
        "label": "Kicker Tracking",
        "type": "size",
        "default": ".01em"
      },
      {
        "id": "nc-story-page-kicker-color",
        "label": "Kicker Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-story-page-title-size",
        "label": "Title Size",
        "type": "size",
        "default": "var(--nc-role-page-long)"
      },
      {
        "id": "nc-story-page-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-story-page-lead-size",
        "label": "Lead Size",
        "type": "size",
        "default": "var(--nc-role-lead)"
      },
      {
        "id": "nc-story-page-lead-color",
        "label": "Lead Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-story-page-media-bg",
        "label": "Media Bg",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-story-page-media-radius",
        "label": "Media Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl)"
      },
      {
        "id": "nc-story-page-media-padding",
        "label": "Media Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-09)"
      },
      {
        "id": "nc-story-page-aside-width",
        "label": "Aside Width",
        "type": "size",
        "default": "21.25rem"
      },
      {
        "id": "nc-story-page-prose-measure",
        "label": "Prose Measure",
        "type": "size",
        "default": "52ch"
      },
      {
        "id": "nc-story-page-chapter-gap",
        "label": "Chapter Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-story-page-chapter-title-size",
        "label": "Chapter Title Size",
        "type": "size",
        "default": "var(--nc-role-section)"
      },
      {
        "id": "nc-story-page-quote-bg",
        "label": "Quote Bg",
        "type": "color",
        "ref": "background-inverse"
      },
      {
        "id": "nc-story-page-quote-color",
        "label": "Quote Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-story-page-quote-radius",
        "label": "Quote Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl)"
      },
      {
        "id": "nc-story-page-quote-padding",
        "label": "Quote Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-09)"
      },
      {
        "id": "nc-story-page-quote-size",
        "label": "Quote Size",
        "type": "size",
        "default": "var(--fs-3xl)"
      },
      {
        "id": "nc-story-page-more-gap",
        "label": "More Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-story-page-cta-bg",
        "label": "Cta Bg",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-story-page-cta-color",
        "label": "Cta Color",
        "type": "color",
        "ref": "on-accent"
      },
      {
        "id": "nc-story-page-cta-radius",
        "label": "Cta Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xl)"
      },
      {
        "id": "nc-story-page-cta-padding",
        "label": "Cta Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-09)"
      },
      {
        "id": "nc-story-page-cta-title-size",
        "label": "Cta Title Size",
        "type": "size",
        "default": "var(--nc-role-section)"
      },
      {
        "id": "nc-story-page-cta-button-bg",
        "label": "Cta Button Bg",
        "type": "color",
        "ref": "on-accent"
      },
      {
        "id": "nc-story-page-cta-button-color",
        "label": "Cta Button Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-story-page-max-width",
          "nc-story-page-gap",
          "nc-story-page-header-gap",
          "nc-story-page-media-radius",
          "nc-story-page-media-padding",
          "nc-story-page-aside-width",
          "nc-story-page-prose-measure",
          "nc-story-page-chapter-gap",
          "nc-story-page-quote-radius",
          "nc-story-page-quote-padding",
          "nc-story-page-more-gap",
          "nc-story-page-cta-radius",
          "nc-story-page-cta-padding"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-story-page-kicker-family",
          "nc-story-page-kicker-size",
          "nc-story-page-kicker-tracking",
          "nc-story-page-title-size",
          "nc-story-page-title-weight",
          "nc-story-page-lead-size",
          "nc-story-page-chapter-title-size",
          "nc-story-page-quote-size",
          "nc-story-page-cta-title-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "tokenIds": [
          "nc-story-page-kicker-color",
          "nc-story-page-lead-color",
          "nc-story-page-media-bg",
          "nc-story-page-quote-bg",
          "nc-story-page-quote-color",
          "nc-story-page-cta-bg",
          "nc-story-page-cta-color",
          "nc-story-page-cta-button-bg",
          "nc-story-page-cta-button-color"
        ],
        "category": "main"
      }
    ]
  },
  {
    "id": "story-overview",
    "label": "Story-Übersicht",
    "icon": "layout-grid",
    "tokens": [
      {
        "id": "nc-story-overview-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "var(--nc-container-max-width)"
      },
      {
        "id": "nc-story-overview-head-bg",
        "label": "Head Bg",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-story-overview-head-gap",
        "label": "Head Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-story-overview-intro-gap",
        "label": "Intro Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-story-overview-section-gap",
        "label": "Section Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-story-overview-kicker-family",
        "label": "Kicker Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-story-overview-kicker-size",
        "label": "Kicker Size",
        "type": "size",
        "default": "var(--nc-role-kicker)"
      },
      {
        "id": "nc-story-overview-kicker-tracking",
        "label": "Kicker Tracking",
        "type": "size",
        "default": ".01em"
      },
      {
        "id": "nc-story-overview-title-size",
        "label": "Title Size",
        "type": "size",
        "default": "var(--nc-role-page)"
      },
      {
        "id": "nc-story-overview-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-story-overview-lead-size",
        "label": "Lead Size",
        "type": "size",
        "default": "var(--nc-role-lead)"
      },
      {
        "id": "nc-story-overview-note-size",
        "label": "Note Size",
        "type": "size",
        "default": "var(--nc-role-meta)"
      },
      {
        "id": "nc-story-overview-muted",
        "label": "Muted",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-story-overview-cta-bg",
        "label": "Cta Bg",
        "type": "color",
        "default": "var(--fnd-color-background-accent)"
      },
      {
        "id": "nc-story-overview-cta-color",
        "label": "Cta Color",
        "type": "color",
        "default": "var(--fnd-color-on-accent)"
      },
      {
        "id": "nc-story-overview-cta-padding",
        "label": "Cta Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-11)"
      },
      {
        "id": "nc-story-overview-cta-title-size",
        "label": "Cta Title Size",
        "type": "size",
        "default": "var(--nc-role-chapter)"
      },
      {
        "id": "nc-story-overview-cta-button-bg",
        "label": "Cta Button Bg",
        "type": "color",
        "default": "var(--fnd-color-on-accent)"
      },
      {
        "id": "nc-story-overview-cta-button-color",
        "label": "Cta Button Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      }
    ]
  },
  {
    "id": "mobile-drawer",
    "label": "Mobile Drawer",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-mobile-drawer-root-box-shadow",
          "nc-mobile-drawer-close-background",
          "nc-mobile-drawer-backdrop-visible-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-mobile-drawer-root-box-shadow",
        "label": "Root Box Shadow",
        "type": "shadow",
        "default": "-4px 0 20px rgba(0,0,0,0.1)"
      },
      {
        "id": "nc-mobile-drawer-close-background",
        "label": "Close Background",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-mobile-drawer-backdrop-visible-opacity",
        "label": "Backdrop Visible Opacity",
        "type": "opacity",
        "default": "1"
      }
    ]
  },
  {
    "id": "multiselect",
    "label": "Multiselect",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-multiselect-trigger-gap",
          "nc-multiselect-trigger-padding",
          "nc-multiselect-trigger-font-size",
          "nc-multiselect-panel-gap",
          "nc-multiselect-panel-padding",
          "nc-multiselect-panel-box-shadow",
          "nc-multiselect-option-padding",
          "nc-multiselect-trigger-border-width",
          "nc-multiselect-trigger-border",
          "nc-multiselect-trigger-border-hover",
          "nc-multiselect-trigger-border-focus",
          "nc-multiselect-trigger-border-error",
          "nc-multiselect-trigger-border-disabled"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-multiselect-trigger-gap",
        "label": "Trigger Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-multiselect-trigger-padding",
        "label": "Trigger Padding",
        "type": "spacing",
        "default": "0.5rem 0.85rem"
      },
      {
        "id": "nc-multiselect-trigger-font-size",
        "label": "Trigger Font Size",
        "type": "size",
        "default": "1rem"
      },
      {
        "id": "nc-multiselect-panel-gap",
        "label": "Panel Gap",
        "type": "spacing",
        "default": "0.1rem"
      },
      {
        "id": "nc-multiselect-panel-padding",
        "label": "Panel Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-multiselect-panel-box-shadow",
        "label": "Panel Box Shadow",
        "type": "shadow",
        "default": "0 12px 32px rgba(0, 0, 0, .14)"
      },
      {
        "id": "nc-multiselect-option-padding",
        "label": "Option Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-multiselect-trigger-border-width",
        "label": "Trigger Border Width",
        "type": "size",
        "default": "var(--nc-input-border-width)"
      },
      {
        "id": "nc-multiselect-trigger-border",
        "label": "Trigger Border",
        "type": "color",
        "default": "var(--nc-input-border)"
      },
      {
        "id": "nc-multiselect-trigger-border-hover",
        "label": "Trigger Border Hover",
        "type": "color",
        "default": "var(--nc-input-border-hover)"
      },
      {
        "id": "nc-multiselect-trigger-border-focus",
        "label": "Trigger Border Focus",
        "type": "color",
        "default": "var(--nc-input-border-focus)"
      },
      {
        "id": "nc-multiselect-trigger-border-error",
        "label": "Trigger Border Error",
        "type": "color",
        "default": "var(--nc-input-border-error)"
      },
      {
        "id": "nc-multiselect-trigger-border-disabled",
        "label": "Trigger Border Disabled",
        "type": "color",
        "default": "var(--nc-input-disabled-border)"
      }
    ]
  },
  {
    "id": "news",
    "label": "News",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-news-hero-overlay-start",
          "nc-news-hero-overlay-end",
          "nc-news-eyebrow-gap",
          "nc-news-title-font-weight",
          "nc-news-title-font-size",
          "nc-news-title-line-height",
          "nc-news-lead-font-size",
          "nc-news-lead-line-height",
          "nc-news-footer-a-font-weight"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-news-hero-overlay-start",
        "label": "Hero Overlay Start",
        "type": "color",
        "default": "rgba(0, 0, 0, .76)"
      },
      {
        "id": "nc-news-hero-overlay-end",
        "label": "Hero Overlay End",
        "type": "color",
        "default": "rgba(0, 0, 0, .3)"
      },
      {
        "id": "nc-news-eyebrow-gap",
        "label": "Eyebrow Gap",
        "type": "spacing",
        "default": ".4rem 1.25rem"
      },
      {
        "id": "nc-news-title-font-weight",
        "label": "Title Font Weight",
        "type": "weight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-news-title-font-size",
        "label": "Title Font Size",
        "type": "size",
        "default": "var(--nc-role-page-long)"
      },
      {
        "id": "nc-news-title-line-height",
        "label": "Title Line Height",
        "type": "size",
        "default": "1.1"
      },
      {
        "id": "nc-news-lead-font-size",
        "label": "Lead Font Size",
        "type": "size",
        "default": "var(--nc-block-lead-size, var(--fs-lg))"
      },
      {
        "id": "nc-news-lead-line-height",
        "label": "Lead Line Height",
        "type": "size",
        "default": "var(--nc-block-lead-lh, var(--lh-body))"
      },
      {
        "id": "nc-news-footer-a-font-weight",
        "label": "Footer A Font Weight",
        "type": "weight",
        "default": "var(--fnd-font-weight-link)"
      }
    ]
  },
  {
    "id": "notification",
    "label": "Notification",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-notification-padding",
          "nc-notification-radius",
          "nc-notification-border-width",
          "nc-notification-max-width",
          "nc-notification-gap",
          "nc-notification-header-gap",
          "nc-notification-title-size",
          "nc-notification-meta-size",
          "nc-notification-body-size",
          "nc-notification-media-size",
          "nc-notification-media-radius",
          "nc-notification-unread-dot-size",
          "nc-notification-close-size",
          "nc-notification-close-radius",
          "nc-notification-footer-gap",
          "nc-notification-action-size",
          "nc-notification-priority-border-width"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-notification-title-weight",
          "nc-notification-body-line-height",
          "nc-notification-action-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-notification-shadow",
          "nc-notification-bg",
          "nc-notification-border-color",
          "nc-notification-title-color",
          "nc-notification-meta-color",
          "nc-notification-body-color",
          "nc-notification-unread-dot-color",
          "nc-notification-unread-bg",
          "nc-notification-action-color",
          "nc-notification-priority-border-color",
          "nc-notification-feature-color",
          "nc-notification-system-color",
          "nc-notification-promo-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-notification-close-opacity",
          "nc-notification-close-opacity-hover",
          "nc-notification-dismiss-duration"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-notification-padding",
        "label": "Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-notification-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--nc-card-radius)"
      },
      {
        "id": "nc-notification-shadow",
        "label": "Shadow",
        "type": "color",
        "default": "var(--nc-popover-shadow)"
      },
      {
        "id": "nc-notification-bg",
        "label": "BG",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-notification-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-notification-border-color",
        "label": "Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-notification-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "400px"
      },
      {
        "id": "nc-notification-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-notification-header-gap",
        "label": "Header Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-notification-title-size",
        "label": "Title Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-notification-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-notification-title-color",
        "label": "Title Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-notification-meta-size",
        "label": "Meta Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-notification-meta-color",
        "label": "Meta Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-notification-body-size",
        "label": "Body Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-notification-body-color",
        "label": "Body Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-notification-body-line-height",
        "label": "Body Line Height",
        "type": "size",
        "default": "1.5"
      },
      {
        "id": "nc-notification-media-size",
        "label": "Media Size",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-notification-media-radius",
        "label": "Media Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-notification-unread-dot-size",
        "label": "Unread Dot Size",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-notification-unread-dot-color",
        "label": "Unread Dot Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-notification-unread-bg",
        "label": "Unread BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-interactive-default) 6%, transparent)"
      },
      {
        "id": "nc-notification-close-size",
        "label": "Close Size",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-notification-close-radius",
        "label": "Close Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-notification-close-opacity",
        "label": "Close Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-notification-close-opacity-hover",
        "label": "Close Opacity Hover",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-notification-footer-gap",
        "label": "Footer Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-notification-action-size",
        "label": "Action Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-notification-action-weight",
        "label": "Action Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-notification-action-color",
        "label": "Action Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-notification-priority-border-width",
        "label": "Priority Border Width",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-notification-priority-border-color",
        "label": "Priority Border Color",
        "type": "color",
        "ref": "feedback-warning"
      },
      {
        "id": "nc-notification-feature-color",
        "label": "Feature Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-notification-system-color",
        "label": "System Color",
        "type": "color",
        "ref": "feedback-warning"
      },
      {
        "id": "nc-notification-promo-color",
        "label": "Promo Color",
        "type": "color",
        "ref": "feedback-success"
      },
      {
        "id": "nc-notification-dismiss-duration",
        "label": "Dismiss Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-300)"
      }
    ]
  },
  {
    "id": "otp-input",
    "label": "OTP Input",
    "icon": "password",
    "tokens": [
      {
        "id": "nc-otp-cell-size",
        "label": "Cell Size",
        "type": "size",
        "default": "48px"
      },
      {
        "id": "nc-otp-cell-gap",
        "label": "Cell Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-otp-cell-radius",
        "label": "Cell Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-otp-cell-border",
        "label": "Cell Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-otp-cell-border-focus",
        "label": "Cell Focus Border",
        "type": "color",
        "default": "var(--fnd-color-interactive-focus)"
      },
      {
        "id": "nc-otp-cell-font-size",
        "label": "Cell Font Size",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-otp-cell-font-weight",
        "label": "Cell Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      }
    ],
    "subgroups": []
  },
  {
    "id": "pagination",
    "label": "Pagination",
    "icon": "dots",
    "tokens": [
      {
        "id": "nc-pagination-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-pagination-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) 0"
      },
      {
        "id": "nc-pagination-color",
        "label": "Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-pagination-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-pagination-item-size",
        "label": "Item Size",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      },
      {
        "id": "nc-pagination-item-radius",
        "label": "Item Radius",
        "type": "size",
        "default": "var(--nc-button-radius-sm)"
      },
      {
        "id": "nc-pagination-item-bg",
        "label": "Item Background",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-pagination-item-bg-hover",
        "label": "Item Hover Background",
        "type": "color",
        "default": "var(--fnd-color-background-hover)"
      },
      {
        "id": "nc-pagination-item-bg-active",
        "label": "Item Active Background",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-pagination-item-color",
        "label": "Item Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-pagination-item-color-active",
        "label": "Item Active Color",
        "type": "color",
        "default": "var(--fnd-color-text-on-interactive)"
      },
      {
        "id": "nc-pagination-item-font-weight",
        "label": "Item Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-pagination-nav-color",
        "label": "Nav Color",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-pagination-nav-color-disabled",
        "label": "Nav Disabled Color",
        "type": "color",
        "default": "var(--fnd-color-text-disabled)"
      },
      {
        "id": "nc-pagination-ellipsis-color",
        "label": "Ellipsis Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-pagination-active-indicator-height",
        "label": "Active Indicator Height",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-pagination-active-indicator-color",
        "label": "Active Indicator Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-pagination-item-shadow-active",
        "label": "Item Shadow Active",
        "type": "color",
        "default": "var(--fnd-elevation-raised)"
      },
      {
        "id": "nc-pagination-touch-min",
        "label": "Touch Min",
        "type": "size",
        "default": "44px"
      },
      {
        "id": "nc-pagination-minimal-info-color",
        "label": "Minimal Info Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-pagination-minimal-info-size",
        "label": "Minimal Info Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-pagination-jumper-width",
        "label": "Jumper Width",
        "type": "size",
        "default": "56px"
      },
      {
        "id": "nc-pagination-jumper-height",
        "label": "Jumper Height",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      },
      {
        "id": "nc-pagination-jumper-radius",
        "label": "Jumper Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-pagination-jumper-border",
        "label": "Jumper Border",
        "type": "color",
        "default": "var(--fnd-border-width-xs) solid var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-pagination-jumper-font-size",
        "label": "Jumper Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-pagination-jumper-color",
        "label": "Jumper Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-pagination-outline-border",
        "label": "Outline Border",
        "type": "color",
        "default": "var(--fnd-border-width-xs) solid var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-pagination-outline-border-active",
        "label": "Outline Border Active",
        "type": "color",
        "default": "var(--fnd-border-width-sm) solid var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-pagination-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-ui)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-pagination-active-indicator-height",
          "nc-pagination-touch-min",
          "nc-pagination-minimal-info-size",
          "nc-pagination-jumper-width",
          "nc-pagination-jumper-height",
          "nc-pagination-jumper-radius"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-pagination-jumper-font-size",
          "nc-pagination-font-family"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-pagination-active-indicator-color",
          "nc-pagination-item-shadow-active",
          "nc-pagination-minimal-info-color",
          "nc-pagination-jumper-border",
          "nc-pagination-jumper-color",
          "nc-pagination-outline-border",
          "nc-pagination-outline-border-active"
        ]
      }
    ]
  },
  {
    "id": "popover",
    "label": "Popover",
    "icon": "message-circle",
    "tokens": [
      {
        "id": "nc-popover-bg",
        "label": "Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-popover-border",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-popover-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-popover-radius",
        "label": "Border Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-popover-shadow",
        "label": "Shadow",
        "type": "shadow",
        "default": "var(--fnd-elevation-floating)"
      },
      {
        "id": "nc-popover-padding",
        "label": "Body Padding",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-popover-min-width",
        "label": "Min Width",
        "type": "size",
        "default": "200px"
      },
      {
        "id": "nc-popover-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "360px"
      },
      {
        "id": "nc-popover-z-index",
        "label": "Z-Index",
        "type": "other",
        "default": "var(--fnd-z-dropdown)"
      },
      {
        "id": "nc-popover-offset",
        "label": "Trigger Offset",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-popover-animation-duration",
        "label": "Animation Duration",
        "type": "other",
        "default": "var(--fnd-motion-duration-150)"
      },
      {
        "id": "nc-popover-arrow-size",
        "label": "Arrow Size",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-popover-arrow-bg",
        "label": "Arrow Background",
        "type": "color",
        "default": "var(--nc-popover-bg)"
      },
      {
        "id": "nc-popover-arrow-border",
        "label": "Arrow Border",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-popover-header-padding",
        "label": "Header Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-04)"
      },
      {
        "id": "nc-popover-header-border",
        "label": "Header Border",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-popover-header-font-size",
        "label": "Header Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-popover-header-font-weight",
        "label": "Header Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-popover-footer-padding",
        "label": "Footer Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-04)"
      },
      {
        "id": "nc-popover-footer-border",
        "label": "Footer Border",
        "type": "color",
        "default": "var(--nc-popover-header-border)"
      },
      {
        "id": "nc-popover-header-color",
        "label": "Header Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-popover-close-size",
        "label": "Close Size",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-popover-close-radius",
        "label": "Close Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-popover-close-bg-hover",
        "label": "Close BG Hover",
        "type": "color",
        "ref": "background-hover"
      },
      {
        "id": "nc-popover-close-icon-size",
        "label": "Close Icon Size",
        "type": "size",
        "default": "14px"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-popover-close-size",
          "nc-popover-close-radius",
          "nc-popover-close-icon-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-popover-header-color",
          "nc-popover-close-bg-hover"
        ]
      }
    ]
  },
  {
    "id": "product-showcase",
    "label": "Product Showcase",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-product-showcase-gap",
          "nc-product-showcase-options-width",
          "nc-product-showcase-padding",
          "nc-product-showcase-option-gap",
          "nc-product-showcase-option-padding",
          "nc-product-showcase-indicator-size",
          "nc-product-showcase-indicator-radius",
          "nc-product-showcase-headline-size",
          "nc-product-showcase-desc-size",
          "nc-product-showcase-media-radius",
          "nc-product-showcase-sticky-top",
          "nc-product-showcase-acc-label-size",
          "nc-product-showcase-acc-title-size",
          "nc-product-showcase-acc-text-size",
          "nc-product-showcase-acc-text-max",
          "nc-product-showcase-acc-gap",
          "nc-product-showcase-acc-marker-width",
          "nc-product-showcase-acc-marker-inset",
          "nc-product-showcase-acc-columns-gap",
          "nc-product-showcase-acc-card-width",
          "nc-product-showcase-acc-card-gap",
          "nc-product-showcase-acc-marker-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-product-showcase-option-font-family",
          "nc-product-showcase-option-font-size",
          "nc-product-showcase-option-font-weight",
          "nc-product-showcase-options-align",
          "nc-product-showcase-label-font-size",
          "nc-product-showcase-label-font-family",
          "nc-product-showcase-headline-weight",
          "nc-product-showcase-acc-label-weight",
          "nc-product-showcase-acc-label-tracking",
          "nc-product-showcase-acc-title-weight",
          "nc-product-showcase-acc-title-tracking"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-product-showcase-option-color",
          "nc-product-showcase-option-color-active",
          "nc-product-showcase-option-color-hover",
          "nc-product-showcase-label-color",
          "nc-product-showcase-headline-color",
          "nc-product-showcase-desc-color",
          "nc-product-showcase-media-bg",
          "nc-product-showcase-acc-label-color",
          "nc-product-showcase-acc-title-color",
          "nc-product-showcase-acc-text-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-product-showcase-animation-duration",
          "nc-product-showcase-animation-easing",
          "nc-product-showcase-acc-duration"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-product-showcase-label-family",
          "nc-product-showcase-media-aspect-ratio",
          "nc-product-showcase-acc-label-family",
          "nc-product-showcase-acc-title-family",
          "nc-product-showcase-acc-title-lh",
          "nc-product-showcase-acc-text-lh",
          "nc-product-showcase-acc-pad",
          "nc-product-showcase-acc-rule",
          "nc-product-showcase-acc-marker",
          "nc-product-showcase-acc-device-col",
          "nc-product-showcase-acc-device-reserve"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-product-showcase-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-product-showcase-options-width",
        "label": "Options Width",
        "type": "size",
        "default": "280px"
      },
      {
        "id": "nc-product-showcase-padding",
        "label": "Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-product-showcase-option-font-family",
        "label": "Option Font Family",
        "type": "fontFamily",
        "default": "var(--font-heading)"
      },
      {
        "id": "nc-product-showcase-option-font-size",
        "label": "Option Font Size",
        "type": "size",
        "default": "var(--fs-xl)"
      },
      {
        "id": "nc-product-showcase-option-font-weight",
        "label": "Option Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-product-showcase-options-align",
        "label": "Options Align",
        "type": "size",
        "default": "center"
      },
      {
        "id": "nc-product-showcase-option-color",
        "label": "Option Color",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-inverse) 40%, transparent)"
      },
      {
        "id": "nc-product-showcase-option-color-active",
        "label": "Option Color Active",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-product-showcase-option-color-hover",
        "label": "Option Color Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-inverse) 70%, transparent)"
      },
      {
        "id": "nc-product-showcase-option-gap",
        "label": "Option Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-product-showcase-option-padding",
        "label": "Option Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-02) 0"
      },
      {
        "id": "nc-product-showcase-label-family",
        "label": "Label Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-product-showcase-label-font-size",
        "label": "Label Font Size",
        "type": "size",
        "default": "var(--nc-mono-label-size)"
      },
      {
        "id": "nc-product-showcase-label-font-family",
        "label": "Label Font Family",
        "type": "fontFamily",
        "default": "var(--font-body)"
      },
      {
        "id": "nc-product-showcase-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-product-showcase-indicator-size",
        "label": "Indicator Size",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-product-showcase-indicator-radius",
        "label": "Indicator Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-product-showcase-headline-size",
        "label": "Headline Size",
        "type": "size",
        "default": "var(--nc-block-headline-size, var(--fs-2xl))"
      },
      {
        "id": "nc-product-showcase-headline-weight",
        "label": "Headline Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-product-showcase-headline-color",
        "label": "Headline Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-product-showcase-desc-size",
        "label": "Desc Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-product-showcase-desc-color",
        "label": "Desc Color",
        "type": "color",
        "default": "var(--nc-product-showcase-option-color)"
      },
      {
        "id": "nc-product-showcase-media-radius",
        "label": "Media Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-product-showcase-media-aspect-ratio",
        "label": "Media Aspect Ratio",
        "type": "generic",
        "default": "16 / 9"
      },
      {
        "id": "nc-product-showcase-media-bg",
        "label": "Media BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-product-showcase-animation-duration",
        "label": "Animation Duration",
        "type": "duration",
        "default": "0.5s"
      },
      {
        "id": "nc-product-showcase-animation-easing",
        "label": "Animation Easing",
        "type": "generic",
        "default": "cubic-bezier(0.16, 1, 0.3, 1)"
      },
      {
        "id": "nc-product-showcase-sticky-top",
        "label": "Klebeabstand nach oben",
        "type": "size",
        "default": "calc(var(--nc-nav-height, 72px) + var(--fnd-spacing-06))"
      },
      {
        "id": "nc-product-showcase-acc-label-family",
        "label": "Acc Label Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-product-showcase-acc-label-size",
        "label": "Acc Label Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-product-showcase-acc-label-weight",
        "label": "Acc Label Weight",
        "type": "fontWeight",
        "default": "var(--nc-mono-label-weight-strong)"
      },
      {
        "id": "nc-product-showcase-acc-label-tracking",
        "label": "Acc Label Tracking",
        "type": "size",
        "default": "var(--nc-mono-tracking-caps)"
      },
      {
        "id": "nc-product-showcase-acc-label-color",
        "label": "Acc Label Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-product-showcase-acc-title-family",
        "label": "Acc Title Family",
        "type": "fontFamily",
        "default": "var(--font-heading)"
      },
      {
        "id": "nc-product-showcase-acc-title-size",
        "label": "Acc Title Size",
        "type": "size",
        "default": "var(--nc-type-heading-m-size)"
      },
      {
        "id": "nc-product-showcase-acc-title-weight",
        "label": "Acc Title Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-product-showcase-acc-title-lh",
        "label": "Acc Title Lh",
        "type": "generic",
        "default": "var(--lh-heading)"
      },
      {
        "id": "nc-product-showcase-acc-title-tracking",
        "label": "Acc Title Tracking",
        "type": "size",
        "default": "var(--fnd-tracking-snug)"
      },
      {
        "id": "nc-product-showcase-acc-title-color",
        "label": "Acc Title Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-product-showcase-acc-text-size",
        "label": "Acc Text Size",
        "type": "size",
        "default": "var(--nc-type-body-m-size)"
      },
      {
        "id": "nc-product-showcase-acc-text-lh",
        "label": "Acc Text Lh",
        "type": "generic",
        "default": "var(--lh-body)"
      },
      {
        "id": "nc-product-showcase-acc-text-color",
        "label": "Acc Text Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-product-showcase-acc-text-max",
        "label": "Acc Text Max",
        "type": "size",
        "default": "58ch"
      },
      {
        "id": "nc-product-showcase-acc-gap",
        "label": "Acc Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-product-showcase-acc-pad",
        "label": "Acc Pad",
        "type": "spacing",
        "default": "var(--fnd-spacing-05) 0"
      },
      {
        "id": "nc-product-showcase-acc-rule",
        "label": "Acc Rule",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-product-showcase-acc-marker",
        "label": "Acc Marker",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-product-showcase-acc-marker-width",
        "label": "Acc Marker Width",
        "type": "size",
        "default": "3px"
      },
      {
        "id": "nc-product-showcase-acc-device-col",
        "label": "Acc Device Col",
        "type": "generic",
        "default": "auto"
      },
      {
        "id": "nc-product-showcase-acc-duration",
        "label": "Acc Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-300, 300ms)"
      },
      {
        "id": "nc-product-showcase-acc-marker-inset",
        "label": "Acc Marker Inset",
        "type": "size",
        "default": "var(--nc-product-showcase-option-gap)"
      },
      {
        "id": "nc-product-showcase-acc-columns-gap",
        "label": "Acc Columns Gap",
        "type": "size",
        "default": "calc(var(--nc-product-showcase-gap) * 2)"
      },
      {
        "id": "nc-product-showcase-acc-card-width",
        "label": "Acc Card Width",
        "type": "size",
        "default": "min(84%, 26rem)"
      },
      {
        "id": "nc-product-showcase-acc-card-gap",
        "label": "Acc Card Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-product-showcase-acc-device-reserve",
        "label": "Acc Device Reserve",
        "type": "size",
        "default": "150px"
      },
      {
        "id": "nc-product-showcase-acc-marker-gap",
        "label": "Acc Marker Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      }
    ]
  },
  {
    "id": "progress",
    "label": "Progress",
    "icon": "progress",
    "tokens": [
      {
        "id": "nc-progress-bg",
        "label": "Track BG",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-progress-fill",
        "label": "Fill Color",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-progress-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-progress-transition",
        "label": "Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-300)"
      },
      {
        "id": "nc-progress-ease",
        "label": "Easing",
        "type": "keyword",
        "default": "var(--fnd-motion-ease-expressive)"
      },
      {
        "id": "nc-progress-height-xs",
        "label": "Height XS",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-progress-height-sm",
        "label": "Height SM",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-progress-height-md",
        "label": "Height MD",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-progress-height-lg",
        "label": "Height LG",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-progress-fill-success",
        "label": "Fill Success",
        "type": "color",
        "default": "var(--fnd-color-feedback-success)"
      },
      {
        "id": "nc-progress-fill-warning",
        "label": "Fill Warning",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-progress-fill-danger",
        "label": "Fill Danger",
        "type": "color",
        "default": "var(--fnd-color-feedback-danger)"
      },
      {
        "id": "nc-progress-fill-info",
        "label": "Fill Info",
        "type": "color",
        "default": "var(--fnd-color-feedback-info)"
      },
      {
        "id": "nc-progress-label-color",
        "label": "Label Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-progress-label-size",
        "label": "Label Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-progress-label-weight",
        "label": "Label Font Weight",
        "type": "keyword",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-progress-label-gap",
        "label": "Label Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      }
    ],
    "subGroups": [
      {
        "id": "core",
        "label": "Core",
        "tokenIds": [
          "nc-progress-bg",
          "nc-progress-fill",
          "nc-progress-radius"
        ]
      },
      {
        "id": "sizing",
        "label": "Sizing",
        "tokenIds": [
          "nc-progress-height-xs",
          "nc-progress-height-sm",
          "nc-progress-height-md",
          "nc-progress-height-lg"
        ]
      },
      {
        "id": "feedback",
        "label": "Feedback Colors",
        "tokenIds": [
          "nc-progress-fill-success",
          "nc-progress-fill-warning",
          "nc-progress-fill-danger",
          "nc-progress-fill-info"
        ]
      },
      {
        "id": "label",
        "label": "Label",
        "tokenIds": [
          "nc-progress-label-color",
          "nc-progress-label-size",
          "nc-progress-label-weight",
          "nc-progress-label-gap"
        ]
      },
      {
        "id": "animation",
        "label": "Animation",
        "tokenIds": [
          "nc-progress-transition",
          "nc-progress-ease"
        ]
      }
    ],
    "subgroups": []
  },
  {
    "id": "radio",
    "label": "Radio",
    "icon": "circle-dot",
    "tokens": [
      {
        "id": "nc-radio-size-sm",
        "label": "Size SM",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-radio-size-md",
        "label": "Size MD",
        "type": "size",
        "default": "var(--nc-checkbox-size-md)"
      },
      {
        "id": "nc-radio-size-lg",
        "label": "Size LG",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-radio-border-width",
        "label": "Border Width",
        "type": "size",
        "ref": "border-width-sm"
      },
      {
        "id": "nc-radio-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-radio-border",
        "label": "Border",
        "type": "color",
        "ref": "border-strong"
      },
      {
        "id": "nc-radio-border-hover",
        "label": "Border Hover",
        "type": "color",
        "ref": "interactive-hover"
      },
      {
        "id": "nc-radio-bg-checked",
        "label": "BG Checked",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-radio-border-checked",
        "label": "Border Checked",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-radio-dot-color",
        "label": "Dot Color",
        "type": "color",
        "ref": "text-on-interactive"
      },
      {
        "id": "nc-radio-dot-scale",
        "label": "Dot Scale",
        "type": "number",
        "default": "0.4"
      },
      {
        "id": "nc-radio-disabled-bg",
        "label": "Disabled BG",
        "type": "color",
        "ref": "background-disabled"
      },
      {
        "id": "nc-radio-disabled-border",
        "label": "Disabled Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-radio-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "ref": "opacity-disabled"
      },
      {
        "id": "nc-radio-label-gap",
        "label": "Label Gap",
        "type": "spacing",
        "default": "var(--nc-checkbox-label-gap)"
      },
      {
        "id": "nc-radio-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-radio-border-error",
        "label": "Border Error",
        "type": "color",
        "ref": "border-danger"
      },
      {
        "id": "nc-radio-transition-duration",
        "label": "Transition",
        "type": "duration",
        "ref": "motion-duration-150"
      },
      {
        "id": "nc-radio-card-bg",
        "label": "Card BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-radio-card-bg-checked",
        "label": "Card BG Checked",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-radio-card-border",
        "label": "Card Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-radio-card-border-checked",
        "label": "Card Border Checked",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-radio-card-border-hover",
        "label": "Card Border Hover",
        "type": "color",
        "ref": "border-strong"
      },
      {
        "id": "nc-radio-card-radius",
        "label": "Card Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-radio-card-padding",
        "label": "Card Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-radio-segmented-bg",
        "label": "Segmented BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-radio-segmented-bg-checked",
        "label": "Segmented BG Checked",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-radio-segmented-color",
        "label": "Segmented Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-radio-segmented-color-checked",
        "label": "Segmented Color Checked",
        "type": "color",
        "ref": "text-on-interactive"
      },
      {
        "id": "nc-radio-segmented-radius",
        "label": "Segmented Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-radio-segmented-padding",
        "label": "Segmented Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-radio-segmented-border",
        "label": "Segmented Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-radio-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--nc-checkbox-font-size)"
      },
      {
        "id": "nc-radio-line-height",
        "label": "Line Height",
        "type": "number",
        "default": "var(--nc-checkbox-line-height)"
      },
      {
        "id": "nc-radio-min-height",
        "label": "Min Height",
        "type": "size",
        "default": "var(--nc-checkbox-min-height)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-radio-size-sm",
          "nc-radio-size-md",
          "nc-radio-size-lg",
          "nc-radio-border-width",
          "nc-radio-card-radius",
          "nc-radio-card-padding",
          "nc-radio-segmented-radius",
          "nc-radio-segmented-padding"
        ]
      },
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-radio-bg",
          "nc-radio-border",
          "nc-radio-border-hover",
          "nc-radio-card-bg",
          "nc-radio-card-bg-checked",
          "nc-radio-card-border",
          "nc-radio-card-border-checked",
          "nc-radio-card-border-hover",
          "nc-radio-segmented-bg",
          "nc-radio-segmented-bg-checked",
          "nc-radio-segmented-color",
          "nc-radio-segmented-color-checked",
          "nc-radio-segmented-border"
        ]
      },
      {
        "id": "checked",
        "label": "Checked",
        "tokenIds": [
          "nc-radio-bg-checked",
          "nc-radio-border-checked",
          "nc-radio-dot-color",
          "nc-radio-dot-scale"
        ]
      },
      {
        "id": "disabled",
        "label": "Disabled",
        "tokenIds": [
          "nc-radio-disabled-bg",
          "nc-radio-disabled-border",
          "nc-radio-disabled-opacity"
        ]
      },
      {
        "id": "label",
        "label": "Label",
        "tokenIds": [
          "nc-radio-label-gap",
          "nc-radio-label-color",
          "nc-radio-font-size",
          "nc-radio-line-height",
          "nc-radio-min-height"
        ]
      },
      {
        "id": "error",
        "label": "Error",
        "tokenIds": [
          "nc-radio-border-error"
        ]
      },
      {
        "id": "interaction",
        "label": "Interaction",
        "tokenIds": [
          "nc-radio-transition-duration"
        ]
      }
    ]
  },
  {
    "id": "range",
    "label": "Range-Regler",
    "icon": "adjustments-horizontal",
    "tokens": [
      {
        "id": "nc-range-track-height",
        "label": "Track Height",
        "type": "size",
        "default": "4px"
      },
      {
        "id": "nc-range-track-bg",
        "label": "Track Background",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-range-track-bg-active",
        "label": "Track Fill Color",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-range-track-radius",
        "label": "Track Radius",
        "type": "size",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-range-thumb-size",
        "label": "Thumb Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-range-thumb-bg",
        "label": "Thumb Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-range-thumb-border",
        "label": "Thumb Border Color",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-range-thumb-border-width",
        "label": "Thumb Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-sm)"
      },
      {
        "id": "nc-range-thumb-shadow",
        "label": "Thumb Shadow",
        "type": "shadow",
        "default": "var(--fnd-elevation-base)"
      },
      {
        "id": "nc-range-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-range-thumb-touch-size",
        "label": "Thumb Touch Size",
        "type": "size",
        "default": "44px"
      },
      {
        "id": "nc-range-thumb-focus-ring-offset",
        "label": "Thumb Focus Ring Offset",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-range-transition-duration",
        "label": "Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-range-transition-timing",
        "label": "Transition Timing",
        "type": "generic",
        "default": "cubic-bezier(0.4, 0, 0.2, 1)"
      },
      {
        "id": "nc-range-tooltip-bg",
        "label": "Tooltip BG",
        "type": "color",
        "default": "var(--fnd-color-background-inverse)"
      },
      {
        "id": "nc-range-tooltip-color",
        "label": "Tooltip Color",
        "type": "color",
        "default": "var(--fnd-color-text-inverse)"
      },
      {
        "id": "nc-range-tooltip-radius",
        "label": "Tooltip Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-range-tooltip-font-size",
        "label": "Tooltip Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-range-tooltip-padding",
        "label": "Tooltip Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-01) var(--fnd-spacing-02)"
      },
      {
        "id": "nc-range-tooltip-offset-y",
        "label": "Tooltip Offset Y",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-range-range-fill-bg",
        "label": "Range Fill BG",
        "type": "color",
        "default": "var(--nc-range-track-bg-active)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-range-thumb-touch-size",
          "nc-range-thumb-focus-ring-offset",
          "nc-range-tooltip-radius",
          "nc-range-tooltip-padding",
          "nc-range-tooltip-offset-y"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-range-tooltip-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-range-tooltip-bg",
          "nc-range-tooltip-color",
          "nc-range-range-fill-bg"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-range-transition-duration",
          "nc-range-transition-timing"
        ]
      }
    ]
  },
  {
    "id": "rating",
    "label": "Rating",
    "icon": "star",
    "tokens": [
      {
        "id": "nc-rating-size",
        "label": "Star Size",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-rating-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-rating-color-active",
        "label": "Active Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-rating-color-inactive",
        "label": "Inactive Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-rating-hover-color",
        "label": "Hover Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-rating-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "number",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-rating-touch-padding",
        "label": "Touch Padding",
        "type": "size",
        "default": "10px"
      },
      {
        "id": "nc-rating-count-color",
        "label": "Count Color",
        "type": "color",
        "default": "var(--nc-input-label-color)"
      },
      {
        "id": "nc-rating-error-color",
        "label": "Error Color",
        "type": "color",
        "ref": "border-danger"
      },
      {
        "id": "nc-rating-transition-duration",
        "label": "Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-rating-transition-timing",
        "label": "Transition Timing",
        "type": "generic",
        "default": "cubic-bezier(0.4, 0, 0.2, 1)"
      },
      {
        "id": "nc-rating-sentiment-low",
        "label": "Sentiment Low",
        "type": "color",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-rating-sentiment-mid",
        "label": "Sentiment Mid",
        "type": "color",
        "ref": "feedback-warning"
      },
      {
        "id": "nc-rating-sentiment-high",
        "label": "Sentiment High",
        "type": "color",
        "ref": "feedback-success"
      },
      {
        "id": "nc-rating-stagger-delay",
        "label": "Stagger Delay",
        "type": "duration",
        "default": "30ms"
      },
      {
        "id": "nc-rating-bounce-scale",
        "label": "Bounce Scale",
        "type": "generic",
        "default": "1.25"
      }
    ],
    "subGroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-rating-size",
          "nc-rating-gap"
        ]
      },
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-rating-color-active",
          "nc-rating-color-inactive",
          "nc-rating-hover-color"
        ]
      },
      {
        "id": "disabled",
        "label": "Disabled",
        "tokenIds": [
          "nc-rating-disabled-opacity"
        ]
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-rating-touch-padding"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-rating-count-color",
          "nc-rating-error-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-rating-transition-duration",
          "nc-rating-transition-timing",
          "nc-rating-stagger-delay",
          "nc-rating-bounce-scale"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-rating-sentiment-low",
          "nc-rating-sentiment-mid",
          "nc-rating-sentiment-high"
        ]
      }
    ]
  },
  {
    "id": "search",
    "label": "Search",
    "icon": "search",
    "tokens": [
      {
        "id": "nc-search-width",
        "label": "Width",
        "type": "size",
        "default": "320px"
      },
      {
        "id": "nc-search-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "100%"
      },
      {
        "id": "nc-search-results-bg",
        "label": "Results Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-search-results-border",
        "label": "Results Border",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-search-results-border-width",
        "label": "Results Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-search-results-radius",
        "label": "Results Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-search-results-shadow",
        "label": "Results Shadow",
        "type": "shadow",
        "default": "var(--nc-dropdown-shadow)"
      },
      {
        "id": "nc-search-results-max-height",
        "label": "Results Max Height",
        "type": "size",
        "default": "400px"
      },
      {
        "id": "nc-search-results-padding",
        "label": "Results Padding",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-search-results-z-index",
        "label": "Results Z-Index",
        "type": "other",
        "default": "var(--fnd-z-dropdown)"
      },
      {
        "id": "nc-search-results-animation",
        "label": "Results Animation Duration",
        "type": "other",
        "default": "var(--fnd-motion-duration-150)"
      },
      {
        "id": "nc-search-item-height",
        "label": "Item Height",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      },
      {
        "id": "nc-search-item-padding",
        "label": "Item Padding",
        "type": "size",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-search-item-radius",
        "label": "Item Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-search-item-color",
        "label": "Item Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-search-item-bg-hover",
        "label": "Item Hover Background",
        "type": "color",
        "default": "var(--fnd-color-background-hover)"
      },
      {
        "id": "nc-search-item-icon-size",
        "label": "Item Icon Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-search-item-icon-color",
        "label": "Item Icon Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-search-item-gap",
        "label": "Item Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-search-item-font-size",
        "label": "Item Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-search-highlight-bg",
        "label": "Highlight Background",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-feedback-warning) 30%, transparent)"
      },
      {
        "id": "nc-search-highlight-color",
        "label": "Highlight Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-search-group-label-color",
        "label": "Group Label Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-search-group-label-size",
        "label": "Group Label Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-search-group-label-weight",
        "label": "Group Label Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-search-group-label-padding",
        "label": "Group Label Padding",
        "type": "size",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-search-shortcut-color",
        "label": "Shortcut Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-search-shortcut-size",
        "label": "Shortcut Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-search-input-radius",
        "label": "Input Radius",
        "type": "radius",
        "default": "var(--nc-input-radius)"
      },
      {
        "id": "nc-search-input-height",
        "label": "Input Height",
        "type": "size",
        "default": "var(--nc-input-height-md)"
      },
      {
        "id": "nc-search-scope-bg",
        "label": "Scope BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-search-scope-color",
        "label": "Scope Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-search-scope-border",
        "label": "Scope Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-search-scope-radius",
        "label": "Scope Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-search-scope-font-size",
        "label": "Scope Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-search-scope-padding",
        "label": "Scope Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-01) var(--fnd-spacing-02)"
      },
      {
        "id": "nc-search-scope-gap",
        "label": "Scope Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-search-minimal-bg",
        "label": "Minimal BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-search-minimal-border",
        "label": "Minimal Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-search-minimal-border-focus",
        "label": "Minimal Border Focus",
        "type": "color",
        "ref": "interactive-focus"
      },
      {
        "id": "nc-search-xl-height",
        "label": "XL Height",
        "type": "size",
        "default": "64px"
      },
      {
        "id": "nc-search-xl-font-size",
        "label": "XL Font Size",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-search-xl-icon-size",
        "label": "XL Icon Size",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-search-xl-radius",
        "label": "XL Radius",
        "type": "radius",
        "default": "var(--nc-input-radius)"
      },
      {
        "id": "nc-search-xl-shadow",
        "label": "XL Shadow",
        "type": "color",
        "default": "var(--fnd-elevation-floating)"
      },
      {
        "id": "nc-search-command-max-width",
        "label": "Command Max Width",
        "type": "size",
        "default": "640px"
      },
      {
        "id": "nc-search-command-shadow",
        "label": "Command Shadow",
        "type": "color",
        "default": "var(--nc-dialog-shadow)"
      },
      {
        "id": "nc-search-command-radius",
        "label": "Command Radius",
        "type": "radius",
        "default": "var(--nc-input-radius)"
      },
      {
        "id": "nc-search-command-overlay-bg",
        "label": "Command Overlay BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-primary) 40%, transparent)"
      },
      {
        "id": "nc-search-ghost-color",
        "label": "Ghost Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-search-clear-size",
        "label": "Clear Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-search-clear-color",
        "label": "Clear Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-search-backdrop-bg",
        "label": "Backdrop BG",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-search-backdrop-opacity",
        "label": "Backdrop Opacity",
        "type": "opacity",
        "default": "0.35"
      },
      {
        "id": "nc-search-mobile-header-height",
        "label": "Mobile Header Height",
        "type": "size",
        "default": "56px"
      },
      {
        "id": "nc-search-mobile-results-max-height",
        "label": "Mobile Results Max Height",
        "type": "size",
        "default": "calc(100dvh - 56px)"
      },
      {
        "id": "nc-search-mobile-bg",
        "label": "Mobile BG",
        "type": "color",
        "ref": "background-base"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-search-input-radius",
          "nc-search-input-height",
          "nc-search-scope-radius",
          "nc-search-scope-padding",
          "nc-search-scope-gap",
          "nc-search-xl-height",
          "nc-search-xl-icon-size",
          "nc-search-xl-radius",
          "nc-search-command-max-width",
          "nc-search-command-radius",
          "nc-search-clear-size",
          "nc-search-mobile-header-height",
          "nc-search-mobile-results-max-height"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-search-scope-font-size",
          "nc-search-xl-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-search-scope-bg",
          "nc-search-scope-color",
          "nc-search-scope-border",
          "nc-search-minimal-bg",
          "nc-search-minimal-border",
          "nc-search-minimal-border-focus",
          "nc-search-xl-shadow",
          "nc-search-command-shadow",
          "nc-search-command-overlay-bg",
          "nc-search-ghost-color",
          "nc-search-clear-color",
          "nc-search-backdrop-bg",
          "nc-search-mobile-bg"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-search-backdrop-opacity"
        ]
      }
    ]
  },
  {
    "id": "searchbar",
    "label": "Searchbar",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-searchbar-input-padding-left",
          "nc-searchbar-input-padding-right",
          "nc-searchbar-close-background",
          "nc-searchbar-input-radius",
          "nc-searchbar-input-border-width",
          "nc-searchbar-input-border",
          "nc-searchbar-input-border-focus",
          "nc-searchbar-input-bg",
          "nc-searchbar-input-color",
          "nc-searchbar-input-placeholder"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-searchbar-input-padding-left",
        "label": "Input Padding Left",
        "type": "spacing",
        "default": "40px"
      },
      {
        "id": "nc-searchbar-input-padding-right",
        "label": "Input Padding Right",
        "type": "spacing",
        "default": "80px"
      },
      {
        "id": "nc-searchbar-close-background",
        "label": "Close Background",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-searchbar-input-radius",
        "label": "Input Radius",
        "type": "radius",
        "default": "var(--nc-input-radius)"
      },
      {
        "id": "nc-searchbar-input-border-width",
        "label": "Input Border Width",
        "type": "size",
        "default": "var(--nc-input-border-width)"
      },
      {
        "id": "nc-searchbar-input-border",
        "label": "Input Border",
        "type": "color",
        "default": "var(--nc-input-border)"
      },
      {
        "id": "nc-searchbar-input-border-focus",
        "label": "Input Border Focus",
        "type": "color",
        "default": "var(--nc-input-border-focus)"
      },
      {
        "id": "nc-searchbar-input-bg",
        "label": "Input Background",
        "type": "color",
        "default": "var(--nc-input-bg)"
      },
      {
        "id": "nc-searchbar-input-color",
        "label": "Input Color",
        "type": "color",
        "default": "var(--nc-input-color)"
      },
      {
        "id": "nc-searchbar-input-placeholder",
        "label": "Input Placeholder",
        "type": "color",
        "default": "var(--nc-input-placeholder)"
      }
    ]
  },
  {
    "id": "section",
    "label": "Section",
    "icon": "section",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-section-padding-block",
          "nc-section-padding-block-sm",
          "nc-section-padding-block-lg",
          "nc-section-divider-width"
        ]
      },
      {
        "id": "surface",
        "label": "Surface",
        "tokenIds": [
          "nc-section-bg",
          "nc-section-color"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-section-accent-color-secondary",
          "nc-section-divider-color"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-section-divider-style"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-section-padding-block",
        "label": "Padding Block",
        "type": "size",
        "default": "clamp(2rem, 4vw, 6rem)"
      },
      {
        "id": "nc-section-padding-block-sm",
        "label": "Padding Block (Compact)",
        "type": "size",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-section-padding-block-lg",
        "label": "Padding Block (Spacious)",
        "type": "size",
        "default": "var(--fnd-spacing-13)"
      },
      {
        "id": "nc-section-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-section-color",
        "label": "Text Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-section-accent-color-secondary",
        "label": "Accent Color Secondary",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-on-interactive) 75%, transparent)"
      },
      {
        "id": "nc-section-divider-color",
        "label": "Divider Color",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-section-divider-width",
        "label": "Divider Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-section-divider-style",
        "label": "Divider Style",
        "type": "generic",
        "default": "solid"
      }
    ]
  },
  {
    "id": "section-header",
    "label": "Section Header",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-section-header-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-section-header-label-font-size",
          "nc-section-header-label-font-weight",
          "nc-section-header-label-letter-spacing",
          "nc-section-header-label-text-transform",
          "nc-section-header-title-font-size",
          "nc-section-header-title-font-weight",
          "nc-section-header-title-line-height",
          "nc-section-header-title-letter-spacing",
          "nc-section-header-subtitle-font-size",
          "nc-section-header-subtitle-line-height"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-section-header-label-color",
          "nc-section-header-title-color",
          "nc-section-header-subtitle-color"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-section-header-label-spacing",
          "nc-section-header-badges-spacing",
          "nc-section-header-title-spacing"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-section-header-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--nc-role-gap-content)"
      },
      {
        "id": "nc-section-header-label-font-size",
        "label": "Label Font Size",
        "type": "size",
        "default": "var(--nc-role-kicker)"
      },
      {
        "id": "nc-section-header-label-font-weight",
        "label": "Label Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-section-header-label-letter-spacing",
        "label": "Label Letter Spacing",
        "type": "size",
        "default": ".01em"
      },
      {
        "id": "nc-section-header-label-text-transform",
        "label": "Label Text Transform",
        "type": "size",
        "default": "none"
      },
      {
        "id": "nc-section-header-label-color",
        "label": "Label Color",
        "type": "color",
        "default": "var(--fnd-neutral-800)",
        "darkDefault": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-section-header-label-spacing",
        "label": "Label Spacing",
        "type": "generic",
        "default": "var(--nc-role-gap-tight)"
      },
      {
        "id": "nc-section-header-badges-spacing",
        "label": "Badges Spacing",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-section-header-title-font-size",
        "label": "Title Font Size",
        "type": "size",
        "default": "var(--nc-block-headline-size, var(--nc-type-heading-l-size))"
      },
      {
        "id": "nc-section-header-title-font-weight",
        "label": "Title Font Weight",
        "type": "fontWeight",
        "default": "var(--nc-block-headline-weight, var(--nc-type-heading-l-weight))"
      },
      {
        "id": "nc-section-header-title-line-height",
        "label": "Title Line Height",
        "type": "size",
        "default": "var(--nc-block-headline-lh, var(--nc-type-heading-l-lh))"
      },
      {
        "id": "nc-section-header-title-letter-spacing",
        "label": "Title Letter Spacing",
        "type": "size",
        "default": "var(--nc-block-headline-tracking, -0.015em)"
      },
      {
        "id": "nc-section-header-title-color",
        "label": "Title Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-section-header-title-spacing",
        "label": "Title Spacing",
        "type": "spacing",
        "default": "var(--nc-role-gap-medium)"
      },
      {
        "id": "nc-section-header-subtitle-font-size",
        "label": "Subtitle Font Size",
        "type": "size",
        "default": "var(--nc-block-lead-size, var(--fs-lg))"
      },
      {
        "id": "nc-section-header-subtitle-line-height",
        "label": "Subtitle Line Height",
        "type": "size",
        "default": "var(--nc-block-lead-lh, var(--lh-body))"
      },
      {
        "id": "nc-section-header-subtitle-color",
        "label": "Subtitle Color",
        "type": "color",
        "default": "var(--nc-block-lead-color, var(--fnd-color-text-secondary))"
      }
    ]
  },
  {
    "id": "segmented-control",
    "label": "Segmented Control",
    "icon": "layout-navbar",
    "tokens": [
      {
        "id": "nc-segmented-bg",
        "label": "Track BG",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-segmented-radius",
        "label": "Track Radius",
        "type": "size",
        "default": "var(--nc-button-radius-md)"
      },
      {
        "id": "nc-segmented-padding",
        "label": "Track Padding",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-segmented-gap",
        "label": "Track Gap",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-segmented-item-bg",
        "label": "Item BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-segmented-item-color",
        "label": "Item Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-segmented-item-radius",
        "label": "Item Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-segmented-item-bg-hover",
        "label": "Item BG Hover",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-segmented-item-color-hover",
        "label": "Item Color Hover",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-segmented-item-selected-bg",
        "label": "Selected BG",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-segmented-item-selected-color",
        "label": "Selected Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-segmented-item-selected-shadow",
        "label": "Selected Shadow",
        "type": "shadow",
        "default": "var(--fnd-elevation-base)"
      },
      {
        "id": "nc-segmented-item-disabled-color",
        "label": "Disabled Color",
        "type": "color",
        "default": "var(--fnd-color-text-disabled)"
      },
      {
        "id": "nc-segmented-item-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "number",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-segmented-transition-duration",
        "label": "Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-segmented-item-badge-bg",
        "label": "Nc Segmented Item Badge BG",
        "type": "color",
        "ref": "background-tertiary",
        "darkDefault": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-segmented-item-badge-color",
        "label": "Nc Segmented Item Badge Color",
        "type": "color",
        "ref": "text-secondary",
        "darkDefault": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-segmented-item-badge-bg-selected",
        "label": "Nc Segmented Item Badge BG Selected",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-primary) 12%, transparent)",
        "darkDefault": "color-mix(in srgb, var(--fnd-color-text-primary) 12%, transparent)"
      },
      {
        "id": "nc-segmented-item-badge-color-selected",
        "label": "Nc Segmented Item Badge Color Selected",
        "type": "color",
        "ref": "text-primary",
        "darkDefault": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-segmented-item-badge-radius",
        "label": "Nc Segmented Item Badge Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-segmented-item-badge-padding",
        "label": "Nc Segmented Item Badge Padding",
        "type": "spacing",
        "default": "0 var(--fnd-spacing-02)"
      },
      {
        "id": "nc-segmented-item-badge-font-size",
        "label": "Nc Segmented Item Badge Font Size",
        "type": "size",
        "default": "0.75em"
      },
      {
        "id": "nc-segmented-indicator-transition",
        "label": "Nc Segmented Indicator Transition",
        "type": "generic",
        "default": "var(--fnd-motion-duration-300)"
      }
    ],
    "subGroups": [
      {
        "id": "track",
        "label": "Track",
        "tokenIds": [
          "nc-segmented-bg",
          "nc-segmented-radius",
          "nc-segmented-padding",
          "nc-segmented-gap"
        ]
      },
      {
        "id": "item-default",
        "label": "Item Default",
        "tokenIds": [
          "nc-segmented-item-bg",
          "nc-segmented-item-color",
          "nc-segmented-item-radius"
        ]
      },
      {
        "id": "item-hover",
        "label": "Item Hover",
        "tokenIds": [
          "nc-segmented-item-bg-hover",
          "nc-segmented-item-color-hover"
        ]
      },
      {
        "id": "item-selected",
        "label": "Item Selected",
        "tokenIds": [
          "nc-segmented-item-selected-bg",
          "nc-segmented-item-selected-color",
          "nc-segmented-item-selected-shadow"
        ]
      },
      {
        "id": "item-disabled",
        "label": "Item Disabled",
        "tokenIds": [
          "nc-segmented-item-disabled-color",
          "nc-segmented-item-disabled-opacity"
        ]
      },
      {
        "id": "animation",
        "label": "Animation",
        "tokenIds": [
          "nc-segmented-transition-duration"
        ]
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-segmented-item-badge-radius",
          "nc-segmented-item-badge-padding"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-segmented-item-badge-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-segmented-item-badge-bg",
          "nc-segmented-item-badge-color",
          "nc-segmented-item-badge-bg-selected",
          "nc-segmented-item-badge-color-selected"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-segmented-indicator-transition"
        ]
      }
    ]
  },
  {
    "id": "select",
    "label": "Select",
    "icon": "select",
    "tokens": [
      {
        "id": "nc-select-indicator-size",
        "label": "Indicator Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-select-indicator-color",
        "label": "Indicator Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-select-padding-right",
        "label": "Padding Right",
        "type": "spacing",
        "ref": "spacing-08"
      },
      {
        "id": "nc-select-optgroup-font-weight",
        "label": "Optgroup Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-select-optgroup-padding-left",
        "label": "Optgroup Padding Left",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-select-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--nc-form-control-font-family)"
      }
    ],
    "subgroups": [
      {
        "id": "indicator",
        "label": "Indicator",
        "tokenIds": [
          "nc-select-indicator-size",
          "nc-select-indicator-color"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-select-padding-right",
          "nc-select-optgroup-padding-left"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-select-optgroup-font-weight",
          "nc-select-font-family"
        ]
      }
    ]
  },
  {
    "id": "shell",
    "label": "Shell",
    "icon": "components",
    "subgroups": [
      {
        "id": "linkbar",
        "label": "Linkbar",
        "tokenIds": [
          "nc-shell-linkbar-height",
          "nc-shell-linkbar-bg",
          "nc-shell-linkbar-color",
          "nc-shell-linkbar-border"
        ]
      },
      {
        "id": "sidebars",
        "label": "Sidebars",
        "tokenIds": [
          "nc-shell-sidebar-left-width",
          "nc-shell-sidebar-right-width",
          "nc-shell-sidebar-bg",
          "nc-shell-sidebar-border"
        ]
      },
      {
        "id": "footerbar",
        "label": "Footerbar",
        "tokenIds": [
          "nc-shell-footerbar-height",
          "nc-shell-footerbar-bg",
          "nc-shell-footerbar-color",
          "nc-shell-footerbar-border"
        ]
      },
      {
        "id": "content",
        "label": "Content Area",
        "tokenIds": [
          "nc-shell-content-max-width",
          "nc-shell-content-narrow",
          "nc-shell-content-padding"
        ]
      },
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-shell-linkbar-separator-background",
          "nc-shell-linkbar-separator-opacity",
          "nc-shell-linkbar-nc-button-xs-font-size",
          "nc-shell-linkbar-nc-button-xs-padding"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-shell-sidebar-left-width-narrow",
          "nc-shell-sidebar-left-width-wide",
          "nc-shell-sidebar-right-width-narrow",
          "nc-shell-sidebar-right-width-wide",
          "nc-shell-banner-padding"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-shell-banner-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-shell-skip-link-bg",
          "nc-shell-skip-link-color",
          "nc-shell-banner-bg",
          "nc-shell-banner-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-shell-z-footerbar",
          "nc-shell-z-navbar",
          "nc-shell-z-overlay",
          "nc-shell-z-drawer",
          "nc-shell-skip-link-z"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-shell-linkbar-height",
        "label": "Linkbar Height",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-shell-linkbar-bg",
        "label": "Linkbar BG",
        "type": "color",
        "ref": "layer-01"
      },
      {
        "id": "nc-shell-linkbar-color",
        "label": "Linkbar Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-shell-linkbar-border",
        "label": "Linkbar Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-shell-sidebar-left-width",
        "label": "Sidebar Left Width",
        "type": "size",
        "default": "260px"
      },
      {
        "id": "nc-shell-sidebar-right-width",
        "label": "Sidebar Right Width",
        "type": "size",
        "default": "260px"
      },
      {
        "id": "nc-shell-sidebar-bg",
        "label": "Sidebar BG",
        "type": "color",
        "ref": "layer-01"
      },
      {
        "id": "nc-shell-sidebar-border",
        "label": "Sidebar Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-shell-footerbar-height",
        "label": "Footerbar Height",
        "type": "size",
        "default": "36px"
      },
      {
        "id": "nc-shell-footerbar-bg",
        "label": "Footerbar BG",
        "type": "color",
        "ref": "layer-01"
      },
      {
        "id": "nc-shell-footerbar-color",
        "label": "Footerbar Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-shell-footerbar-border",
        "label": "Footerbar Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-shell-content-max-width",
        "label": "Content Max Width",
        "type": "size",
        "default": "1200px"
      },
      {
        "id": "nc-shell-content-narrow",
        "label": "Content Narrow",
        "type": "size",
        "default": "720px"
      },
      {
        "id": "nc-shell-content-padding",
        "label": "Content Padding",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-shell-sidebar-left-width-narrow",
        "label": "Sidebar Left Width Narrow",
        "type": "size",
        "default": "200px"
      },
      {
        "id": "nc-shell-sidebar-left-width-wide",
        "label": "Sidebar Left Width Wide",
        "type": "size",
        "default": "320px"
      },
      {
        "id": "nc-shell-sidebar-right-width-narrow",
        "label": "Sidebar Right Width Narrow",
        "type": "size",
        "default": "160px"
      },
      {
        "id": "nc-shell-sidebar-right-width-wide",
        "label": "Sidebar Right Width Wide",
        "type": "size",
        "default": "300px"
      },
      {
        "id": "nc-shell-z-footerbar",
        "label": "Z Footerbar",
        "type": "generic",
        "default": "var(--fnd-z-sticky)"
      },
      {
        "id": "nc-shell-z-navbar",
        "label": "Z Navbar",
        "type": "generic",
        "default": "var(--fnd-z-header)"
      },
      {
        "id": "nc-shell-z-overlay",
        "label": "Z Overlay",
        "type": "color",
        "default": "calc(var(--fnd-z-drawer) - 1)"
      },
      {
        "id": "nc-shell-z-drawer",
        "label": "Z Drawer",
        "type": "generic",
        "default": "var(--fnd-z-drawer)"
      },
      {
        "id": "nc-shell-skip-link-bg",
        "label": "Skip Link BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-shell-skip-link-color",
        "label": "Skip Link Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-shell-skip-link-z",
        "label": "Skip Link Z",
        "type": "generic",
        "default": "var(--fnd-z-skip-link)"
      },
      {
        "id": "nc-shell-banner-bg",
        "label": "Banner BG",
        "type": "color",
        "ref": "background-info"
      },
      {
        "id": "nc-shell-banner-color",
        "label": "Banner Color",
        "type": "color",
        "ref": "text-info"
      },
      {
        "id": "nc-shell-banner-padding",
        "label": "Banner Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-06)"
      },
      {
        "id": "nc-shell-banner-font-size",
        "label": "Banner Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      }
    ]
  },
  {
    "id": "shot",
    "label": "Shot (Medien)",
    "icon": "square",
    "subgroups": [
      {
        "id": "akzent",
        "label": "Akzent",
        "tokenIds": [
          "nc-shot-accent"
        ]
      },
      {
        "id": "rahmen",
        "label": "Browser-Rahmen",
        "tokenIds": [
          "nc-shot-frame-radius",
          "nc-shot-frame-shadow",
          "nc-shot-chrome-gap",
          "nc-shot-chrome-padding",
          "nc-shot-chrome-bg",
          "nc-shot-chrome-border",
          "nc-shot-chrome-dot-bg",
          "nc-shot-chrome-url-font-size",
          "nc-shot-chrome-url-font-family",
          "nc-shot-chrome-url-color",
          "nc-shot-chrome-url-bg",
          "nc-shot-chrome-url-radius",
          "nc-shot-chrome-url-padding"
        ]
      },
      {
        "id": "telefon",
        "label": "Telefon-Rahmen",
        "tokenIds": [
          "nc-shot-phone-bezel",
          "nc-shot-phone-radius",
          "nc-shot-phone-color",
          "nc-shot-phone-ratio"
        ]
      },
      {
        "id": "buehne",
        "label": "Bühne (Szene)",
        "tokenIds": [
          "nc-shot-stage-bg",
          "nc-shot-stage-window-bg",
          "nc-shot-stage-radius",
          "nc-shot-stage-padding",
          "nc-shot-stage-window-radius",
          "nc-shot-stage-ratio",
          "nc-shot-stage-ratio-wide",
          "nc-shot-stage-ratio-small"
        ]
      },
      {
        "id": "lupe",
        "label": "Lupe",
        "tokenIds": [
          "nc-shot-lens-border-width",
          "nc-shot-lens-shadow",
          "nc-shot-lens-bg"
        ]
      },
      {
        "id": "marker",
        "label": "Marker und Erklärung",
        "tokenIds": [
          "nc-shot-hotspot-size",
          "nc-shot-hotspot-bg",
          "nc-shot-hotspot-border-width",
          "nc-shot-hotspot-ping-color",
          "nc-shot-tip-width",
          "nc-shot-tip-bg",
          "nc-shot-tip-color",
          "nc-shot-tip-border-width",
          "nc-shot-tip-radius",
          "nc-shot-tip-padding",
          "nc-shot-tip-text-size",
          "nc-shot-tip-text-gap",
          "nc-shot-tip-title-gap",
          "nc-shot-tip-title-weight",
          "nc-shot-tip-media-radius"
        ]
      },
      {
        "id": "vergleich",
        "label": "Vergleich",
        "tokenIds": [
          "nc-shot-divider-width",
          "nc-shot-divider-shadow"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-shot-accent",
        "label": "Akzent",
        "type": "color",
        "default": "#37e93d"
      },
      {
        "id": "nc-shot-frame-radius",
        "label": "Rahmen — Radius",
        "type": "radius",
        "default": "14px"
      },
      {
        "id": "nc-shot-frame-shadow",
        "label": "Rahmen — Schatten",
        "type": "shadow",
        "default": "var(--fnd-shadow-lg)"
      },
      {
        "id": "nc-shot-chrome-gap",
        "label": "Leiste — Abstand",
        "type": "spacing",
        "default": ".5rem"
      },
      {
        "id": "nc-shot-chrome-padding",
        "label": "Leiste — Innenabstand",
        "type": "spacing",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-shot-chrome-bg",
        "label": "Leiste — Fläche",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-shot-chrome-border",
        "label": "Leiste — Linie",
        "type": "color",
        "default": "var(--fnd-color-border-hairline)"
      },
      {
        "id": "nc-shot-chrome-dot-bg",
        "label": "Leiste — Punkte",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-shot-chrome-url-font-size",
        "label": "Adresse — Schriftgröße",
        "type": "size",
        "default": ".62rem"
      },
      {
        "id": "nc-shot-chrome-url-font-family",
        "label": "Adresse — Schrift",
        "type": "fontFamily",
        "default": "ui-monospace, Menlo, monospace"
      },
      {
        "id": "nc-shot-chrome-url-color",
        "label": "Adresse — Text",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-shot-chrome-url-bg",
        "label": "Adresse — Fläche",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-shot-chrome-url-radius",
        "label": "Adresse — Radius",
        "type": "radius",
        "default": "6px"
      },
      {
        "id": "nc-shot-chrome-url-padding",
        "label": "Adresse — Innenabstand",
        "type": "spacing",
        "default": ".25rem .8rem"
      },
      {
        "id": "nc-shot-phone-bezel",
        "label": "Telefon — Randbreite",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-shot-phone-radius",
        "label": "Telefon — Ecken",
        "type": "radius",
        "default": "calc(var(--fnd-radius-4xl) * 2)"
      },
      {
        "id": "nc-shot-phone-color",
        "label": "Telefon — Farbe",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-shot-phone-ratio",
        "label": "Telefon — Seitenverhältnis",
        "type": "number",
        "default": "9 / 19.5"
      },
      {
        "id": "nc-shot-stage-bg",
        "label": "Bühne — Fläche",
        "type": "color",
        "default": "var(--fnd-neutral-800)"
      },
      {
        "id": "nc-shot-stage-window-bg",
        "label": "Bühne — Fensterfläche",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-shot-stage-radius",
        "label": "Bühne — Radius",
        "type": "size",
        "default": "clamp(1rem, .8rem + 1vw, 2rem)"
      },
      {
        "id": "nc-shot-stage-padding",
        "label": "Bühne — Innenabstand",
        "type": "size",
        "default": "clamp(1.25rem, .75rem + 2vw, 3rem)"
      },
      {
        "id": "nc-shot-stage-window-radius",
        "label": "Bühne — Fensterradius",
        "type": "size",
        "default": "clamp(.5rem, .4rem + .5vw, 1rem)"
      },
      {
        "id": "nc-shot-stage-ratio",
        "label": "Bühne — Format",
        "type": "number",
        "default": "4 / 3"
      },
      {
        "id": "nc-shot-stage-ratio-wide",
        "label": "Bühne — Format breit",
        "type": "number",
        "default": "25 / 11"
      },
      {
        "id": "nc-shot-stage-ratio-small",
        "label": "Bühne — Format Handy",
        "type": "number",
        "default": "4 / 5"
      },
      {
        "id": "nc-shot-lens-border-width",
        "label": "Lupe — Rand",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-shot-lens-shadow",
        "label": "Lupe — Schatten",
        "type": "shadow",
        "default": "0 10px 40px rgba(0, 0, 0, .6)"
      },
      {
        "id": "nc-shot-lens-bg",
        "label": "Lupe — Fläche",
        "type": "color",
        "default": "#060c12"
      },
      {
        "id": "nc-shot-hotspot-size",
        "label": "Marker — Größe",
        "type": "size",
        "default": "22px"
      },
      {
        "id": "nc-shot-hotspot-bg",
        "label": "Marker — Fläche",
        "type": "color",
        "default": "rgba(55, 233, 61, .25)"
      },
      {
        "id": "nc-shot-hotspot-border-width",
        "label": "Marker — Rand",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-shot-hotspot-ping-color",
        "label": "Marker — Puls",
        "type": "color",
        "default": "rgba(55, 233, 61, .4)"
      },
      {
        "id": "nc-shot-tip-width",
        "label": "Erklärung — Breite",
        "type": "size",
        "default": "240px"
      },
      {
        "id": "nc-shot-tip-bg",
        "label": "Erklärung — Fläche",
        "type": "color",
        "default": "#0c151e"
      },
      {
        "id": "nc-shot-tip-color",
        "label": "Erklärung — Text",
        "type": "color",
        "default": "#eafff0"
      },
      {
        "id": "nc-shot-tip-border-width",
        "label": "Erklärung — Rand",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-shot-tip-radius",
        "label": "Erklärung — Radius",
        "type": "radius",
        "default": "10px"
      },
      {
        "id": "nc-shot-tip-padding",
        "label": "Erklärung — Innenabstand",
        "type": "spacing",
        "default": ".6rem"
      },
      {
        "id": "nc-shot-tip-text-size",
        "label": "Erklärung — Schriftgröße",
        "type": "size",
        "default": ".72rem"
      },
      {
        "id": "nc-shot-tip-text-gap",
        "label": "Erklärung — Abstand Text",
        "type": "spacing",
        "default": ".5rem"
      },
      {
        "id": "nc-shot-tip-title-gap",
        "label": "Erklärung — Abstand Titel",
        "type": "spacing",
        "default": ".25rem"
      },
      {
        "id": "nc-shot-tip-title-weight",
        "label": "Erklärung — Titel-Gewicht",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-shot-tip-media-radius",
        "label": "Erklärung — Radius Bild",
        "type": "radius",
        "default": "6px"
      },
      {
        "id": "nc-shot-divider-width",
        "label": "Vergleich — Linienbreite",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-shot-divider-shadow",
        "label": "Vergleich — Leuchten",
        "type": "shadow",
        "default": "0 0 12px rgba(55, 233, 61, .8)"
      }
    ]
  },
  {
    "id": "sidebar",
    "label": "Sidebar",
    "icon": "layout-sidebar-left-collapse",
    "tokens": [
      {
        "id": "nc-sidebar-width",
        "label": "Width",
        "type": "size",
        "default": "260px"
      },
      {
        "id": "nc-sidebar-width-collapsed",
        "label": "Width Collapsed",
        "type": "size",
        "default": "56px"
      },
      {
        "id": "nc-sidebar-bg",
        "label": "Background",
        "type": "color",
        "default": "var(--fnd-color-layer-01)"
      },
      {
        "id": "nc-sidebar-border",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-sidebar-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-sidebar-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-sidebar-z-index",
        "label": "Z-Index",
        "type": "other",
        "default": "var(--fnd-z-sidebar)"
      },
      {
        "id": "nc-sidebar-item-height",
        "label": "Item Height",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      },
      {
        "id": "nc-sidebar-item-padding",
        "label": "Item Padding",
        "type": "size",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-sidebar-item-radius",
        "label": "Item Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-sidebar-item-gap",
        "label": "Item Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-sidebar-item-color",
        "label": "Item Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-sidebar-item-color-hover",
        "label": "Item Hover Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-sidebar-item-bg-hover",
        "label": "Item Hover Background",
        "type": "color",
        "default": "var(--fnd-color-background-hover)"
      },
      {
        "id": "nc-sidebar-item-bg-active",
        "label": "Item Active Background",
        "type": "color",
        "default": "var(--fnd-color-background-active)"
      },
      {
        "id": "nc-sidebar-item-color-active",
        "label": "Item Active Color",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-sidebar-item-font-size",
        "label": "Item Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-sidebar-item-font-weight",
        "label": "Item Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-sidebar-item-icon-size",
        "label": "Item Icon Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-sidebar-group-label-color",
        "label": "Group Label Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-sidebar-group-label-size",
        "label": "Group Label Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-sidebar-group-label-weight",
        "label": "Group Label Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-sidebar-group-label-padding",
        "label": "Group Label Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-03) var(--fnd-spacing-01)"
      },
      {
        "id": "nc-sidebar-group-gap",
        "label": "Group Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-sidebar-nested-indent",
        "label": "Nested Indent",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-sidebar-badge-size",
        "label": "Badge Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-sidebar-badge-font-size",
        "label": "Badge Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-sidebar-badge-bg",
        "label": "Badge Background",
        "type": "color",
        "default": "var(--fnd-color-feedback-danger)"
      },
      {
        "id": "nc-sidebar-badge-color",
        "label": "Badge Color",
        "type": "color",
        "default": "var(--fnd-color-on-danger)"
      },
      {
        "id": "nc-sidebar-badge-radius",
        "label": "Badge Radius",
        "type": "size",
        "default": "var(--fnd-radius-full)"
      }
    ],
    "subgroups": []
  },
  {
    "id": "skeleton",
    "label": "Skeleton",
    "icon": "layout-board",
    "tokens": [
      {
        "id": "nc-skeleton-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-skeleton"
      },
      {
        "id": "nc-skeleton-shimmer",
        "label": "Shimmer",
        "type": "color",
        "ref": "background-skeleton-element"
      },
      {
        "id": "nc-skeleton-radius",
        "label": "Radius",
        "type": "border-radius",
        "ref": "radius-sm"
      },
      {
        "id": "nc-skeleton-radius-circle",
        "label": "Radius Circle",
        "type": "border-radius",
        "ref": "radius-full"
      },
      {
        "id": "nc-skeleton-duration",
        "label": "Duration",
        "type": "duration",
        "ref": "motion-duration-1000"
      },
      {
        "id": "nc-skeleton-ease",
        "label": "Easing",
        "type": "string",
        "default": "var(--fnd-motion-ease-focused)"
      },
      {
        "id": "nc-skeleton-height-xs",
        "label": "Height XS",
        "type": "size",
        "ref": "spacing-03"
      },
      {
        "id": "nc-skeleton-height-sm",
        "label": "Height SM",
        "type": "size",
        "ref": "spacing-04"
      },
      {
        "id": "nc-skeleton-height-md",
        "label": "Height MD",
        "type": "size",
        "ref": "spacing-06"
      },
      {
        "id": "nc-skeleton-height-lg",
        "label": "Height LG",
        "type": "size",
        "ref": "spacing-09"
      }
    ],
    "subgroups": [
      {
        "id": "appearance",
        "label": "Appearance",
        "tokenIds": [
          "nc-skeleton-bg",
          "nc-skeleton-shimmer",
          "nc-skeleton-radius",
          "nc-skeleton-radius-circle"
        ]
      },
      {
        "id": "sizing",
        "label": "Sizing",
        "tokenIds": [
          "nc-skeleton-height-xs",
          "nc-skeleton-height-sm",
          "nc-skeleton-height-md",
          "nc-skeleton-height-lg"
        ]
      },
      {
        "id": "animation",
        "label": "Animation",
        "tokenIds": [
          "nc-skeleton-duration",
          "nc-skeleton-ease"
        ]
      }
    ]
  },
  {
    "id": "solution-tabs",
    "label": "Solution Tabs",
    "icon": "layout-navbar",
    "subgroups": [
      {
        "id": "layout",
        "label": "Layout & Surface",
        "tokenIds": [
          "nc-solution-tabs-border",
          "nc-solution-tabs-visual-bg"
        ]
      },
      {
        "id": "tabs",
        "label": "Tabs & Autoplay",
        "tokenIds": [
          "nc-solution-tabs-tab-color",
          "nc-solution-tabs-tab-color-active",
          "nc-solution-tabs-autoplay-duration"
        ]
      },
      {
        "id": "accent",
        "label": "Accent & Text",
        "tokenIds": [
          "nc-solution-tabs-accent-default",
          "nc-solution-tabs-title",
          "nc-solution-tabs-text"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-solution-tabs-tab-bg-strength",
          "nc-solution-tabs-tab-bg-strength-hover",
          "nc-solution-tabs-tab-color-hover"
        ]
      },
      {
        "id": "autoplay-knopf",
        "label": "Pause-Knopf",
        "tokenIds": [
          "nc-solution-tabs-autoplay-min-size",
          "nc-solution-tabs-autoplay-padding-inline",
          "nc-solution-tabs-autoplay-gap",
          "nc-solution-tabs-autoplay-radius",
          "nc-solution-tabs-autoplay-font-size",
          "nc-solution-tabs-autoplay-icon-size",
          "nc-solution-tabs-autoplay-margin-block",
          "nc-solution-tabs-autoplay-color",
          "nc-solution-tabs-autoplay-color-hover",
          "nc-solution-tabs-autoplay-border",
          "nc-solution-tabs-autoplay-bg-hover"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-solution-tabs-border",
        "label": "Border",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-inverse) 14%, transparent)"
      },
      {
        "id": "nc-solution-tabs-visual-bg",
        "label": "Visual Bg",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-inverse) 7%, var(--fnd-color-always-dark))"
      },
      {
        "id": "nc-solution-tabs-tab-color",
        "label": "Tab Color",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-inverse) 58%, transparent)"
      },
      {
        "id": "nc-solution-tabs-tab-color-active",
        "label": "Tab Color Active",
        "type": "color",
        "default": "var(--fnd-color-text-inverse)"
      },
      {
        "id": "nc-solution-tabs-autoplay-duration",
        "label": "Autoplay Duration",
        "type": "time",
        "default": "7s"
      },
      {
        "id": "nc-solution-tabs-accent-default",
        "label": "Accent Default",
        "type": "color",
        "default": "var(--fnd-color-text-accent)"
      },
      {
        "id": "nc-solution-tabs-title",
        "label": "Title",
        "type": "color",
        "default": "var(--fnd-color-text-inverse)"
      },
      {
        "id": "nc-solution-tabs-text",
        "label": "Text",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-text-inverse) 74%, transparent)"
      },
      {
        "id": "nc-solution-tabs-tab-bg-strength",
        "label": "Tab BG Strength",
        "type": "color",
        "default": "30%"
      },
      {
        "id": "nc-solution-tabs-tab-bg-strength-hover",
        "label": "Tab BG Strength Hover",
        "type": "color",
        "default": "45%"
      },
      {
        "id": "nc-solution-tabs-tab-color-hover",
        "label": "Tab Color Hover",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-solution-tabs-autoplay-min-size",
        "label": "Autoplay Min Size",
        "type": "size",
        "default": "2.5rem"
      },
      {
        "id": "nc-solution-tabs-autoplay-padding-inline",
        "label": "Autoplay Padding Inline",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-solution-tabs-autoplay-gap",
        "label": "Autoplay Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-solution-tabs-autoplay-radius",
        "label": "Autoplay Radius",
        "type": "border-radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-solution-tabs-autoplay-font-size",
        "label": "Autoplay Font Size",
        "type": "size",
        "default": "var(--nc-type-label-size)"
      },
      {
        "id": "nc-solution-tabs-autoplay-icon-size",
        "label": "Autoplay Icon Size",
        "type": "size",
        "default": "1rem"
      },
      {
        "id": "nc-solution-tabs-autoplay-margin-block",
        "label": "Autoplay Margin Block",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-solution-tabs-autoplay-color",
        "label": "Autoplay Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-solution-tabs-autoplay-color-hover",
        "label": "Autoplay Color Hover",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-solution-tabs-autoplay-border",
        "label": "Autoplay Border",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-solution-tabs-autoplay-bg-hover",
        "label": "Autoplay Bg Hover",
        "type": "color",
        "ref": "text-primary"
      }
    ]
  },
  {
    "id": "spinner",
    "label": "Spinner",
    "icon": "loader",
    "tokens": [
      {
        "id": "nc-spinner-color",
        "label": "Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-spinner-track-color",
        "label": "Track Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-spinner-duration",
        "label": "Duration",
        "type": "duration",
        "default": "700ms"
      },
      {
        "id": "nc-spinner-ease",
        "label": "Easing",
        "type": "string",
        "default": "var(--fnd-motion-ease-informative)"
      },
      {
        "id": "nc-spinner-size-xs",
        "label": "Size XS",
        "type": "size",
        "ref": "spacing-04"
      },
      {
        "id": "nc-spinner-size-sm",
        "label": "Size SM",
        "type": "size",
        "ref": "spacing-05"
      },
      {
        "id": "nc-spinner-size-md",
        "label": "Size MD",
        "type": "size",
        "ref": "spacing-06"
      },
      {
        "id": "nc-spinner-size-lg",
        "label": "Size LG",
        "type": "size",
        "ref": "spacing-08"
      },
      {
        "id": "nc-spinner-size-xl",
        "label": "Size XL",
        "type": "size",
        "ref": "spacing-10"
      },
      {
        "id": "nc-spinner-border-width-xs",
        "label": "Border XS",
        "type": "size",
        "ref": "border-width-xs"
      },
      {
        "id": "nc-spinner-border-width-sm",
        "label": "Border SM",
        "type": "size",
        "ref": "border-width-sm"
      },
      {
        "id": "nc-spinner-border-width-md",
        "label": "Border MD",
        "type": "size",
        "ref": "border-width-sm"
      },
      {
        "id": "nc-spinner-border-width-lg",
        "label": "Border LG",
        "type": "size",
        "ref": "border-width-md"
      },
      {
        "id": "nc-spinner-border-width-xl",
        "label": "Border XL",
        "type": "size",
        "ref": "border-width-md"
      }
    ],
    "subgroups": [
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-spinner-color",
          "nc-spinner-track-color"
        ]
      },
      {
        "id": "sizing",
        "label": "Sizing",
        "tokenIds": [
          "nc-spinner-size-xs",
          "nc-spinner-size-sm",
          "nc-spinner-size-md",
          "nc-spinner-size-lg",
          "nc-spinner-size-xl"
        ]
      },
      {
        "id": "border",
        "label": "Border Width",
        "tokenIds": [
          "nc-spinner-border-width-xs",
          "nc-spinner-border-width-sm",
          "nc-spinner-border-width-md",
          "nc-spinner-border-width-lg",
          "nc-spinner-border-width-xl"
        ]
      },
      {
        "id": "animation",
        "label": "Animation",
        "tokenIds": [
          "nc-spinner-duration",
          "nc-spinner-ease"
        ]
      }
    ]
  },
  {
    "id": "status",
    "label": "Status",
    "icon": "point",
    "tokens": [
      {
        "id": "nc-status-size-xs",
        "label": "Size XS",
        "type": "size",
        "default": "6px"
      },
      {
        "id": "nc-status-size-sm",
        "label": "Size SM",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-status-size-md",
        "label": "Size MD",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-status-ring-width",
        "label": "Ring Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-status-ring-color",
        "label": "Ring Color",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-status-online",
        "label": "Online",
        "type": "color",
        "ref": "feedback-success"
      },
      {
        "id": "nc-status-offline",
        "label": "Offline",
        "type": "color",
        "ref": "text-disabled"
      },
      {
        "id": "nc-status-busy",
        "label": "Busy",
        "type": "color",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-status-away",
        "label": "Away",
        "type": "color",
        "ref": "feedback-warning"
      },
      {
        "id": "nc-status-neutral",
        "label": "Neutral",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-status-pulse-duration",
        "label": "Pulse Duration",
        "type": "size",
        "default": "1000ms"
      }
    ],
    "subgroups": []
  },
  {
    "id": "stepper",
    "label": "Stepper",
    "icon": "plus-minus",
    "tokens": [
      {
        "id": "nc-stepper-button-size",
        "label": "Button Size",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-stepper-button-radius",
        "label": "Button Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-stepper-button-bg",
        "label": "Button Background",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-stepper-button-bg-hover",
        "label": "Button Hover Background",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-stepper-button-color",
        "label": "Button Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-stepper-input-width",
        "label": "Input Width",
        "type": "size",
        "default": "64px"
      }
    ],
    "subgroups": []
  },
  {
    "id": "story-gallery",
    "label": "Story Gallery",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-story-gallery-paddle-disabled-opacity",
          "nc-story-gallery-cursor-paddle-is-visible-opacity"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-story-gallery-card-height",
          "nc-story-gallery-card-height-mobile",
          "nc-story-gallery-peek-mobile",
          "nc-story-gallery-ratio-min",
          "nc-story-gallery-ratio-min-mobile",
          "nc-story-gallery-ratio-max",
          "nc-story-gallery-caption-max-width",
          "nc-story-gallery-gap",
          "nc-story-gallery-gap-mobile",
          "nc-story-gallery-caption-gap",
          "nc-story-gallery-title-gap",
          "nc-story-gallery-radius",
          "nc-story-gallery-title-size",
          "nc-story-gallery-desc-size",
          "nc-story-gallery-paddle-size",
          "nc-story-gallery-fade-width",
          "nc-story-gallery-edge-width",
          "nc-story-gallery-card-height-min",
          "nc-story-gallery-card-height-sm",
          "nc-story-gallery-card-height-md",
          "nc-story-gallery-card-height-lg",
          "nc-story-gallery-card-height-xl",
          "nc-story-gallery-text-reserve",
          "nc-story-gallery-card-min-width",
          "nc-story-gallery-title-size-min",
          "nc-story-gallery-desc-size-min",
          "nc-story-gallery-caption-gap-min",
          "nc-story-gallery-title-gap-min",
          "nc-story-gallery-footer-spacing-min"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-story-gallery-title-weight",
          "nc-story-gallery-title-line-height",
          "nc-story-gallery-desc-line-height"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-story-gallery-title-color",
          "nc-story-gallery-desc-color",
          "nc-story-gallery-paddle-color",
          "nc-story-gallery-paddle-bg",
          "nc-story-gallery-paddle-shadow"
        ]
      },
      {
        "id": "stage",
        "label": "Medienfläche",
        "tokenIds": [
          "nc-story-gallery-stage-bg",
          "nc-story-gallery-stage-bg-akzent",
          "nc-story-gallery-stage-bg-neutral",
          "nc-story-gallery-stage-bg-hell",
          "nc-story-gallery-stage-bg-dunkel",
          "nc-story-gallery-stage-padding",
          "nc-story-gallery-stage-radius",
          "nc-story-gallery-stage-shadow"
        ]
      },
      {
        "id": "head",
        "label": "Kopf",
        "tokenIds": [
          "nc-story-gallery-head-title-size",
          "nc-story-gallery-head-gap",
          "nc-story-gallery-content-max-width"
        ]
      },
      {
        "id": "footer",
        "label": "Fußleiste",
        "tokenIds": [
          "nc-story-gallery-footer-spacing",
          "nc-story-gallery-footer-gap",
          "nc-story-gallery-progress-height",
          "nc-story-gallery-progress-track",
          "nc-story-gallery-progress-bar"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-story-gallery-paddle-disabled-opacity",
        "label": "Pfeile – Deckkraft gesperrt",
        "type": "opacity",
        "default": "0.3"
      },
      {
        "id": "nc-story-gallery-cursor-paddle-is-visible-opacity",
        "label": "Mauspfeil – Deckkraft (Endlos-Modus)",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-story-gallery-card-height",
        "label": "Kartenhöhe",
        "type": "size",
        "default": "420px"
      },
      {
        "id": "nc-story-gallery-gap",
        "label": "Kartenabstand",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-story-gallery-radius",
        "label": "Ecken der Medienfläche",
        "type": "radius",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-story-gallery-title-size",
        "label": "Titelgröße",
        "type": "size",
        "default": "var(--nc-role-block)"
      },
      {
        "id": "nc-story-gallery-title-weight",
        "label": "Titelgewicht",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-story-gallery-title-color",
        "label": "Titelfarbe",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-story-gallery-desc-size",
        "label": "Textgröße",
        "type": "size",
        "default": "var(--nc-role-text)"
      },
      {
        "id": "nc-story-gallery-desc-color",
        "label": "Textfarbe",
        "type": "color",
        "default": "color-mix(in oklab, var(--fnd-color-text-primary) 45%, var(--fnd-color-text-secondary))"
      },
      {
        "id": "nc-story-gallery-paddle-size",
        "label": "Pfeilgröße",
        "type": "size",
        "default": "44px"
      },
      {
        "id": "nc-story-gallery-paddle-bg",
        "label": "Pfeilfläche",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-story-gallery-paddle-shadow",
        "label": "Pfeilschatten",
        "type": "color",
        "default": "var(--fnd-shadow-md)"
      },
      {
        "id": "nc-story-gallery-gap-mobile",
        "label": "Kartenabstand (Handy)",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-story-gallery-card-height-mobile",
        "label": "Kartenhöhe (Handy)",
        "type": "size",
        "default": "280px"
      },
      {
        "id": "nc-story-gallery-peek-mobile",
        "label": "Nächste Karte sichtbar (Handy)",
        "type": "size",
        "default": "var(--fnd-size-xs)"
      },
      {
        "id": "nc-story-gallery-ratio-min-mobile",
        "label": "Schmalstes Kartenformat (Handy)",
        "type": "number",
        "default": "1"
      },
      {
        "id": "nc-story-gallery-fade-width",
        "label": "Sanfter Rand – Breite",
        "type": "size",
        "default": "clamp(24px, 4vw, 64px)"
      },
      {
        "id": "nc-story-gallery-edge-width",
        "label": "Randfläche zum Blättern – Breite (Endlos-Modus)",
        "type": "size",
        "default": "clamp(4.5rem, 8vw, 10rem)"
      },
      {
        "id": "nc-story-gallery-card-height-min",
        "label": "Kartenhöhe – Mindestwert",
        "type": "size",
        "default": "300px"
      },
      {
        "id": "nc-story-gallery-card-height-sm",
        "label": "Kartenhöhe – höchstens ab 769 px",
        "type": "size",
        "default": "340px"
      },
      {
        "id": "nc-story-gallery-card-height-md",
        "label": "Kartenhöhe – höchstens ab 960 px",
        "type": "size",
        "default": "400px"
      },
      {
        "id": "nc-story-gallery-card-height-lg",
        "label": "Kartenhöhe – höchstens ab 1200 px",
        "type": "size",
        "default": "460px"
      },
      {
        "id": "nc-story-gallery-card-height-xl",
        "label": "Kartenhöhe – höchstens ab 1600 px",
        "type": "size",
        "default": "520px"
      },
      {
        "id": "nc-story-gallery-text-reserve",
        "label": "Platz für Text und Leiste",
        "type": "size",
        "default": "400px"
      },
      {
        "id": "nc-story-gallery-card-min-width",
        "label": "Kartenbreite – Mindestwert",
        "type": "size",
        "default": "20rem"
      },
      {
        "id": "nc-story-gallery-title-size-min",
        "label": "Titelgröße – Mindestwert",
        "type": "size",
        "default": "1.125rem"
      },
      {
        "id": "nc-story-gallery-desc-size-min",
        "label": "Textgröße – Mindestwert",
        "type": "size",
        "default": "0.9375rem"
      },
      {
        "id": "nc-story-gallery-caption-gap-min",
        "label": "Abstand Bild zu Titel – Mindestwert",
        "type": "spacing",
        "default": "10px"
      },
      {
        "id": "nc-story-gallery-title-gap-min",
        "label": "Abstand Titel zu Text – Mindestwert",
        "type": "spacing",
        "default": "6px"
      },
      {
        "id": "nc-story-gallery-footer-spacing-min",
        "label": "Fußleiste – Abstand zur Galerie, Mindestwert",
        "type": "spacing",
        "default": "12px"
      },
      {
        "id": "nc-story-gallery-caption-gap",
        "label": "Abstand Bild zu Titel",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-story-gallery-title-gap",
        "label": "Abstand Titel zu Text",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-story-gallery-title-line-height",
        "label": "Zeilenhöhe Titel",
        "type": "generic",
        "default": "1.2"
      },
      {
        "id": "nc-story-gallery-desc-line-height",
        "label": "Zeilenhöhe Text",
        "type": "generic",
        "default": "1.55"
      },
      {
        "id": "nc-story-gallery-paddle-color",
        "label": "Pfeilfarbe",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-story-gallery-ratio-min",
        "label": "Schmalstes Kartenformat",
        "type": "number",
        "default": "0.75"
      },
      {
        "id": "nc-story-gallery-ratio-max",
        "label": "Breitestes Kartenformat",
        "type": "number",
        "default": "1.5"
      },
      {
        "id": "nc-story-gallery-caption-max-width",
        "label": "Spaltenbreite (Zeichen je Zeile)",
        "type": "size",
        "default": "100%"
      },
      {
        "id": "nc-story-gallery-stage-bg",
        "label": "Medienfläche – Farbe (Vorgabe)",
        "type": "color",
        "default": "var(--nc-story-gallery-stage-bg-akzent)"
      },
      {
        "id": "nc-story-gallery-stage-bg-akzent",
        "label": "Fläche „Akzent“",
        "type": "color",
        "default": "color-mix(in oklab, var(--fnd-color-background-accent) 12%, var(--fnd-color-background-tertiary))"
      },
      {
        "id": "nc-story-gallery-stage-bg-neutral",
        "label": "Fläche „Neutral“",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-story-gallery-stage-bg-hell",
        "label": "Fläche „Hell“",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-story-gallery-stage-bg-dunkel",
        "label": "Fläche „Dunkel“",
        "type": "color",
        "default": "var(--fnd-neutral-800)"
      },
      {
        "id": "nc-story-gallery-stage-padding",
        "label": "Medienfläche – Innenabstand",
        "type": "spacing",
        "default": "var(--fnd-spacing-07)"
      },
      {
        "id": "nc-story-gallery-stage-radius",
        "label": "Bildschirm – Ecken oben",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-story-gallery-stage-shadow",
        "label": "Bildschirm – Schatten",
        "type": "shadow",
        "default": "var(--fnd-shadow-md)"
      },
      {
        "id": "nc-story-gallery-head-title-size",
        "label": "Kopf – Titelgröße",
        "type": "size",
        "default": "var(--nc-role-section)"
      },
      {
        "id": "nc-story-gallery-head-gap",
        "label": "Kopf – Abstand zur Galerie",
        "type": "spacing",
        "default": "var(--fnd-spacing-10)"
      },
      {
        "id": "nc-story-gallery-content-max-width",
        "label": "Inhaltsbreite bei voller Breite",
        "type": "size",
        "default": "var(--container-xwide, 1536px)"
      },
      {
        "id": "nc-story-gallery-footer-spacing",
        "label": "Fußleiste – Abstand zur Galerie",
        "type": "spacing",
        "default": "var(--fnd-spacing-07)"
      },
      {
        "id": "nc-story-gallery-footer-gap",
        "label": "Fußleiste – Abstand Balken zu Pfeilen",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-story-gallery-progress-height",
        "label": "Fortschritt – Stärke",
        "type": "size",
        "default": "var(--fnd-border-width-md)"
      },
      {
        "id": "nc-story-gallery-progress-track",
        "label": "Fortschritt – Spur",
        "type": "color",
        "default": "color-mix(in oklab, var(--fnd-color-text-primary) 15%, transparent)"
      },
      {
        "id": "nc-story-gallery-progress-bar",
        "label": "Fortschritt – Balken",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      }
    ]
  },
  {
    "id": "switch",
    "label": "Switch",
    "icon": "toggle-right",
    "tokens": [
      {
        "id": "nc-switch-width",
        "label": "Width",
        "type": "size",
        "default": "44px"
      },
      {
        "id": "nc-switch-height",
        "label": "Height",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-switch-radius",
        "label": "Radius",
        "type": "border-radius",
        "ref": "radius-full"
      },
      {
        "id": "nc-switch-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-switch-bg-hover",
        "label": "BG Hover",
        "type": "color",
        "ref": "border-primary"
      },
      {
        "id": "nc-switch-bg-checked",
        "label": "BG Checked",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-switch-thumb-size",
        "label": "Thumb Size",
        "type": "size",
        "default": "18px"
      },
      {
        "id": "nc-switch-thumb-color",
        "label": "Thumb Color",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-switch-thumb-offset",
        "label": "Thumb Offset",
        "type": "spacing",
        "default": "4px"
      },
      {
        "id": "nc-switch-disabled-bg",
        "label": "Disabled BG",
        "type": "color",
        "ref": "background-disabled"
      },
      {
        "id": "nc-switch-disabled-thumb",
        "label": "Disabled Thumb",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-switch-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "ref": "opacity-disabled"
      },
      {
        "id": "nc-switch-label-gap",
        "label": "Label Gap",
        "type": "spacing",
        "ref": "spacing-03"
      },
      {
        "id": "nc-switch-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-switch-transition-duration",
        "label": "Transition",
        "type": "duration",
        "ref": "motion-duration-200"
      },
      {
        "id": "nc-switch-transition-timing",
        "label": "Transition Timing",
        "type": "generic",
        "default": "cubic-bezier(0.4, 0, 0.2, 1)"
      },
      {
        "id": "nc-switch-thumb-shadow",
        "label": "Thumb Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-xs)"
      },
      {
        "id": "nc-switch-thumb-active-scale",
        "label": "Thumb Active Scale",
        "type": "generic",
        "default": "1.2"
      },
      {
        "id": "nc-switch-touch-padding",
        "label": "Touch Padding",
        "type": "size",
        "default": "10px"
      },
      {
        "id": "nc-switch-focus-ring-offset",
        "label": "Focus Ring Offset",
        "type": "size",
        "default": "3px"
      },
      {
        "id": "nc-switch-indicator-color",
        "label": "Indicator Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-switch-indicator-checked-color",
        "label": "Indicator Checked Color",
        "type": "color",
        "ref": "text-on-interactive"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-switch-width",
          "nc-switch-height",
          "nc-switch-radius",
          "nc-switch-touch-padding",
          "nc-switch-focus-ring-offset"
        ]
      },
      {
        "id": "colors",
        "label": "Colors",
        "tokenIds": [
          "nc-switch-bg",
          "nc-switch-bg-hover",
          "nc-switch-bg-checked",
          "nc-switch-thumb-shadow",
          "nc-switch-indicator-color",
          "nc-switch-indicator-checked-color"
        ]
      },
      {
        "id": "thumb",
        "label": "Thumb",
        "tokenIds": [
          "nc-switch-thumb-size",
          "nc-switch-thumb-color",
          "nc-switch-thumb-offset"
        ]
      },
      {
        "id": "disabled",
        "label": "Disabled",
        "tokenIds": [
          "nc-switch-disabled-bg",
          "nc-switch-disabled-thumb",
          "nc-switch-disabled-opacity"
        ]
      },
      {
        "id": "label",
        "label": "Label",
        "tokenIds": [
          "nc-switch-label-gap",
          "nc-switch-label-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Interaction",
        "tokenIds": [
          "nc-switch-transition-duration",
          "nc-switch-transition-timing",
          "nc-switch-thumb-active-scale"
        ]
      }
    ]
  },
  {
    "id": "tab-nav",
    "label": "Tab Nav",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-tab-nav-badges-gap",
          "nc-tab-nav-badges-margin-block"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-tab-nav-badges-gap",
        "label": "Badges Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-tab-nav-badges-margin-block",
        "label": "Badges Margin Block",
        "type": "spacing",
        "default": ".25rem .7rem"
      }
    ]
  },
  {
    "id": "table",
    "label": "Table",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-table-radius",
          "nc-table-border-width",
          "nc-table-cell-padding-compact",
          "nc-table-cell-padding-default",
          "nc-table-cell-padding-expressive",
          "nc-table-cell-padding",
          "nc-table-row-border-width",
          "nc-table-sort-icon-size",
          "nc-table-checkbox-size",
          "nc-table-checkbox-column-width"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-table-header-font-family",
          "nc-table-header-font-size",
          "nc-table-header-font-weight",
          "nc-table-header-letter-spacing",
          "nc-table-header-text-transform",
          "nc-table-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-table-bg",
          "nc-table-shadow",
          "nc-table-border-color",
          "nc-table-header-bg",
          "nc-table-header-color",
          "nc-table-row-border-color",
          "nc-table-row-bg-hover",
          "nc-table-stripe-bg",
          "nc-table-row-bg-selected",
          "nc-table-row-border-selected",
          "nc-table-sticky-shadow",
          "nc-table-sort-icon-color",
          "nc-table-sort-icon-color-active",
          "nc-table-color",
          "nc-table-ghost-header-bg",
          "nc-table-ghost-header-color",
          "nc-table-ghost-border-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-table-sticky-z-index"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-table-bg",
        "label": "BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-table-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-table-shadow",
        "label": "Shadow",
        "type": "color",
        "default": "var(--fnd-elevation-raised)"
      },
      {
        "id": "nc-table-border-color",
        "label": "Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-table-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-table-header-bg",
        "label": "Header BG",
        "type": "color",
        "ref": "background-inverse"
      },
      {
        "id": "nc-table-header-color",
        "label": "Header Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-table-header-font-family",
        "label": "Header Font Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-table-header-font-size",
        "label": "Header Font Size",
        "type": "size",
        "default": "var(--nc-role-meta)"
      },
      {
        "id": "nc-table-header-font-weight",
        "label": "Header Font Weight",
        "type": "fontWeight",
        "default": "var(--nc-mono-label-weight)"
      },
      {
        "id": "nc-table-header-letter-spacing",
        "label": "Header Letter Spacing",
        "type": "size",
        "default": "0"
      },
      {
        "id": "nc-table-header-text-transform",
        "label": "Header Text Transform",
        "type": "size",
        "default": "none"
      },
      {
        "id": "nc-table-cell-padding-compact",
        "label": "Cell Padding Compact",
        "type": "spacing",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-table-cell-padding-default",
        "label": "Cell Padding Default",
        "type": "spacing",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-04)"
      },
      {
        "id": "nc-table-cell-padding-expressive",
        "label": "Cell Padding Expressive",
        "type": "spacing",
        "default": "var(--fnd-spacing-04) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-table-cell-padding",
        "label": "Cell Padding",
        "type": "size",
        "default": "var(--nc-table-cell-padding-default)"
      },
      {
        "id": "nc-table-row-border-color",
        "label": "Row Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-table-row-border-width",
        "label": "Row Border Width",
        "type": "size",
        "default": "var(--nc-table-border-width)"
      },
      {
        "id": "nc-table-row-bg-hover",
        "label": "Row BG Hover",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-table-stripe-bg",
        "label": "Stripe BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-background-secondary) 50%, transparent)"
      },
      {
        "id": "nc-table-row-bg-selected",
        "label": "Row BG Selected",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-table-row-border-selected",
        "label": "Row Border Selected",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-table-sticky-shadow",
        "label": "Sticky Shadow",
        "type": "color",
        "default": "var(--fnd-elevation-raised)"
      },
      {
        "id": "nc-table-sticky-z-index",
        "label": "Sticky Z Index",
        "type": "generic",
        "default": "var(--fnd-z-sticky)"
      },
      {
        "id": "nc-table-sort-icon-size",
        "label": "Sort Icon Size",
        "type": "size",
        "default": "14px"
      },
      {
        "id": "nc-table-sort-icon-color",
        "label": "Sort Icon Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-table-sort-icon-color-active",
        "label": "Sort Icon Color Active",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-table-checkbox-size",
        "label": "Checkbox Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-table-checkbox-column-width",
        "label": "Checkbox Column Width",
        "type": "size",
        "default": "var(--nc-table-checkbox-size, 16px)"
      },
      {
        "id": "nc-table-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-table-color",
        "label": "Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-table-ghost-header-bg",
        "label": "Ghost Header BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-table-ghost-header-color",
        "label": "Ghost Header Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-table-ghost-border-color",
        "label": "Ghost Border Color",
        "type": "color",
        "default": "transparent"
      }
    ]
  },
  {
    "id": "table-block",
    "label": "Table Block",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-table-block-thead-th-letter-spacing",
          "nc-table-block-is-scrolled-nc-compare-table-sticky-col-th-first-child-after-opacity",
          "nc-table-block-stripe-bg",
          "nc-table-block-col-min-width"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-table-block-thead-th-letter-spacing",
        "label": "Thead Th Letter Spacing",
        "type": "size",
        "default": "var(--nc-table-header-letter-spacing)"
      },
      {
        "id": "nc-table-block-is-scrolled-nc-compare-table-sticky-col-th-first-child-after-opacity",
        "label": "Is Scrolled Nc Compare Table Sticky Col Th First Child After Opacity",
        "type": "opacity",
        "default": "1"
      },
      {
        "id": "nc-table-block-stripe-bg",
        "label": "Stripe Bg",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)",
        "darkDefault": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-table-block-col-min-width",
        "label": "Col Min Width",
        "type": "size",
        "default": "9rem"
      }
    ]
  },
  {
    "id": "table-info-modal",
    "label": "Table Info Modal",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-table-info-modal-is-open-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-table-info-modal-is-open-opacity",
        "label": "Is Open Opacity",
        "type": "opacity",
        "default": "1"
      }
    ]
  },
  {
    "id": "tabs",
    "label": "Tabs",
    "icon": "components",
    "subgroups": [
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-tabs-trigger-font-weight",
          "nc-tabs-trigger-font-weight-active"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-tabs-trigger-color",
          "nc-tabs-trigger-color-hover",
          "nc-tabs-trigger-color-active",
          "nc-tabs-trigger-color-disabled",
          "nc-tabs-line-border-color",
          "nc-tabs-line-indicator-color",
          "nc-tabs-contained-bg"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-tabs-trigger-disabled-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-tabs-trigger-color",
        "label": "Trigger Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-tabs-trigger-color-hover",
        "label": "Trigger Color Hover",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-tabs-trigger-color-active",
        "label": "Trigger Color Active",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-tabs-trigger-color-disabled",
        "label": "Trigger Color Disabled",
        "type": "color",
        "ref": "text-disabled"
      },
      {
        "id": "nc-tabs-trigger-font-weight",
        "label": "Trigger Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-tabs-trigger-font-weight-active",
        "label": "Trigger Font Weight Active",
        "type": "size",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-tabs-trigger-disabled-opacity",
        "label": "Trigger Disabled Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-tabs-line-border-color",
        "label": "Line Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-tabs-line-indicator-color",
        "label": "Line Indicator Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-tabs-contained-bg",
        "label": "Contained BG",
        "type": "color",
        "ref": "background-secondary"
      }
    ]
  },
  {
    "id": "tag",
    "label": "Tag",
    "icon": "tag",
    "tokens": [
      {
        "id": "nc-tag-height-sm",
        "label": "Height SM",
        "type": "size",
        "default": "var(--nc-button-height-xs)"
      },
      {
        "id": "nc-tag-height-md",
        "label": "Height MD",
        "type": "size",
        "default": "var(--nc-button-height-sm)"
      },
      {
        "id": "nc-tag-height-lg",
        "label": "Height LG",
        "type": "size",
        "default": "var(--nc-button-height-md)"
      },
      {
        "id": "nc-tag-padding-x",
        "label": "Padding X",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-tag-padding-y",
        "label": "Padding Y",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-tag-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-tag-font-size",
        "label": "Font Size MD",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-tag-font-size-sm",
        "label": "Font Size SM",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-tag-font-size-lg",
        "label": "Font Size LG",
        "type": "size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-tag-font-weight",
        "label": "Font Weight",
        "type": "keyword",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-tag-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-tag-default-bg",
        "label": "Default BG",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-tag-default-color",
        "label": "Default Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-tag-default-border",
        "label": "Default Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-tag-default-bg-hover",
        "label": "Default BG Hover",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-tag-outline-bg",
        "label": "Outline BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-tag-outline-color",
        "label": "Outline Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-tag-outline-border",
        "label": "Outline Border",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-tag-outline-bg-hover",
        "label": "Outline BG Hover",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-tag-primary-bg",
        "label": "Primary BG",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-tag-primary-color",
        "label": "Primary Color",
        "type": "color",
        "default": "var(--fnd-color-text-on-interactive)"
      },
      {
        "id": "nc-tag-primary-border",
        "label": "Primary Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-tag-primary-bg-hover",
        "label": "Primary BG Hover",
        "type": "color",
        "default": "var(--fnd-color-interactive-hover)"
      },
      {
        "id": "nc-tag-success-bg",
        "label": "Success BG",
        "type": "color",
        "default": "var(--fnd-color-background-success)"
      },
      {
        "id": "nc-tag-success-color",
        "label": "Success Color",
        "type": "color",
        "default": "var(--fnd-color-text-success)"
      },
      {
        "id": "nc-tag-success-border",
        "label": "Success Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-tag-success-bg-hover",
        "label": "Success BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-background-success) 80%, var(--fnd-state-mix-target))"
      },
      {
        "id": "nc-tag-warning-bg",
        "label": "Warning BG",
        "type": "color",
        "default": "var(--fnd-color-background-warning)"
      },
      {
        "id": "nc-tag-warning-color",
        "label": "Warning Color",
        "type": "color",
        "default": "var(--fnd-color-text-warning)"
      },
      {
        "id": "nc-tag-warning-border",
        "label": "Warning Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-tag-warning-bg-hover",
        "label": "Warning BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-background-warning) 80%, var(--fnd-state-mix-target))"
      },
      {
        "id": "nc-tag-error-bg",
        "label": "Error BG",
        "type": "color",
        "default": "var(--fnd-color-background-danger)"
      },
      {
        "id": "nc-tag-error-color",
        "label": "Error Color",
        "type": "color",
        "default": "var(--fnd-color-text-danger)"
      },
      {
        "id": "nc-tag-error-border",
        "label": "Error Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-tag-error-bg-hover",
        "label": "Error BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-background-danger) 80%, var(--fnd-state-mix-target))"
      },
      {
        "id": "nc-tag-info-bg",
        "label": "Info BG",
        "type": "color",
        "default": "var(--fnd-color-background-info)"
      },
      {
        "id": "nc-tag-info-color",
        "label": "Info Color",
        "type": "color",
        "default": "var(--fnd-color-text-info)"
      },
      {
        "id": "nc-tag-info-border",
        "label": "Info Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-tag-info-bg-hover",
        "label": "Info BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-background-info) 80%, var(--fnd-state-mix-target))"
      },
      {
        "id": "nc-tag-remove-size",
        "label": "Remove Button Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-tag-remove-hover-bg",
        "label": "Remove Hover BG",
        "type": "color",
        "default": "color-mix(in srgb, currentColor 15%, transparent)"
      },
      {
        "id": "nc-tag-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "14px"
      },
      {
        "id": "nc-tag-disabled-bg",
        "label": "Disabled BG",
        "type": "color",
        "default": "var(--fnd-color-background-disabled)"
      },
      {
        "id": "nc-tag-disabled-color",
        "label": "Disabled Color",
        "type": "color",
        "default": "var(--fnd-color-text-disabled)"
      },
      {
        "id": "nc-tag-disabled-border",
        "label": "Disabled Border",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-tag-opacity-disabled",
        "label": "Disabled Opacity",
        "type": "number",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-tag-selected-bg",
        "label": "Selected BG",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-tag-selected-color",
        "label": "Selected Color",
        "type": "color",
        "ref": "text-on-interactive"
      },
      {
        "id": "nc-tag-selected-border",
        "label": "Selected Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-tag-selected-bg-hover",
        "label": "Selected BG Hover",
        "type": "color",
        "ref": "interactive-hover"
      },
      {
        "id": "nc-tag-interactive-shadow-hover",
        "label": "Interactive Shadow Hover",
        "type": "color",
        "default": "var(--fnd-shadow-xs)"
      },
      {
        "id": "nc-tag-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-ui)"
      }
    ],
    "subGroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-tag-height-sm",
          "nc-tag-height-md",
          "nc-tag-height-lg",
          "nc-tag-padding-x",
          "nc-tag-padding-y",
          "nc-tag-radius",
          "nc-tag-gap"
        ]
      },
      {
        "id": "typography",
        "label": "Typography",
        "tokenIds": [
          "nc-tag-font-size",
          "nc-tag-font-size-sm",
          "nc-tag-font-size-lg",
          "nc-tag-font-weight"
        ]
      },
      {
        "id": "default-colors",
        "label": "Default",
        "tokenIds": [
          "nc-tag-default-bg",
          "nc-tag-default-color",
          "nc-tag-default-border",
          "nc-tag-default-bg-hover"
        ]
      },
      {
        "id": "outline",
        "label": "Outline",
        "tokenIds": [
          "nc-tag-outline-bg",
          "nc-tag-outline-color",
          "nc-tag-outline-border",
          "nc-tag-outline-bg-hover"
        ]
      },
      {
        "id": "primary",
        "label": "Primary",
        "tokenIds": [
          "nc-tag-primary-bg",
          "nc-tag-primary-color",
          "nc-tag-primary-border",
          "nc-tag-primary-bg-hover"
        ]
      },
      {
        "id": "success",
        "label": "Success",
        "tokenIds": [
          "nc-tag-success-bg",
          "nc-tag-success-color",
          "nc-tag-success-border",
          "nc-tag-success-bg-hover"
        ]
      },
      {
        "id": "warning",
        "label": "Warning",
        "tokenIds": [
          "nc-tag-warning-bg",
          "nc-tag-warning-color",
          "nc-tag-warning-border",
          "nc-tag-warning-bg-hover"
        ]
      },
      {
        "id": "error",
        "label": "Error",
        "tokenIds": [
          "nc-tag-error-bg",
          "nc-tag-error-color",
          "nc-tag-error-border",
          "nc-tag-error-bg-hover"
        ]
      },
      {
        "id": "info",
        "label": "Info",
        "tokenIds": [
          "nc-tag-info-bg",
          "nc-tag-info-color",
          "nc-tag-info-border",
          "nc-tag-info-bg-hover"
        ]
      },
      {
        "id": "elements",
        "label": "Elements",
        "tokenIds": [
          "nc-tag-remove-size",
          "nc-tag-remove-hover-bg",
          "nc-tag-icon-size"
        ]
      },
      {
        "id": "disabled",
        "label": "Disabled",
        "tokenIds": [
          "nc-tag-disabled-bg",
          "nc-tag-disabled-color",
          "nc-tag-disabled-border",
          "nc-tag-opacity-disabled"
        ]
      }
    ],
    "subgroups": [
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-tag-selected-bg",
          "nc-tag-selected-color",
          "nc-tag-selected-border",
          "nc-tag-selected-bg-hover",
          "nc-tag-interactive-shadow-hover"
        ]
      }
    ]
  },
  {
    "id": "tbl-cell",
    "label": "Tbl Cell",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-tbl-cell-sub-line-height",
          "nc-tbl-cell-info-btn-padding",
          "nc-tbl-cell-info-btn-hover-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-tbl-cell-sub-line-height",
        "label": "Sub Line Height",
        "type": "size",
        "default": "1.3"
      },
      {
        "id": "nc-tbl-cell-info-btn-padding",
        "label": "Info Btn Padding",
        "type": "spacing",
        "default": "2px"
      },
      {
        "id": "nc-tbl-cell-info-btn-hover-opacity",
        "label": "Info Btn Hover Opacity",
        "type": "opacity",
        "default": "1"
      }
    ]
  },
  {
    "id": "testimonial",
    "label": "Testimonial",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-testimonial-quote-font-weight",
          "nc-testimonial-result-padding",
          "nc-testimonial-result-line-height",
          "nc-testimonial-avatar-border-radius",
          "nc-testimonial-meta-gap",
          "nc-testimonial-socials-gap",
          "nc-testimonial-social-border-radius",
          "nc-testimonial-video-background",
          "nc-testimonial-video-facade-after-background",
          "nc-testimonial-video-facade-hover-after-background",
          "nc-testimonial-video-play-border-radius",
          "nc-testimonial-video-play-background",
          "nc-testimonial-video-play-color",
          "nc-testimonial-video-play-box-shadow",
          "nc-testimonial-context-gap",
          "nc-testimonial-context-item-before-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-testimonial-quote-font-weight",
        "label": "Quote Font Weight",
        "type": "weight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-testimonial-result-padding",
        "label": "Result Padding",
        "type": "spacing",
        "default": "0.3rem 0.7rem"
      },
      {
        "id": "nc-testimonial-result-line-height",
        "label": "Result Line Height",
        "type": "size",
        "default": "1.2"
      },
      {
        "id": "nc-testimonial-avatar-border-radius",
        "label": "Avatar Border Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-testimonial-meta-gap",
        "label": "Meta Gap",
        "type": "spacing",
        "default": "2px"
      },
      {
        "id": "nc-testimonial-socials-gap",
        "label": "Socials Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-testimonial-social-border-radius",
        "label": "Social Border Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-testimonial-video-background",
        "label": "Video Background",
        "type": "color",
        "default": "#000"
      },
      {
        "id": "nc-testimonial-video-facade-after-background",
        "label": "Video Facade After Background",
        "type": "color",
        "default": "rgba(0, 0, 0, .18)"
      },
      {
        "id": "nc-testimonial-video-facade-hover-after-background",
        "label": "Video Facade Hover After Background",
        "type": "color",
        "default": "rgba(0, 0, 0, .34)"
      },
      {
        "id": "nc-testimonial-video-play-border-radius",
        "label": "Video Play Border Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-testimonial-video-play-background",
        "label": "Video Play Background",
        "type": "color",
        "default": "rgba(255, 255, 255, .92)"
      },
      {
        "id": "nc-testimonial-video-play-color",
        "label": "Video Play Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-testimonial-video-play-box-shadow",
        "label": "Video Play Box Shadow",
        "type": "shadow",
        "default": "0 4px 16px rgba(0, 0, 0, .25)"
      },
      {
        "id": "nc-testimonial-context-gap",
        "label": "Context Gap",
        "type": "spacing",
        "default": "0.25rem 0.5rem"
      },
      {
        "id": "nc-testimonial-context-item-before-opacity",
        "label": "Context Item Before Opacity",
        "type": "opacity",
        "default": "0.6"
      }
    ]
  },
  {
    "id": "testimonial-grid",
    "label": "Testimonial Grid",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-testimonial-grid-btn-border-radius",
          "nc-testimonial-grid-btn-disabled-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-testimonial-grid-btn-border-radius",
        "label": "Btn Border Radius",
        "type": "radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-testimonial-grid-btn-disabled-opacity",
        "label": "Btn Disabled Opacity",
        "type": "opacity",
        "default": "0.4"
      }
    ]
  },
  {
    "id": "text-cta",
    "label": "Text Cta",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-text-cta-gap",
          "nc-text-cta-content-gap",
          "nc-text-cta-card-padding",
          "nc-text-cta-card-radius",
          "nc-text-cta-list-gap",
          "nc-text-cta-card-icon-size",
          "nc-text-cta-card-icon-gap"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-text-cta-card-bg",
          "nc-text-cta-card-border",
          "nc-text-cta-list-marker-color",
          "nc-text-cta-card-icon-color"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-text-cta-columns",
          "nc-text-cta-columns-reverse",
          "nc-text-cta-content-measure"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-text-cta-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--nc-text-media-gap)"
      },
      {
        "id": "nc-text-cta-content-gap",
        "label": "Content Gap",
        "type": "size",
        "default": "var(--nc-text-media-content-gap)"
      },
      {
        "id": "nc-text-cta-columns",
        "label": "Columns",
        "type": "generic",
        "default": "minmax(0, 1.35fr) minmax(0, 1fr)"
      },
      {
        "id": "nc-text-cta-columns-reverse",
        "label": "Columns Reverse",
        "type": "generic",
        "default": "minmax(0, 1fr) minmax(0, 1.35fr)"
      },
      {
        "id": "nc-text-cta-content-measure",
        "label": "Content Measure (ohne Karte)",
        "type": "size",
        "default": "var(--container-prose)"
      },
      {
        "id": "nc-text-cta-card-padding",
        "label": "Card Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-text-cta-card-radius",
        "label": "Card Radius",
        "type": "radius",
        "default": "var(--fnd-radius-2xl)"
      },
      {
        "id": "nc-text-cta-card-bg",
        "label": "Card BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-text-cta-card-border",
        "label": "Card Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-text-cta-list-gap",
        "label": "List Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-text-cta-list-marker-color",
        "label": "List Marker Color",
        "type": "color",
        "ref": "text-accent"
      },
      {
        "id": "nc-text-cta-card-icon-size",
        "label": "Card Icon Size",
        "type": "size",
        "default": "var(--fnd-size-xl, 40px)"
      },
      {
        "id": "nc-text-cta-card-icon-color",
        "label": "Card Icon Color",
        "type": "color",
        "ref": "text-accent"
      },
      {
        "id": "nc-text-cta-card-icon-gap",
        "label": "Card Icon Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      }
    ]
  },
  {
    "id": "text-media",
    "label": "Text Media",
    "icon": "components",
    "subgroups": [
      {
        "id": "alle",
        "label": "Alle Tokens",
        "tokenIds": [
          "nc-text-media-nc-video-padding-bottom"
        ]
      },
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-text-media-gap",
          "nc-text-media-content-gap",
          "nc-text-media-video-radius",
          "nc-text-media-device-width"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-text-media-nc-video-padding-bottom",
        "label": "Nc Video Padding Bottom",
        "type": "spacing",
        "default": "56.25%"
      },
      {
        "id": "nc-text-media-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-text-media-content-gap",
        "label": "Content Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-text-media-video-radius",
        "label": "Video Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-text-media-device-width",
        "label": "Device Width",
        "type": "size",
        "default": "clamp(240px, calc(240px + (360px - 240px) * var(--fluid-bp)), 360px)"
      }
    ]
  },
  {
    "id": "textarea",
    "label": "Textarea",
    "icon": "forms",
    "tokens": [
      {
        "id": "nc-textarea-min-height",
        "label": "Min Height",
        "type": "size",
        "default": "80px"
      },
      {
        "id": "nc-textarea-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-04)"
      },
      {
        "id": "nc-textarea-resize",
        "label": "Resize",
        "type": "keyword",
        "default": "vertical"
      },
      {
        "id": "nc-textarea-max-height",
        "label": "Max Height",
        "type": "size",
        "default": "none"
      },
      {
        "id": "nc-textarea-scrollbar-width",
        "label": "Scrollbar Width",
        "type": "size",
        "default": "thin"
      },
      {
        "id": "nc-textarea-actions-gap",
        "label": "Actions Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-textarea-actions-padding",
        "label": "Actions Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-textarea-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--nc-form-control-font-family)"
      },
      {
        "id": "nc-textarea-line-height",
        "label": "Line Height",
        "type": "number",
        "default": "1.55"
      }
    ],
    "subGroups": [
      {
        "id": "geometry",
        "label": "Geometry",
        "tokenIds": [
          "nc-textarea-min-height",
          "nc-textarea-padding",
          "nc-textarea-resize"
        ]
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-textarea-max-height",
          "nc-textarea-scrollbar-width",
          "nc-textarea-actions-gap",
          "nc-textarea-actions-padding"
        ]
      }
    ]
  },
  {
    "id": "timeline",
    "label": "Timeline",
    "icon": "git-branch",
    "tokens": [
      {
        "id": "nc-timeline-line-color",
        "label": "Line Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-timeline-line-width",
        "label": "Line Width",
        "type": "size",
        "default": "var(--fnd-border-width-sm)"
      },
      {
        "id": "nc-timeline-gap",
        "label": "Gap",
        "type": "size",
        "default": "0"
      },
      {
        "id": "nc-timeline-node-size",
        "label": "Node Size",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-timeline-node-bg",
        "label": "Node Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-timeline-node-border",
        "label": "Node Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-timeline-node-border-width",
        "label": "Node Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-sm)"
      },
      {
        "id": "nc-timeline-node-radius",
        "label": "Node Radius",
        "type": "size",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-timeline-node-active-bg",
        "label": "Node Active Background",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-timeline-node-active-border",
        "label": "Node Active Border",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-timeline-node-success-bg",
        "label": "Node Success Background",
        "type": "color",
        "default": "var(--fnd-color-feedback-success)"
      },
      {
        "id": "nc-timeline-node-danger-bg",
        "label": "Node Danger Background",
        "type": "color",
        "default": "var(--fnd-color-feedback-danger)"
      },
      {
        "id": "nc-timeline-node-icon-size",
        "label": "Node Icon Size",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      },
      {
        "id": "nc-timeline-node-icon-color",
        "label": "Node Icon Color",
        "type": "color",
        "default": "var(--fnd-color-text-on-interactive)"
      },
      {
        "id": "nc-timeline-content-gap",
        "label": "Content Gap",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-timeline-content-padding",
        "label": "Content Padding",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-timeline-title-size",
        "label": "Title Size",
        "type": "size",
        "default": "var(--nc-block-subtitle-size, var(--fs-xl))"
      },
      {
        "id": "nc-timeline-title-weight",
        "label": "Title Weight",
        "type": "fontWeight",
        "default": "var(--nc-block-subtitle-weight, var(--fnd-font-weight-semibold))"
      },
      {
        "id": "nc-timeline-title-color",
        "label": "Title Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-timeline-desc-size",
        "label": "Description Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-timeline-desc-color",
        "label": "Description Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-timeline-time-size",
        "label": "Time Size",
        "type": "size",
        "default": "var(--nc-role-meta)"
      },
      {
        "id": "nc-timeline-time-color",
        "label": "Time Color",
        "type": "color",
        "default": "var(--fnd-color-text-tertiary)"
      },
      {
        "id": "nc-timeline-time-weight",
        "label": "Time Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-regular)"
      },
      {
        "id": "nc-timeline-alt-max-width",
        "label": "Alt Max Width",
        "type": "size",
        "default": "none"
      },
      {
        "id": "nc-timeline-alt-node-col",
        "label": "Alt Node Col",
        "type": "size",
        "default": "4rem"
      },
      {
        "id": "nc-timeline-alt-gap",
        "label": "Alt Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-timeline-alt-item-gap",
        "label": "Alt Item Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-timeline-alt-node-size",
        "label": "Alt Node Size",
        "type": "size",
        "default": "var(--fnd-size-lg)"
      },
      {
        "id": "nc-timeline-alt-node-size-sm",
        "label": "Alt Node Size SM",
        "type": "size",
        "default": "2.75rem"
      },
      {
        "id": "nc-timeline-progress-color",
        "label": "Progress Color",
        "type": "color",
        "default": "var(--fnd-neutral-800)"
      },
      {
        "id": "nc-timeline-card-bg",
        "label": "Card BG",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-timeline-card-border",
        "label": "Card Border",
        "type": "color",
        "default": "var(--fnd-color-border-hairline)"
      },
      {
        "id": "nc-timeline-card-radius",
        "label": "Card Radius",
        "type": "radius",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-timeline-card-padding",
        "label": "Card Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-07)"
      },
      {
        "id": "nc-timeline-card-shadow",
        "label": "Card Shadow",
        "type": "color",
        "default": "var(--nc-media-frame-shadow)"
      },
      {
        "id": "nc-timeline-badge-tint",
        "label": "Badge Tint",
        "type": "color",
        "default": "8%"
      },
      {
        "id": "nc-timeline-badge-radius",
        "label": "Badge Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-timeline-badge-size",
        "label": "Badge Size",
        "type": "size",
        "default": "var(--nc-role-meta)"
      },
      {
        "id": "nc-timeline-phase-color",
        "label": "Phase Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-timeline-lead-color",
        "label": "Lead Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-timeline-marker-color",
        "label": "Marker Color",
        "type": "color",
        "default": "var(--fnd-accent-500)"
      },
      {
        "id": "nc-timeline-card-title-size",
        "label": "Card Title Size",
        "type": "size",
        "default": "var(--nc-block-subtitle-size, var(--nc-role-block))"
      },
      {
        "id": "nc-timeline-card-title-weight",
        "label": "Card Title Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-heading-strong)"
      },
      {
        "id": "nc-timeline-h-card-width",
        "label": "H Card Width",
        "type": "size",
        "default": "22rem"
      },
      {
        "id": "nc-timeline-h-gap",
        "label": "H Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-timeline-h-pad-block",
        "label": "H Pad Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-timeline-cta-gap",
        "label": "Cta Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-timeline-reveal-shift",
        "label": "Reveal Shift",
        "type": "size",
        "default": "1.375rem"
      },
      {
        "id": "nc-timeline-reveal-duration",
        "label": "Reveal Duration",
        "type": "duration",
        "default": ".5s"
      },
      {
        "id": "nc-timeline-node-dot-size",
        "label": "Node Dot Size",
        "type": "size",
        "default": "1.375rem"
      },
      {
        "id": "nc-timeline-node-surface-bg",
        "label": "Node Surface BG",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-timeline-node-surface-fg",
        "label": "Node Surface FG",
        "type": "color",
        "default": "var(--nc-timeline-progress-color)"
      },
      {
        "id": "nc-timeline-node-dark-bg",
        "label": "Node Dark BG",
        "type": "color",
        "default": "var(--fnd-neutral-900)"
      },
      {
        "id": "nc-timeline-node-dark-fg",
        "label": "Node Dark FG",
        "type": "color",
        "default": "var(--fnd-neutral-50)"
      },
      {
        "id": "nc-timeline-lead-size",
        "label": "Lead Size",
        "type": "size",
        "default": "var(--nc-role-text)"
      },
      {
        "id": "nc-timeline-lead-lh",
        "label": "Lead Line Height",
        "type": "generic",
        "default": "1.55"
      },
      {
        "id": "nc-timeline-list-size",
        "label": "List Size",
        "type": "size",
        "default": "var(--nc-role-text)"
      },
      {
        "id": "nc-timeline-list-lh",
        "label": "List Line Height",
        "type": "generic",
        "default": "1.55"
      },
      {
        "id": "nc-timeline-marker-size",
        "label": "Marker Size",
        "type": "size",
        "default": ".4375rem"
      },
      {
        "id": "nc-timeline-card-title-lh",
        "label": "Card Title Line Height",
        "type": "generic",
        "default": "var(--nc-block-subtitle-lh, 1.2)"
      },
      {
        "id": "nc-timeline-node-ring",
        "label": "Node Ring",
        "type": "size",
        "default": ".625rem"
      },
      {
        "id": "nc-timeline-node-glow-blur",
        "label": "Node Glow Blur",
        "type": "size",
        "default": "2rem"
      },
      {
        "id": "nc-timeline-node-glow-strength",
        "label": "Node Glow Strength",
        "type": "generic",
        "default": "30%"
      },
      {
        "id": "nc-timeline-rail-max-width",
        "label": "Rail Max Width",
        "type": "size",
        "default": "none"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-timeline-alt-max-width",
          "nc-timeline-alt-gap",
          "nc-timeline-alt-item-gap",
          "nc-timeline-alt-node-size",
          "nc-timeline-alt-node-size-sm",
          "nc-timeline-card-radius",
          "nc-timeline-card-padding",
          "nc-timeline-badge-radius",
          "nc-timeline-badge-size",
          "nc-timeline-card-title-size",
          "nc-timeline-h-card-width",
          "nc-timeline-h-gap",
          "nc-timeline-cta-gap",
          "nc-timeline-node-dot-size",
          "nc-timeline-marker-size",
          "nc-timeline-node-ring",
          "nc-timeline-node-glow-blur",
          "nc-timeline-rail-max-width"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-timeline-card-title-weight",
          "nc-timeline-lead-size",
          "nc-timeline-lead-lh",
          "nc-timeline-list-size",
          "nc-timeline-list-lh",
          "nc-timeline-card-title-lh"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-timeline-progress-color",
          "nc-timeline-card-bg",
          "nc-timeline-card-border",
          "nc-timeline-card-shadow",
          "nc-timeline-badge-tint",
          "nc-timeline-phase-color",
          "nc-timeline-lead-color",
          "nc-timeline-marker-color",
          "nc-timeline-node-surface-bg",
          "nc-timeline-node-surface-fg",
          "nc-timeline-node-dark-bg",
          "nc-timeline-node-dark-fg",
          "nc-timeline-node-glow-strength"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-timeline-reveal-duration"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-timeline-alt-node-col",
          "nc-timeline-h-pad-block",
          "nc-timeline-reveal-shift"
        ]
      }
    ]
  },
  {
    "id": "toast",
    "label": "Toast",
    "icon": "bell",
    "tokens": [
      {
        "id": "nc-toast-z-index",
        "label": "Z-Index",
        "type": "keyword",
        "default": "var(--fnd-z-toast)"
      },
      {
        "id": "nc-toast-offset",
        "label": "Offset",
        "type": "size",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-toast-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-toast-width",
        "label": "Width",
        "type": "size",
        "default": "356px"
      },
      {
        "id": "nc-toast-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-04) var(--fnd-spacing-05)"
      },
      {
        "id": "nc-toast-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-toast-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-toast-shadow",
        "label": "Shadow",
        "type": "shadow",
        "default": "var(--fnd-elevation-raised)"
      },
      {
        "id": "nc-toast-item-gap",
        "label": "Item Gap",
        "type": "size",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-toast-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-toast-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-toast-description-font-size",
        "label": "Description Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-toast-animation-duration",
        "label": "Animation Duration",
        "type": "keyword",
        "default": "var(--fnd-motion-duration-300)"
      },
      {
        "id": "nc-toast-animation-easing",
        "label": "Animation Easing",
        "type": "keyword",
        "default": "ease-out"
      },
      {
        "id": "nc-toast-progress-height",
        "label": "Progress Height",
        "type": "size",
        "default": "3px"
      },
      {
        "id": "nc-toast-auto-dismiss-duration",
        "label": "Auto Dismiss Duration",
        "type": "keyword",
        "default": "5000"
      },
      {
        "id": "nc-toast-default-bg",
        "label": "Default Background",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-toast-default-color",
        "label": "Default Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-toast-default-border",
        "label": "Default Border",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-toast-default-icon-color",
        "label": "Default Icon Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-toast-default-progress-bg",
        "label": "Default Progress",
        "type": "color",
        "default": "var(--nc-toast-default-icon-color)"
      },
      {
        "id": "nc-toast-success-bg",
        "label": "Success Background",
        "type": "color",
        "default": "var(--fnd-color-background-success)"
      },
      {
        "id": "nc-toast-success-color",
        "label": "Success Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-toast-success-border",
        "label": "Success Border",
        "type": "color",
        "default": "var(--fnd-color-border-success)"
      },
      {
        "id": "nc-toast-success-icon-color",
        "label": "Success Icon Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-success)"
      },
      {
        "id": "nc-toast-success-progress-bg",
        "label": "Success Progress",
        "type": "color",
        "default": "var(--nc-toast-success-icon-color)"
      },
      {
        "id": "nc-toast-warning-bg",
        "label": "Warning Background",
        "type": "color",
        "default": "var(--fnd-color-background-warning)"
      },
      {
        "id": "nc-toast-warning-color",
        "label": "Warning Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-toast-warning-border",
        "label": "Warning Border",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-toast-warning-icon-color",
        "label": "Warning Icon Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-warning)"
      },
      {
        "id": "nc-toast-warning-progress-bg",
        "label": "Warning Progress",
        "type": "color",
        "default": "var(--nc-toast-warning-icon-color)"
      },
      {
        "id": "nc-toast-error-bg",
        "label": "Error Background",
        "type": "color",
        "default": "var(--fnd-color-background-danger)"
      },
      {
        "id": "nc-toast-error-color",
        "label": "Error Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-toast-error-border",
        "label": "Error Border",
        "type": "color",
        "default": "var(--fnd-color-border-danger)"
      },
      {
        "id": "nc-toast-error-icon-color",
        "label": "Error Icon Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-danger)"
      },
      {
        "id": "nc-toast-error-progress-bg",
        "label": "Error Progress",
        "type": "color",
        "default": "var(--nc-toast-error-icon-color)"
      },
      {
        "id": "nc-toast-info-bg",
        "label": "Info Background",
        "type": "color",
        "default": "var(--fnd-color-background-info)"
      },
      {
        "id": "nc-toast-info-color",
        "label": "Info Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-toast-info-border",
        "label": "Info Border",
        "type": "color",
        "default": "var(--fnd-color-feedback-info)"
      },
      {
        "id": "nc-toast-info-icon-color",
        "label": "Info Icon Color",
        "type": "color",
        "default": "var(--fnd-color-feedback-info)"
      },
      {
        "id": "nc-toast-info-progress-bg",
        "label": "Info Progress",
        "type": "color",
        "default": "var(--nc-toast-info-icon-color)"
      },
      {
        "id": "nc-toast-close-size",
        "label": "Close Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-toast-close-opacity",
        "label": "Close Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-toast-close-bg-hover",
        "label": "Close BG Hover",
        "type": "color",
        "default": "color-mix(in srgb, currentColor 10%, transparent)"
      },
      {
        "id": "nc-toast-action-padding",
        "label": "Action Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-01) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-toast-action-radius",
        "label": "Action Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-toast-action-font-size",
        "label": "Action Font Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-toast-stack-transition",
        "label": "Stack Transition",
        "type": "generic",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-toast-max-visible",
        "label": "Max Visible",
        "type": "size",
        "default": "3"
      },
      {
        "id": "nc-toast-swipe-threshold",
        "label": "Swipe Threshold",
        "type": "generic",
        "default": "100"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-toast-close-size",
          "nc-toast-action-padding",
          "nc-toast-action-radius",
          "nc-toast-max-visible"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-toast-action-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-toast-close-bg-hover"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-toast-close-opacity",
          "nc-toast-stack-transition"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-toast-swipe-threshold"
        ]
      }
    ]
  },
  {
    "id": "toggle-group",
    "label": "Toggle Group",
    "icon": "layout-navbar",
    "tokens": [
      {
        "id": "nc-toggle-group-gap",
        "label": "Gap",
        "type": "size",
        "default": "0"
      },
      {
        "id": "nc-toggle-group-radius",
        "label": "Radius",
        "type": "size",
        "default": "var(--nc-button-radius-md)"
      },
      {
        "id": "nc-toggle-group-border",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-primary)"
      },
      {
        "id": "nc-toggle-group-bg",
        "label": "BG",
        "type": "color",
        "default": "var(--fnd-color-background-secondary)"
      },
      {
        "id": "nc-toggle-group-item-bg",
        "label": "Item BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-toggle-group-item-color",
        "label": "Item Color",
        "type": "color",
        "default": "var(--fnd-color-text-primary)"
      },
      {
        "id": "nc-toggle-group-item-border",
        "label": "Item Border",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-toggle-group-item-bg-hover",
        "label": "Item BG Hover",
        "type": "color",
        "default": "var(--fnd-color-background-tertiary)"
      },
      {
        "id": "nc-toggle-group-item-selected-bg",
        "label": "Selected BG",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-toggle-group-item-selected-color",
        "label": "Selected Color",
        "type": "color",
        "default": "var(--fnd-color-text-on-interactive)"
      },
      {
        "id": "nc-toggle-group-item-selected-border",
        "label": "Selected Border",
        "type": "color",
        "default": "var(--fnd-color-interactive-default)"
      },
      {
        "id": "nc-toggle-group-item-disabled-bg",
        "label": "Disabled BG",
        "type": "color",
        "default": "var(--fnd-color-background-disabled)"
      },
      {
        "id": "nc-toggle-group-item-disabled-color",
        "label": "Disabled Color",
        "type": "color",
        "default": "var(--fnd-color-text-disabled)"
      },
      {
        "id": "nc-toggle-group-item-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "number",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-toggle-group-transition-duration",
        "label": "Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-toggle-group-shadow",
        "label": "Shadow",
        "type": "color",
        "default": "none"
      },
      {
        "id": "nc-toggle-group-item-soft-bg",
        "label": "Item Soft BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-interactive-default) 12%, transparent)"
      },
      {
        "id": "nc-toggle-group-item-soft-color",
        "label": "Item Soft Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-toggle-group-underline-width",
        "label": "Underline Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-toggle-group-underline-color",
        "label": "Underline Color",
        "type": "color",
        "ref": "interactive-default",
        "default": "var(--nc-toggle-group-item-selected-bg)"
      },
      {
        "id": "nc-toggle-group-divider-width",
        "label": "Divider Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-toggle-group-divider-height",
        "label": "Divider Height",
        "type": "size",
        "default": "50%"
      },
      {
        "id": "nc-toggle-group-divider-color",
        "label": "Divider Color",
        "type": "color",
        "ref": "border-secondary"
      }
    ],
    "subGroups": [
      {
        "id": "container",
        "label": "Container",
        "tokenIds": [
          "nc-toggle-group-gap",
          "nc-toggle-group-radius",
          "nc-toggle-group-border",
          "nc-toggle-group-bg"
        ]
      },
      {
        "id": "item-default",
        "label": "Item Default",
        "tokenIds": [
          "nc-toggle-group-item-bg",
          "nc-toggle-group-item-color",
          "nc-toggle-group-item-border"
        ]
      },
      {
        "id": "item-hover",
        "label": "Item Hover",
        "tokenIds": [
          "nc-toggle-group-item-bg-hover"
        ]
      },
      {
        "id": "item-selected",
        "label": "Item Selected",
        "tokenIds": [
          "nc-toggle-group-item-selected-bg",
          "nc-toggle-group-item-selected-color",
          "nc-toggle-group-item-selected-border"
        ]
      },
      {
        "id": "item-disabled",
        "label": "Item Disabled",
        "tokenIds": [
          "nc-toggle-group-item-disabled-bg",
          "nc-toggle-group-item-disabled-color",
          "nc-toggle-group-item-disabled-opacity"
        ]
      },
      {
        "id": "animation",
        "label": "Animation",
        "tokenIds": [
          "nc-toggle-group-transition-duration"
        ]
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-toggle-group-underline-width",
          "nc-toggle-group-divider-width",
          "nc-toggle-group-divider-height"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-toggle-group-shadow",
          "nc-toggle-group-item-soft-bg",
          "nc-toggle-group-item-soft-color",
          "nc-toggle-group-underline-color",
          "nc-toggle-group-divider-color"
        ]
      }
    ]
  },
  {
    "id": "toolbar",
    "label": "Toolbar",
    "icon": "tools",
    "tokens": [
      {
        "id": "nc-toolbar-height",
        "label": "Height",
        "type": "size",
        "default": "var(--fnd-size-lg)"
      },
      {
        "id": "nc-toolbar-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-toolbar-gap",
        "label": "Gap",
        "type": "size",
        "default": "var(--nc-button-gap)"
      },
      {
        "id": "nc-toolbar-bg",
        "label": "Background",
        "type": "color",
        "default": "var(--fnd-color-background-base)"
      },
      {
        "id": "nc-toolbar-border",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-toolbar-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-toolbar-radius",
        "label": "Border Radius",
        "type": "size",
        "default": "var(--nc-input-radius)"
      },
      {
        "id": "nc-toolbar-separator-color",
        "label": "Separator Color",
        "type": "color",
        "default": "var(--fnd-color-border-secondary)"
      },
      {
        "id": "nc-toolbar-separator-width",
        "label": "Separator Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-toolbar-separator-margin",
        "label": "Separator Margin",
        "type": "size",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-toolbar-label-color",
        "label": "Label Color",
        "type": "color",
        "default": "var(--fnd-color-text-secondary)"
      },
      {
        "id": "nc-toolbar-label-size",
        "label": "Label Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-toolbar-label-weight",
        "label": "Label Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-toolbar-separator-height",
        "label": "Separator Height",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-toolbar-compact-height",
        "label": "Compact Height",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      },
      {
        "id": "nc-toolbar-compact-gap",
        "label": "Compact Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-01)"
      },
      {
        "id": "nc-toolbar-compact-padding",
        "label": "Compact Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-01) var(--fnd-spacing-02)"
      },
      {
        "id": "nc-toolbar-floating-bg",
        "label": "Floating BG",
        "type": "color",
        "default": "var(--fnd-color-surface-elevated)"
      },
      {
        "id": "nc-toolbar-floating-radius",
        "label": "Floating Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-toolbar-floating-shadow",
        "label": "Floating Shadow",
        "type": "color",
        "default": "var(--fnd-elevation-floating)"
      },
      {
        "id": "nc-toolbar-floating-border",
        "label": "Floating Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-toolbar-blurred-bg",
        "label": "Blurred BG",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-background-base) 80%, transparent)"
      },
      {
        "id": "nc-toolbar-blurred-blur",
        "label": "Blurred Blur",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-toolbar-blurred-border",
        "label": "Blurred Border",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-border-secondary) 50%, transparent)"
      },
      {
        "id": "nc-toolbar-sticky-shadow",
        "label": "Sticky Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-sm)"
      },
      {
        "id": "nc-toolbar-sticky-z-index",
        "label": "Sticky Z Index",
        "type": "generic",
        "default": "var(--fnd-z-sticky)"
      },
      {
        "id": "nc-toolbar-overflow-trigger-size",
        "label": "Overflow Trigger Size",
        "type": "size",
        "default": "var(--fnd-size-sm)"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-toolbar-separator-height",
          "nc-toolbar-compact-height",
          "nc-toolbar-compact-gap",
          "nc-toolbar-compact-padding",
          "nc-toolbar-floating-radius",
          "nc-toolbar-overflow-trigger-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-toolbar-floating-bg",
          "nc-toolbar-floating-shadow",
          "nc-toolbar-floating-border",
          "nc-toolbar-blurred-bg",
          "nc-toolbar-blurred-border",
          "nc-toolbar-sticky-shadow"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-toolbar-blurred-blur",
          "nc-toolbar-sticky-z-index"
        ]
      }
    ]
  },
  {
    "id": "tooltip",
    "label": "Tooltip",
    "icon": "message",
    "tokens": [
      {
        "id": "nc-tooltip-bg",
        "label": "Background",
        "type": "color",
        "ref": "background-inverse"
      },
      {
        "id": "nc-tooltip-color",
        "label": "Text Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-tooltip-padding",
        "label": "Padding",
        "type": "spacing",
        "default": "10px var(--fnd-spacing-03)"
      },
      {
        "id": "nc-tooltip-radius",
        "label": "Radius",
        "type": "border-radius",
        "ref": "radius-sm"
      },
      {
        "id": "nc-tooltip-shadow",
        "label": "Shadow",
        "type": "shadow",
        "ref": "elevation-floating"
      },
      {
        "id": "nc-tooltip-font-size",
        "label": "Font Size",
        "type": "font-size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-tooltip-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "320px"
      },
      {
        "id": "nc-tooltip-arrow-size",
        "label": "Arrow Size",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-tooltip-transition-duration",
        "label": "Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-tooltip-transition-timing",
        "label": "Transition Timing",
        "type": "generic",
        "default": "cubic-bezier(0.4, 0, 0.2, 1)"
      },
      {
        "id": "nc-tooltip-offset",
        "label": "Offset",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-tooltip-delay",
        "label": "Delay",
        "type": "duration",
        "default": "300ms"
      }
    ],
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-tooltip-arrow-size",
          "nc-tooltip-offset"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-tooltip-transition-duration",
          "nc-tooltip-transition-timing",
          "nc-tooltip-delay"
        ]
      }
    ]
  },
  {
    "id": "treeview",
    "label": "Treeview",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-treeview-indent",
          "nc-treeview-item-height",
          "nc-treeview-item-height-compact",
          "nc-treeview-item-padding-x",
          "nc-treeview-gap",
          "nc-treeview-radius",
          "nc-treeview-toggle-size",
          "nc-treeview-icon-size",
          "nc-treeview-border-selected-width",
          "nc-treeview-guide-width",
          "nc-treeview-action-gap",
          "nc-treeview-action-size",
          "nc-treeview-checkbox-size",
          "nc-treeview-badge-radius",
          "nc-treeview-badge-padding",
          "nc-treeview-drop-indicator-width",
          "nc-treeview-bordered-border-width",
          "nc-treeview-bordered-radius",
          "nc-treeview-bordered-padding"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-treeview-label-font-size",
          "nc-treeview-label-font-weight",
          "nc-treeview-label-font-weight-selected",
          "nc-treeview-badge-font-size"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-treeview-toggle-color",
          "nc-treeview-toggle-color-hover",
          "nc-treeview-icon-color",
          "nc-treeview-label-color",
          "nc-treeview-bg-hover",
          "nc-treeview-bg-selected",
          "nc-treeview-bg-active",
          "nc-treeview-border-selected",
          "nc-treeview-link-color",
          "nc-treeview-link-color-hover",
          "nc-treeview-guide-color",
          "nc-treeview-action-color",
          "nc-treeview-action-color-hover",
          "nc-treeview-badge-bg",
          "nc-treeview-badge-color",
          "nc-treeview-drop-indicator-color",
          "nc-treeview-bordered-border-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-treeview-toggle-transition",
          "nc-treeview-disabled-opacity",
          "nc-treeview-transition-duration",
          "nc-treeview-guide-opacity",
          "nc-treeview-drag-opacity",
          "nc-treeview-expand-duration"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-treeview-indent",
        "label": "Indent",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-treeview-item-height",
        "label": "Item Height",
        "type": "size",
        "default": "32px"
      },
      {
        "id": "nc-treeview-item-height-compact",
        "label": "Item Height Compact",
        "type": "size",
        "default": "28px"
      },
      {
        "id": "nc-treeview-item-padding-x",
        "label": "Item Padding X",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-treeview-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-treeview-radius",
        "label": "Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-treeview-toggle-size",
        "label": "Toggle Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-treeview-toggle-color",
        "label": "Toggle Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-treeview-toggle-color-hover",
        "label": "Toggle Color Hover",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-treeview-toggle-transition",
        "label": "Toggle Transition",
        "type": "generic",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-treeview-icon-size",
        "label": "Icon Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-treeview-icon-color",
        "label": "Icon Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-treeview-label-font-size",
        "label": "Label Font Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-treeview-label-color",
        "label": "Label Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-treeview-label-font-weight",
        "label": "Label Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-regular)"
      },
      {
        "id": "nc-treeview-label-font-weight-selected",
        "label": "Label Font Weight Selected",
        "type": "size",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-treeview-bg-hover",
        "label": "BG Hover",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-treeview-bg-selected",
        "label": "BG Selected",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-treeview-bg-active",
        "label": "BG Active",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-treeview-border-selected",
        "label": "Border Selected",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-treeview-border-selected-width",
        "label": "Border Selected Width",
        "type": "size",
        "default": "3px"
      },
      {
        "id": "nc-treeview-disabled-opacity",
        "label": "Disabled Opacity",
        "type": "opacity",
        "default": "var(--fnd-opacity-disabled)"
      },
      {
        "id": "nc-treeview-transition-duration",
        "label": "Transition Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-150)"
      },
      {
        "id": "nc-treeview-link-color",
        "label": "Link Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-treeview-link-color-hover",
        "label": "Link Color Hover",
        "type": "color",
        "ref": "interactive-hover"
      },
      {
        "id": "nc-treeview-guide-color",
        "label": "Guide Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-treeview-guide-width",
        "label": "Guide Width",
        "type": "size",
        "default": "1px"
      },
      {
        "id": "nc-treeview-guide-opacity",
        "label": "Guide Opacity",
        "type": "opacity",
        "default": "0.5"
      },
      {
        "id": "nc-treeview-action-gap",
        "label": "Action Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-treeview-action-color",
        "label": "Action Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-treeview-action-color-hover",
        "label": "Action Color Hover",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-treeview-action-size",
        "label": "Action Size",
        "type": "size",
        "default": "20px"
      },
      {
        "id": "nc-treeview-checkbox-size",
        "label": "Checkbox Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-treeview-badge-font-size",
        "label": "Badge Font Size",
        "type": "size",
        "default": "var(--fs-2xs)"
      },
      {
        "id": "nc-treeview-badge-radius",
        "label": "Badge Radius",
        "type": "radius",
        "default": "var(--nc-badge-radius)"
      },
      {
        "id": "nc-treeview-badge-padding",
        "label": "Badge Padding",
        "type": "spacing",
        "default": "0 var(--fnd-spacing-02)"
      },
      {
        "id": "nc-treeview-badge-bg",
        "label": "Badge BG",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-treeview-badge-color",
        "label": "Badge Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-treeview-drop-indicator-color",
        "label": "Drop Indicator Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-treeview-drop-indicator-width",
        "label": "Drop Indicator Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-treeview-drag-opacity",
        "label": "Drag Opacity",
        "type": "opacity",
        "default": "0.6"
      },
      {
        "id": "nc-treeview-expand-duration",
        "label": "Expand Duration",
        "type": "duration",
        "default": "var(--fnd-motion-duration-200)"
      },
      {
        "id": "nc-treeview-bordered-border-color",
        "label": "Bordered Border Color",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-treeview-bordered-border-width",
        "label": "Bordered Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-treeview-bordered-radius",
        "label": "Bordered Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-treeview-bordered-padding",
        "label": "Bordered Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      }
    ]
  },
  {
    "id": "validation-summary",
    "label": "Validation Summary",
    "icon": "alert-triangle",
    "tokens": [
      {
        "id": "nc-validation-summary-bg",
        "label": "Background",
        "type": "color",
        "default": "var(--fnd-color-background-danger)"
      },
      {
        "id": "nc-validation-summary-border",
        "label": "Border Color",
        "type": "color",
        "default": "var(--fnd-color-border-danger)"
      },
      {
        "id": "nc-validation-summary-color",
        "label": "Text Color",
        "type": "color",
        "default": "var(--fnd-color-text-danger)"
      },
      {
        "id": "nc-validation-summary-radius",
        "label": "Border Radius",
        "type": "size",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-validation-summary-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--fnd-spacing-05)"
      }
    ],
    "subgroups": []
  },
  {
    "id": "video",
    "label": "Video",
    "icon": "components",
    "subgroups": [
      {
        "id": "pause-knopf",
        "label": "Pause-Knopf",
        "tokenIds": [
          "nc-video-pause-size",
          "nc-video-pause-icon-size",
          "nc-video-pause-offset",
          "nc-video-pause-radius",
          "nc-video-pause-z",
          "nc-video-pause-color",
          "nc-video-pause-bg",
          "nc-video-pause-bg-hover",
          "nc-video-pause-border"
        ]
      },
      {
        "id": "fassade",
        "label": "Fassade",
        "tokenIds": [
          "nc-video-facade-bg",
          "nc-video-facade-play-size"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-video-pause-size",
        "label": "Pause Size",
        "type": "size",
        "default": "2.5rem"
      },
      {
        "id": "nc-video-pause-icon-size",
        "label": "Pause Icon Size",
        "type": "size",
        "default": "1rem"
      },
      {
        "id": "nc-video-pause-offset",
        "label": "Pause Offset",
        "type": "size",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-video-pause-radius",
        "label": "Pause Radius",
        "type": "border-radius",
        "default": "var(--fnd-radius-full)"
      },
      {
        "id": "nc-video-pause-z",
        "label": "Pause Z",
        "type": "generic",
        "default": "3"
      },
      {
        "id": "nc-video-pause-color",
        "label": "Pause Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-video-pause-bg",
        "label": "Pause Bg",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 60%, transparent)"
      },
      {
        "id": "nc-video-pause-bg-hover",
        "label": "Pause Bg Hover",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 80%, transparent)"
      },
      {
        "id": "nc-video-pause-border",
        "label": "Pause Border",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 40%, transparent)"
      },
      {
        "id": "nc-video-facade-bg",
        "label": "Facade Bg",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-video-facade-play-size",
        "label": "Facade Play Size",
        "type": "size",
        "default": "3.5rem"
      }
    ]
  },
  {
    "id": "dropdown",
    "label": "Dropdown",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-dropdown-check-size",
          "nc-dropdown-check-gap",
          "nc-dropdown-submenu-indicator-size",
          "nc-dropdown-submenu-offset",
          "nc-dropdown-footer-padding"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-dropdown-check-color",
          "nc-dropdown-submenu-indicator-color",
          "nc-dropdown-footer-bg",
          "nc-dropdown-footer-border-color"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-dropdown-check-size",
        "label": "Check Size",
        "type": "size",
        "default": "16px"
      },
      {
        "id": "nc-dropdown-check-color",
        "label": "Check Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-dropdown-check-gap",
        "label": "Check Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-dropdown-submenu-indicator-size",
        "label": "Submenu Indicator Size",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-dropdown-submenu-indicator-color",
        "label": "Submenu Indicator Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-dropdown-submenu-offset",
        "label": "Submenu Offset",
        "type": "size",
        "default": "0px"
      },
      {
        "id": "nc-dropdown-footer-padding",
        "label": "Footer Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-03)"
      },
      {
        "id": "nc-dropdown-footer-bg",
        "label": "Footer BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-dropdown-footer-border-color",
        "label": "Footer Border Color",
        "type": "color",
        "ref": "border-secondary",
        "default": "var(--nc-dropdown-separator-color)"
      }
    ]
  },
  {
    "id": "group",
    "label": "Group",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-group-gap",
          "nc-group-gap-horizontal",
          "nc-group-gap-sm",
          "nc-group-gap-lg",
          "nc-group-header-gap",
          "nc-group-hint-margin-top"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-group-header-border"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-group-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-group-gap-horizontal",
        "label": "Gap Horizontal",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-group-gap-sm",
        "label": "Gap SM",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-group-gap-lg",
        "label": "Gap LG",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-group-header-gap",
        "label": "Header Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      },
      {
        "id": "nc-group-header-border",
        "label": "Header Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-group-hint-margin-top",
        "label": "Hint Margin Top",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      }
    ]
  },
  {
    "id": "kicker",
    "label": "Kicker",
    "icon": "components",
    "subgroups": [
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-kicker-font-family",
          "nc-kicker-font-size",
          "nc-kicker-font-weight",
          "nc-kicker-letter-spacing",
          "nc-kicker-text-transform"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-kicker-color"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-kicker-spacing"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-kicker-font-family",
        "label": "Font Family",
        "type": "fontFamily",
        "default": "var(--font-mono)"
      },
      {
        "id": "nc-kicker-font-size",
        "label": "Font Size",
        "type": "size",
        "default": "var(--nc-mono-label-size)"
      },
      {
        "id": "nc-kicker-font-weight",
        "label": "Font Weight",
        "type": "fontWeight",
        "default": "var(--nc-mono-label-weight)"
      },
      {
        "id": "nc-kicker-letter-spacing",
        "label": "Letter Spacing",
        "type": "size",
        "default": "var(--nc-mono-tracking-caps)"
      },
      {
        "id": "nc-kicker-text-transform",
        "label": "Text Transform",
        "type": "size",
        "default": "uppercase"
      },
      {
        "id": "nc-kicker-color",
        "label": "Color",
        "type": "color",
        "ref": "text-accent"
      },
      {
        "id": "nc-kicker-spacing",
        "label": "Spacing",
        "type": "spacing",
        "default": "var(--fnd-spacing-03)"
      }
    ]
  },
  {
    "id": "mono",
    "label": "Mono",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-mono-label-size",
          "nc-mono-label-size-sm"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-mono-label-weight",
          "nc-mono-label-weight-quiet",
          "nc-mono-label-weight-strong",
          "nc-mono-tracking-caps",
          "nc-mono-tracking-code",
          "nc-mono-tracking-num"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-mono-label-size",
        "label": "Label Size",
        "type": "size",
        "default": "clamp(.875rem, calc(.875rem + (1rem - .875rem) * var(--fluid-bp)), 1rem)"
      },
      {
        "id": "nc-mono-label-size-sm",
        "label": "Label Size SM",
        "type": "size",
        "default": ".875rem"
      },
      {
        "id": "nc-mono-label-weight",
        "label": "Label Weight",
        "type": "fontWeight",
        "default": "500"
      },
      {
        "id": "nc-mono-label-weight-quiet",
        "label": "Label Weight Quiet",
        "type": "size",
        "default": "400"
      },
      {
        "id": "nc-mono-label-weight-strong",
        "label": "Label Weight Strong",
        "type": "size",
        "default": "800"
      },
      {
        "id": "nc-mono-tracking-caps",
        "label": "Tracking Caps",
        "type": "size",
        "default": ".12em"
      },
      {
        "id": "nc-mono-tracking-code",
        "label": "Tracking Code",
        "type": "size",
        "default": ".06em"
      },
      {
        "id": "nc-mono-tracking-num",
        "label": "Tracking Num",
        "type": "size",
        "default": "0"
      }
    ]
  },
  {
    "id": "nav",
    "label": "Nav",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-nav-atom-icon-size",
          "nc-nav-atom-label-size",
          "nc-nav-atom-badge-size",
          "nc-nav-atom-badge-offset",
          "nc-nav-atom-badge-ring-width",
          "nc-nav-mol-link-gap",
          "nc-nav-mol-link-padding-x",
          "nc-nav-mol-link-padding-y",
          "nc-nav-mol-link-radius",
          "nc-nav-mol-link-active-width",
          "nc-nav-mol-toggle-size",
          "nc-nav-mol-toggle-bar-height",
          "nc-nav-mol-toggle-bar-gap",
          "nc-nav-mol-toggle-bar-radius",
          "nc-nav-mol-mobile-padding",
          "nc-nav-mol-mobile-gap",
          "nc-nav-mol-mobile-link-padding",
          "nc-nav-mol-lang-radius",
          "nc-nav-mol-lang-padding",
          "nc-nav-mol-lang-active-radius",
          "nc-nav-orch-height",
          "nc-nav-orch-gap",
          "nc-nav-orch-icon-size",
          "nc-nav-orch-sync-height",
          "nc-nav-orch-mobile-drawer-width",
          "nc-nav-orch-compact-height",
          "nc-nav-orch-compact-gap",
          "nc-nav-orch-compact-padding",
          "nc-nav-height",
          "nc-nav-border-width",
          "nc-nav-padding-block",
          "nc-nav-padding-inline",
          "nc-nav-padding-inline-constrained",
          "nc-nav-padding-inline-xxl",
          "nc-nav-gap",
          "nc-nav-brand-size",
          "nc-nav-brand-gap",
          "nc-nav-brand-logo-height",
          "nc-nav-max-width",
          "nc-nav-menu-item-gap",
          "nc-nav-menu-item-margin",
          "nc-nav-menu-trigger-radius",
          "nc-nav-menu-trigger-padding-x",
          "nc-nav-menu-trigger-padding-y",
          "nc-nav-menu-viewport-radius",
          "nc-nav-menu-viewport-width",
          "nc-nav-menu-content-padding",
          "nc-nav-menu-content-width",
          "nc-nav-menu-link-radius",
          "nc-nav-menu-link-padding",
          "nc-nav-menu-indicator-height",
          "nc-nav-menu-mega-gap",
          "nc-nav-menu-featured-radius",
          "nc-nav-menu-featured-padding",
          "nc-nav-menu-kicker-margin-bottom",
          "nc-nav-menu-callout-card-radius",
          "nc-nav-menu-callout-card-padding",
          "nc-nav-menu-callout-card-min-height",
          "nc-nav-auswahl-hoehe",
          "nc-nav-auswahl-hoehe-niedrig",
          "nc-nav-auswahl-knopf",
          "nc-nav-auswahl-radius",
          "nc-nav-auswahl-radius-karte",
          "nc-nav-auswahl-palette-radius"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-nav-atom-label-weight",
          "nc-nav-mol-link-active-weight",
          "nc-nav-brand-weight",
          "nc-nav-brand-letter-spacing",
          "nc-nav-align-items",
          "nc-nav-menu-trigger-font-size",
          "nc-nav-menu-trigger-font-weight",
          "nc-nav-menu-kicker-font-size",
          "nc-nav-menu-kicker-font-weight",
          "nc-nav-menu-kicker-text-transform",
          "nc-nav-menu-kicker-letter-spacing"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-nav-atom-icon-color",
          "nc-nav-atom-icon-stroke",
          "nc-nav-atom-label-color",
          "nc-nav-atom-badge-color",
          "nc-nav-atom-badge-ring-color",
          "nc-nav-mol-link-color",
          "nc-nav-mol-link-hover-bg",
          "nc-nav-mol-link-hover-color",
          "nc-nav-mol-link-active-border",
          "nc-nav-mol-toggle-bar-color",
          "nc-nav-mol-mobile-bg",
          "nc-nav-mol-mobile-border",
          "nc-nav-mol-mobile-link-border",
          "nc-nav-mol-lang-bg",
          "nc-nav-mol-lang-active-bg",
          "nc-nav-mol-lang-active-color",
          "nc-nav-orch-link-hover-bg",
          "nc-nav-orch-link-active-border",
          "nc-nav-orch-viewport-shadow",
          "nc-nav-bg",
          "nc-nav-bg-solid",
          "nc-nav-border",
          "nc-nav-brand-color",
          "nc-nav-transparent-bg",
          "nc-nav-transparent-border",
          "nc-nav-transparent-color",
          "nc-nav-sticky-shadow",
          "nc-nav-menu-trigger-color",
          "nc-nav-menu-trigger-hover-bg",
          "nc-nav-menu-trigger-active-bg",
          "nc-nav-menu-viewport-bg",
          "nc-nav-menu-viewport-border",
          "nc-nav-menu-viewport-shadow",
          "nc-nav-menu-link-hover-bg",
          "nc-nav-menu-indicator-color",
          "nc-nav-menu-featured-bg",
          "nc-nav-menu-kicker-color",
          "nc-nav-auswahl-dunkel-fg",
          "nc-nav-auswahl-dunkel-grund",
          "nc-nav-auswahl-dunkel-panel",
          "nc-nav-auswahl-dunkel-linie",
          "nc-nav-auswahl-dunkel-zustand",
          "nc-nav-auswahl-hell-fg",
          "nc-nav-auswahl-hell-grund",
          "nc-nav-auswahl-hell-panel",
          "nc-nav-auswahl-hell-linie",
          "nc-nav-auswahl-hell-zustand",
          "nc-nav-auswahl-cta-bg",
          "nc-nav-auswahl-cta-fg",
          "nc-nav-auswahl-dunkel-fg2",
          "nc-nav-auswahl-dunkel-karte",
          "nc-nav-auswahl-hell-fg2",
          "nc-nav-auswahl-hell-karte",
          "nc-nav-auswahl-abdunkeln",
          "nc-nav-auswahl-karte-schatten",
          "nc-nav-auswahl-hell-mark",
          "nc-nav-auswahl-palette-abdunkeln",
          "nc-nav-auswahl-palette-schatten"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-nav-orch-shell-z-index",
          "nc-nav-blur",
          "nc-nav-z-index",
          "nc-nav-menu-duration",
          "nc-nav-menu-ease",
          "nc-nav-auswahl-hover",
          "nc-nav-auswahl-offen",
          "nc-nav-auswahl-palette-gewaehlt",
          "nc-nav-auswahl-palette-z"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-nav-orch-sync-interaction",
          "nc-nav-orch-sync-elevation",
          "nc-nav-orch-sync-spacing",
          "nc-nav-orch-mobile-breakpoint",
          "nc-nav-justify-content",
          "nc-nav-menu-mega-columns"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-nav-atom-icon-size",
        "label": "Atom Icon Size",
        "type": "size",
        "default": "24px"
      },
      {
        "id": "nc-nav-atom-icon-color",
        "label": "Atom Icon Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-nav-atom-icon-stroke",
        "label": "Atom Icon Stroke",
        "type": "color",
        "default": "1.5"
      },
      {
        "id": "nc-nav-atom-label-size",
        "label": "Atom Label Size",
        "type": "size",
        "default": "var(--nc-type-label-size)"
      },
      {
        "id": "nc-nav-atom-label-weight",
        "label": "Atom Label Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-nav-atom-label-color",
        "label": "Atom Label Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-nav-atom-badge-size",
        "label": "Atom Badge Size",
        "type": "size",
        "default": "8px"
      },
      {
        "id": "nc-nav-atom-badge-color",
        "label": "Atom Badge Color",
        "type": "color",
        "ref": "feedback-danger"
      },
      {
        "id": "nc-nav-atom-badge-offset",
        "label": "Atom Badge Offset",
        "type": "size",
        "default": "-2px"
      },
      {
        "id": "nc-nav-atom-badge-ring-width",
        "label": "Atom Badge Ring Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-nav-atom-badge-ring-color",
        "label": "Atom Badge Ring Color",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-nav-mol-link-gap",
        "label": "Mol Link Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-nav-mol-link-padding-x",
        "label": "Mol Link Padding X",
        "type": "size",
        "default": "0.75rem"
      },
      {
        "id": "nc-nav-mol-link-padding-y",
        "label": "Mol Link Padding Y",
        "type": "size",
        "default": "0.5rem"
      },
      {
        "id": "nc-nav-mol-link-radius",
        "label": "Mol Link Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-nav-mol-link-color",
        "label": "Mol Link Color",
        "type": "color",
        "ref": "text-primary",
        "default": "var(--nc-nav-atom-icon-color)"
      },
      {
        "id": "nc-nav-mol-link-hover-bg",
        "label": "Mol Link Hover BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-nav-mol-link-hover-color",
        "label": "Mol Link Hover Color",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-nav-mol-link-active-weight",
        "label": "Mol Link Active Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-nav-mol-link-active-border",
        "label": "Mol Link Active Border",
        "type": "color",
        "ref": "interactive-default"
      },
      {
        "id": "nc-nav-mol-link-active-width",
        "label": "Mol Link Active Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-nav-mol-toggle-size",
        "label": "Mol Toggle Size",
        "type": "size",
        "default": "var(--fnd-size-xs)"
      },
      {
        "id": "nc-nav-mol-toggle-bar-height",
        "label": "Mol Toggle Bar Height",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-nav-mol-toggle-bar-gap",
        "label": "Mol Toggle Bar Gap",
        "type": "size",
        "default": "5px"
      },
      {
        "id": "nc-nav-mol-toggle-bar-radius",
        "label": "Mol Toggle Bar Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xs)"
      },
      {
        "id": "nc-nav-mol-toggle-bar-color",
        "label": "Mol Toggle Bar Color",
        "type": "color",
        "default": "currentColor"
      },
      {
        "id": "nc-nav-mol-mobile-bg",
        "label": "Mol Mobile BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-nav-mol-mobile-border",
        "label": "Mol Mobile Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-nav-mol-mobile-padding",
        "label": "Mol Mobile Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-nav-mol-mobile-gap",
        "label": "Mol Mobile Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-nav-mol-mobile-link-padding",
        "label": "Mol Mobile Link Padding",
        "type": "size",
        "default": "0.5rem 0"
      },
      {
        "id": "nc-nav-mol-mobile-link-border",
        "label": "Mol Mobile Link Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-nav-mol-lang-bg",
        "label": "Mol Lang BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-nav-mol-lang-radius",
        "label": "Mol Lang Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-nav-mol-lang-padding",
        "label": "Mol Lang Padding",
        "type": "size",
        "default": "0 0.5rem"
      },
      {
        "id": "nc-nav-mol-lang-active-bg",
        "label": "Mol Lang Active BG",
        "type": "color",
        "ref": "background-inverse"
      },
      {
        "id": "nc-nav-mol-lang-active-color",
        "label": "Mol Lang Active Color",
        "type": "color",
        "ref": "text-inverse"
      },
      {
        "id": "nc-nav-mol-lang-active-radius",
        "label": "Mol Lang Active Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-nav-orch-shell-z-index",
        "label": "Orch Shell Z Index",
        "type": "generic",
        "default": "var(--nc-shell-z-navbar)"
      },
      {
        "id": "nc-nav-orch-height",
        "label": "Orch Height",
        "type": "size",
        "default": "var(--nc-nav-height)"
      },
      {
        "id": "nc-nav-orch-gap",
        "label": "Orch Gap",
        "type": "size",
        "default": "var(--nc-nav-gap)"
      },
      {
        "id": "nc-nav-orch-icon-size",
        "label": "Orch Icon Size",
        "type": "size",
        "default": "var(--nc-nav-atom-icon-size)"
      },
      {
        "id": "nc-nav-orch-link-hover-bg",
        "label": "Orch Link Hover BG",
        "type": "color",
        "default": "var(--nc-nav-mol-link-hover-bg)"
      },
      {
        "id": "nc-nav-orch-link-active-border",
        "label": "Orch Link Active Border",
        "type": "color",
        "default": "var(--nc-nav-mol-link-active-border)"
      },
      {
        "id": "nc-nav-orch-viewport-shadow",
        "label": "Orch Viewport Shadow",
        "type": "color",
        "default": "var(--nc-nav-menu-viewport-shadow)"
      },
      {
        "id": "nc-nav-orch-sync-height",
        "label": "Orch Sync Height",
        "type": "size",
        "default": "var(--nc-nav-height)"
      },
      {
        "id": "nc-nav-orch-sync-interaction",
        "label": "Orch Sync Interaction",
        "type": "generic",
        "default": "var(--nc-nav-mol-link-hover-bg)"
      },
      {
        "id": "nc-nav-orch-sync-elevation",
        "label": "Orch Sync Elevation",
        "type": "generic",
        "default": "var(--nc-popover-shadow)"
      },
      {
        "id": "nc-nav-orch-sync-spacing",
        "label": "Orch Sync Spacing",
        "type": "generic",
        "default": "var(--nc-nav-gap)"
      },
      {
        "id": "nc-nav-orch-mobile-breakpoint",
        "label": "Orch Mobile Breakpoint",
        "type": "size",
        "default": "1200px"
      },
      {
        "id": "nc-nav-orch-mobile-drawer-width",
        "label": "Orch Mobile Drawer Width",
        "type": "size",
        "default": "var(--nc-shell-sidebar-left-width)"
      },
      {
        "id": "nc-nav-orch-compact-height",
        "label": "Orch Compact Height",
        "type": "size",
        "default": "var(--fnd-size-lg)"
      },
      {
        "id": "nc-nav-orch-compact-gap",
        "label": "Orch Compact Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-nav-orch-compact-padding",
        "label": "Orch Compact Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-nav-height",
        "label": "Height",
        "type": "size",
        "default": "var(--fnd-size-xl)"
      },
      {
        "id": "nc-nav-bg",
        "label": "BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-nav-uebersicht-knopf",
        "label": "Button-Typ",
        "type": "flaeche",
        "optionen": [
          {
            "id": "ghost",
            "label": "Ghost",
            "werte": {}
          },
          {
            "id": "primaer",
            "label": "Primär",
            "werte": {
              "nc-nav-uebersicht-bg": "var(--nc-nav-fg, var(--fnd-color-text-primary))",
              "nc-nav-uebersicht-fg": "var(--nc-nav-surface, var(--fnd-color-background-base))",
              "nc-nav-uebersicht-border": "var(--nc-nav-fg, var(--fnd-color-text-primary))",
              "nc-nav-uebersicht-hover": "color-mix(in srgb, var(--nc-nav-fg, var(--fnd-color-text-primary)) 85%, var(--nc-nav-surface, var(--fnd-color-background-base)))"
            }
          },
          {
            "id": "sekundaer",
            "label": "Sekundär",
            "werte": {
              "nc-nav-uebersicht-bg": "transparent",
              "nc-nav-uebersicht-fg": "var(--nc-nav-fg, var(--fnd-color-text-primary))",
              "nc-nav-uebersicht-border": "var(--nc-nav-fg, var(--fnd-color-text-primary))",
              "nc-nav-uebersicht-hover": "var(--nc-nav-hover, var(--fnd-color-background-tertiary))"
            }
          },
          {
            "id": "akzent",
            "label": "Akzent",
            "werte": {
              "nc-nav-uebersicht-bg": "var(--fnd-color-background-accent)",
              "nc-nav-uebersicht-fg": "var(--fnd-color-on-accent)",
              "nc-nav-uebersicht-border": "var(--fnd-color-on-accent)",
              "nc-nav-uebersicht-hover": "color-mix(in srgb, var(--fnd-color-background-accent) 85%, var(--fnd-color-on-accent))"
            }
          }
        ]
      },
      {
        "id": "nc-nav-flaeche",
        "label": "Fläche",
        "type": "flaeche",
        "optionen": [
          {
            "id": "standard",
            "label": "Standard",
            "werte": {}
          },
          {
            "id": "sekundaer",
            "label": "Sekundär",
            "werte": {
              "nc-nav-surface": "var(--fnd-color-background-secondary)",
              "nc-nav-fg": "var(--fnd-color-text-primary)",
              "nc-nav-muted": "color-mix(in srgb, var(--fnd-color-text-primary) 75%, var(--fnd-color-background-secondary))",
              "nc-nav-line": "color-mix(in srgb, var(--fnd-color-text-primary) 20%, var(--fnd-color-background-secondary))",
              "nc-nav-hover": "color-mix(in srgb, var(--fnd-color-text-primary) 10%, var(--fnd-color-background-secondary))",
              "nc-nav-focus": "var(--fnd-color-text-primary)"
            }
          },
          {
            "id": "invertiert",
            "label": "Invertiert",
            "werte": {
              "nc-nav-surface": "var(--fnd-color-background-inverse)",
              "nc-nav-fg": "var(--fnd-color-text-inverse)",
              "nc-nav-muted": "color-mix(in srgb, var(--fnd-color-text-inverse) 75%, var(--fnd-color-background-inverse))",
              "nc-nav-line": "color-mix(in srgb, var(--fnd-color-text-inverse) 25%, var(--fnd-color-background-inverse))",
              "nc-nav-hover": "color-mix(in srgb, var(--fnd-color-text-inverse) 15%, var(--fnd-color-background-inverse))",
              "nc-nav-focus": "var(--fnd-color-text-inverse)"
            }
          },
          {
            "id": "akzent",
            "label": "Akzent",
            "werte": {
              "nc-nav-surface": "var(--fnd-color-background-accent)",
              "nc-nav-fg": "var(--fnd-color-on-accent)",
              "nc-nav-muted": "color-mix(in srgb, var(--fnd-color-on-accent) 80%, var(--fnd-color-background-accent))",
              "nc-nav-line": "color-mix(in srgb, var(--fnd-color-on-accent) 25%, var(--fnd-color-background-accent))",
              "nc-nav-hover": "color-mix(in srgb, var(--fnd-color-on-accent) 15%, var(--fnd-color-background-accent))",
              "nc-nav-focus": "var(--fnd-color-on-accent)"
            }
          }
        ]
      },
      {
        "id": "nc-nav-bg-solid",
        "label": "BG Solid",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-nav-border",
        "label": "Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-nav-border-width",
        "label": "Border Width",
        "type": "size",
        "default": "var(--fnd-border-width-xs)"
      },
      {
        "id": "nc-nav-blur",
        "label": "Blur",
        "type": "size",
        "default": "12px"
      },
      {
        "id": "nc-nav-z-index",
        "label": "Z Index",
        "type": "generic",
        "default": "var(--fnd-z-header)"
      },
      {
        "id": "nc-nav-padding-block",
        "label": "Padding Block",
        "type": "size",
        "default": "0"
      },
      {
        "id": "nc-nav-padding-inline",
        "label": "Padding Inline",
        "type": "size",
        "default": "clamp(16px, 3.5vw, 48px)"
      },
      {
        "id": "nc-nav-padding-inline-constrained",
        "label": "Padding Inline Constrained",
        "type": "size",
        "default": "var(--nc-container-padding-inline-constrained)"
      },
      {
        "id": "nc-nav-padding-inline-xxl",
        "label": "Padding Inline Xxl",
        "type": "size",
        "default": "var(--nc-container-padding-inline-xxl)"
      },
      {
        "id": "nc-nav-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-nav-brand-size",
        "label": "Brand Size",
        "type": "size",
        "default": "var(--fs-xl)"
      },
      {
        "id": "nc-nav-brand-weight",
        "label": "Brand Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-bold)"
      },
      {
        "id": "nc-nav-brand-color",
        "label": "Brand Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-nav-brand-gap",
        "label": "Brand Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-nav-brand-logo-height",
        "label": "Brand Logo Height",
        "type": "size",
        "default": "100%"
      },
      {
        "id": "nc-nav-brand-letter-spacing",
        "label": "Brand Letter Spacing",
        "type": "size",
        "default": "0.06em"
      },
      {
        "id": "nc-nav-justify-content",
        "label": "Justify Content",
        "type": "generic",
        "default": "space-between"
      },
      {
        "id": "nc-nav-align-items",
        "label": "Align Items",
        "type": "size",
        "default": "center"
      },
      {
        "id": "nc-nav-transparent-bg",
        "label": "Transparent BG",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-nav-transparent-border",
        "label": "Transparent Border",
        "type": "color",
        "default": "transparent"
      },
      {
        "id": "nc-nav-transparent-color",
        "label": "Transparent Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-nav-sticky-shadow",
        "label": "Sticky Shadow",
        "type": "color",
        "default": "var(--fnd-shadow-sm)"
      },
      {
        "id": "nc-nav-max-width",
        "label": "Max Width",
        "type": "size",
        "default": "var(--container-xwide)"
      },
      {
        "id": "nc-nav-auswahl-hoehe",
        "label": "Auswahl: Kopfhöhe",
        "type": "size",
        "default": "72px"
      },
      {
        "id": "nc-nav-auswahl-hoehe-niedrig",
        "label": "Auswahl: Kopfhöhe niedrig",
        "type": "size",
        "default": "56px"
      },
      {
        "id": "nc-nav-auswahl-knopf",
        "label": "Auswahl: Knopfhöhe",
        "type": "size",
        "default": "36px"
      },
      {
        "id": "nc-nav-auswahl-radius",
        "label": "Auswahl: Radius",
        "type": "size",
        "default": "var(--fnd-radius-lg)"
      },
      {
        "id": "nc-nav-auswahl-hover",
        "label": "Auswahl: Deckkraft Hover",
        "type": "opacity",
        "default": "0.22"
      },
      {
        "id": "nc-nav-auswahl-offen",
        "label": "Auswahl: Deckkraft offen",
        "type": "opacity",
        "default": "0.28"
      },
      {
        "id": "nc-nav-auswahl-dunkel-fg",
        "label": "Auswahl dunkel: Schrift",
        "type": "color",
        "default": "var(--fnd-primitive-graphit-100)"
      },
      {
        "id": "nc-nav-auswahl-dunkel-grund",
        "label": "Auswahl dunkel: Grund",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-primitive-graphit-950) 35%, var(--fnd-primitive-black-100))"
      },
      {
        "id": "nc-nav-auswahl-dunkel-panel",
        "label": "Auswahl dunkel: Panel",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-primitive-graphit-950) 65%, var(--fnd-primitive-black-100))"
      },
      {
        "id": "nc-nav-auswahl-dunkel-linie",
        "label": "Auswahl dunkel: Linie",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 9%, transparent)"
      },
      {
        "id": "nc-nav-auswahl-dunkel-zustand",
        "label": "Auswahl dunkel: Zustand",
        "type": "color",
        "default": "var(--fnd-primitive-medien-gruen-500)"
      },
      {
        "id": "nc-nav-auswahl-hell-fg",
        "label": "Auswahl hell: Schrift",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-primitive-graphit-950) 75%, var(--fnd-primitive-black-100))"
      },
      {
        "id": "nc-nav-auswahl-hell-grund",
        "label": "Auswahl hell: Grund",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-nav-auswahl-hell-panel",
        "label": "Auswahl hell: Panel",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-nav-auswahl-hell-linie",
        "label": "Auswahl hell: Linie",
        "type": "color",
        "default": "color-mix(in srgb, var(--nc-nav-auswahl-hell-fg) 9%, transparent)"
      },
      {
        "id": "nc-nav-auswahl-hell-zustand",
        "label": "Auswahl hell: Zustand",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-primitive-medien-gruen-500) 40%, var(--fnd-primitive-black-100))"
      },
      {
        "id": "nc-nav-auswahl-cta-bg",
        "label": "Auswahl: Aktionsknopf Fläche",
        "type": "color",
        "default": "var(--fnd-primitive-accent-500)"
      },
      {
        "id": "nc-nav-auswahl-cta-fg",
        "label": "Auswahl: Aktionsknopf Schrift",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-primitive-graphit-950) 45%, var(--fnd-primitive-black-100))"
      },
      {
        "id": "nc-nav-auswahl-radius-karte",
        "label": "Auswahl: Radius Karte",
        "type": "size",
        "default": "var(--fnd-radius-2xl)"
      },
      {
        "id": "nc-nav-auswahl-dunkel-fg2",
        "label": "Auswahl dunkel: Nebentext",
        "type": "color",
        "default": "color-mix(in srgb, var(--nc-nav-auswahl-dunkel-fg) 62%, transparent)"
      },
      {
        "id": "nc-nav-auswahl-dunkel-karte",
        "label": "Auswahl dunkel: Karte",
        "type": "color",
        "default": "var(--fnd-primitive-graphit-950)"
      },
      {
        "id": "nc-nav-auswahl-hell-fg2",
        "label": "Auswahl hell: Nebentext",
        "type": "color",
        "default": "var(--fnd-primitive-graphit-700)"
      },
      {
        "id": "nc-nav-auswahl-hell-karte",
        "label": "Auswahl hell: Karte",
        "type": "color",
        "default": "var(--fnd-primitive-graphit-100)"
      },
      {
        "id": "nc-nav-auswahl-abdunkeln",
        "label": "Auswahl: Abdunkeln unter dem Panel",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 45%, transparent)"
      },
      {
        "id": "nc-nav-auswahl-karte-schatten",
        "label": "Auswahl: Schatten Karte",
        "type": "shadow",
        "default": "0 20px 40px -16px color-mix(in srgb, var(--fnd-color-always-dark) 45%, transparent)"
      },
      {
        "id": "nc-nav-auswahl-palette-z",
        "label": "Auswahl: Ebene der Such-Palette",
        "type": "generic",
        "default": "var(--fnd-z-modal)"
      },
      {
        "id": "nc-nav-auswahl-palette-abdunkeln",
        "label": "Auswahl: Abdunkeln unter der Such-Palette",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 50%, transparent)"
      },
      {
        "id": "nc-nav-auswahl-palette-radius",
        "label": "Auswahl: Radius Such-Palette",
        "type": "size",
        "default": "var(--fnd-radius-4xl)"
      },
      {
        "id": "nc-nav-auswahl-palette-schatten",
        "label": "Auswahl: Schatten Such-Palette",
        "type": "shadow",
        "default": "0 40px 80px -24px color-mix(in srgb, var(--fnd-color-always-dark) 70%, transparent)"
      },
      {
        "id": "nc-nav-auswahl-palette-gewaehlt",
        "label": "Auswahl: Deckkraft gewählter Treffer",
        "type": "opacity",
        "default": "0.1"
      },
      {
        "id": "nc-nav-auswahl-hell-mark",
        "label": "Auswahl hell: Markierung im Treffer",
        "type": "color",
        "default": "var(--fnd-accent-100)"
      },
      {
        "id": "nc-nav-menu-item-gap",
        "label": "Menu Item Gap",
        "type": "size",
        "default": "0.125rem"
      },
      {
        "id": "nc-nav-menu-item-margin",
        "label": "Menu Item Margin",
        "type": "size",
        "default": "0"
      },
      {
        "id": "nc-nav-menu-trigger-color",
        "label": "Menu Trigger Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-nav-menu-trigger-hover-bg",
        "label": "Menu Trigger Hover BG",
        "type": "color",
        "ref": "background-secondary",
        "default": "var(--nc-nav-mol-link-hover-bg)"
      },
      {
        "id": "nc-nav-menu-trigger-active-bg",
        "label": "Menu Trigger Active BG",
        "type": "color",
        "ref": "background-tertiary"
      },
      {
        "id": "nc-nav-menu-trigger-radius",
        "label": "Menu Trigger Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-nav-menu-trigger-font-size",
        "label": "Menu Trigger Font Size",
        "type": "size",
        "default": "var(--nc-type-label-size)"
      },
      {
        "id": "nc-nav-menu-trigger-font-weight",
        "label": "Menu Trigger Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-medium)"
      },
      {
        "id": "nc-nav-menu-trigger-padding-x",
        "label": "Menu Trigger Padding X",
        "type": "size",
        "default": "0.75rem"
      },
      {
        "id": "nc-nav-menu-trigger-padding-y",
        "label": "Menu Trigger Padding Y",
        "type": "size",
        "default": "0.5rem"
      },
      {
        "id": "nc-nav-menu-viewport-bg",
        "label": "Menu Viewport BG",
        "type": "color",
        "default": "var(--nc-popover-bg)"
      },
      {
        "id": "nc-nav-menu-viewport-border",
        "label": "Menu Viewport Border",
        "type": "color",
        "ref": "border-secondary",
        "default": "var(--nc-popover-border)"
      },
      {
        "id": "nc-nav-menu-viewport-radius",
        "label": "Menu Viewport Radius",
        "type": "radius",
        "default": "var(--nc-popover-radius)"
      },
      {
        "id": "nc-nav-menu-viewport-shadow",
        "label": "Menu Viewport Shadow",
        "type": "color",
        "default": "var(--nc-popover-shadow)"
      },
      {
        "id": "nc-nav-menu-viewport-width",
        "label": "Menu Viewport Width",
        "type": "size",
        "default": "500px"
      },
      {
        "id": "nc-nav-menu-content-padding",
        "label": "Menu Content Padding",
        "type": "size",
        "default": "1rem"
      },
      {
        "id": "nc-nav-menu-content-width",
        "label": "Menu Content Width",
        "type": "size",
        "default": "500px"
      },
      {
        "id": "nc-nav-menu-link-radius",
        "label": "Menu Link Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-nav-menu-link-hover-bg",
        "label": "Menu Link Hover BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-nav-menu-link-padding",
        "label": "Menu Link Padding",
        "type": "size",
        "default": "0.75rem"
      },
      {
        "id": "nc-nav-menu-indicator-color",
        "label": "Menu Indicator Color",
        "type": "color",
        "ref": "interactive-default",
        "default": "var(--nc-nav-mol-link-active-border)"
      },
      {
        "id": "nc-nav-menu-indicator-height",
        "label": "Menu Indicator Height",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-nav-menu-mega-columns",
        "label": "Menu Mega Columns",
        "type": "generic",
        "default": "2"
      },
      {
        "id": "nc-nav-menu-mega-gap",
        "label": "Menu Mega Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-nav-menu-featured-bg",
        "label": "Menu Featured BG",
        "type": "color",
        "default": "linear-gradient(135deg, var(--fnd-color-background-secondary), var(--fnd-color-background-tertiary))"
      },
      {
        "id": "nc-nav-menu-featured-radius",
        "label": "Menu Featured Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-nav-menu-featured-padding",
        "label": "Menu Featured Padding",
        "type": "size",
        "default": "1rem"
      },
      {
        "id": "nc-nav-menu-duration",
        "label": "Menu Duration",
        "type": "duration",
        "default": "200ms"
      },
      {
        "id": "nc-nav-menu-ease",
        "label": "Menu Ease",
        "type": "generic",
        "default": "cubic-bezier(0.16, 1, 0.3, 1)"
      },
      {
        "id": "nc-nav-menu-kicker-font-size",
        "label": "Menu Kicker Font Size",
        "type": "size",
        "default": "var(--nc-type-caption-size)"
      },
      {
        "id": "nc-nav-menu-kicker-font-weight",
        "label": "Menu Kicker Font Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-nav-menu-kicker-color",
        "label": "Menu Kicker Color",
        "type": "color",
        "ref": "text-tertiary"
      },
      {
        "id": "nc-nav-menu-kicker-text-transform",
        "label": "Menu Kicker Text Transform",
        "type": "size",
        "default": "capitalize"
      },
      {
        "id": "nc-nav-menu-kicker-letter-spacing",
        "label": "Menu Kicker Letter Spacing",
        "type": "size",
        "default": "0.06em"
      },
      {
        "id": "nc-nav-menu-kicker-margin-bottom",
        "label": "Menu Kicker Margin Bottom",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-nav-menu-callout-card-radius",
        "label": "Menu Callout Card Radius",
        "type": "radius",
        "default": "var(--fnd-radius-md)"
      },
      {
        "id": "nc-nav-menu-callout-card-padding",
        "label": "Menu Callout Card Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-05)"
      },
      {
        "id": "nc-nav-menu-callout-card-min-height",
        "label": "Menu Callout Card Min Height",
        "type": "size",
        "default": "200px"
      }
    ]
  },
  {
    "id": "parallax",
    "label": "Parallax",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-parallax-radius",
          "nc-parallax-gap"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-parallax-bg",
          "nc-parallax-square-color"
        ]
      },
      {
        "id": "interaction",
        "label": "Bewegung & Zustand",
        "category": "state",
        "tokenIds": [
          "nc-parallax-opacity"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-parallax-radius",
        "label": "Radius",
        "type": "radius",
        "default": "8px"
      },
      {
        "id": "nc-parallax-gap",
        "label": "Gap",
        "type": "size",
        "default": "6px"
      },
      {
        "id": "nc-parallax-bg",
        "label": "BG",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-parallax-square-color",
        "label": "Square Color",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-parallax-opacity",
        "label": "Opacity",
        "type": "opacity",
        "default": "0.12"
      }
    ]
  },
  {
    "id": "reference-page",
    "label": "Reference Page",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-refpage-gap",
          "nc-refpage-column-gap",
          "nc-refpage-toc-width",
          "nc-refpage-toc-size",
          "nc-refpage-toc-sub-size",
          "nc-refpage-toc-title-size",
          "nc-refpage-marker-width"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-refpage-active-color"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-refpage-gap",
        "label": "Nc Refpage Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-08)"
      },
      {
        "id": "nc-refpage-column-gap",
        "label": "Nc Refpage Column Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-11)"
      },
      {
        "id": "nc-refpage-toc-width",
        "label": "Nc Refpage Toc Width",
        "type": "size",
        "default": "300px"
      },
      {
        "id": "nc-refpage-toc-size",
        "label": "Nc Refpage Toc Size",
        "type": "size",
        "default": "var(--nc-type-body-m-size)"
      },
      {
        "id": "nc-refpage-toc-sub-size",
        "label": "Nc Refpage Toc Sub Size",
        "type": "size",
        "default": "var(--nc-type-body-s-size)"
      },
      {
        "id": "nc-refpage-toc-title-size",
        "label": "Nc Refpage Toc Title Size",
        "type": "size",
        "default": "var(--nc-type-body-s-size)"
      },
      {
        "id": "nc-refpage-marker-width",
        "label": "Nc Refpage Marker Width",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-refpage-active-color",
        "label": "Nc Refpage Active Color",
        "type": "color",
        "ref": "background-accent"
      }
    ]
  },
  {
    "id": "role",
    "label": "Textrollen",
    "icon": "components",
    "subgroups": [
      {
        "id": "size",
        "label": "Größen",
        "tokenIds": [
          "nc-role-page",
          "nc-role-page-long",
          "nc-role-chapter",
          "nc-role-section",
          "nc-role-subsection",
          "nc-role-block",
          "nc-role-small",
          "nc-role-lead",
          "nc-role-text",
          "nc-role-meta",
          "nc-role-kicker"
        ]
      },
      {
        "id": "spacing",
        "label": "Abstände",
        "tokenIds": [
          "nc-role-gap-tight",
          "nc-role-gap-medium",
          "nc-role-gap-head",
          "nc-role-gap-content"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-role-page",
        "label": "Seitentitel",
        "type": "size",
        "default": "clamp(2.125rem, 1.65rem + 2.375vw, 4.5rem)"
      },
      {
        "id": "nc-role-page-long",
        "label": "Seitentitel lang (über 50 Zeichen)",
        "type": "size",
        "default": "clamp(2rem, 1.725rem + 1.375vw, 3.375rem)"
      },
      {
        "id": "nc-role-chapter",
        "label": "Kapitel (H2)",
        "type": "size",
        "default": "clamp(1.875rem, 1.425rem + 2.25vw, 4.125rem)"
      },
      {
        "id": "nc-role-section",
        "label": "Abschnitt (H2)",
        "type": "size",
        "default": "clamp(1.625rem, 1.3rem + 1.625vw, 3.25rem)"
      },
      {
        "id": "nc-role-subsection",
        "label": "Unterabschnitt (H2/H3)",
        "type": "size",
        "default": "clamp(1.375rem, 1.225rem + .75vw, 2.125rem)"
      },
      {
        "id": "nc-role-block",
        "label": "Block und Karte (H3)",
        "type": "size",
        "default": "clamp(1.25rem, 1.175rem + .375vw, 1.625rem)"
      },
      {
        "id": "nc-role-small",
        "label": "Akkordeon, Reiter (H4)",
        "type": "size",
        "default": "clamp(1.125rem, 1.1rem + .125vw, 1.25rem)"
      },
      {
        "id": "nc-role-lead",
        "label": "Einleitung",
        "type": "size",
        "default": "clamp(1.125rem, 1.075rem + .25vw, 1.375rem)"
      },
      {
        "id": "nc-role-text",
        "label": "Text",
        "type": "size",
        "default": "clamp(1rem, .975rem + .125vw, 1.125rem)"
      },
      {
        "id": "nc-role-meta",
        "label": "Nebentext",
        "type": "size",
        "default": "clamp(.875rem, .85rem + .125vw, 1rem)"
      },
      {
        "id": "nc-role-kicker",
        "label": "Dachzeile",
        "type": "size",
        "default": "clamp(.875rem, .8625rem + .0625vw, .9375rem)"
      },
      {
        "id": "nc-role-gap-tight",
        "label": "Abstand Dachzeile zu Titel",
        "type": "spacing",
        "default": "clamp(.5rem, .45rem + .25vw, .75rem)"
      },
      {
        "id": "nc-role-gap-medium",
        "label": "Abstand Titel zu Einleitung",
        "type": "spacing",
        "default": "clamp(.75rem, .65rem + .5vw, 1.25rem)"
      },
      {
        "id": "nc-role-gap-head",
        "label": "Abstand Seitentitel zu Einleitung",
        "type": "spacing",
        "default": "clamp(1rem, .85rem + .75vw, 1.75rem)"
      },
      {
        "id": "nc-role-gap-content",
        "label": "Abstand Kopf zu Inhalt",
        "type": "spacing",
        "default": "clamp(2rem, 1.7rem + 1.5vw, 3.5rem)"
      }
    ]
  },
  {
    "id": "type",
    "label": "Type",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-type-display-l-size",
          "nc-type-display-m-size",
          "nc-type-display-s-size",
          "nc-type-heading-l-size",
          "nc-type-heading-m-size",
          "nc-type-heading-s-size",
          "nc-type-body-l-size",
          "nc-type-body-m-size",
          "nc-type-body-s-size",
          "nc-type-label-size",
          "nc-type-caption-size"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-type-display-l-weight",
          "nc-type-display-m-weight",
          "nc-type-display-s-weight",
          "nc-type-heading-l-weight",
          "nc-type-heading-m-weight",
          "nc-type-heading-s-weight",
          "nc-type-body-l-weight",
          "nc-type-body-m-weight",
          "nc-type-body-s-weight",
          "nc-type-label-weight",
          "nc-type-caption-weight"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-type-display-l-lh",
          "nc-type-display-l-ls",
          "nc-type-display-m-lh",
          "nc-type-display-m-ls",
          "nc-type-display-s-lh",
          "nc-type-display-s-ls",
          "nc-type-heading-l-lh",
          "nc-type-heading-l-ls",
          "nc-type-heading-m-lh",
          "nc-type-heading-m-ls",
          "nc-type-heading-s-lh",
          "nc-type-heading-s-ls",
          "nc-type-body-l-lh",
          "nc-type-body-l-ls",
          "nc-type-body-m-lh",
          "nc-type-body-m-ls",
          "nc-type-body-s-lh",
          "nc-type-body-s-ls",
          "nc-type-label-lh",
          "nc-type-label-ls",
          "nc-type-caption-lh",
          "nc-type-caption-ls"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-type-display-l-size",
        "label": "Display L Size",
        "type": "size",
        "default": "var(--fs-5xl)"
      },
      {
        "id": "nc-type-display-l-weight",
        "label": "Display L Weight",
        "type": "fontWeight",
        "default": "800"
      },
      {
        "id": "nc-type-display-l-lh",
        "label": "Display L Lh",
        "type": "generic",
        "default": "1.05"
      },
      {
        "id": "nc-type-display-l-ls",
        "label": "Display L Ls",
        "type": "size",
        "default": "-0.03em"
      },
      {
        "id": "nc-type-display-m-size",
        "label": "Display M Size",
        "type": "size",
        "default": "var(--fs-4xl)"
      },
      {
        "id": "nc-type-display-m-weight",
        "label": "Display M Weight",
        "type": "fontWeight",
        "default": "800"
      },
      {
        "id": "nc-type-display-m-lh",
        "label": "Display M Lh",
        "type": "generic",
        "default": "1.08"
      },
      {
        "id": "nc-type-display-m-ls",
        "label": "Display M Ls",
        "type": "size",
        "default": "-0.02em"
      },
      {
        "id": "nc-type-display-s-size",
        "label": "Display S Size",
        "type": "size",
        "default": "var(--fs-3xl)"
      },
      {
        "id": "nc-type-display-s-weight",
        "label": "Display S Weight",
        "type": "fontWeight",
        "default": "700"
      },
      {
        "id": "nc-type-display-s-lh",
        "label": "Display S Lh",
        "type": "generic",
        "default": "1.10"
      },
      {
        "id": "nc-type-display-s-ls",
        "label": "Display S Ls",
        "type": "size",
        "default": "-0.02em"
      },
      {
        "id": "nc-type-heading-l-size",
        "label": "Heading L Size",
        "type": "size",
        "default": "var(--fs-2xl)"
      },
      {
        "id": "nc-type-heading-l-weight",
        "label": "Heading L Weight",
        "type": "fontWeight",
        "default": "700"
      },
      {
        "id": "nc-type-heading-l-lh",
        "label": "Heading L Lh",
        "type": "generic",
        "default": "1.15"
      },
      {
        "id": "nc-type-heading-l-ls",
        "label": "Heading L Ls",
        "type": "size",
        "default": "-0.01em"
      },
      {
        "id": "nc-type-heading-m-size",
        "label": "Heading M Size",
        "type": "size",
        "default": "var(--fs-xl)"
      },
      {
        "id": "nc-type-heading-m-weight",
        "label": "Heading M Weight",
        "type": "fontWeight",
        "default": "700"
      },
      {
        "id": "nc-type-heading-m-lh",
        "label": "Heading M Lh",
        "type": "generic",
        "default": "1.20"
      },
      {
        "id": "nc-type-heading-m-ls",
        "label": "Heading M Ls",
        "type": "size",
        "default": "-0.01em"
      },
      {
        "id": "nc-type-heading-s-size",
        "label": "Heading S Size",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-type-heading-s-weight",
        "label": "Heading S Weight",
        "type": "fontWeight",
        "default": "600"
      },
      {
        "id": "nc-type-heading-s-lh",
        "label": "Heading S Lh",
        "type": "generic",
        "default": "1.30"
      },
      {
        "id": "nc-type-heading-s-ls",
        "label": "Heading S Ls",
        "type": "generic",
        "default": "0"
      },
      {
        "id": "nc-type-body-l-size",
        "label": "Body L Size",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-type-body-l-weight",
        "label": "Body L Weight",
        "type": "fontWeight",
        "default": "400"
      },
      {
        "id": "nc-type-body-l-lh",
        "label": "Body L Lh",
        "type": "generic",
        "default": "1.50"
      },
      {
        "id": "nc-type-body-l-ls",
        "label": "Body L Ls",
        "type": "generic",
        "default": "0"
      },
      {
        "id": "nc-type-body-m-size",
        "label": "Body M Size",
        "type": "size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-type-body-m-weight",
        "label": "Body M Weight",
        "type": "fontWeight",
        "default": "400"
      },
      {
        "id": "nc-type-body-m-lh",
        "label": "Body M Lh",
        "type": "generic",
        "default": "1.60"
      },
      {
        "id": "nc-type-body-m-ls",
        "label": "Body M Ls",
        "type": "generic",
        "default": "0"
      },
      {
        "id": "nc-type-body-s-size",
        "label": "Body S Size",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-type-body-s-weight",
        "label": "Body S Weight",
        "type": "fontWeight",
        "default": "400"
      },
      {
        "id": "nc-type-body-s-lh",
        "label": "Body S Lh",
        "type": "generic",
        "default": "1.50"
      },
      {
        "id": "nc-type-body-s-ls",
        "label": "Body S Ls",
        "type": "generic",
        "default": "0"
      },
      {
        "id": "nc-type-label-size",
        "label": "Label Size",
        "type": "size",
        "default": "var(--fs-base)"
      },
      {
        "id": "nc-type-label-weight",
        "label": "Label Weight",
        "type": "fontWeight",
        "default": "500"
      },
      {
        "id": "nc-type-label-lh",
        "label": "Label Lh",
        "type": "generic",
        "default": "1.20"
      },
      {
        "id": "nc-type-label-ls",
        "label": "Label Ls",
        "type": "generic",
        "default": "0"
      },
      {
        "id": "nc-type-caption-size",
        "label": "Caption Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-type-caption-weight",
        "label": "Caption Weight",
        "type": "fontWeight",
        "default": "500"
      },
      {
        "id": "nc-type-caption-lh",
        "label": "Caption Lh",
        "type": "generic",
        "default": "1.40"
      },
      {
        "id": "nc-type-caption-ls",
        "label": "Caption Ls",
        "type": "size",
        "default": "0.04em"
      }
    ]
  },
  {
    "id": "chapter-nav",
    "label": "Chapter Nav",
    "icon": "components",
    "subgroups": [
      {
        "id": "geometry",
        "label": "Geometrie",
        "tokenIds": [
          "nc-chapter-nav-gap",
          "nc-chapter-nav-padding-block",
          "nc-chapter-nav-padding",
          "nc-chapter-nav-size",
          "nc-chapter-nav-marker-height",
          "nc-chapter-nav-top",
          "nc-chapter-nav-scroll-margin",
          "nc-chapter-nav-toc-radius",
          "nc-chapter-nav-toc-padding",
          "nc-chapter-nav-toc-gap",
          "nc-chapter-nav-toc-title-size",
          "nc-chapter-nav-toc-size"
        ]
      },
      {
        "id": "typography",
        "label": "Typografie",
        "tokenIds": [
          "nc-chapter-nav-weight"
        ]
      },
      {
        "id": "colors",
        "label": "Farben",
        "category": "main",
        "tokenIds": [
          "nc-chapter-nav-bg",
          "nc-chapter-nav-border",
          "nc-chapter-nav-color",
          "nc-chapter-nav-color-active",
          "nc-chapter-nav-toc-bg",
          "nc-chapter-nav-toc-border",
          "nc-chapter-nav-toc-title-color",
          "nc-chapter-nav-toc-color",
          "nc-chapter-nav-toc-number-color"
        ]
      },
      {
        "id": "other",
        "label": "Weitere",
        "tokenIds": [
          "nc-chapter-nav-family",
          "nc-chapter-nav-marker"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-chapter-nav-bg",
        "label": "BG",
        "type": "color",
        "ref": "background-base"
      },
      {
        "id": "nc-chapter-nav-border",
        "label": "Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-chapter-nav-gap",
        "label": "Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-06)"
      },
      {
        "id": "nc-chapter-nav-padding-block",
        "label": "Padding Block",
        "type": "spacing",
        "default": "var(--fnd-spacing-04)"
      },
      {
        "id": "nc-chapter-nav-padding",
        "label": "Padding",
        "type": "size",
        "default": "var(--nc-chapter-nav-padding-block) 0"
      },
      {
        "id": "nc-chapter-nav-family",
        "label": "Family",
        "type": "fontFamily",
        "default": "var(--font-heading)"
      },
      {
        "id": "nc-chapter-nav-size",
        "label": "Size",
        "type": "size",
        "default": "var(--nc-type-body-m-size)"
      },
      {
        "id": "nc-chapter-nav-weight",
        "label": "Weight",
        "type": "fontWeight",
        "default": "var(--fnd-font-weight-semibold)"
      },
      {
        "id": "nc-chapter-nav-color",
        "label": "Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-chapter-nav-color-active",
        "label": "Color Active",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-chapter-nav-marker",
        "label": "Marker",
        "type": "color",
        "ref": "background-accent"
      },
      {
        "id": "nc-chapter-nav-marker-height",
        "label": "Marker Height",
        "type": "size",
        "default": "2px"
      },
      {
        "id": "nc-chapter-nav-top",
        "label": "Top",
        "type": "size",
        "default": "var(--nc-nav-height, 72px)"
      },
      {
        "id": "nc-chapter-nav-scroll-margin",
        "label": "Scroll Margin",
        "type": "spacing",
        "default": "calc(var(--nc-nav-height, 72px) + 56px + var(--fnd-spacing-05))"
      },
      {
        "id": "nc-chapter-nav-toc-bg",
        "label": "Toc BG",
        "type": "color",
        "ref": "background-secondary"
      },
      {
        "id": "nc-chapter-nav-toc-border",
        "label": "Toc Border",
        "type": "color",
        "ref": "border-secondary"
      },
      {
        "id": "nc-chapter-nav-toc-radius",
        "label": "Toc Radius",
        "type": "radius",
        "default": "var(--fnd-radius-sm)"
      },
      {
        "id": "nc-chapter-nav-toc-padding",
        "label": "Toc Padding",
        "type": "spacing",
        "default": "var(--fnd-spacing-05) var(--fnd-spacing-06)"
      },
      {
        "id": "nc-chapter-nav-toc-gap",
        "label": "Toc Gap",
        "type": "spacing",
        "default": "var(--fnd-spacing-02) var(--fnd-spacing-06)"
      },
      {
        "id": "nc-chapter-nav-toc-title-size",
        "label": "Toc Title Size",
        "type": "size",
        "default": "var(--fs-xs)"
      },
      {
        "id": "nc-chapter-nav-toc-title-color",
        "label": "Toc Title Color",
        "type": "color",
        "ref": "text-secondary"
      },
      {
        "id": "nc-chapter-nav-toc-size",
        "label": "Toc Size",
        "type": "size",
        "default": "var(--nc-type-body-m-size)"
      },
      {
        "id": "nc-chapter-nav-toc-color",
        "label": "Toc Color",
        "type": "color",
        "ref": "text-primary"
      },
      {
        "id": "nc-chapter-nav-toc-number-color",
        "label": "Toc Number Color",
        "type": "color",
        "ref": "text-tertiary"
      }
    ]
  },
  {
    "id": "lightbox",
    "label": "Lightbox",
    "icon": "zoom-in",
    "subgroups": [
      {
        "id": "flaeche",
        "label": "Fläche",
        "tokenIds": [
          "nc-lightbox-bg",
          "nc-lightbox-color",
          "nc-lightbox-color-muted",
          "nc-lightbox-accent",
          "nc-lightbox-on-accent",
          "nc-lightbox-divider",
          "nc-lightbox-bar-padding",
          "nc-lightbox-caption-title-size",
          "nc-lightbox-caption-text-size"
        ]
      },
      {
        "id": "knoepfe",
        "label": "Knöpfe",
        "tokenIds": [
          "nc-lightbox-button-size",
          "nc-lightbox-button-bg",
          "nc-lightbox-button-bg-hover",
          "nc-lightbox-button-gap",
          "nc-lightbox-tooltip-bg",
          "nc-lightbox-tooltip-color"
        ]
      },
      {
        "id": "bild",
        "label": "Bild und Bewegung",
        "tokenIds": [
          "nc-lightbox-image-radius",
          "nc-lightbox-motion-duration",
          "nc-lightbox-motion-ease"
        ]
      },
      {
        "id": "detailpunkte",
        "label": "Detailpunkte",
        "tokenIds": [
          "nc-lightbox-punkt-size",
          "nc-lightbox-punkt-ring",
          "nc-lightbox-hint-bg"
        ]
      },
      {
        "id": "minikarte",
        "label": "Minikarte",
        "tokenIds": [
          "nc-lightbox-minimap-width",
          "nc-lightbox-minimap-border"
        ]
      },
      {
        "id": "theater",
        "label": "Theatermodus",
        "tokenIds": [
          "nc-lightbox-aside-width",
          "nc-lightbox-aside-title-size",
          "nc-lightbox-thumb-height",
          "nc-lightbox-progress-height"
        ]
      }
    ],
    "tokens": [
      {
        "id": "nc-lightbox-bg",
        "label": "Fläche",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-lightbox-color",
        "label": "Text und Symbole",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-lightbox-color-muted",
        "label": "Text gedämpft (Zähler, Bildtext)",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 72%, transparent)"
      },
      {
        "id": "nc-lightbox-accent",
        "label": "Akzent (gedrückte Knöpfe, Detailpunkte, Rahmen)",
        "type": "color",
        "default": "var(--fnd-color-background-accent)"
      },
      {
        "id": "nc-lightbox-on-accent",
        "label": "Symbol auf Akzent",
        "type": "color",
        "default": "var(--fnd-color-on-accent)"
      },
      {
        "id": "nc-lightbox-divider",
        "label": "Trennlinie",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 12%, transparent)"
      },
      {
        "id": "nc-lightbox-bar-padding",
        "label": "Innenabstand der Leiste",
        "type": "spacing",
        "default": "var(--fnd-spacing-03) var(--fnd-spacing-04)"
      },
      {
        "id": "nc-lightbox-caption-title-size",
        "label": "Bildunterschrift — Größe Titel",
        "type": "size",
        "default": "var(--fs-lg)"
      },
      {
        "id": "nc-lightbox-caption-text-size",
        "label": "Bildunterschrift — Größe Text",
        "type": "size",
        "default": "var(--fs-sm)"
      },
      {
        "id": "nc-lightbox-button-size",
        "label": "Knopfgröße",
        "type": "size",
        "default": "2.75rem"
      },
      {
        "id": "nc-lightbox-button-bg",
        "label": "Knopf — Fläche",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 10%, transparent)"
      },
      {
        "id": "nc-lightbox-button-bg-hover",
        "label": "Knopf — Fläche beim Überfahren",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 20%, transparent)"
      },
      {
        "id": "nc-lightbox-button-gap",
        "label": "Abstand der Knöpfe",
        "type": "spacing",
        "default": "var(--fnd-spacing-02)"
      },
      {
        "id": "nc-lightbox-tooltip-bg",
        "label": "Tooltip Fläche",
        "type": "color",
        "default": "var(--fnd-color-always-light)"
      },
      {
        "id": "nc-lightbox-tooltip-color",
        "label": "Tooltip Schriftfarbe",
        "type": "color",
        "default": "var(--fnd-color-always-dark)"
      },
      {
        "id": "nc-lightbox-image-radius",
        "label": "Bild — Radius",
        "type": "radius",
        "default": "var(--fnd-radius-xs)"
      },
      {
        "id": "nc-lightbox-motion-duration",
        "label": "Übergang — Dauer",
        "type": "duration",
        "default": ".5s"
      },
      {
        "id": "nc-lightbox-motion-ease",
        "label": "Übergang — Kurve",
        "type": "generic",
        "default": "cubic-bezier(0.16, 1, 0.3, 1)"
      },
      {
        "id": "nc-lightbox-punkt-size",
        "label": "Detailpunkt — Trefferfläche",
        "type": "size",
        "default": "2.75rem"
      },
      {
        "id": "nc-lightbox-punkt-ring",
        "label": "Detailpunkt — Ring",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 90%, transparent)"
      },
      {
        "id": "nc-lightbox-hint-bg",
        "label": "Hinweis — Fläche",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-dark) 86%, transparent)"
      },
      {
        "id": "nc-lightbox-minimap-width",
        "label": "Minikarte — Breite",
        "type": "size",
        "default": "8rem"
      },
      {
        "id": "nc-lightbox-minimap-border",
        "label": "Minikarte — Rahmen",
        "type": "color",
        "default": "color-mix(in srgb, var(--fnd-color-always-light) 30%, transparent)"
      },
      {
        "id": "nc-lightbox-aside-width",
        "label": "Theater — Breite der Textspalte",
        "type": "size",
        "default": "21.25rem"
      },
      {
        "id": "nc-lightbox-aside-title-size",
        "label": "Theater — Größe Titel",
        "type": "size",
        "default": "var(--fs-2xl)"
      },
      {
        "id": "nc-lightbox-thumb-height",
        "label": "Theater — Höhe Filmstreifen",
        "type": "size",
        "default": "4rem"
      },
      {
        "id": "nc-lightbox-progress-height",
        "label": "Theater — Höhe Fortschrittsbalken",
        "type": "size",
        "default": "3px"
      }
    ]
  }
]

// ---------------------------------------------------------------------------
// Foundation non-color tokens
// ---------------------------------------------------------------------------

export const foundationTokens = {
  "radius": {
    "label": "Border Radius",
    "icon": "border-radius",
    "tokens": {
      "null": {
        "label": "None",
        "value": "0px",
        "cssVar": "--fnd-radius-null"
      },
      "xs": {
        "label": "XS",
        "value": "2px",
        "cssVar": "--fnd-radius-xs"
      },
      "sm": {
        "label": "SM (Default)",
        "value": "4px",
        "cssVar": "--fnd-radius-sm"
      },
      "md": {
        "label": "MD",
        "value": "6px",
        "cssVar": "--fnd-radius-md"
      },
      "lg": {
        "label": "LG",
        "value": "8px",
        "cssVar": "--fnd-radius-lg"
      },
      "xl": {
        "label": "XL",
        "value": "10px",
        "cssVar": "--fnd-radius-xl"
      },
      "2xl": {
        "label": "2XL",
        "value": "12px",
        "cssVar": "--fnd-radius-2xl"
      },
      "3xl": {
        "label": "3XL",
        "value": "14px",
        "cssVar": "--fnd-radius-3xl"
      },
      "4xl": {
        "label": "4XL",
        "value": "16px",
        "cssVar": "--fnd-radius-4xl"
      },
      "full": {
        "label": "Full",
        "value": "9999px",
        "cssVar": "--fnd-radius-full"
      }
    }
  },
  "spacing": {
    "label": "Spacing",
    "icon": "spacing-horizontal",
    "tokens": {
      "10": {
        "label": "10",
        "value": "64px",
        "cssVar": "--fnd-spacing-10"
      },
      "11": {
        "label": "11",
        "value": "80px",
        "cssVar": "--fnd-spacing-11"
      },
      "12": {
        "label": "12",
        "value": "120px",
        "cssVar": "--fnd-spacing-12"
      },
      "13": {
        "label": "13",
        "value": "160px",
        "cssVar": "--fnd-spacing-13"
      },
      "01": {
        "label": "01",
        "value": "4px",
        "cssVar": "--fnd-spacing-01"
      },
      "02": {
        "label": "02",
        "value": "8px",
        "cssVar": "--fnd-spacing-02"
      },
      "03": {
        "label": "03",
        "value": "12px",
        "cssVar": "--fnd-spacing-03"
      },
      "04": {
        "label": "04",
        "value": "16px",
        "cssVar": "--fnd-spacing-04"
      },
      "05": {
        "label": "05",
        "value": "20px",
        "cssVar": "--fnd-spacing-05"
      },
      "06": {
        "label": "06",
        "value": "24px",
        "cssVar": "--fnd-spacing-06"
      },
      "07": {
        "label": "07",
        "value": "32px",
        "cssVar": "--fnd-spacing-07"
      },
      "08": {
        "label": "08",
        "value": "40px",
        "cssVar": "--fnd-spacing-08"
      },
      "09": {
        "label": "09",
        "value": "48px",
        "cssVar": "--fnd-spacing-09"
      }
    }
  },
  "size": {
    "label": "Sizes",
    "icon": "ruler-measure",
    "tokens": {
      "xs": {
        "label": "XS",
        "value": "1.5rem",
        "type": "size",
        "cssVar": "--fnd-size-xs"
      },
      "sm": {
        "label": "SM",
        "value": "2rem",
        "type": "size",
        "cssVar": "--fnd-size-sm"
      },
      "md": {
        "label": "MD",
        "value": "2.5rem",
        "type": "size",
        "cssVar": "--fnd-size-md"
      },
      "lg": {
        "label": "LG",
        "value": "3rem",
        "type": "size",
        "cssVar": "--fnd-size-lg"
      },
      "xl": {
        "label": "XL",
        "value": "4rem",
        "type": "size",
        "cssVar": "--fnd-size-xl"
      },
      "2xl": {
        "label": "2XL",
        "value": "5rem",
        "type": "size",
        "cssVar": "--fnd-size-2xl"
      },
      "touch-target": {
        "label": "Touch Target (WCAG 2.5.8)",
        "value": "2.75rem",
        "type": "size",
        "cssVar": "--fnd-size-touch-target"
      }
    }
  },
  "shadow": {
    "label": "Shadow",
    "icon": "shadow",
    "tokens": {
      "xs": {
        "label": "XS",
        "value": "0 1px 2px rgba(15, 23, 42, 0.06)",
        "cssVar": "--fnd-shadow-xs"
      },
      "sm": {
        "label": "SM",
        "value": "0 4px 10px rgba(15, 23, 42, 0.08)",
        "cssVar": "--fnd-shadow-sm"
      },
      "md": {
        "label": "MD",
        "value": "0 10px 24px rgba(15, 23, 42, 0.12)",
        "cssVar": "--fnd-shadow-md"
      },
      "lg": {
        "label": "LG",
        "value": "0 18px 40px rgba(15, 23, 42, 0.16)",
        "cssVar": "--fnd-shadow-lg"
      },
      "xl": {
        "label": "XL",
        "value": "0 30px 60px rgba(15, 23, 42, 0.2)",
        "cssVar": "--fnd-shadow-xl"
      }
    }
  },
  "elevation": {
    "label": "Elevation",
    "icon": "stack-3",
    "tokens": {
      "base": {
        "label": "Base",
        "value": "xs",
        "maps_to": "shadow",
        "cssVar": "--fnd-elevation-base",
        "resolved_value": "var(--fnd-shadow-xs)"
      },
      "raised": {
        "label": "Raised",
        "value": "sm",
        "maps_to": "shadow",
        "cssVar": "--fnd-elevation-raised",
        "resolved_value": "var(--fnd-shadow-sm)"
      },
      "floating": {
        "label": "Floating",
        "value": "md",
        "maps_to": "shadow",
        "cssVar": "--fnd-elevation-floating",
        "resolved_value": "var(--fnd-shadow-md)"
      },
      "overlay": {
        "label": "Overlay",
        "value": "lg",
        "maps_to": "shadow",
        "cssVar": "--fnd-elevation-overlay",
        "resolved_value": "var(--fnd-shadow-lg)"
      },
      "modal": {
        "label": "Modal",
        "value": "xl",
        "maps_to": "shadow",
        "cssVar": "--fnd-elevation-modal",
        "resolved_value": "var(--fnd-shadow-xl)"
      }
    }
  },
  "opacity": {
    "label": "Opacity",
    "icon": "eye",
    "tokens": {
      "disabled": {
        "label": "Disabled",
        "value": 0.5,
        "cssVar": "--fnd-opacity-disabled"
      },
      "hover": {
        "label": "Hover",
        "value": 0.08,
        "cssVar": "--fnd-opacity-hover"
      },
      "focus": {
        "label": "Focus",
        "value": 0.12,
        "cssVar": "--fnd-opacity-focus"
      },
      "pressed": {
        "label": "Pressed",
        "value": 0.12,
        "cssVar": "--fnd-opacity-pressed"
      },
      "dragged": {
        "label": "Dragged",
        "value": 0.16,
        "cssVar": "--fnd-opacity-dragged"
      },
      "muted": {
        "label": "Muted",
        "value": 0.6,
        "cssVar": "--fnd-opacity-muted"
      },
      "medium": {
        "label": "Medium",
        "value": 0.7,
        "cssVar": "--fnd-opacity-medium"
      },
      "high": {
        "label": "High",
        "value": 0.8,
        "cssVar": "--fnd-opacity-high"
      },
      "prominent": {
        "label": "Prominent",
        "value": 0.85,
        "cssVar": "--fnd-opacity-prominent"
      },
      "subtle": {
        "label": "Subtle",
        "value": 0.9,
        "cssVar": "--fnd-opacity-subtle"
      }
    }
  },
  "typography": {
    "label": "Typography",
    "icon": "typography",
    "tokens": {
      "font-body": {
        "label": "Body Font",
        "value": "Manrope, Helvetica Neue, Arial, sans-serif",
        "type": "font",
        "cssVar": "--font-body"
      },
      "font-heading": {
        "label": "Heading Font",
        "value": "neocosmo Sans, Helvetica Neue, Arial, sans-serif",
        "type": "font",
        "cssVar": "--font-heading"
      },
      "font-mono": {
        "label": "Mono Font",
        "value": "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace",
        "type": "font",
        "cssVar": "--font-mono"
      },
      "font-ui": {
        "label": "UI Font",
        "value": "var(--font-body)",
        "type": "font-rolle",
        "description": "Rolle Bedienelemente: verweist auf Fließtext, Überschriften oder Mono",
        "cssVar": "--font-ui"
      },
      "weight-light": {
        "label": "Light",
        "value": 300,
        "type": "weight",
        "cssVar": "--fnd-font-weight-light"
      },
      "weight-regular": {
        "label": "Regular",
        "value": 400,
        "type": "weight",
        "cssVar": "--fnd-font-weight-regular"
      },
      "weight-medium": {
        "label": "Medium",
        "value": 500,
        "type": "weight",
        "cssVar": "--fnd-font-weight-medium"
      },
      "weight-semibold": {
        "label": "Semibold",
        "value": 600,
        "type": "weight",
        "cssVar": "--fnd-font-weight-semibold"
      },
      "weight-bold": {
        "label": "Bold",
        "value": 700,
        "type": "weight",
        "cssVar": "--fnd-font-weight-bold"
      },
      "weight-black": {
        "label": "Black",
        "value": 900,
        "type": "weight",
        "cssVar": "--fnd-font-weight-black"
      },
      "weight-heading": {
        "label": "Heading",
        "value": 400,
        "type": "weight",
        "cssVar": "--fnd-font-weight-heading"
      },
      "weight-heading-strong": {
        "label": "Heading Strong",
        "value": 600,
        "type": "weight",
        "cssVar": "--fnd-font-weight-heading-strong"
      },
      "weight-body": {
        "label": "Body",
        "value": 400,
        "type": "weight",
        "cssVar": "--fnd-font-weight-body"
      },
      "weight-mono": {
        "label": "Mono",
        "value": 400,
        "type": "weight",
        "cssVar": "--fnd-font-weight-mono"
      },
      "weight-link": {
        "label": "link",
        "value": 550,
        "type": "weight",
        "cssVar": "--fnd-font-weight-link"
      }
    }
  },
  "tracking": {
    "label": "Tracking",
    "icon": "letter-spacing",
    "tokens": {
      "tighter": {
        "label": "Tighter",
        "value": "-0.03em",
        "type": "tracking",
        "cssVar": "--fnd-tracking-tighter"
      },
      "tight": {
        "label": "Tight",
        "value": "-0.02em",
        "type": "tracking",
        "cssVar": "--fnd-tracking-tight"
      },
      "snug": {
        "label": "Snug",
        "value": "-0.01em",
        "type": "tracking",
        "cssVar": "--fnd-tracking-snug"
      },
      "normal": {
        "label": "Normal",
        "value": "0em",
        "type": "tracking",
        "cssVar": "--fnd-tracking-normal"
      },
      "wide": {
        "label": "Wide",
        "value": "0.02em",
        "type": "tracking",
        "cssVar": "--fnd-tracking-wide"
      },
      "wider": {
        "label": "Wider",
        "value": "0.05em",
        "type": "tracking",
        "cssVar": "--fnd-tracking-wider"
      },
      "widest": {
        "label": "Widest",
        "value": "0.1em",
        "type": "tracking",
        "cssVar": "--fnd-tracking-widest"
      },
      "ultra": {
        "label": "Ultra",
        "value": "0.2em",
        "type": "tracking",
        "cssVar": "--fnd-tracking-ultra"
      }
    }
  },
  "motion": {
    "label": "Motion",
    "icon": "ripple",
    "tokens": {
      "easing-informative": {
        "label": "Informative",
        "value": "linear",
        "type": "easing",
        "cssVar": "--fnd-motion-ease-informative"
      },
      "easing-focused": {
        "label": "Focused",
        "value": "ease-in-out",
        "type": "easing",
        "cssVar": "--fnd-motion-ease-focused"
      },
      "easing-expressive": {
        "label": "Expressive",
        "value": "ease-out",
        "type": "easing",
        "cssVar": "--fnd-motion-ease-expressive"
      },
      "duration-quick": {
        "label": "Quick",
        "value": "0.2s",
        "type": "duration",
        "cssVar": "--fnd-motion-duration-200"
      },
      "duration-base": {
        "label": "Base",
        "value": "0.3s",
        "type": "duration",
        "cssVar": "--fnd-motion-duration-300"
      },
      "duration-slow": {
        "label": "Slow",
        "value": "0.45s",
        "type": "duration",
        "cssVar": "--fnd-motion-duration-450"
      }
    }
  },
  "border": {
    "label": "Border",
    "icon": "border-style-2",
    "tokens": {
      "width-null": {
        "label": "None",
        "value": "0px",
        "type": "width",
        "cssVar": "--fnd-border-width-null"
      },
      "width-xs": {
        "label": "XS (Hairline)",
        "value": "1px",
        "type": "width",
        "cssVar": "--fnd-border-width-xs"
      },
      "width-sm": {
        "label": "SM (Default)",
        "value": "1.5px",
        "type": "width",
        "cssVar": "--fnd-border-width-sm"
      },
      "width-md": {
        "label": "MD",
        "value": "2px",
        "type": "width",
        "cssVar": "--fnd-border-width-md"
      },
      "width-lg": {
        "label": "LG",
        "value": "3px",
        "type": "width",
        "cssVar": "--fnd-border-width-lg"
      },
      "width-xl": {
        "label": "XL",
        "value": "4px",
        "type": "width",
        "cssVar": "--fnd-border-width-xl"
      },
      "style-solid": {
        "label": "Solid",
        "value": "solid",
        "type": "style",
        "cssVar": "--fnd-border-style-solid"
      },
      "style-dashed": {
        "label": "Dashed",
        "value": "dashed",
        "type": "style",
        "cssVar": "--fnd-border-style-dashed"
      },
      "style-dotted": {
        "label": "Dotted",
        "value": "dotted",
        "type": "style",
        "cssVar": "--fnd-border-style-dotted"
      },
      "style-double": {
        "label": "Double",
        "value": "double",
        "type": "style",
        "cssVar": "--fnd-border-style-double"
      },
      "style-none": {
        "label": "None (Hidden)",
        "value": "none",
        "type": "style",
        "cssVar": "--fnd-border-style-none"
      }
    }
  },
  "zindex": {
    "label": "Z-Index",
    "icon": "stack-3",
    "tokens": {
      "base": {
        "label": "Base",
        "value": 1,
        "cssVar": "--fnd-z-base"
      },
      "dropdown": {
        "label": "Dropdown",
        "value": 100,
        "cssVar": "--fnd-z-dropdown"
      },
      "sticky": {
        "label": "Sticky",
        "value": 200,
        "cssVar": "--fnd-z-sticky"
      },
      "fixed": {
        "label": "Fixed",
        "value": 250,
        "cssVar": "--fnd-z-fixed"
      },
      "header": {
        "label": "Header",
        "value": 300,
        "cssVar": "--fnd-z-header"
      },
      "sidebar": {
        "label": "Sidebar",
        "value": 350,
        "cssVar": "--fnd-z-sidebar"
      },
      "drawer": {
        "label": "Drawer",
        "value": 400,
        "cssVar": "--fnd-z-drawer"
      },
      "modal-backdrop": {
        "label": "Modal Backdrop",
        "value": 500,
        "cssVar": "--fnd-z-modal-backdrop"
      },
      "modal": {
        "label": "Modal",
        "value": 510,
        "cssVar": "--fnd-z-modal"
      },
      "notification": {
        "label": "Notification",
        "value": 600,
        "cssVar": "--fnd-z-notification"
      },
      "toast": {
        "label": "Toast",
        "value": 610,
        "cssVar": "--fnd-z-toast"
      },
      "tooltip": {
        "label": "Tooltip",
        "value": 700,
        "cssVar": "--fnd-z-tooltip"
      },
      "skip-link": {
        "label": "Skip-Link",
        "value": 9999,
        "cssVar": "--fnd-z-skip-link"
      }
    }
  },
  "focus": {
    "label": "Focus Ring",
    "icon": "focus-2",
    "tokens": {
      "color": {
        "label": "Ring Color",
        "value": "var(--fnd-color-text-primary)",
        "type": "color",
        "cssVar": "--fnd-focus-ring-color"
      },
      "width": {
        "label": "Ring Width",
        "value": "2px",
        "type": "size",
        "cssVar": "--fnd-focus-ring-width"
      },
      "offset": {
        "label": "Offset (aussen)",
        "value": "2px",
        "type": "size",
        "css_property": "--fnd-focus-offset",
        "description": "Abstand der Outline nach aussen (Default)",
        "cssVar": "--fnd-focus-offset"
      },
      "inset": {
        "label": "Inset (innen)",
        "value": "2px",
        "type": "size",
        "css_property": "--fnd-focus-inset",
        "description": "Abstand der Outline nach innen (fuer overflow-hidden Elemente)",
        "cssVar": "--fnd-focus-inset"
      },
      "style": {
        "label": "Ring Style",
        "value": "solid",
        "cssVar": "--fnd-focus-ring-style"
      }
    }
  },
  "media": {
    "label": "Media Ratios",
    "icon": "aspect-ratio",
    "tokens": {
      "auto": {
        "label": "Auto (intrinsisch)",
        "value": "auto",
        "cssVar": "--fnd-media-ratio-auto"
      },
      "1-1": {
        "label": "1:1 (Quadrat)",
        "value": "1 / 1",
        "cssVar": "--fnd-media-ratio-1-1"
      },
      "3-2": {
        "label": "3:2 (Landscape)",
        "value": "3 / 2",
        "cssVar": "--fnd-media-ratio-3-2"
      },
      "2-3": {
        "label": "2:3 (Portrait)",
        "value": "2 / 3",
        "cssVar": "--fnd-media-ratio-2-3"
      },
      "4-3": {
        "label": "4:3 (Klassisch)",
        "value": "4 / 3",
        "cssVar": "--fnd-media-ratio-4-3"
      },
      "3-4": {
        "label": "3:4 (Portrait-Foto)",
        "value": "3 / 4",
        "cssVar": "--fnd-media-ratio-3-4"
      },
      "16-9": {
        "label": "16:9 (Widescreen)",
        "value": "16 / 9",
        "cssVar": "--fnd-media-ratio-16-9"
      },
      "9-16": {
        "label": "9:16 (Stories)",
        "value": "9 / 16",
        "cssVar": "--fnd-media-ratio-9-16"
      },
      "2-1": {
        "label": "2:1 (Panorama)",
        "value": "2 / 1",
        "cssVar": "--fnd-media-ratio-2-1"
      },
      "1-2": {
        "label": "1:2 (Tall)",
        "value": "1 / 2",
        "cssVar": "--fnd-media-ratio-1-2"
      }
    }
  },
  "elements": {
    "label": "Elements",
    "icon": "components",
    "groups": [
      {
        "label": "Body",
        "items": [
          {
            "property": "font-family",
            "value": "var(--fnd-font-family-body)"
          },
          {
            "property": "font-size",
            "value": "var(--fs-base)"
          },
          {
            "property": "line-height",
            "value": "1.6"
          },
          {
            "property": "color",
            "value": "var(--fnd-color-text-primary)"
          },
          {
            "property": "background",
            "value": "var(--fnd-color-background-base)"
          }
        ]
      },
      {
        "label": "Headings",
        "items": [
          {
            "property": "font-family",
            "value": "var(--fnd-font-family-heading)"
          },
          {
            "property": "font-weight",
            "value": "var(--fnd-font-weight-bold)"
          },
          {
            "property": "color",
            "value": "var(--fnd-color-text-primary)"
          },
          {
            "property": "line-height",
            "value": "1.2"
          }
        ]
      },
      {
        "label": "Links",
        "items": [
          {
            "property": "color",
            "value": "var(--fnd-color-interactive-default)"
          },
          {
            "property": "text-decoration",
            "value": "underline"
          },
          {
            "property": "hover:color",
            "value": "var(--fnd-color-interactive-hover)"
          }
        ]
      },
      {
        "label": "Buttons",
        "items": [
          {
            "property": "font-family",
            "value": "inherit"
          },
          {
            "property": "font-weight",
            "value": "var(--fnd-font-weight-semibold)"
          },
          {
            "property": "cursor",
            "value": "pointer"
          },
          {
            "property": "border",
            "value": "none"
          }
        ]
      },
      {
        "label": "Forms",
        "items": [
          {
            "property": "font-family",
            "value": "inherit"
          },
          {
            "property": "font-size",
            "value": "inherit"
          },
          {
            "property": "color",
            "value": "inherit"
          }
        ]
      }
    ]
  },
  "themes": {
    "label": "Themes",
    "icon": "color-swatch",
    "themeList": [
      {
        "id": "neo-light-theme",
        "label": "Neo Light",
        "role": "Primary (Default)",
        "colorScheme": "light",
        "mixTarget": "always-dark",
        "desc": "Standard-Theme für helle Umgebungen. Basis aller anderen Themes."
      },
      {
        "id": "neo-dark-theme",
        "label": "Neo Dark",
        "role": "Primary Dark",
        "colorScheme": "dark",
        "mixTarget": "always-light",
        "desc": "Dunkles Gegenstück zu Neo Light. Aktiviert per prefers-color-scheme oder data-theme."
      },
      {
        "id": "customer-light-theme",
        "label": "Customer Light",
        "role": "Secondary",
        "colorScheme": "light",
        "mixTarget": "always-dark",
        "desc": "Kundenspezifisches helles Theme mit angepasster Farbpalette."
      },
      {
        "id": "customer-dark-theme",
        "label": "Customer Dark",
        "role": "Secondary Dark",
        "colorScheme": "dark",
        "mixTarget": "always-light",
        "desc": "Kundenspezifisches dunkles Theme. Hover/Active-States mixen Richtung always-light."
      }
    ]
  }
}

export const spacingFluid = {
  "10": {
    "min": "48px",
    "max": "64px"
  },
  "11": {
    "min": "56px",
    "max": "80px"
  },
  "12": {
    "min": "80px",
    "max": "120px"
  },
  "13": {
    "min": "112px",
    "max": "160px"
  },
  "06": {
    "min": "20px",
    "max": "24px"
  },
  "07": {
    "min": "24px",
    "max": "32px"
  },
  "08": {
    "min": "32px",
    "max": "40px"
  },
  "09": {
    "min": "36px",
    "max": "48px"
  }
}

// ---------------------------------------------------------------------------
// Sidebar navigation tree structure
// ---------------------------------------------------------------------------

export const navigationTree = [
  {
    "id": "foundation",
    "label": "Foundation",
    "icon": "building-arch",
    "children": [
      {
        "id": "grid",
        "label": "Grid",
        "icon": "layout-grid",
        "section": "foundation-grid"
      },
      {
        "id": "colors",
        "label": "Color",
        "icon": "palette",
        "section": "foundation-colors"
      },
      {
        "id": "spacing",
        "label": "Spacing",
        "icon": "spacing-horizontal",
        "section": "foundation-spacing"
      },
      {
        "id": "typography",
        "label": "Typography",
        "icon": "typography",
        "section": "foundation-typography"
      },
      {
        "id": "radius",
        "label": "Radii",
        "icon": "border-radius",
        "section": "foundation-radius"
      },
      {
        "id": "border",
        "label": "Border",
        "icon": "border-style-2",
        "section": "foundation-border"
      },
      {
        "id": "focus",
        "label": "Focus Ring",
        "icon": "focus-2",
        "section": "foundation-focus"
      },
      {
        "id": "media",
        "label": "Media Ratios",
        "icon": "aspect-ratio",
        "section": "foundation-media"
      },
      {
        "id": "elements",
        "label": "Elements",
        "icon": "components",
        "section": "foundation-elements"
      },
      {
        "id": "icons",
        "label": "Icons",
        "icon": "icons",
        "section": "foundation-icons"
      },
      {
        "id": "themes",
        "label": "Themes",
        "icon": "color-swatch",
        "section": "foundation-themes"
      },
      {
        "id": "shadows",
        "label": "Shadow & Elevation",
        "icon": "shadow",
        "section": "foundation-shadows"
      },
      {
        "id": "opacity-zindex-motion",
        "label": "Opacity, Z-Index & Motion",
        "icon": "eye",
        "section": "foundation-opacity"
      }
    ]
  },
  {
    "id": "components",
    "label": "Komponenten",
    "icon": "components",
    "children": [
      {
        "id": "layout",
        "label": "Layout",
        "isSubgroup": true,
        "children": [
          {
            "id": "container",
            "label": "Container",
            "icon": "box",
            "section": "component-container"
          },
          {
            "id": "grid",
            "label": "Grid",
            "icon": "layout-grid",
            "section": "component-grid"
          },
          {
            "id": "section",
            "label": "Section",
            "icon": "section",
            "section": "component-section"
          },
          {
            "id": "shell",
            "label": "Shell",
            "icon": "layout",
            "section": "component-shell"
          }
        ]
      },
      {
        "id": "layouts",
        "label": "Layouts",
        "isSubgroup": true,
        "children": [
          {
            "id": "layout-marketing",
            "label": "Marketing",
            "icon": "speakerphone",
            "section": "layout-marketing"
          },
          {
            "id": "layout-docs",
            "label": "Documentation",
            "icon": "book",
            "section": "layout-docs"
          },
          {
            "id": "layout-dashboard",
            "label": "Dashboard",
            "icon": "dashboard",
            "section": "layout-dashboard"
          },
          {
            "id": "layout-form",
            "label": "Form",
            "icon": "forms",
            "section": "layout-form"
          },
          {
            "id": "layout-content",
            "label": "Content",
            "icon": "article",
            "section": "layout-content"
          }
        ]
      },
      {
        "id": "actions",
        "label": "Actions",
        "isSubgroup": true,
        "children": [
          {
            "id": "button",
            "label": "Buttons",
            "icon": "rectangle",
            "section": "component-button"
          },
          {
            "id": "button-micro",
            "label": "Button Micro",
            "icon": "square",
            "section": "component-button-micro"
          }
        ]
      },
      {
        "id": "form-inputs",
        "label": "Form Inputs",
        "isSubgroup": true,
        "children": [
          {
            "id": "input",
            "label": "Inputs",
            "icon": "forms",
            "section": "component-input"
          },
          {
            "id": "textarea",
            "label": "Textarea",
            "icon": "text-resize",
            "section": "component-textarea"
          },
          {
            "id": "select",
            "label": "Select",
            "icon": "select",
            "section": "component-select"
          },
          {
            "id": "checkbox",
            "label": "Checkboxes",
            "icon": "checkbox",
            "section": "component-checkbox"
          },
          {
            "id": "radio",
            "label": "Radio",
            "icon": "circle-dot",
            "section": "component-radio"
          },
          {
            "id": "switch",
            "label": "Switch",
            "icon": "toggle-right",
            "section": "component-switch"
          },
          {
            "id": "slider",
            "label": "Slider",
            "icon": "adjustments-horizontal",
            "section": "component-slider"
          },
          {
            "id": "rating",
            "label": "Rating",
            "icon": "star",
            "section": "component-rating"
          },
          {
            "id": "file-upload",
            "label": "File Upload",
            "icon": "upload",
            "section": "component-file-upload"
          }
        ]
      },
      {
        "id": "form-structure",
        "label": "Form Structure",
        "isSubgroup": true,
        "children": [
          {
            "id": "form-field",
            "label": "Form Field",
            "icon": "input-search",
            "section": "component-form-field"
          },
          {
            "id": "input-group",
            "label": "Input Group",
            "icon": "layout-list",
            "section": "component-input-group"
          },
          {
            "id": "form-layout",
            "label": "Form Layout",
            "icon": "layout",
            "section": "component-form-layout"
          },
          {
            "id": "label",
            "label": "Label",
            "icon": "tag",
            "section": "component-label"
          }
        ]
      },
      {
        "id": "loading-progress",
        "label": "Loading & Progress",
        "isSubgroup": true,
        "children": [
          {
            "id": "skeleton",
            "label": "Skeleton",
            "icon": "layout-board",
            "section": "component-skeleton"
          },
          {
            "id": "spinner",
            "label": "Spinner",
            "icon": "loader",
            "section": "component-spinner"
          },
          {
            "id": "progress",
            "label": "Progress",
            "icon": "progress",
            "section": "component-progress"
          }
        ]
      },
      {
        "id": "data-display",
        "label": "Data Display",
        "isSubgroup": true,
        "children": [
          {
            "id": "avatar",
            "label": "Avatar",
            "icon": "user-circle",
            "section": "component-avatar"
          },
          {
            "id": "badge",
            "label": "Badge",
            "icon": "badge",
            "section": "component-badge"
          },
          {
            "id": "status",
            "label": "Status",
            "icon": "point",
            "section": "component-status"
          },
          {
            "id": "card",
            "label": "Card",
            "icon": "id",
            "section": "component-card"
          },
          {
            "id": "item",
            "label": "Item",
            "icon": "list",
            "section": "component-item"
          },
          {
            "id": "tag",
            "label": "Tag",
            "icon": "tag",
            "section": "component-tag"
          },
          {
            "id": "chip",
            "label": "Chip",
            "icon": "badge",
            "section": "component-chip"
          },
          {
            "id": "code-snippet",
            "label": "Code Snippet",
            "icon": "code",
            "section": "component-code-snippet"
          },
          {
            "id": "table",
            "label": "Table",
            "icon": "table",
            "section": "component-table"
          },
          {
            "id": "data-table",
            "label": "Data Table",
            "icon": "table",
            "section": "component-data-table"
          },
          {
            "id": "metric",
            "label": "Metric",
            "icon": "chart-bar",
            "section": "component-metric"
          },
          {
            "id": "timeline",
            "label": "Timeline",
            "icon": "git-branch",
            "section": "component-timeline"
          },
          {
            "id": "empty-state",
            "label": "Empty State",
            "icon": "mood-empty",
            "section": "component-empty-state"
          }
        ]
      },
      {
        "id": "typography-layout",
        "label": "Typography & Layout",
        "isSubgroup": true,
        "children": [
          {
            "id": "divider",
            "label": "Divider",
            "icon": "separator-horizontal",
            "section": "component-divider"
          },
          {
            "id": "kbd",
            "label": "Kbd",
            "icon": "keyboard",
            "section": "component-kbd"
          }
        ]
      },
      {
        "id": "controls",
        "label": "Controls",
        "isSubgroup": true,
        "children": [
          {
            "id": "toggle",
            "label": "Toggle",
            "icon": "toggle-left",
            "section": "component-toggle"
          },
          {
            "id": "segmented-control",
            "label": "Segmented Control",
            "icon": "layout-columns",
            "section": "component-segmented-control"
          },
          {
            "id": "accordion",
            "label": "Accordion",
            "icon": "layout-rows",
            "section": "component-accordion"
          }
        ]
      },
      {
        "id": "navigation",
        "label": "Navigation",
        "isSubgroup": true,
        "children": [
          {
            "id": "breadcrumb",
            "label": "Breadcrumb",
            "icon": "arrows-right",
            "section": "component-breadcrumb"
          },
          {
            "id": "navigation-menu",
            "label": "Navigation Menu",
            "icon": "menu-2",
            "section": "component-navigation-menu"
          },
          {
            "id": "nav",
            "label": "Navigation",
            "icon": "compass",
            "section": "component-navigation"
          },
          {
            "id": "treeview",
            "label": "TreeView",
            "icon": "list-tree",
            "section": "component-treeview"
          },
          {
            "id": "tabs",
            "label": "Tabs",
            "icon": "folder",
            "section": "component-tabs"
          },
          {
            "id": "pagination",
            "label": "Pagination",
            "icon": "dots",
            "section": "component-pagination"
          },
          {
            "id": "sidebar",
            "label": "Sidebar",
            "icon": "layout-sidebar-left",
            "section": "component-sidebar"
          }
        ]
      },
      {
        "id": "feedback",
        "label": "Feedback",
        "isSubgroup": true,
        "children": [
          {
            "id": "alert",
            "label": "Alert",
            "icon": "alert-circle",
            "section": "component-alert"
          },
          {
            "id": "alert-dialog",
            "label": "Alert Dialog",
            "icon": "alert-triangle",
            "section": "component-alert-dialog"
          },
          {
            "id": "modal",
            "label": "Modal",
            "icon": "layout-bottombar",
            "section": "component-modal"
          },
          {
            "id": "drawer",
            "label": "Drawer",
            "icon": "layout-sidebar-right",
            "section": "component-drawer"
          },
          {
            "id": "notification",
            "label": "Notification",
            "icon": "bell",
            "section": "component-notification"
          },
          {
            "id": "tooltip",
            "label": "Tooltip",
            "icon": "message",
            "section": "component-tooltip"
          },
          {
            "id": "toast",
            "label": "Toast",
            "icon": "message-2",
            "section": "component-toast"
          },
          {
            "id": "banner",
            "label": "Banner",
            "icon": "flag",
            "section": "component-banner"
          },
          {
            "id": "popover",
            "label": "Popover",
            "icon": "message-circle",
            "section": "component-popover"
          },
          {
            "id": "dropdown-menu",
            "label": "Dropdown Menu",
            "icon": "menu",
            "section": "component-dropdown-menu"
          }
        ]
      },
      {
        "id": "search-toolbar",
        "label": "Search & Toolbar",
        "isSubgroup": true,
        "children": [
          {
            "id": "search",
            "label": "Search",
            "icon": "search",
            "section": "component-search"
          },
          {
            "id": "toolbar",
            "label": "Toolbar",
            "icon": "tools",
            "section": "component-toolbar"
          }
        ]
      },
      {
        "id": "content",
        "label": "Content",
        "isSubgroup": true,
        "children": [
          {
            "id": "hero",
            "label": "Hero",
            "icon": "photo",
            "section": "component-hero"
          },
          {
            "id": "header",
            "label": "Header",
            "icon": "layout-navbar",
            "section": "component-header"
          },
          {
            "id": "footer",
            "label": "Footer",
            "icon": "layout-bottombar-collapse",
            "section": "component-footer"
          },
          {
            "id": "carousel",
            "label": "Carousel",
            "icon": "carousel-horizontal",
            "section": "component-carousel"
          },
          {
            "id": "cta",
            "label": "CTA",
            "icon": "click",
            "section": "component-cta"
          },
          {
            "id": "faq",
            "label": "FAQ",
            "icon": "help",
            "section": "component-faq"
          },
          {
            "id": "facts",
            "label": "Facts",
            "icon": "chart-infographic",
            "section": "component-facts"
          },
          {
            "id": "testimonial",
            "label": "Testimonial",
            "icon": "quote",
            "section": "component-testimonial"
          },
          {
            "id": "pricing",
            "label": "Pricing",
            "icon": "currency-dollar",
            "section": "component-pricing"
          },
          {
            "id": "logo-wall",
            "label": "Logo Wall",
            "icon": "brand-abstract",
            "section": "component-logo-wall"
          },
          {
            "id": "marquee",
            "label": "Marquee",
            "icon": "marquee",
            "section": "component-marquee"
          },
          {
            "id": "video",
            "label": "Video",
            "icon": "player-play",
            "section": "component-video"
          },
          {
            "id": "video-section",
            "label": "Video Section",
            "icon": "video",
            "section": "component-video-section"
          }
        ]
      }
    ]
  },
  {
    "id": "utilities",
    "label": "Utilities",
    "icon": "tool",
    "children": [
      {
        "id": "accessibility",
        "label": "Accessibility",
        "icon": "accessible",
        "section": "utility-accessibility"
      },
      {
        "id": "visibility",
        "label": "Visibility",
        "icon": "eye",
        "section": "utility-visibility"
      }
    ]
  },
  {
    "id": "guides",
    "label": "Guides",
    "icon": "book",
    "children": [
      {
        "id": "component-matrix",
        "label": "Komponenten-Matrix",
        "icon": "table",
        "section": "guide-component-matrix"
      }
    ]
  }
]
