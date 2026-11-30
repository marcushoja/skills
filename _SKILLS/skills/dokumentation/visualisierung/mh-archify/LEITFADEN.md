# Archify: Ein Diagramm lesen und abnehmen

Dieser deutschsprachige Begleittext fasst die praktischen Schritte aus [Diagramme aus Quellcode](references/repository-authoring.md) und [Ausgabevertrag](references/delivery-contract.md) zusammen. Die englischen Originalreferenzen enthalten die Felddefinitionen und die vollständigen Prüfregeln.

## Was soll das Diagramm beantworten?

- „Welche Dienste sind beteiligt?“ → Architektur. Beginne mit den Komponenten, die den Hauptweg tragen; zeige Schichten und Grenzen nur, wenn sie beim Verständnis helfen.
- „Was geschieht nach dem Klick?“ → Sequenz oder Workflow. Eine Sequenz zeigt Nachrichten zwischen Beteiligten. Ein Workflow eignet sich, wenn Entscheidungen, Alternativen oder Freigaben im Vordergrund stehen.
- „Wo bleibt die Zeit?“ → Wasserfall. Verwende gemessene Zeitwerte, wenn vorhanden. Markiere illustrative Werte ausdrücklich.

## Vom Code zur Erklärung

Verfolge den Einstieg bis zum gefragten Ergebnis. Notiere pro wichtiger Verbindung die Quelldatei und das Symbol, an dem sie zu sehen ist. Trenne belegte Übergänge von Annahmen. Wenn eine Konfiguration oder ein Fehler den Ablauf verändert, zeig den Unterschied an der betreffenden Kante. Prüfe zum Schluss, ob jemand die ursprüngliche Frage anhand der Pfeile beantworten kann, ohne den ganzen Quellcode zu kennen.

## Was ist geprüft?

`finalize` prüft das Eingabemodell, die erzeugte HTML-Datei und das Verhalten im Browser. Ein erfolgreicher Bericht beweist keine Sichtprüfung. Wenn Pfeile unklar verlaufen, Texte zu eng stehen oder das Diagramm in einer README zu klein ist, sieh es in der vorgesehenen Größe an und prüfe den Lesepfad erneut. Gib das HTML zum Erkunden weiter oder exportiere ein SVG für eine statische Dokumentation. Für Quellen, die nicht vorlagen, keine Gewissheit vortäuschen.
