---
name: mh-taste-skill
description: >
  Gestalte und prüfe Websites mit einer klaren visuellen Richtung, echten
  Produktansichten und einem abschließenden Browsercheck.
  Für Landingpages, Unternehmenswebsites und Überarbeitungen einer austauschbar
  wirkenden Oberfläche.
license: MIT
metadata:
  version: "2.5.1"
---

# Taste Skill 2.5: Websites mit eigener Handschrift

[Deutschsprachiger Leitfaden zur Anwendung und Prüfung](LEITFADEN.md)

## Hinweise zum Hub-Paket

Deutsche Anleitung zu [Taste Skill 2.5.1 von Leonxlnx](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill). `<skill>` bezeichnet den Ordner dieses Skills. Benötigt Node.js ab 22 und Chrome, Edge oder Chromium; ffmpeg ist optional. Das Browser-Gate ist enthalten und wird im Hub manuell aufgerufen, nicht als automatischer Claude-Stop-Hook. Foto- und Icon-Rechte stehen in `assets/photos/photos.json` und den Credits-Dateien; die [MIT-Lizenz](LICENSE) liegt bei.

Baue eine Website, die zeigt, was das Unternehmen tatsächlich anbietet. Die Seite muss zu seinem Produkt und seiner Zielgruppe passen, nicht wie eine Vorlage oder ein Kunstprojekt wirken. figma.com und x.ai sind Beispiele für das angestrebte handwerkliche Niveau, keine Vorlagen zum Kopieren. Die Referenzen dazu stehen in `layout-v4.md`, Abschnitt 1.

## Grundregeln

1. Keine Bildunterschriften unter Bildern, Renderings oder anderen Motiven. Lizenzangaben in einer Zeile im Footer bündeln.
2. Jedes Motiv muss bei 1440, 1024, 768 und 390 px erscheinen; leere Rahmen zählen nicht.
3. Der Hero belegt den ersten Bildschirm allein. Bei 1440×900 bekommt jeder Abschnitt einen oder zwei Bildschirme, ohne dass die nächste Überschrift hineinragt. Ein aktiver `photo-chapters`-Abschnitt darf je nach Variante drei oder vier belegen.
4. Linke und rechte Inhaltskanten ausrichten.
5. Die Bewegungsschicht erhalten: verlinkte Karten heben sich um 2 px, Bilder zoomen im Rahmen auf 1,02–1,03, Buttons reagieren auf Maus und Klick, Unterstreichungen zeichnen sich ein. Kartenschleifen laufen 2,5–4 Sekunden und starten beim Überfahren neu. Kein Kippen, keine Karussells, keine zeitgesteuerten Tabs. Der Hero erscheint beim Laden einmal mit `data-enter`. Eine ausgewählte Inszenierung pro Seite, zwei auf langen Seiten; das Gate prüft beides.
6. Echte Fotos einsetzen, wo sie zum Angebot passen. Hintergründe, Hero, Layout und Typografie bewusst wählen.
7. Bekannte Produkte mit ihren echten farbigen Icons kennzeichnen. Kleine Diagrammkarten dürfen z. B. Verzweigungen oder parallel laufende Vorgänge mit Impulsen auf den Linien zeigen.
8. Jede Seite bekommt ausgewählte Inszenierungen. Shader und große animierte Szenen nur für Software, KI, Entwicklerwerkzeuge, Spiele, Fintech und Hardware. Cafés, Läden, Bäckereien und Pensionen zeigen Fotos und Typografie.
9. Bei Entwurfsadressen nur Straße und Viertel angeben, ohne Hausnummer, Postleitzahl oder Koordinaten; ohne Straße genügt das Viertel. Keine erfundenen Register-, Umsatzsteuer- oder realistisch formatierten Telefonnummern. Platzhalterkontakte verwenden `.example`.

## 1. Branche und Seitentyp

