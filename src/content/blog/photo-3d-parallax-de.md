---
title: 'photo-3d (1): Ein Landschaftsfoto in Bewegung, komplett im Browser'
description: 'Aus einem Foto wird ein 2.5D-Video mit langsam fahrender Kamera. Tiefenschätzung und Rendering laufen im Browser, das Foto wird nie hochgeladen. Teil eins einer Serie: Überblick, Motivation, Rendering und Tests, und Lessons Learned, inklusive eines Features, das ich wieder ausgebaut habe.'
pubDate: 2026-12-21
cover: '/images/blog/photo-3d-cover.jpg'
category: 'Engineering & Insights'
lang: 'de'
draft: false
---

## Überblick

**photo-3d** macht aus einem einzelnen Landschaftsfoto ein 2.5D-Video mit langsam fahrender Kamera.

- Die Tiefe liefert Depth Anything V2 small in einem Web Worker (WebGPU, sonst WASM). **Das Foto wird nicht hochgeladen.**
- Drei Kamerafahrten (Kreisen, Schwenken, Heranfahren), mit Reglern für Tiefenwirkung, Volumen des Motivs und ruhende Ebene.
- Ziehen dreht die Ansicht, Mausrad oder zwei Finger zoomen, dann eine Schleife als MP4 oder WebM aufnehmen.
- Hat das Foto GPS-Daten, zeigt eine Offline-Minikarte den Ort. Ob sie ins Video kommt, wird für jedes Foto neu entschieden.

👉 **[Werkzeug ausprobieren →](https://photo-3d.vercel.app)**

<video controls playsinline preload="metadata" poster="/images/blog/photo-3d-cover.jpg" src="/videos/photo-3d-promo.mp4" style="width:100%;border-radius:12px"></video>

*30-Sekunden-Vorführung mit englischem Kommentar und zwei eigenen Fotos: ein Kanal in Colmar und ein Weihnachtsmarkt unter einem Viadukt. Das GPS-Tag für die Minikarte wurde für die Demo ergänzt.*

## Warum

Reisefotos sind schön und schnell weggewischt. Ein wenig Kamerabewegung bringt den Raum zurück. Dafür wollte ich keine privaten Fotos hochladen, also stand das Ziel fest: **alles auf dem eigenen Gerät**.

Am Anfang war es eine einzige HTML-Datei, dann wurde es eine React-TypeScript-Komponente, die sich in eine Astro-Seite einbetten lässt.

## Das Schwierige kommt nach der Tiefenkarte

**Ray Marching mit korrekter Verdeckung.** Die erste Lösung, eine Fixpunkt-Iteration, sprang an Tiefenkanten zwischen Vorder- und Hintergrund. Von nah nach fern zu marschieren und den ersten Treffer zu nehmen (48 Schritte plus lineare Verfeinerung) lässt den Vordergrund immer gewinnen.

**Die bewegte Kamera legt frei, was das Foto nie gesehen hat.** Naives Sampling verschmiert die Kontur des Motivs in die Lücke. Deshalb wird pro Foto ein Backdrop berechnet: Der Hintergrund beider Seiten wird zeilenweise hineingespiegelt, damit Horizont und Grate waagerecht bleiben, und nur so weit, wie Tiefe und Farbe passen.

**Bilder automatisch testen.** Ein Skript erzeugt eine Szene, in der jedes Objekt eine eigene Farbe hat, mit fester Tiefenkarte und angehaltener Zeit. Jeder Frame lässt sich durch **Pixelzählen** bewerten. Zusammen 36 Schleifen.

## Lessons Learned

**1. Gebaut, getestet und trotzdem entfernt.** Ich hatte „Foto als 3D-Modell (.glb) herunterladen“ eingebaut. Alle Tests und der glTF-Validator waren grün. Beim Drehen zogen sich die Konturen wie Vorhänge in die Länge. Noch am selben Tag zurückgenommen. **Eine Tiefenkarte aus einer Ansicht ist kein 3D-Modell.**

**2. Sonderfälle sind sehr konkret.** Eine weit entfernte Person auf der Tiefe des Bodens wurde in die Lücke kopiert. Erst ein Farbvergleich löste das.

**3. Datenschutz ist eine Frage der Voreinstellung.** „Karte ins Video“ ist aus und wird bei jedem neuen Foto zurückgesetzt. Kein Kartendienst wird aufgerufen.

**4. Offene Daten haben Lücken.** Einige kleine Inseln Taiwans fehlten in den Kartendaten und mussten ergänzt werden.

## Als Nächstes

Der Renderer im Detail: Aufbereitung der Tiefenkarte, Sampling beim Ray Marching und der Backdrop.
