---
title: 'Vor über zehn Jahren verworfen, jetzt gebaut'
description: 'Um 2010 wollte ich aus einem einzigen Foto ein Video mit Tiefenwirkung machen und wechselte dann das Thema. Ein Rückblick auf die damalige Forschung, die Hürden und warum es heute klappt.'
pubDate: 2026-12-22
cover: '/images/blog/photo-3d-cover.jpg'
category: 'Engineering & Insights'
lang: 'de'
draft: false
---

Um 2010 suchte ich im Computergrafik-Labor meines Masterstudiums nach einem Forschungsthema. Für 3D-Fotos und -Filme brauchte man damals eine 3D-Brille, und ich wollte Folgendes bauen: **ein Foto hochladen und direkt ein Video mit räumlicher Wirkung erhalten.**

## Wo ich hängen blieb

Nur wenige Arbeiten behandelten das direkt, also las ich verwandte Forschung. Eine Frage führte zur nächsten:

- Wie bekommt man die Objekte aus einem Foto?
- Woher weiß man, wie weit sie entfernt sind?
- Die üblichen Wege waren damals Kameraaufnahmen oder eigens erstellte 3D-Modelle.

Die Mathematik und die Matlab-Umsetzung für die Tiefenberechnung waren nicht meine Stärke. Ich wechselte das Thema: ein 3D-Rundgang in der Ich-Perspektive mit Unity und die Frage, ob er die Lernmotivation oder den Lernerfolg steigern kann.

## Wo die Forschung damals stand

Diese Liste habe ich im Rückblick zusammengestellt; sie zeigt nicht, was ich damals gelesen habe.

| Jahr | Arbeit | Ergebnis | Grenzen |
| --- | --- | --- | --- |
| 1997 | Horry, Anjyo, Arai, [Tour into the Picture](https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/horry97.pdf) (SIGGRAPH) | Animierte Kamerafahrt in ein einzelnes Bild | Die Szenenstruktur wurde von Hand in einer Oberfläche markiert |
| 2005 | Hoiem, Efros, Hebert, [Automatic Photo Pop-up](https://dhoiem.cs.illinois.edu/projects/popup/) (SIGGRAPH) | Teilte ein Foto automatisch in Boden, Himmel und senkrechte Flächen und faltete es wie ein Pop-up-Buch | Grobe Geometrie; laut den Autoren nicht für jedes Foto geeignet |
| 2009 | Saxena, Sun, Ng, [Make3D](https://www.cs.cornell.edu/~asaxena/reconstruction3d/) (IEEE TPAMI) | Lernte, 3D-Strukturen aus einem Bild abzuleiten | Qualitativ korrekte Modelle für 64,9 % von 588 Bildern aus dem Internet |
| 2010 | Liu, Gould, Koller, [Single Image Depth Estimation from Predicted Semantic Labels](https://users.cecs.anu.edu.au/~sgould/papers/cvpr10-depth.pdf) (CVPR) | Erkannte erst den Bildinhalt (Himmel, Boden …) und schätzte dann die Tiefe | Konzentrierte sich auf die Tiefenschätzung, noch kein sofort nutzbares Werkzeug |

Die Richtung gab es schon. Es fehlte eine Tiefenschätzung, die bei beliebigen Fotos zuverlässig genug ist.

## Über zehn Jahre später

Die Fortschritte der KI ließen mich glauben, dass es jetzt machbar ist. Das Ergebnis ist [photo-3d](https://photo-3d.vercel.app):

- **Entfernung und Tiefe:** ein vortrainiertes [Depth Anything V2](https://arxiv.org/abs/2406.09414) schätzt die relative Tiefe direkt im Browser.
- **Objekte:** Sie müssen nicht vorab ausgeschnitten werden; beim Rendern entscheidet die Tiefe jedes Pixels, was was verdeckt.
- **Lücken bei Kamerabewegung:** werden aus dem umgebenden Hintergrund geschätzt.
- **Räumlichkeit ohne Brille:** eine langsame Kamerabewegung, bei der sich Nahes und Fernes unterschiedlich stark verschieben.

<video controls playsinline preload="metadata" poster="/images/blog/photo-3d-cover.jpg" src="/videos/photo-3d-promo.mp4" style="width:100%;border-radius:12px"></video>

## Was noch offen ist

Die alten Fragen sind nicht alle verschwunden. Das Modell liefert relative Tiefe; es weiß nicht, dass ein Viaduktpfeiler eine gerade Steinsäule ist. Ist „Subject volume" zu hoch eingestellt, verdrehen sich die Pfeiler, und man regelt wieder zurück. Was verdeckt war, lässt sich weiterhin nur erraten.

## Rückblick

Das Thema zu wechseln war eine vernünftige Entscheidung. Dass es diesmal klappt, liegt vor allem daran, dass Tiefenschätzung nicht mehr selbst hergeleitet werden muss, sondern als fertiges Modell vorliegt. Der Rest ist Ingenieursarbeit: ein Bild ohne sichtbare Brüche. Davon handelt [der erste Beitrag](/blog/photo-3d-parallax-de/).