Die Branche kommt in Zeile 1 des Plans. Seitentyp in `<html data-type>` und `<meta name="page-type">` gleich setzen; dazu `<meta name="site-kind">`. Ein besuchbarer Ort bekommt `<meta name="page-kind" content="place">`. `start.mjs --page` und `moments.mjs --page` verwenden die letzte Spalte, der Hero-Selektor den Seitentyp. `consistency.mjs` liest die Metadaten.

| Vorhaben | Seitentyp | `site-kind` | `kind` |
|---|---|---|---|
| App, SaaS, KI, Entwicklertool, Fintech, Studio mit eigener Software | `software` | `software` | `software` |
| Spiel oder Veröffentlichung eines Spiels | `software` | `gaming` | `gaming` |
| Drohne, Roboterarm, Tastatur oder andere Hardware | `product` | `tech` | `tech` |
| Physisches Produkt oder Marke ohne Besuch vor Ort | `product` | `other` | `product` |
| Praxis, Kanzlei, Agentur, Kreativstudio oder Handwerksbetrieb als Dienstleistung | `service` | `other` | `service` |
| Café, Restaurant, Pension, Geschäft, Fitnessstudio oder Atelier mit Besuch vor Ort | `place` | `other` | `place` |

Ein Betrieb mit Laden, Besuchen oder Kursen bleibt `place`, auch mit Onlineshop; der Shop wird ein eigener Abschnitt. „Tech“ meint hier `software`, `gaming` oder `tech`. Effekte, Szenen, animierte Karten, Zähler, CSS-Hintergründe und dunkle Heroes sind ihnen vorbehalten. Andere Seiten setzen auf Fotos, einfarbige Flächen, Typografie, echte Symbole, Hero-Einstieg und die zugewiesene Foto- oder Typo-Inszenierung aus [Momente](references/moments.md).

## 2. Seite nach Branche planen

Abschnittsfolgen und Auswahlregeln stehen in [Seitenabschnitte](references/sections.md).

- **Ort:** 12–20 Fotos für die volle Seite, 8–12 für die kompakte. Bei weniger als acht Motiven die kurze Seite über drei Bildschirme verwenden. Fehlen Kundenfotos, nach [Fotos](references/photos.md) recherchieren und die verwendbaren Motive zählen. Wenn möglich ein Foto als Hero; bei einem abgelegenen Ort ggf. eine Landschaft aus der richtigen Region. Auf Bildschirm zwei den Besuch erklären, danach Angebot, Ort und Bestellung oder Buchung. Für Angebot und Ort verschiedene Kompositionen wählen, dazu einen Typografie-Moment. Je Bildschirm eine Hauptaktion, Listentext 16 px. Flache Hintergründe, quadratische Bilder, ein Button-Stil und mobile Aktionsleiste; keine Shader, animierten UI-Fragmente, Diagramme oder Tabs.
- **Produkt und Dienstleistung (`other`):** Bilder von Produkt, Menschen, Räumen oder Arbeit führen; bei Produktseiten mindestens zwei je Bildschirm. Echte Tool-Icons, maximal ein statisches Diagramm, flache Hintergründe und ein Markenfarbband. Keine Shader, Körnung, Verläufe, Szenen oder Schleifen außerhalb zugewiesener Inszenierungen. Fehlen Produktfotos, über `photos.mjs search` lizenzierte Vergleichsmotive derselben Art finden und im Bericht kennzeichnen. Kein Stimmungsbild als Produktersatz. Ein Rendering aus `assets/objects/product-render` nur bei gewünschtem 3D oder Rendering.
- **Jede Produktseite, auch Hardware:** Produkt groß und vollständig zeigen, nicht als mittelgroßes Motiv in einem grauen Kasten. Jeder Abschnitt zeigt eine neue Ansicht und löst sein Überschriftenversprechen sichtbar ein. Kompositionen nicht wiederholen. Ein Kontrasthintergrund genügt. Farbauswahl ändert das Produktfoto; jede Farbe einmal zeigen. Fakten nicht doppeln.
- **Tech:** Das eigene Produkt sichtbar machen. Software als echtes HTML im `app-frame`, etwa ein Diff mit Aktion statt eines beliebigen Dashboards; Karten können UI-Fragmente, Impulsdiagramme und echte Icons zeigen. Hardware mit Original- oder passenden Vergleichsfotos; 3D nur auf Wunsch, nicht mit einem Bestellformular oder gezeichneten SVG als einzigem Motiv. Spiele: Name in der h1, Veröffentlichungszeile, die Spielwelt als vollflächiges Motiv; ersatzweise Name über passenden Fotos des Schauplatzes. 60–80 Wörter je Bildschirm außerhalb der UI-Muster. Ein Effekt (Shader-Hintergrund, `[data-visual]`, WebGL-Teil, Objekt oder große Szene) sowie ein oder zwei Momente in eigenen Abschnitten. Maximal vier aktive WebGL-Kontexte, keine scrollgekoppelten Kartenbewegungen.
- **Motiv wechseln:** Das ganze Produkt höchstens im Hero und zwei weiteren Abschnitten zeigen. Andere Abschnitte zeigen etwa Gebrauch, Details, ein passendes Diagramm oder einen Typografie-Moment.
- **Kundenmaterial einplanen:** Trailer, Key Art, Screenshots, CAD oder Video erhalten einen benannten Platz mit brauchbarem Platzhalter. Ein `<video>` bekommt ein Vorschaubild; Play nur anbieten, wenn es tatsächlich eine Datei oder Seite abzuspielen gibt. Quelle und vorgesehenes Kundenmaterial als Kommentar festhalten. Siehe [Abschnittsbibliothek](references/sections-library.md).

