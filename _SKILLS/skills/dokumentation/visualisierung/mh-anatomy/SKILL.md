---
name: mh-anatomy
description: >
  Erkläre technische Konzepte mit interaktiven isometrischen SVG-Illustrationen,
  die Bauteile und ihre Funktion zeigen.
  Für Dokumentation, Artikel und Erklärseiten, auf denen ein Bild die Funktion
  eines Geräts oder eines abstrakten Ablaufs greifbarer macht.
license: MIT
---

# Anatomy: Isometrische Erklärgrafiken

Übersetze eine technische Idee in ein erkennbares Objekt. Eine Messuhr auf einem Stativ kann etwa zeigen, wie sich eine Abweichung messen lässt: Der Leser bewegt die Probe und sieht gleichzeitig, wie Zeiger und Messwert reagieren.

## 1. Mechanik skizzieren

- Entscheide, was der Leser nach einem Blick verstehen soll. Wähle ein vertrautes Objekt mit passenden Bauteilen und zeichne eine kleinste funktionsfähige Szene.
- Lege Zustände und Eingaben fest. Bedienelement, bewegtes Teil, Beschriftung und Messwert sollen denselben Zustand verwenden. Beschrifte illustrative Werte als solche; verwende keine erfundene Genauigkeit.
- Wähle einen Blickwinkel, in dem das Wesentliche sichtbar bleibt. Verdeckte Teile lassen sich als Schnitt oder getrennte Baugruppe zeigen, wenn das der Erklärung hilft.

## 2. SVG aus einer Projektion aufbauen

1. Modelliere die Teile in gemeinsamen Koordinaten. Leite die SVG-Punkte aus einer Projektion ab, statt Achsen und Winkel für jedes Teil von Hand einzeln zu wählen.
2. Zeichne Flächen in Tiefenreihenfolge. Bei beweglichen Teilen prüfe, ob die Reihenfolge auch in Zwischenzuständen stimmt. Ist die Geometrie an einer Stelle mehrdeutig, teile die Bauteile auf oder ändere den Blickwinkel.
3. Verwende ein festes Licht und wenige konsistente Flächentöne. Ergänze Schrauben, Markierungen und Kanten dort, wo sie Material, Maßstab oder Funktion erklären. Halte Beschriftungen lesbar.
4. Ergänze außerhalb der Grafik einen Titel, eine kurze Bedienanleitung und gegebenenfalls eine Anzeige für den aktuellen Wert. Nutze native, tastaturbedienbare Steuerelemente. Biete eine verständliche statische Ansicht oder Textalternative, wenn Interaktion nicht möglich ist.

## 3. Prüfen und liefern

- Prüfe die Ausgangsstellung, Endstellungen und Zwischenpositionen im Browser. Achte auf abgeschnittene Bauteile, falsche Überdeckung, Kollisionen, unlesbare Labels und Werte, die nicht zur Bewegung passen.
- Prüfe die Grafik in der vorgesehenen Einbettung und in einer schmalen Ansicht. Bei reduzierter Bewegung muss der Zustandswechsel auch ohne Animation verständlich sein.
- Liefere SVG oder eine lokale HTML-Datei. Für eine Druckansicht wähle eine aussagekräftige Stellung, gib Beschriftungen genügend Platz und prüfe die Druckvorschau, bevor du ein PDF versprichst.

## Originalpaket

Diese eigenständige deutsche Hub-Fassung basiert auf [Anatomy von Ryan](https://github.com/wheresryan22/anatomy/tree/1482e8469b0a9e0d8cc18ea2740a01423d29ae80) (MIT). Das [Originalpaket](https://github.com/wheresryan22/anatomy#install) enthält zusätzlich das Geometrie-Kit, ausführbare Beispiele, WebGL- und 3D-Hilfen sowie Werkzeuge für Druck und Veröffentlichung.
