# Skills Hub

Skills zentral im Team pflegen, aber nur dort installieren, wo sie gebraucht werden: Java-Konventionen ins Java-Projekt, Python-Konventionen ins Python-Projekt. Checkt die installierten Skills ins Projekt-Repo ein, damit alle mit demselben Stand arbeiten. Änderungen im Hub landen erst durch ein bewusstes Update im Projekt.

## Eigene Skillsets anlegen

[Forke das Repo](https://github.com/marcushoja/skills/fork) und ersetze oder ergänze die Inhalte in [`_SKILLS/`](_SKILLS/). Den Hub-Code musst du dafür nicht ändern.

1. **Bausteine anlegen:** Lege wiederverwendbare Skills unter `_SKILLS/skills/` ab, etwa `java/mh-java-tests/SKILL.md`. Passende Skripte und Vorlagen kommen in denselben Skill-Ordner.
2. **Im Workflow verknüpfen:** Lege den Workflow unter `_SKILLS/workflows/` ab, etwa `java/mh-wf-java/SKILL.md`. Schreibe die exakten Ordnernamen der benötigten Skills als Inline-Code (in Backticks) in den Markdown-Text:

   ```markdown
   Prüfe zuerst die Projektstruktur mit `mh-java-struktur`.
   Schreibe anschließend die Tests nach `mh-java-tests`.
   ```

3. **Workflow auswählen:** Nach dem Neubau des Hubs reicht ein Häkchen beim Java-Workflow. Der Hub nimmt die referenzierten Skills und deren Abhängigkeiten automatisch in den Installationsbefehl auf. Nicht referenzierte Python-Skills bleiben draußen.

**Namensregeln:** Ordnernamen müssen im ganzen Katalog eindeutig sein und dürfen nur Kleinbuchstaben, Ziffern und Bindestriche enthalten. Workflows beginnen mit `mh-wf-`, Skills mit `mh-`. Jede `SKILL.md` braucht YAML-Frontmatter mit `name` (identisch zum Ordnernamen) und `description` (nicht leer). Für manuell aufgerufene Workflows empfiehlt sich `disable-model-invocation: true`.

**Aufruf:** Die Vorschau zeigt für das gewählte Ziel-Tool, ob der Assistent den Skill bei passender Aufgabe selbst auswählen kann, und nennt den manuellen Aufruf, sofern verfügbar. Für Claude Code, OpenCode, Google Antigravity, Cursor und GitHub Copilot (VS Code und CLI) schaltet `disable-model-invocation: true` die automatische Auswahl ab. In OpenCode V2 hat `metadata.opencode/autoinvoke` Vorrang. Für Codex setze `policy.allow_implicit_invocation: false` in `agents/openai.yaml`.

## Projektvorlagen für `AGENTS.md`

Lege in jedem passenden Ordner unter [`_SKILLS/project-templates/`](_SKILLS/project-templates/) eine `AGENTS.md` ab. Die Ordner bilden den Baum; die erste `#`-Überschrift ist der Anzeigename. Ein Ordner kann eine eigene Vorlage und weitere Unterordner haben, zum Beispiel:

```text
entwicklung/java/AGENTS.md
entwicklung/java/spring-boot/AGENTS.md
marketing/praesentationen/AGENTS.md
```

Klicke auf den Namen für die Vorschau oder wähle über den Radiobutton genau eine Vorlage aus. Sie kann auch ohne Skills installiert werden. Bei Spring Boot wird nur dessen Datei übernommen, nicht zusätzlich die Java-Vorlage darüber.

Der Installer legt `AGENTS.md` für alle Ziel-Tools im Projektstamm an. Eine schon vorhandene Datei bleibt unverändert: Die ausgewählten Skills werden trotzdem installiert, und am Ende erscheint ein Hinweis zur manuellen Übernahme. Checkt die angepasste `AGENTS.md` ins Projekt-Repo ein.

## Installieren und aktualisieren

Wähle das Ziel-Tool oberhalb des Katalogs und öffne den gewünschten Skill oder Workflow in der Vorschau. Das **ZIP-Icon** lädt das passende Projektpaket inklusive aller direkten und indirekten Abhängigkeiten. Prüfe den Inhalt und entpacke das Paket im **Projektstamm**. OpenCode und Codex behalten im ZIP die Katalogkategorien unter `.opencode/skills/` bzw. `.agents/skills/`. Claude Code verwendet `.claude/skills/<skill-name>/`. Google Antigravity, Cursor und GitHub Copilot teilen sich dasselbe ZIP mit `.agents/skills/<skill-name>/` – einmal entpacken reicht für alle drei.

Der erste Satz der Beschreibung erscheint, wenn du mit der Maus über einen Skill- oder Workflow-Namen fährst oder ihn per Tastatur fokussierst. Mit `Esc` blendest du den Hinweis aus.

Mit **Agenten-Prompt kopieren** erhältst du stattdessen den Installationsauftrag mit Direktlink und SHA-256-Prüfsumme. Füge ihn beim Coding-Agenten im Zielprojekt ein. Beide Aktionen beziehen sich nur auf den geöffneten Eintrag, nicht auf die Häkchen im Katalog, und ändern keine `AGENTS.md`. Prüfe beim Wechsel zwischen ZIP und Terminalbefehl, ob derselbe Skill bereits an einem anderen Pfad installiert ist.

Mit **Teilen** neben dem ZIP-Icon kopierst du einen Link zur Vorschau des geöffneten Skills oder Workflows. Beim Öffnen des Links zeigt der Hub direkt dessen `SKILL.md`. Für die Installation wird nichts ausgewählt.

Für mehrere Katalogeinträge oder eine `AGENTS.md`-Vorlage nutze **Per Terminal installieren**. Setze die Auswahl im Katalog und wähle Bash oder PowerShell. Prüfe den erzeugten Befehl und führe ihn im Stamm des Zielprojekts aus. Für ein Update wählst du die Einträge erneut aus. Der Installer prüft die Downloads und ersetzt nur ausgewählte, vom Hub verwaltete Skill-Ordner. **Lokale Änderungen in diesen Ordnern gehen beim Update verloren**; prüft Updates deshalb am besten per Git-Diff im Pull Request.

Große Skills lädt der Terminal-Installer je Skill als geprüftes ZIP statt Datei für Datei. Für diese Pakete benötigt Bash zusätzlich `unzip`.

## Hub starten

```bash
docker build -t skills-hub .
docker run --rm -p 127.0.0.1:8080:80 skills-hub
```

Öffne <http://localhost:8080>. Der Hub hat keinen Login: Ein privates Git-Repo schützt den laufenden Hub nicht. Betreibt interne Kataloge geschützt, etwa hinter einem VPN.

## Entwickeln und testen

```bash
npm ci --ignore-scripts
npm test
npm run build
```

Der Build schreibt nach `dist/`. Für die PowerShell-Integrationstests braucht es `pwsh` oder ein über `SKILLS_HUB_POWERSHELL` angegebenes Programm. Weitere Details stehen in der [Projekt-Spezifikation](skills_hub_spezifikation.md).

Viele der mitgelieferten Skills und Workflows basieren auf [Matt Pococks Skills](https://github.com/mattpocock/skills/tree/d65391149dbb5fe76478e76fa8d5122b2aa5a70e) (MIT). `mh-humanizer` stammt aus [Humanizer von Siqi Chen](https://github.com/blader/humanizer) (MIT).

`mh-taste-skill`, `mh-anatomy` und `mh-archify` enthalten deutsche Hauptanleitungen (`SKILL.md`) und Begleittexte (`LEITFADEN.md`). Befehle, Schemas, Werkzeuge, Assets und englische technische Originalreferenzen bleiben unverändert. Die fest gepinnten Quellen und Lizenzhinweise stehen in den jeweiligen Paketen: [Taste Skill](https://github.com/Leonxlnx/taste-skill) (MIT, separate Asset-Lizenzen), [Anatomy](https://github.com/wheresryan22/anatomy) (MIT) und [Archify](https://github.com/tt-a1i/archify) (Apache-2.0, separate Drittanbieterhinweise). Taste Skills Browser-Gate ist enthalten, wird aber nicht automatisch als Claude-Hook ausgeführt.