## 3. Werkzeuge und Referenzen

Vor der ersten Seite [Text](references/copy.md), [Stimme](references/copy-voice.md), [System](references/system.md), [Layout](references/layout-v4.md) und [Abschnitte](references/sections.md) lesen. Für jede weitere verwendete Asset-Familie zuerst die passende Referenz öffnen.

| Aufgabe | Werkzeuge und Dateien | Referenz |
|---|---|---|
| Raster, Kanten, Höhe, Hero und Schrift | `assets/system.css`, `assets/layout`, `assets/starter.html` | [Layout](references/layout-v4.md), [Abschnitte](references/sections.md) |
| Tokens, Buttons, Kopf, Footer, Tastatur, Formulare, Metadaten | `assets/system.css`, `assets/system.js`, `assets/starter.html` | [System](references/system.md) |
| Texte, Kontakte, Credits | `scripts/copy-lint.mjs` | [Text](references/copy.md), [Stimme](references/copy-voice.md) |
| Einstieg, Hover, Fokus, Navigation und Schleifen | `assets/motion`, `assets/ui` | [Bewegung](references/motion.md), [Karten](references/cards.md) |
| Fotos und echte Icons | `scripts/photos.mjs`, `scripts/icons.mjs` | [Fotos](references/photos.md), [Icons](references/icons.md) |
| UI-Fragmente und Diagrammkarten | `assets/ui`, `assets/diagrams` | [Karten](references/cards.md), [Diagramme](references/diagrams.md) |
| Hintergründe, Shader, kreative Bauteile und Objekte | `assets/backgrounds`, `assets/effects`, `assets/components`, `assets/objects` | [Hintergründe](references/backgrounds.md), [Effekte](references/effects-usage.md), [Kreative Bauteile](references/effects-creative.md), [Objekte](references/effects-objects.md) |
| Inszenierungen und Szenen | `assets/moments`, `assets/scenes` | [Momente](references/moments.md), [Szenen](references/scenes.md) |
| Gewicht und Geschwindigkeit | `scripts/perf.mjs` | [Performance](references/perf.md) |

Software und Hardware dürfen bis zu zwei animierte Diagrammkarten verwenden; auf Produkt- oder Dienstleistungsseiten höchstens eine statische, bei Orten keine. `fx-photo` schlicht und `fx-map` statisch nutzen, wenn die Branche keine Effekte trägt. Die jeweils passenden Rezepte und Einschränkungen gelten vor generischen Layout-Vorschlägen.

