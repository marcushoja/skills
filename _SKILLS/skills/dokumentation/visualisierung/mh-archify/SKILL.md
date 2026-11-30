---
name: mh-archify
description: >
  Verwandle Ideen, Abläufe oder Codebasen in nachvollziehbare Diagramme
  und eigenständige HTML-Erklärseiten.
  Für Architektur, API-Aufrufe, Datenflüsse, Zustände, Schemata und zeitliche
  Abläufe sowie für zusammenhängende Erklärungen mit Quellenbezug.
license: Apache-2.0
metadata:
  version: "3.3"
  author: tt-a1i
---

# Archify: Diagramme und HTML-Erklärseiten

[Deutschsprachiger Leitfaden zur Anwendung und Prüfung](LEITFADEN.md)

## Hinweise zum Hub-Paket

Deutsche Anleitung zum [Original von tt-a1i](https://github.com/tt-a1i/archify/tree/cb0a9bb0708de02a311d10d23073c3f5ef179f43/archify). CLI, Renderer, Schemas, Vorlagen und Code Analysis sind unverändert. Die PR-Funktionen der CLI sind enthalten, `archify-pr` ist nicht als eigener Skill installiert. Siehe `LICENSE`, `NOTICE` und `THIRD_PARTY_NOTICES.md`.

Archify erzeugt geprüfte, eigenständige HTML-Diagramme, Erklärseiten, geführte Präsentationen und eine interaktive Oberfläche zur lokalen Codeanalyse.

Führe Befehle im Arbeitsverzeichnis aus. Wenn kein anderer Ort vorgegeben ist, lege je Auftrag einen Ordner `.archify/<type>-<slug>-<YYYYMMDD-HHMMSS>/` mit lokaler Zeit an. Darin bleiben Kandidat und `<slug>.html` auch bei Korrekturen. Ein natives Diagramm verwendet `candidate.json` mit `meta.output` relativ zum Arbeitsverzeichnis; eine Erklärseite kann `candidate.archify.md` verwenden. Ersetze `bin/archify.mjs` in Befehlen durch den Pfad im installierten Skill. Eingaben und Ausgaben beziehen sich auf das Arbeitsverzeichnis.

## Ausgabe wählen

- **Diagramm:** Für ein System, einen Ablauf, ein Schema oder eine Historie einen nativen Typ aus der Tabelle wählen und mit `finalize` ausgeben. Für reale Repositories [Diagramme aus Quellcode](references/repository-authoring.md) lesen und das angefragte Verhalten im Code nachvollziehen.
- **Code Analysis:** Für Kopplung, Zyklen, Schichtenverletzungen, große Dateien, Komplexität und Refactoring-Umfang. Kein Diagramm-JSON nötig. Nur auf Wunsch des Nutzers ausführen, nicht als Pflichtschritt zu einem Diagramm.
- **Geführte Präsentation:** Für animiertes oder statisches SVG in beiden Farbschemata, einen interaktiven Player oder MP4/WebM mit 1080p [Story](references/story-authoring.md) lesen. `story draft`/`attach` ergänzt ein natives Diagramm; `story validate`/`svg`/`stage`/`video` bearbeitet deklarative Animationen.
- **PR-Ansicht:** Nur bei ausdrücklicher Bitte, einen Pull Request, Branch oder `git diff` zu erklären oder ein Änderungsdiagramm anzuhängen. Zuerst [PR-Review](references/pr-review.md) für Drei-Punkte-Diff, markierte Änderungen und `pr validate` / `pr build` / `pr attach` lesen.
- **Erklärseite:** `explainer` für eine Antwort als Seite. [Erklärseiten schreiben](references/explainer-authoring.md) beschreibt Fazit, Umfang, Panels und native Diagramme. Vollständigen Entwurf schreiben und `finalize explainer` für Validierung, atomare Ausgabe und Prüfung starten. Für lokale Inhaltsänderungen genügt ein Panel-Patch.

### Wann eine Erklärseite entsteht

Die Regel `[archify explainer: <mode>]` setzt den Modus. Eine Anweisung im Gespräch hat für dieses Gespräch Vorrang.

- `proactive` ist der Standard: Auch ohne ausdrückliche Bitte eine Seite zu komplexen Diagnosen, Abläufen, Vergleichen, Entscheidungen, Prüfberichten oder Plänen liefern, wenn Tabellen, Schritte oder mehrere Abschnitte sie verständlicher machen.
- `on-demand`: Nur auf Wunsch eine Seite erstellen; sonst normal antworten oder das gewünschte Diagramm zeichnen.
- `always-on`: Nur auf ausdrücklichen Wunsch aktivieren. Jede Antwort mit Fazit bekommt eine kompakte Seite mit höchstens vier Panels.

In allen Modi sind Chat, kurze Antworten, Statusmeldungen, rohe Befehlsausgaben, native Diagramme und ausdrücklich nur als Text gewünschte Antworten ausgenommen. Höchstens eine Seite pro Antwort. Keine zusätzliche Seite erzeugen, wenn ein anderes Werkzeug genannt wurde oder bereits eine Seite gebaut hat. Einen globalen Eintrag nur auf Wunsch ändern, etwa in `~/.codex/AGENTS.md`, `~/.claude/CLAUDE.md` oder `~/.config/devin/AGENTS.md`. Die geänderte Datei nennen. Ohne Eintrag gilt wieder `proactive`.

## Native Diagramme erstellen

Für einen vom Nutzer gelieferten, unveränderlichen Kandidaten zuerst `finalize` als einen einzigen CLI-Aufruf starten. Ein erfolgreicher Beleg bestätigt die automatischen Prüfungen; visuelle Empfehlungen unter „Ausgabe und Prüfung“ beachten. Für neue Diagramme:

1. Den Typ und das passende Beispiel aus der Tabelle wählen. [Standards für Entwürfe](references/authoring-defaults.md) und das Beispiel getrennt von umfangreichen Projektdokumenten lesen, damit nichts abgeschnitten wird. Außer bei `architecture` auch das Typ- und das gemeinsame Schema lesen. Unbekannte Felder, Enum-Werte und Grenzen vor der Verwendung nachschlagen. Beispiele liefern Struktur, keine Projektfakten. Logos nur suchen, wenn ausdrücklich gewünscht; bei unbekannter Marke mit gelieferter URL siehe [Markenzeichen](references/brand-marks.md).
2. Für neue `architecture`-Diagramme `"layout": {"mode": "auto"}` verwenden. Gelieferte Positionen übernehmen. Abstraktionsgrad, Hauptweg, notwendige Verzweigungen, steuernde Rollen und Bedingungen festlegen, bevor Koordinaten gesetzt werden. Platz für Kantenbeschriftungen lassen und automatische Wege bevorzugen. Explizite Routen nur bei fachlich nötigen Verzweigungen, Rückwegen, vorgegebener Geometrie oder anhand eines gemessenen Problems hinzufügen. Keine künstliche Mindest- oder Höchstzahl für Knoten, Kanten, Quellen, Ansichten oder Grenzen setzen.
3. Den vollständigen Kandidaten schreiben. `meta.quality_profile` auf `"showcase"` setzen, außer der Nutzer wünscht das dichtere `standard`. Im automatischen ERD-Raster `layout.entityW` und Tabellen-`width` weglassen; bei festen Koordinaten, vorgegebenem Viewport oder manuellen Routen breite Tabellen explizit bemessen. Die physischen Spalten mit SQL-Typ und Quellkommentar in `entities[].attributes` halten. `key` kann mehrere Rollen haben (`["pk", "fk"]`); jede `fk`-Spalte braucht `references`, etwa `"orders.id"`. Tabellen nach fachlichen Domänen gruppieren; jede `tag`-Gruppe braucht `row`/`col` und einen ausgefüllten rechteckigen Bereich, nicht eine L-Form oder Diagonale. Andernfalls meldet der Renderer `erd/domain-not-drawn`. Mehrere Domänen nach Möglichkeit in Spalten statt in einem sehr breiten Streifen anordnen.
4. Ohne separate Vorvalidierung direkt `finalize` starten und den Kandidaten währenddessen nicht ändern:

   ```bash
   node bin/archify.mjs finalize <type> <candidate.json> <output.html> --quality showcase --json
   ```

   Bei einem echten Repository schon im ersten Entwurf Quellbelege angeben und `node bin/archify.mjs finalize <type> <candidate.json> <output.html> --repo-root <repo-root> --quality showcase --json` verwenden. `--quality` muss zu `meta.quality_profile` passen. `validate`, `deliver`, der strikte `check` und `browser-check` sind im Aufruf enthalten. Wenn der Architekturbeleg `codeAnalysisOffer` enthält, dem Nutzer die [Architekturdiagnose](references/delivery-contract.md#architecture-diagnosis-offer) einmal pro Repository anbieten, sofern sie nicht schon bestellt oder abgelehnt wurde. Vor Ausführung auf Zustimmung warten.
5. Bei einem Fehler die Kurzausgabe oder `evidence.summaryReceipt` lesen. [Fehlgeschlagene Prüfung und Reparatur](references/delivery-contract.md#failed-finalize-and-candidate-repair) erklärt die Grenzen. Bedeutung und Quellen erhalten. Bei verflochtenen Routen [Architektur-Layout](references/architecture-layout-repair.md), bei Feld- oder Geometriefehlern [Anforderungen an Entwürfe](references/authoring-contract.md) lesen. Den betroffenen Bereich korrigieren und den vollständigen Aufruf wiederholen. Ab einem erreichten `browser-check` pro weiterem Lauf ein eigenes `--out-dir <folder>/review-<n>` verwenden.

Vor dem ersten Kandidaten die einschlägigen Referenzen und den Projektquellcode lesen, nicht die Implementierung oder Tests von Archify. Archifys Implementierung erst bei weiter unklaren Diagnosen nach gezielter Reparatur untersuchen.

<a id="type-router"></a>

### Typ, Schema und Beispiel

| Typ | Wofür | Schema | Beispiel |
|---|---|---|---|
| `architecture` | Komponenten, Dienste, Infrastruktur und Grenzen | `schemas/architecture.schema.json` | `examples/web-app.architecture.json`; Bereitstellung: `examples/production-deployment.architecture.json` |
| `workflow` | Prozesse, Freigaben, Werkzeuge, Runbooks und CI/CD | `schemas/workflow.schema.json` | `examples/agent-tool-call.workflow.json` |
| `sequence` | API-Aufrufe, Anfragen, asynchrone Nachrichten und Antworten | `schemas/sequence.schema.json` | `examples/cache-miss-request.sequence.json` |
| `dataflow` | Pipelines, ETL/ELT, Herkunft, Verbraucher | `schemas/dataflow.schema.json` | `examples/product-analytics.dataflow.json` |
| `lifecycle` | Zustände, Übergänge, Wiederholungen und Warte- oder Endzustände | `schemas/lifecycle.schema.json` | `examples/deployment-release.lifecycle.json` |
| `erd` | Tabellen, Attribute, Schlüssel und Kardinalitäten | `schemas/erd.schema.json` | `examples/orders.erd.json` |
| `tree` | Hierarchie mit genau einem Elternknoten pro untergeordnetem Knoten | `schemas/tree.schema.json` | `examples/payment-platform.tree.json` |
| `class` | Klassen, Schnittstellen, ausgewählte Mitglieder und Beziehungen | `schemas/class.schema.json` | `examples/payments.class.json` |
| `timeline` | Ereignisse mit Zeitstempeln auf einer proportionalen Achse und ggf. Quellspuren | `schemas/timeline.schema.json` | `examples/payment-incident.timeline.json` |
| `waterfall` | Dauer, Überlappung und Verschachtelung auf einer gemeinsamen Zeitachse | `schemas/waterfall.schema.json` | `examples/checkout-request.waterfall.json` |

Bei unklarer Wahl: `node bin/archify.mjs guide "<scenario>" --json`. Auch Alltagsthemen verwenden dieselben Typen. Nutze verständliche `icon`-Werte und `meta.legend`-Beschriftungen nach [Knotensymbole](references/authoring-contract.md#node-icons). Frage nach fehlenden Daten; erfinde keine Beträge, Termine oder Regeln.

### Mermaid als Eingabe

Die Struktur lesen und neues Archify-JSON schreiben, ohne das Mermaid-Styling zu übernehmen: `flowchart` / `graph` → `workflow` oder bei Komponenten `architecture`; `sequenceDiagram` → `sequence`; `stateDiagram` → `lifecycle`; `erDiagram` → `erd`; `classDiagram` → `class`. Teilnehmer, Nachrichten, Übergänge, Schlüssel, Kardinalitäten und Beziehungstypen in ihrer Bedeutung bewahren.

## Ausgabe und Prüfung

`finalize` endet an der ersten fehlgeschlagenen Prüfung. Der Kurzbericht und `<output-stem>.finalize-summary.json` dienen als Beleg. Ein erfolgreicher Lauf erzeugt ohne separate Anforderung keine Screenshots und meldet `visualReview: "not-requested"`.

- Meldet ein Architekturbeleg `visualReviewRecommendation.signals.resolvedCrossovers`, den Kandidaten sichern und [Architektur-Layout](references/architecture-layout-repair.md) lesen. Bei mehreren Kreuzungen auf dem Hauptweg nur Positionen und Größen der verbundenen Knoten ändern. Knoten, Kanten einschließlich `from` und `to`, Texte und Quellen bleiben gleich. Einmal vollständig mit `--out-dir <folder>/review-2` prüfen. Bei Fehlschlag, mehr Kreuzungen oder mehr `signals.routesOverSuggestedBends` die gesicherte Fassung wiederherstellen und mit `--out-dir <folder>/review-3` prüfen. Keine weitere Platzierungsrunde beginnen.
- Bei `layoutReviewRecommendation.action` gleich `inspect-sequence-width` vor Übergabe die [Sequenzbreite prüfen](references/delivery-contract.md#sequence-width-review). Bei einem überlaufenden Workflow siehe [Viewport korrigieren](references/authoring-contract.md#workflow-viewport-repair).
- Für eine README standardmäßig ein statisches SVG liefern. Mit Chrome oder Chromium über `node <skill-dir>/bin/export-svg.mjs <diagram.html> <image.svg> [auto|light|dark]` exportieren. Wenn kleine Beschriftungen oder Viewer-Karten entscheidend sind, zusätzlich eine einsetzbare Markdown-Bildzeile und eine kurze Antwort in normaler Textgröße liefern. Explizit gewünschte Links oder interaktive Ausgaben haben Vorrang.
- Diagramme für Projektdokumente in der vorgesehenen Lesegröße prüfen: Pfeile vom Start über nötige Verzweigungen und Rückwege verfolgen, Bedingungen und Felder mit dem Quellcode abgleichen. Bei mehreren Laufzeiten oder bedingter Übergabe siehe [Lesepfad prüfen](references/repository-authoring.md#check-the-readers-answer).
- Bei konkretem Zweifel oder gewünschter visueller Prüfung [optionale Aufnahmen](references/delivery-contract.md#optional-capture-evidence) mit `--out-dir <folder>/visual-check` verwenden. `visualReviewRecommendation` ist ein Hinweis, kein automatischer Nachweis visueller Qualität. Aufnahmen tatsächlich betrachten, bevor du eine Sichtprüfung behauptest.
- [Ausgabevertrag](references/delivery-contract.md) für Einzelbefehle, Herkunft, Wiederherstellung, Exporte und [optionales Öffnen](references/delivery-contract.md#optional-opening) lesen. Wiederherstellung nativer Diagramme: `deliver` → strikter `check` der Herkunft → `browser-check`. Erklärseiten nach ihrer Referenz validieren, ausgeben und prüfen.

`finalize` und `deliver` melden die Aktualisierungslage bereits als `update`. Nicht separat für dieselbe Ausgabe prüfen. Bei `update.noticeRequired` [Update-Hinweise](references/update-awareness.md) lesen und einmal pro Aufgabe knapp im Ergebnis nennen, auch nach einer fehlgeschlagenen Prüfung. Nie ohne Auftrag aktualisieren, Hinweise aussetzen oder unterdrücken.

## Lokale Codeanalyse

`node bin/archify.mjs code-analysis prepare <repo-root> --out <analysis-dir> [--locale zh-CN|en] [--language ts|py|java|go|rust]` erzeugt `analysis/repo.analysis.html` mit Quellbelegen, interaktivem Atlas und kopierbaren Aufgaben. Optionen nur wie von der CLI unterstützt verwenden, für chinesische Gespräche `--locale zh-CN`. `--ir <architecture.json>` nur bei vorhandenem passendem Diagramm oder wenn der Nutzer die eingezeichneten Architekturgrenzen mit den Quellen abgleichen möchte. Voraussetzungen, Analyse im Browser und Abdeckungsgrenzen: [Code Analysis](modules/code-analysis/docs/USAGE.md#agent-entry-and-investigation).

Berichte ein oder zwei konkrete Befunde und verlinke die Oberfläche. Die Analyse bezieht sich auf den Arbeitsbaum einschließlich uncommitteter Änderungen; Commit-Belege getrennt halten. Vor einer gewünschten Änderung die Quelle prüfen, danach Analyse und Projekttests erneut laufen lassen. Gemessene Zeit und Werkzeuglücken nennen. Statische Befunde oder deren Fehlen beweisen weder einen Laufzeitfehler noch dessen Behebung. Bereits ausgelieferte Diagramme bleiben bei einem Analysefehler erhalten.

## Viewer, Einrichtung und Rückfall

Knoten in Architecture, Workflow, Sequence, Dataflow und Lifecycle können optional `explanation` als Klartext (1–1200 Zeichen) tragen. Der Semantic Passport zeigt sie über „Explain“; kanonisches SVG und Exporte bleiben unverändert. Animation ist standardmäßig aktiv; `meta.animation` weglassen. „Live/Still“ schaltet sie um.

Diagrammübergreifende Ziele sind `filename.html` im selben Verzeichnis, ggf. mit `?` oder `#`, ohne `../`, `/` oder URL-Schema. `href` ist die Kurzform für ein Ziel, `drilldowns` hat Vorrang. Bei einem Ziel folgt ein Klick dem SVG-Link, Alt-Klick fokussiert den Passport; bei mehreren Zielen fokussiert der Klick, Strg- oder Doppelklick öffnet den ersten Eintrag. `meta.parentHref` oder `?from=` blendet „Back“ ein. Beispiele: `examples/drilldown-platform.architecture.json`, `examples/drilldown-integrations.architecture.json`, `examples/drilldown-overview.architecture.json`. Weitere Viewer-Funktionen nur bei Bedarf in [Viewer-Runtime](references/viewer-runtime.md) nachschlagen.

Im Skill-Ordner ist keine Installation nötig. Zur Diagnose:

```bash
node bin/archify.mjs doctor
node bin/archify.mjs demo <output-directory>
```

Ohne Shell kann das Architektur-SVG manuell in `assets/template.html` gesetzt werden. Semantische CSS-Klassen statt Inline-Farben verwenden und die Sichtprüfung nach [Ausgabevertrag](references/delivery-contract.md) befolgen. Erklärseiten brauchen Renderer und echte Prüfungen; fehlen sie, knapp darauf hinweisen und keine HTML-Ausgabe behaupten.

<a id="output"></a>

## Ergebnis übergeben

In der Sprache des Nutzers antworten. Bei Diagrammen zuerst das Artefakt verlinken (für README üblicherweise SVG, sonst HTML), bei geänderter README auch diese. Absolute Pfade mit Leerzeichen in `<...>` einschließen. Bei einer Erklärung zu einer echten Codebasis ein bis zwei Sätze zur Erkenntnis ergänzen. Abstraktion, Auslassungen, illustrative Werte und fehlende Belege nur nennen, wenn sie die Lesart ändern. Bei mehreren Diagrammen eine vorhandene Übersicht oder kurze Einzel-Links statt eines Ordnerpfads verwenden. Prüfungen nicht ungefragt im Detail nacherzählen; automatisierte Prüfung und tatsächliche Sichtprüfung auseinanderhalten.

Eine Erklärseite knapp im Text zusammenfassen und in der letzten Zeile direkt verlinken. Keine Zwischenberichte, Verzeichnislinks oder `--open` anbieten. Scheitert `finalize explainer`, klar sagen, dass keine Seite entstanden ist, und eine Textantwort ohne Seitenlink geben.
