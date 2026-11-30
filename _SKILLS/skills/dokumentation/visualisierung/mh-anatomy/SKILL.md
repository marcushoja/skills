---
name: mh-anatomy
description: >
  Erkläre technische Konzepte mit interaktiven isometrischen SVG-Illustrationen,
  die Bauteile und ihre Funktion zeigen.
  Für Dokumentation, Artikel und Erklärseiten, auf denen ein Bild die Funktion
  eines Geräts oder eines abstrakten Ablaufs greifbarer macht.
license: MIT
compatibility: Written for Claude Code; also runs in Antigravity, OpenCode, Codex and MiniMax Code. Needs Node.js 20.10+, and Chrome or Chromium for the checks.
metadata:
  opencode/slash: "true"
---

# Anatomy: Isometrische Erklärgrafiken

[Deutschsprachiger Leitfaden zur Anwendung und Prüfung](LEITFADEN.md)

## Hinweise zum Hub-Paket

Deutsche Anleitung zum [Original von Ryan](https://github.com/wheresryan22/anatomy/tree/1482e8469b0a9e0d8cc18ea2740a01423d29ae80). Das Isometrie-Kit, die Beispielprojekte und Skripte sind unverändert. Benötigt Node.js ab 20.10 und für Browserprüfungen Chrome oder Chromium. Die [MIT-Lizenz](LICENSE) liegt bei.

Anatomy erklärt einen technischen Zusammenhang als erkennbares Gerät: eine Messuhr auf einem Stativ, eine Schubladenkommode oder einen Plotter. Der Leser soll am sichtbaren Mechanismus verstehen, was passiert. Die Bewegung, die Beschriftung und jeder angezeigte Wert müssen aus demselben Modell folgen.

## Beispiele

Öffne vor dem Entwurf das ähnlichste Beispiel. Ohne Framework erzeugt `node examples/<name>/build.mjs` eine eigenständige HTML-Datei neben dem Skript. Verwende `--light` für die helle Variante.

| Beispiel | Was es zeigt |
|---|---|
| `examples/dial-indicator/` | Kleinstes Beispiel: eine Messuhr auf einem Stativ. |
| `examples/desk-computer/` | Reines SVG mit bedienbarer Tastatur und einem in die Gehäusefront projizierten Röhrenbildschirm. |
| `examples/arcade-cabinet/` | Aufgeschnittener Spielautomat mit Münze, Schalter und Bildschirm. Zeigt Kamerawahl, reservierte Zeichenebenen und ein gemeinsames Modell für Build und Animation. |
| `examples/raptor-engine/` | Darstellung eines Triebwerks als Explosionsgrafik. Referenz für dichte Leitungen, glatte Schattierung, Tiefensortierung und überblendete WebGL-Ebenen. |
| `examples/ripple-tank/` | Wellenwanne mit zwei in der Projektion verankerten WebGL-Ebenen; das Modell in `model.mjs` steuert Dispersion und Optik. |
| `examples/test-rig/` | React-/Next.js-Referenz: federnder Schlitten, Taster und Messuhr. Maßstab für die Ausarbeitung einer Illustration. |
| `examples/spot-plate/` | Sechs Paare aus Glastropfen, deren Formen sich beim Unterschreiten des Abstands `merge` vereinen. |
| `examples/turning-dial/` | Beta für echte 3D-Drehung, Gelenke und bewegte Beleuchtung; `stress.mjs` zeigt die Leistungsgrenze komplexer Modelle. |

## Das Objekt ist die Erklärung

Zeichne keine beschrifteten Kästen, wenn sich die Idee mechanisch zeigen lässt. Ein Portalplotter kann etwa verdeutlichen, wie sich eine GPU viele Zeichenflächen teilt; ein Schloss veranschaulicht, wie ein passender Cache-Schlüssel Arbeit spart. Schwebende Platten sind zu abstrakt, eine flache Grundplatte mit ein paar Linien bietet zu wenig zu entdecken.

Baue aus vielen kleinen Teilen, die tatsächlich zur Funktion gehören. Schrauben, Fasen, Nuten, Kabelstecker und Skalen ergeben erst zusammen das Gerät. Bei normaler Größe muss die Silhouette verständlich sein; bei vierfacher Vergrößerung sollen sinnvolle Details sichtbar werden. Ein unmotivierter Schmuckstrich ersetzt kein Bauteil.

## Ablauf

1. **Umfang benennen.** `Figure`: ein Mechanismus, 40–80 Teile, höchstens eine WebGL-Ebene; ohne Rückfrage anfangen. `Hero`: 80–150 Teile, mehrere Ebenen oder ein bewegtes 3D-Objekt; etwa zwei bis vier Stunden einplanen und ankündigen. `Epic`: ein ganzes Fahrzeug, Gebäude, Werk oder mehrere 3D-Objekte; zunächst einen kleineren Vorschlag machen, erst nach Zustimmung beginnen. Möglichst in der ersten Stunde eine lauffähige Seite zeigen. Mit `date` die Zeiten nachhalten und größere Abweichungen melden.
2. **Fakten sammeln.** Größen, Mengen, Schwellen und Kurven ermitteln. Bewegung und Anzeige sollen ihr Modell teilen, etwa als reines Modul wie `rig.ts`.
3. **Gerät wählen.** In einem Satz festhalten, was sich bewegt und welche Eigenschaft das zeigt. Die Ausarbeitung eines Vorbilds studieren, dessen Form nicht kopieren.
4. **Teileliste erstellen.** Grundplatte, Füße, Befestigung, Rahmen, Führung, Mechanik, Bedienung und das beleuchtete Hauptteil getrennt erfassen. Jedes Teil braucht einen nachvollziehbaren Sitz. Beispiele stehen in [Gestaltung](references/craft.md).
5. **Projektion festlegen.** `x` und `y` liegen am Boden, `z` zeigt nach oben. Grundrisse mit `{x, y, w, d, r}` oder Kreisen anlegen. Mit etwa 45° Azimut und 30° Elevation beginnen; für einen Einblick von oben die Elevation erhöhen. Mit `fitProjection(points, width, height, { pad, azimuth })` einpassen.
6. **Geometrie vorberechnen.** Statische Pfade mit `slabOf`, `cylinder`, `extrude`, `planOutline`, `topTicks`, `knurl`, `coil` und `radialTicks` bauen. Runde Teile aus `kit/lathe.mjs`, Leitungen aus `kit/tube.mjs`. Bewegliche Teile zunächst in Ruhestellung erzeugen und mit `translateAlong` versetzen. Nur tatsächlich verformte Teile pro Bild neu aufbauen.
7. **Von hinten nach vorn zeichnen.** Wiederholte Teile mit `depthOf` sortieren. Umschließende Teile in Vorder- und Rückseite teilen. Bei komplexer Geometrie die echte Form in `A.recorder(P, { order, spring })` aufnehmen, `A.settle(R, P)` die Verdeckung bestimmen lassen und mit `A.auditOrExit(R, P)` prüfen. Leitungen an realen Anschlüssen beginnen und enden lassen. Eine herausfahrende Stange aus `G.rodOut` mit `A.slide` registrieren. Zeichenreihenfolge nicht per willkürlichem Versatz „reparieren“.
8. **Karte beschriften.** Nummer und Titel oben, Bedienhinweis und Live-Wert unten. Legende und sachliche Bildunterschrift außerhalb der Grafik. In der Zeichnung möglichst nur gravierte Beschriftung.
9. **Interaktion ergänzen.** Zeitbasierte Übergänge oder Federn; Maus und Tastatur unterstützen. Schleifen außerhalb des sichtbaren Bereichs anhalten und bei reduzierter Bewegung eine ruhende Ansicht zeigen. Attribute über Referenzen aktualisieren, nicht pro Bild neu rendern.
10. **Prüfen.** Bildschirmfotos bei Desktopbreite, 390 px, beim Überfahren und während der Bewegung mit `scripts/capture.mjs`; Zustände und Rückfallansicht mit `scripts/drive.mjs` und `--no-webgl`. Bei komplexer Geometrie muss `node build.mjs --audit` mit `audit passed` enden: Abstände, Anschlüsse, Falten, Auflagen und Tiefenreihenfolge in Ruhe, Bewegung und Explosionsansicht prüfen. Mit `node scripts/lines.mjs page.html --out shots/lines.png` sowie der Aktion `["lines"]` auch die Linienenden kontrollieren (`line ends: 0`). Beide Farbschemata inklusive `--light` prüfen. Auf 4× heranzoomen, bei kleinen Figuren auf den Mechanismus, bei größeren auf alle Bereiche. Shader-Übergänge mit `["slow", 0.05]` prüfen; im hellen Theme die Deckung pro Frame und den Übergang am Rand auch bei 8–16× prüfen.

## Kit und Skripte

| Datei | Verwendung |
|---|---|
| `kit/iso-kit.ts`, `kit/iso-kit.mjs`, `kit/iso.css` | Kamera, Körper, Teilebibliothek, SVG, Karten und Seiten. TypeScript bzw. Node-ESM. CSS mit `class="iso"` und für hell `data-theme="light"` einbinden. |
| `kit/react/draw.tsx`, `kit/react/live.tsx` | Serverfähige Komponenten wie `Solid` und `IsoFigure`; Client-Hooks wie `useReadout`, `useLoop`, `useEased`, `useInView` und `useStillness`. |
| `kit/lathe.mjs` | Runde Körper, Flansche, Ventile, Profile und Stangen; unter anderem `lathe`, `sphereOf`, `bandsOf`, `ribsOf`, `dotsOf`, `rodOut` und `fillet`. |
| `kit/tube.mjs` | `tubePieces` teilt Leitungen mit `breaks`, `gaps` und `rings`; `tubeSvg` zeichnet sie. `crossingsOf` und `runsOf` geben Querungen und Leitungsabschnitte aus. |
| `kit/audit.mjs` | `recorder`, `settle` und `auditOrExit`: Geometrie und Zeichenreihenfolge messen statt raten. |
| `kit/gl.mjs` | `GLSL_ISO`, `glCamera(P)`, `glLayer(...)`, `smooth`, `burst` und `settle`; für 3D zusätzlich `GLSL_TURN`, `glslPose(name)` und `coverOf`. |
| `kit/turn.mjs`, `kit/turn-build.mjs`, `kit/turn-audit.mjs` | 3D-Gruppen mit `turning(P, { recorder })` und `T.build`, Laufzeit per `TURN.mount`, Prüfung über `orbitOrExit`. |
| `scripts/capture.mjs`, `scripts/drive.mjs`, `scripts/lines.mjs` | Browserbilder und Konsolenprüfung, Eingabesequenzen, Prüfung offener Linienenden. |
| `scripts/inline-kit.mjs` | `kitScript()`, `glScript()` und `turnScript()` zum Einbetten in eigenständiges HTML. |
| `scripts/turn-check.mjs`, `scripts/turn-bench.mjs` | Geometrie, Zeichenreihenfolge, abrupte Übergänge, Linienenden und Laufzeit prüfen. |
| `scripts/print.mjs`, `scripts/print-sheet.mjs` | Posen als Vektorbilder einfrieren und als A4- oder Letter-PDF ausgeben. |

**Ohne Framework:** Das Beispiel `examples/dial-indicator/build.mjs` kombiniert `solidSvg`, `lineSvg`, `wireSvg` und `dotsSvg` in `figureSvg`, rahmt die Zeichnung mit `plateHtml` und liefert HTML mit `pageHtml({ script: kitScript() + live })`. Bei WebGL kommt `glScript()` hinzu. Ein einzelnes SVG bekommt die Stile über `figureSvg({ standalone: "dark" | "light" })`.

**React/Next.js:** `kit/` in das Projekt übernehmen. Statische Geometrie auf dem Server vorbereiten, SVG über `draw.tsx` rendern und nur die Interaktion in einer `"use client"`-Komponente kapseln. Hinweise zu Server-/Client-Grenzen: [React](references/react.md).

## Gestaltung und Bewegung

- Zeichne gefüllte Körper statt Drahtmodelle. `extrude` ergibt vier Seitentöne plus Deckfläche; `flat` nur für dünne Einlagen. Grundplatte `lo`, Struktur `mid`, Hauptteil `hi`, genau ein Akzent `lit`. Farbakzente nur, wenn die Farbe zur Erklärung gehört.
- Jede Linie endet an einer Fläche, Kante oder einem Punkt. Nutze `Wire` für Leitungen mit sichtbaren Anschlüssen. Vermeide schwebende Pfeile und Maßlinien. Text in einem Gerät muss selbst mit der längsten Zeichenfolge ins Fenster passen und dort abgeschnitten werden.
- Leitungen dürfen andere Teile in keiner Pose durchdringen. Anschlussflächen müssen bündig oder tangential aufliegen. Kreuzungen auf geraden Abschnitten mit klarer Tiefenstaffelung zeigen. Kollidierende Bauteile geometrisch beheben; `A.settle` und das Audit prüfen die Reihenfolge.
- Runde Profile mit glatten Knoten (`[s, r, 1]`) oder `smooth: { slope }` modellieren; lange Körper mit `G.bandsOf`, Kugeln mit `G.sphereOf`. Muster an Kanten enden oder mit `fade`, `fadedSvg` oder `fadeLineSvg` auslaufen lassen. Leitungsstrukturen über `tubePieces(…, { rings })` durch alle Segmente ziehen. Absichtliche freie Enden mit `free` kennzeichnen.
- Körper brauchen Dicke und einen sichtbaren Sitz. Weiche Kontaktschatten helfen. Die Figur mittig auf etwa 55–65 % der Karte setzen und bei 390 px prüfen.

## WebGL in der Zeichnung

Nur einsetzen, wenn SVG den Effekt nicht sinnvoll darstellen kann, etwa bei Wasser, Licht oder Dampf. Hintergrund-SVG, Canvas (`pointer-events: none`) und Vordergrund-SVG müssen dieselbe Projektion verwenden. Koordinaten aus `onFloor`, `onWallX`, `onWallY` oder `rayOf(vb) + t·towardViewer()` ableiten; Größe in Weltkoordinaten mal `uK`. Hinter Fenstern sowohl in der eigenen Ebene als auch an der Öffnung maskieren.

Uniforms mit Ein- und Ausblendung führen (`burst`, `settle`); Zustände kontinuierlich überblenden und vor Rändern auf null bringen. `tonemap()` und Dithering verwenden. Im dunklen Theme `mix-blend-mode: screen` nur für additive Lichteffekte. Im hellen Theme normales premultipliziertes Alpha und eine eigene, für hellen Untergrund ausgelegte Farbgebung. Gerätefaktor auf 1,5 begrenzen, nur aktiv und sichtbar rendern, ein Standbild für reduzierte Bewegung vorsehen. Das SVG muss ohne WebGL verständlich bleiben. Vor Shader-Arbeit [WebGL](references/webgl.md) lesen.

## 3D-Drehung (Beta)

Nur nutzen, wenn Bewegung in die Tiefe die Aussage trägt. Ein Objekt drehen, den Rest statisch lassen. Konvexe Kit-Körper werden pro Bild neu projiziert und geschattet. Trennebenen bestimmen die Zeichenreihenfolge; das Audit prüft Zyklen über Winkel und Animationsphasen. Gelenke müssen sauber anliegen, bewegte Leitungen an beiden Seiten eines Gelenks befestigt sein. Materialprofile haben eigene helle und dunkle Tonbereiche. Abgelöste Gruppen gehen ohne Sprung in freie Bewegung über.

Shader mit `controller.anchor` oder `toGroup` an Gruppen binden, mit `coverOf` verdecken. Effekte im Weltkoordinatensystem nicht an bewegte Teile binden. Mit `--audit` (`turn audit passed`) und `scripts/turn-check.mjs` (`--fidelity`, `--order`, `--pops`, `--lines`, `--perf`) prüfen. `--quick --only=…` eignet sich zur Iteration, ersetzt nicht den vollständigen Lauf. Konstruktionsgrenzen und Leistungswerte: [3D](references/3d.md).

## Druck und Veröffentlichung

PDFs aus der fertigen Grafik erstellen statt neu zeichnen. In einer `sheet.mjs` neben dem Build Posen als `drive.mjs`-Aktionen, Teile als CSS-Selektoren und die sachlichen Texte hinterlegen. `node scripts/print.mjs sheet.mjs --format all --png` ausführen und jede Seite ansehen.

- `poster`: eine Seite mit Titel, Fragestellung, Kennzahlen und nummerierten Teilen.
- `drawing`: eine Seite mit Teileliste, Spezifikation, Detailausschnitt und Bildfolge.
- `detailed`: zwei bis vier Seiten mit Überblick und Nahaufnahmen, Ablauf und bei Bedarf Baugruppen; `maxPages` begrenzt den Umfang.

Wenn kein Format vorgegeben ist, alle drei anbieten. PDF zuerst erzeugen und danach über `pdfButton(href)` aus `kit/pdf-button.mjs` in die Karte einbinden. Siehe [Druck](references/print.md). Mit `scripts/publish.mjs` nur auf ausdrücklichen Wunsch in der Galerie veröffentlichen; Details: [Veröffentlichung](references/publish.md).

## Vertiefung

[Gestaltung](references/craft.md) vor dem Entwurf; [Kit-API](references/kit.md) für Signaturen; [Bewegung](references/motion.md) für Interaktion und Barrierefreiheit; [Prüfung](references/verify.md) für Browserkontrollen und Fehlersuche; [Testaufbau Schritt für Schritt](references/walkthrough.md) als Fallstudie. Diese technischen Originalreferenzen sind englisch und verwenden die unveränderten Funktions- und Parameternamen.