## 4. Ablauf vom Briefing bis zur Prüfung

0. **Stack:** In einem leeren Projekt `<skill>/assets` nach `assets` kopieren und mit `assets/starter.html` anfangen. In vorhandenen Projekten den Stack beibehalten, Markup und Klassen aus dem Starter in Komponenten übernehmen und das Kit z. B. in `public/assets` bereitstellen. Next.js als statischen Export (`output: 'export'`) bauen und mit `--root out` prüfen.
1. **Briefing lesen:** Branche, Angebot, Zielgruppe, eine Hauptaktion und echte Materialien erfassen: Logo, Screens, Fotos, Preise, Adresse und Öffnungszeiten. Vor dem Bau das Gate aktivieren:

   ```bash
   node <skill>/scripts/gate.mjs --start index.html --kind <kind> --category "<what is sold>" --primary "<main action>"
   ```

   Bei Frameworks die URL (`--start http://localhost:5173/`) oder die gebaute Seite (`--start dist/index.html --root dist`) verwenden; bei Next.js den Ordner `out`. Vor jeder Gate-Prüfung neu bauen.
2. **Texte zuerst:** Faktenblatt, Ton, Seitenstruktur und Platzbudget nach `copy-voice.md` festhalten. Register und Stilmittel aus `copy-registers.md` und `copy-moves.md` wählen. In der h1 sagen, was angeboten wird und für wen oder wo; ein Spiel nennt Name und Genre. Auf den ersten Bildschirm gehört ein nachprüfbarer Fakt. Überschriften benennen Dinge, Buttons verwenden Verb und Objekt. Einen erfundenen Markennamen vorab recherchieren und das Ergebnis in `names.json` festhalten. Bei Entwürfen für Orte dürfen nach `copy.md` angenommene Zeiten und Preise mit `data-assumed` markiert werden; keine Annahmen als Fakten ausgeben. Auch ein `.md`-Entwurf lässt sich prüfen.
3. **Bildschirme planen:** Zeile 1 ist die Branche, Zeile 2 enthält die Auswahl samt Grund für die Palette. Danach je Zeile Abschnitts-ID, Aussage, Motiv, Motivart (`object`, `use`, `parts`, `world`, `slot`, `diagram`, `type`), Höhe und Grund für eine etwaige Inszenierung. Höchstens drei `object`-Zeilen, ein bis zwei Bildschirme je Abschnitt, bei Tech zusätzlich Effekt oder Szene festhalten. Fotos jetzt auswählen; ihre Anzahl entscheidet über die Länge einer Ortsseite. `cards.md` und jedes eingesetzte Rezept aus `sections-library.md` lesen.
4. **Varianten mit den Werkzeugen auswählen:** Die History-Dateien sorgen für unterschiedliche Ergebnisse. Aus dem Projektordner starten und den vollständigen Pfad zu `<skill>` einsetzen. Platzhalter ersetzen, nicht wörtlich ausführen:

   ```bash
   node <skill>/assets/layout/deal.mjs --type <page type> --has <photo,ui,film,object,setting> --history .taste-skill/layout-history.json   # the hero; a game adds --kind gaming, hardware --kind tech
   node <skill>/scripts/start.mjs deal --page <kind> --trade <trade> --history .taste-skill/history.json    # three palettes made for the trade, three pairings: take the first; add --axis after a word or editorial hero
   node <skill>/scripts/start.mjs css --page <kind> --palette <id> --type <id> --radius soft --history .taste-skill/history.json
   node <skill>/scripts/start.mjs brand --page place --bg "#.." --ink "#.." --accent "#.." [--surface "#.."] [--muted "#.."] --type <id> --radius soft   # the client's own colours (a logo, a painted shopfront), in place of css
   node <skill>/scripts/moments.mjs pick --page <kind> --count 1|2 --fits section,statement --photo --history .taste-skill/history.json   # every kind
   node -e "for(const l of process.argv.slice(1)){const o=l.split('|');console.log(o[Math.floor(Math.random()*o.length)])}" <the kind's lists, below>
   ```

   Die Werte für die letzte Zeile folgen in der Reihenfolge Navigation, Footer, Abschluss, Rhythmus, Buttons und Marke:

   - software: `"nav-mega|nav-cards|nav-centre" "footer-dark|footer-statement|footer-columns" "close-type|close-word" "dark-band|surface-pairs|space" "solid|pill|tonal|arrow" "wordmark|initial|arc|ring|stack|dots"`
   - gaming: `"nav-mega|nav-centre|nav-cards" "footer-dark|footer-statement" "close-word|close-type" "dark-band|media-band|space" "solid|pill|block" "wordmark|initial|arc|ring|stack|dots"`
   - Produkt und Hardware: `"nav-cards|nav-split|nav-mega" "footer-columns|footer-dark" "close-photo|close-type|close-word" "dark-band|brand-band" "arrow|solid|block|pill" "wordmark|initial|arc|ring|stack|dots"`
   - service: `"nav-mega|nav-split|nav-centre" "footer-visit|footer-dark|footer-columns" "close-type|close-photo" "surface-pairs|dark-band|space" "solid|tonal|block|arrow" "wordmark|initial|arc|ring|stack|dots"`
   - `place`: Die vollständige Liste steht in `sections.md`, Abschnitt 4, „Place (The deal)“.

   Für physische Vergleichsfotos `--has photo`, für freigestellte Motive oder verlangte Renderings `--has object`. Ein Spiel ohne eigenes Bildmaterial nutzt `--has setting`. Für Ort den festen Hero mit `--type place` verwenden. Fehlt das nötige Foto, Variante neu auswählen. Erste Palette und erstes Schriftpaar übernehmen, außer sie kollidieren mit echtem Kundenmaterial oder verfehlen `hero-lines`; Abweichung im Plan begründen. Kundenfarben per `start.mjs brand`. Kein Violett; `:root` wie ausgegeben erhalten. Radius `sharp` für Fintech und Entwicklertools, sonst `soft`, für Verbraucher-Apps ggf. `round`, bei Orten eckig. Nur Tech verwendet `<html data-ground>` mit `sand|sky|sage`, CSS-Hintergründe und den einen Effekt. Ergebnisse in Zeile 2 und oben in `<body>` dokumentieren. Auf kurzen Seiten entfallen Varianten ohne zugehörigen Abschnitt.
