---
name: mh-archify
description: >
  Verwandle Ideen, Abläufe oder Codebasen in nachvollziehbare Diagramme
  und eigenständige HTML-Erklärseiten.
  Für Architektur, API-Aufrufe, Datenflüsse, Zustände, Schemata und zeitliche
  Abläufe sowie für zusammenhängende Erklärungen mit Quellenbezug.
license: Apache-2.0
---

# Archify: Systeme und Abläufe visualisieren

Wähle das Format danach, welche Frage der Leser beantworten soll. Liefere bei einer reinen Frage zunächst eine direkte Antwort. Erstelle eine Erklärseite, wenn sie ausdrücklich gewünscht ist oder der Nutzer das Format bereits gewählt hat. Der Skill ist nicht für laufend aktualisierte Dashboards gedacht.

## Diagrammtyp auswählen

| Frage | Darstellung |
| --- | --- |
| Aus welchen Bausteinen besteht das System? | Architekturdiagramm |
| Welche Schritte und Entscheidungen führen zum Ergebnis? | Workflow |
| Wer ruft wen in welcher Reihenfolge auf? | Sequenzdiagramm |
| Woher kommen die Daten, wohin gehen sie? | Datenflussdiagramm |
| Welche Zustände und Übergänge sind möglich? | Zustandsdiagramm |
| Welche Entitäten oder Klassen sind wie verbunden? | ER-Diagramm oder Klassendiagramm |
| Wie sind Dinge hierarchisch geordnet? | Baum |
| Was geschah wann? Wo entsteht Wartezeit? | Zeitleiste oder Wasserfalldiagramm |

## Modell erstellen und belegen

1. Lege Zweck, Umfang und Leserschaft fest. Skizziere zuerst den Hauptpfad und ergänze nur Abzweigungen, die die Frage beeinflussen.
2. Bei Anforderungen: Markiere offene Annahmen. Bei Mermaid: Übernimm Richtung, Kardinalitäten und Kantenbeschriftungen sinngemäß. Bei einer Codebasis: Lies Einstiegspunkte und die beteiligten Module. Belege wichtige Beziehungen mit relativen Dateipfaden und Symbolen. Unterscheide belegte Verbindungen von Vermutungen.
3. Benenne Knoten konkret und Kanten mit ihrer Bedeutung. Prüfe, ob jeder Knoten erreichbar oder aus gutem Grund separat ist. Vermeide Kreuzungen, indem du zuerst die Anordnung änderst. Zerlege große Systeme in eine Übersicht und Detailansichten.
4. Für eine einseitige Erklärung: Setze das Ergebnis nach oben, danach wenige begründende Abschnitte und ein Diagramm nur dort, wo es die Aussage trägt.

## Ausgeben und prüfen

- Liefere ein bearbeitbares Modell und, falls gewünscht, eine eigenständige HTML-Datei. Nutze SVG oder einen im Projekt vorhandenen Renderer. Bei interaktiven Knoten müssen Details auch per Tastatur erreichbar sein; leg die wesentlichen Aussagen nicht ausschließlich in Tooltips ab.
- Öffne die Datei lokal im Browser. Prüfe Labels, Pfeilrichtungen, Interaktionen, Lesbarkeit bei schmalem Fenster und ob die Datei ohne externe Abhängigkeiten auskommt. Melde fehlende Belege oder nicht geprüfte Exporte ausdrücklich.
- Zeige bei einer Architekturanalyse zuerst belegte Probleme wie Zyklen oder verletzte Modulgrenzen und deren Auswirkungen. Schlage erst danach Änderungen vor; ändere Quellcode oder veröffentliche Artefakte nicht ohne Auftrag.

## Originalpaket

Diese bearbeitete, eigenständige deutsche Hub-Fassung basiert auf [Archify von tt-a1i](https://github.com/tt-a1i/archify/tree/cb0a9bb0708de02a311d10d23073c3f5ef179f43/archify) (Apache-2.0, siehe Lizenz und NOTICE). Zum [Originalpaket](https://github.com/tt-a1i/archify#quick-start) gehören zusätzlich die Archify-CLI, native Renderer, der Architektur-Analysemodus und die Story- und Video-Werkzeuge. Diese sind nicht Teil des Hub-ZIPs.
