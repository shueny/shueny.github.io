---
title: 'scan-inventory (1): Aus einem Anlagen-Scan mit 150 Millionen Punkten wird ein prüfbares Inventar'
description: 'Eine Web-Plattform für annotierte Laserscans: 151,9 Mio. Punkte im Browser streamen, jedes Objekt auflisten und in einer Prüfliste mit dem R&I-Fließbild abgleichen. Teil eins einer Serie: Überblick, Motivation, technische Entscheidungen und Lessons Learned.'
pubDate: 2026-12-21
cover: '/images/blog/scan-inventory-overview.jpg'
category: 'Engineering & Insights'
lang: 'de'
draft: false
---

## Überblick

**scan-inventory** macht aus einem annotierten Laserscan einer Industrieanlage ein Inventar, das man durchsuchen, prüfen und exportieren kann.

- Der Ausgangsscan ist eine 3,25 GB große Datei mit **151,9 Mio. Punkten**, als Potree-Octree-Kacheln in den Browser gestreamt, höchstens 3 Mio. Punkte pro Ansicht.
- 263 Objekte, filterbar nach Zone, System, Klasse, Prüfstatus oder Tag. Ein Klick in 3D oder in der Tabelle, und die Kamera fliegt hin.
- Regeln vergleichen die Annotationen mit dem R&I-Fließbild (P&ID) und erzeugen **45 offene Punkte**. Jede menschliche Entscheidung bleibt in der Historie.
- Eine Oberfläche, zwei Datenquellen: ein lokaler Vollmodus (FastAPI + PostgreSQL) und eine statische Demo nur auf Einladung.

Um es klar zu sagen: Die „Erkennungen“ stammen aus den **manuellen Annotationen** des Datensatzes, die Prüfliste aus Regeln. **Ich habe kein Modell trainiert.** Das Projekt behandelt, was *nach* dem Modell kommt: Ergebnisse darstellen, prüfen, korrigieren und berichten.

![Der nach Klassen eingefärbte Anlagen-Scan mit Filtern, Inventar und 3D-Ansicht](/images/blog/scan-inventory-overview.jpg)

## Warum

KI findet Ventile und Rohre im 3D-Scan. Wer eine Anlage plant, fragt aber: Was ist da, wo ist es, passt es zum Fließbild, und welchen Ergebnissen kann ich trauen? Dafür braucht es einen Produkt-Workflow, keine höhere Genauigkeitszahl.

Der zweite Grund betrifft die Arbeitsweise: Wie weit komme ich mit einem KI-Coding-Agenten, wenn **jede Produkt- und Technikentscheidung bei mir bleibt** und ich jeden Teil des Systems erklären kann?

## Die wichtigsten Entscheidungen

Erst die Daten vermessen, dann entwerfen:

| Befund | Entscheidung |
| --- | --- |
| 3,25 GB, 151,9 Mio. Punkte: zu groß für den Browser, und Python soll nicht alles laden | Offline-Pipeline in Blöcken (272 MB Spitze bei der vollen Datei) → Potree-Kacheln mit Detailstufen |
| Tragwerk und Boden sind 74 % aller Punkte und verdecken die Anlagenteile | Hellgrau und abschaltbar; Klassenfarben nur für die Ausrüstung |
| Nur 263 Objekte, die Metadaten sind winzig | Filter, Zusammenfassung und CSV-Export im Browser, in beiden Modi identisch |
| Fließbild und Annotationen widersprechen sich | Sechs Regelfunktionen → 45 Punkte → eine Prüfhistorie, die nur angehängt wird |
| 24 von 85 Rohren sind gebogen oder verzweigt | Längen als Schätzung gekennzeichnet, unzuverlässiger Anteil sichtbar |
| Der statische Host erlaubt 25 MB pro Datei, die Demo-Kacheln sind rund 400 MB | Privater R2-Bucket, gelesen über eine Pages Function mit HTTP Range |

![Die Prüfliste: ein Sicherheitsventil mit abweichender Klasse und Vorschlag](/images/blog/scan-inventory-review-queue.jpg)

Drei Punkte genauer:

- **Eine Schnittstelle, zwei Implementierungen.** `ApiDataSource` und `StaticDataSource` laufen gegen **dieselbe Contract-Test-Suite**.
- **Eine Quelle für Typen.** Aus dem OpenAPI-Schema der API entstehen die TypeScript-Typen; weichen sie ab, schlägt ein Test fehl.
- **Eine Erkennung ist kein Objekt.** Nach einem neuen Training bekommt dasselbe Rohr eine neue ID, wird vielleicht geteilt oder mit dem Nachbarn verschmolzen. Vor der Schema-Änderung habe ich das Zuordnen zweier Läufe in einem Spike gemessen (IoU plus Containment). Die Prüfentscheidung gehört zum Objekt, nicht zu einem Lauf.

## Lessons Learned

**1. „Sieht unscharf aus“ muss man messen.** Es lag weder am Speicher noch an der Bildrate: Der Standard-Schwellwert des Loaders (200 px) verfeinerte nie über die Wurzelkachel hinaus. Von 3 Mio. möglichen Punkten wurden **13.105** gezeichnet. Nach Messungen habe ich auf 50 px umgestellt.

**2. Manche Fehler sieht nur ein Mensch.** Unschärfe und weiße Pünktchen hat kein Test gefunden, ich habe sie im Browser gesehen.

**3. Tests können lügen.** Ein unabhängiges Review fand: Der Browser-Smoke-Test lief **auch mit kaputter Punktwolke grün**. Seitdem muss ein neuer Test rot werden, wenn man die Implementierung bricht.

**4. Aufgeschriebene Regeln schlagen clevere Prompts.** Spezifikation, `CLAUDE.md`, ein ADR pro Entscheidung. Der Agent schlägt Optionen vor, ich entscheide, und geprüft wird von einem Reviewer, der das Gespräch nicht kennt.

## Als Nächstes

Punktwolken streamen und rendern: Octree-Detailstufen, GPU-Picking und Eye-Dome Lighting.

---

*Daten: NORA-Datensatz (SENAI ISI-SIM), Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.5281/zenodo.21775624](https://doi.org/10.5281/zenodo.21775624). Die Demo ist nur auf Einladung zugänglich, der Quellcode noch nicht öffentlich.*