5. **Umsetzen:** In `starter.html` `<html lang data-type data-radius data-buttons data-motion>`, Metadaten und Navigation setzen; Skip-Link und `m-enter` im Kopf erhalten. Aus `assets/layout/hero-<id>.html` nur `<section class="hero …" data-enter>` übernehmen. Texte und Bilder auf den Kunden anpassen. Abschluss und Footer aus ihren `<template>`s holen; übrige Vorlagen löschen. Jeder Abschnitt ist `main > section`, enthält eine `.wrap`, beginnt mit h2 und setzt `--h: 1` oder `2`. Systemklassen und Tokens übernehmen; lokales CSS nur an vorgesehenen Stellen wie `--p-h`, `.wall`, `.rail` und `.device`. UI aus `assets/ui/<name>/fragment.html` übernehmen und die Werte anpassen. Echte Icons über `data-icon`; Diagramme über `data-diagram="<preset>"`. Zuletzt `icons.mjs scan index.html --out assets/icons --colour` ausführen, damit Icons lokal vorliegen. Effekte und Szenen nach Referenz einbinden. `assets/moments/_demo/in-page.html` bzw. `in-page-service.html` zeigt die Einbettung; `demo.html` zeigt nur den einzelnen Moment. Formulare verwenden `booking-form`. Fotocredits mit `photos.mjs credits` erzeugen; das Hero-Vorschaubild von `shoot.mjs` als `share.jpg` neben die Seite legen.
6. **Prüfen:** Die Skripte nacheinander im Vordergrund ausführen, jeweils mit höchstens zehn Minuten Laufzeit und einem Headless-Browser mit CPU-WebGL. Sie hosten lokale Dateien selbst auf `127.0.0.1` statt `file://`. Bei root-relativen Pfaden wie `/_astro/page.css` `--root` auf den Build-Ordner setzen. Für `--profile <dir>` ein separates temporäres Profil oder `.taste-skill/chrome-check` verwenden, keine relative Pfadflucht über `../`.

   ```bash
   node <skill>/scripts/copy-lint.mjs index.html --kind <kind>
   node <skill>/scripts/consistency.mjs index.html --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 --profile <dir> --page <kind> --category "<what is sold>" --primary "<main action>"
   node <skill>/assets/layout/check.mjs --url index.html --profile <dir> --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots shots/layout
   node <skill>/scripts/shoot.mjs --url index.html --w 1440 --out shots/1440.png --profile <dir>
   node <skill>/scripts/perf.mjs index.html --profile <dir>
   ```

   Zusätzlich Aufnahmen für 1024, 820×1180, 768×1024 und 390 erstellen. Jeden `check.mjs`-Befund korrigieren; nicht `--no-stress` verwenden. Jeden `FAIL` und möglichst jeden `WARN` von Copy-Lint beheben, sonst begründen. Text laut lesen, Aufnahmen neu erstellen und anhand der Checkliste prüfen. Für kurze Korrekturrunden `consistency.mjs --quick --widths 1440,390`. Danach das Gate ausführen, das auch bei 320 px auf Überlauf, Kollisionen und Touch-Ziele prüft:

   ```bash
   node <skill>/scripts/gate.mjs index.html
   ```

   Höchstens drei Korrekturrunden bis `GATE: PASS` oder `GATE: OPEN`. Auf ausdrücklichen Abbruch oder Freigabe der aktuellen Fassung `gate.mjs --done "<what they said>"` ausführen (`GATE: DONE`) und offene `FAIL`s nennen. Bei `GATE: SETUP` das tatsächlich aufrufbare Ziel setzen und neu prüfen. `GATE: ERROR` oder `GATE: OFF` berichten und nicht wiederholen. Fehlalarme mit Grund in `.taste-skill/waivers.json` eintragen. Kundenworte einzeln mit Verweis aufs Briefing ausnehmen; das Kit oder das Prüfergebnis nicht manipulieren.
