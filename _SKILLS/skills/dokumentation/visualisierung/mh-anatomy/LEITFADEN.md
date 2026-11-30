# Anatomy: Eine interaktive Grafik planen und prüfen

Dieser deutschsprachige Begleittext führt durch die praktische Anwendung von [Gestaltung](references/craft.md), [Bewegung](references/motion.md) und [Prüfung](references/verify.md). Die API, Geometrieparameter und vollständigen Prüffälle stehen in den englischen Originalreferenzen.

## Mit einer beobachtbaren Frage anfangen

Beispiel: „Wie zeigt eine Messuhr eine Abweichung an?“ Die Figur braucht eine bewegliche Probe, eine Skala und einen Zeiger. Leg zuerst fest, wie Probe und Zeiger zusammenhängen. Das gleiche Modell muss Animation und Zahlenanzeige treiben. Bildunterschrift und Bedienhinweis erklären, was man verändern kann und worauf zu achten ist.

## Das kleinste passende Beispiel wählen

Starte mit `examples/dial-indicator/build.mjs` für eine eigenständige SVG-Seite, mit `examples/test-rig/` für eine React-Einbettung oder mit `examples/ripple-tank/` für WebGL in der isometrischen Ebene. Übernimm den Aufbau, nicht die Form des Referenzobjekts. Wenn eine statische Zeichnung die Frage schon beantwortet, ist WebGL nicht nötig.

## In drei Zuständen prüfen

1. **Ruhe:** Lässt sich das Gerät auf Anhieb erkennen? Haben Bauteile einen sichtbaren Sitz? Enden Linien an Anschlüssen und Kanten?
2. **Bewegung:** Folgen Zeiger und Anzeige derselben Eingabe? Bleibt die Tiefenreihenfolge in Zwischenstellungen korrekt? Prüfe auch mit der Tastatur und mit aktivierter Bewegungsreduktion.
3. **Einbettung:** Ist die Zeichnung bei 390 px und in beiden Farbschemata verständlich? Erfüllt ein Standbild ohne WebGL noch seinen Zweck? Für ein PDF die Posen und Beschriftungen der fertigen Grafik übernehmen und den Ausdruck kontrollieren.