7. **Berichten:** `GATE:`-Zeile zuerst, dann Ausnahmen, offene `FAIL`s, Branchenwahl, ausgewählte Varianten, Ton und begründete Copy-Lint-Warnungen. Layout-, Browser- und Performance-Ergebnisse sowie nicht durchführbare Prüfungen nennen. Annahmen (`assumed`), Namensrecherche, Platzhalter-Domain, noch benötigte Kundenmaterialien und jedes verwendete Vergleichsmotiv aufführen.

## 5. Checkliste

Die englischen Kennungen stammen aus `consistency.mjs`, `check.mjs` oder `perf.mjs`. Verwende sie unverändert, wenn du einen Befund im Bericht benennst.

- **Erster Bildschirm:** Angebot, Zielgruppe oder Ort, ein belegter Fakt und die Hauptaktion sind sichtbar. Hero allein, kein abgeschnittener Aufruf (`copy-headline`, `copy-fact`, `hero-fill`, `fold-action`, `hero-fold`).
- **Abschnitte und Kanten:** Ein oder zwei Bildschirme pro Abschnitt, Überschrift zuerst, keine in den nächsten Abschnitt ragenden Elemente, leeren Flächen oder seitlicher Überlauf. Ausrichtung an `.wrap` oder Raster (`section-height`, `one-section`, `section-gaps`, `container-edges`, `off-grid`, `off-viewport`).
- **Motive und Branche:** Jedes Motiv zeichnet, WebGL hat eine statische Alternative. Keine Bildunterschriften oder Platzhalterangaben; Credits im Footer. Produkt wiedererkennbar, pro Abschnitt neue Ansicht, Kundendateien haben ihren Platz. Branche, Bewegungsart, Fotos und Icons passen zusammen (`visual-empty`, `gl-fallback`, `photo-credit`, `effect-kind`, `same-object`, `photo-repeat`).
- **Bewegung:** Button, Link, Karte und verlinktes Foto reagieren auf Maus; kein Tilt. Einmaliger Hero-Einstieg, ein bis zwei zugewiesene Momente, Kartenschleifen 2,5–4 s. Scroll koppelt nur freigegebene Inszenierungen. Bewegung über fünf Sekunden braucht Pause. Bei reduzierter Bewegung bleibt alles zugänglich; höchstens vier WebGL-Kontexte (`motion-layer`, `hero-enter`, `moment-none`, `loop-pause`, `reduced-motion`, `webgl`).
- **Kontakt:** Keine erfundenen präzisen Kontaktdaten. Route nur bei Straße, Viertel-Link bei Viertel, kein Kartenlink nur aus dem Ortsnamen (`street-number`, `postcode`, `coordinates`, `company-number`, `phone-number`, `map-link`).
- **Tastatur und Metadaten:** Benannte Bedienelemente, Alt-Texte, sichtbare Formularlabels und Fokus, geordnete Überschriften, kein positiver `tabindex`. Skip-Link zuerst und nicht hinter dem Header. Menüstatus, Sprache, Titel, Beschreibung und Share-Metadaten stimmen (`a11y-name`, `img-alt`, `heading-order`, `skip-link`, `focus-visible`, `menu-toggle`, `page-meta`, `share-meta`).
- **System, Text und Links:** Einheitliche Buttons, Karten, Radien, Links, Schriftgrößen und ausreichender Kontrast. Maximal zwei Hero-Aktionen, keine Floskeln, keine widersprüchlichen Fakten. Annahmen kennzeichnen, daraus kein „Jetzt geöffnet“ ableiten. Links testen, Formulare wirklich absenden, Fehler je Feld anzeigen (`button-styles`, `heading-scale`, `contrast`, `copy-actions`, `fact-agree`, `assumed`, `open-now`, `links`, `form-send`).
- **Performance und Mobil:** Kein `FAIL` in `perf.mjs`. 820, 768, 390 und 320 px prüfen. Keine Überschneidungen mit festen Leisten; mobile Ziele außerhalb von Fließtext mindestens 44 px, besonders bei weniger als 8 px Abstand. Kein horizontaler Überlauf bei 320 px. Geteilte Abschnitte stapeln mit Text zuerst. Bei 390 px eine Spalte, volle Buttonbreite, ganzseitiges Menü und ggf. Orts-Aktionsleiste (`collide`, `tap-size`, `off-viewport`, `fold-card`).
- **Sichtprüfung:** Neben den Referenzansichten vergleichen. Nichts kippt, überlappt oder wirkt abgeschnitten. Der Hero zeigt das Angebot, nicht bloß dessen Stimmung.

## 6. Ausschlüsse

Keine Einblendung jedes Abschnitts beim Scrollen, kein Text-Parallax, kein Eingriff ins Scrollverhalten und kein zufälliges Blinken. Vergleichsfotos niemals als Produkt, Team oder Räume des Kunden ausgeben; keine fremden Marken als Ersatz. Keine nachgezeichneten Logos, erfundenen Stimmen, Kunden oder Zahlen. Kein Violett oder Lavendel im eigenen Design; echte Drittlogos behalten ihre Farben. Keine Referenzseite, Bilder oder charakteristischen Effekte kopieren. Keine Kit-Dateien in `assets/` oder `scripts/` ändern, um eine Prüfung zu bestehen.

Die technischen Detailreferenzen liegen unverändert in `references/`. Ihre englischen Abschnittstitel und Bezeichner helfen beim Nachschlagen.
