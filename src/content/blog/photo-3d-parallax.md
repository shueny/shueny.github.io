---
title: 'photo-3d (1): Making a Landscape Photo Move, Entirely in the Browser'
description: 'Around 2010 I wanted to turn a single uploaded photo into a video with a sense of depth, and changed research topics. Now it is built: the backstory, how rendering and testing work, and lessons learned.'
pubDate: 2026-12-21
cover: '/images/blog/photo-3d-cover.jpg'
category: 'Engineering & Insights'
lang: 'en'
draft: false
---

## Summary

**photo-3d** turns a single landscape photo into a 2.5D video with a slowly moving camera.

- Depth comes from Depth Anything V2 small, running in a Web Worker (WebGPU, falling back to WASM). **The photo is never uploaded.**
- Three camera moves (orbit, sway, push-in), with controls for depth strength, subject volume and which layer stays still.
- Drag to turn the view, wheel or pinch to zoom, then record one loop as MP4 or WebM.
- If the photo has GPS data, an offline mini map shows where it was taken. Putting it in the video is opt-in for every photo.

👉 **[Try the tool →](https://photo-3d.vercel.app)**

<video controls playsinline preload="metadata" poster="/images/blog/photo-3d-cover.jpg" src="/videos/photo-3d-promo.mp4" style="width:100%;border-radius:12px"></video>

*A 30-second walkthrough with English narration, using two of my own photos from Colmar and a Christmas market under a viaduct. The GPS tag for the mini map was added for the demo.*

## Why I built it

Around 2010 I was in a computer graphics lab in grad school, looking for a research topic. Watching 3D photos or films meant wearing 3D glasses, and what I wanted to build was this: **upload one photo and get a video with a sense of depth.**

### Where I got stuck

Few papers addressed this directly, so I read around it. One question led to another:

- How do you pull the objects out of a photo?
- How do you know how far away each one is?
- The usual answers then involved filming with a camera or building 3D models by hand.

The math and Matlab work needed to compute depth were not my strengths. I changed topics: a first-person 3D tour system built in Unity, studying whether it could raise motivation to learn or learning outcomes.

### Where the research was at the time

This is a list I put together looking back, not a record of what I read then.

| Year | Work | What it did | Limits |
| --- | --- | --- | --- |
| 1997 | Horry, Anjyo, Arai, [Tour into the Picture](https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/horry97.pdf) (SIGGRAPH) | Animated a camera moving into a single picture | The scene structure was marked by hand in a GUI |
| 2005 | Hoiem, Efros, Hebert, [Automatic Photo Pop-up](https://dhoiem.cs.illinois.edu/projects/popup/) (SIGGRAPH) | Automatically split a photo into ground, sky and vertical surfaces and folded it like a pop-up book | Coarse geometry; the authors note it does not work on every photo |
| 2009 | Saxena, Sun, Ng, [Make3D](https://www.cs.cornell.edu/~asaxena/reconstruction3d/) (IEEE TPAMI) | Learned to infer 3D structure from one image | Qualitatively correct models for 64.9% of 588 internet images |
| 2010 | Liu, Gould, Koller, [Single Image Depth Estimation from Predicted Semantic Labels](https://users.cecs.anu.edu.au/~sgould/papers/cvpr10-depth.pdf) (CVPR) | Recognised what is in the scene (sky, ground…) first, then estimated depth | Focused on depth estimation, still some way from a tool you could just use |

The direction was there. What was missing was depth estimation reliable enough for any photo you throw at it.

### More than a decade later

Progress in AI made me think this could be built now. The result is [photo-3d](https://photo-3d.vercel.app):

- **Distance and depth:** a pretrained [Depth Anything V2](https://arxiv.org/abs/2406.09414) estimates relative depth, right in the browser.
- **Objects:** no need to cut them out first; the renderer uses per-pixel depth to decide what hides what.
- **Gaps revealed when the camera moves:** filled by inferring from the surrounding background.
- **Depth without glasses:** a slow camera move, where near and far shift by different amounts.

Changing topics was a reasonable call. It works this time mainly because depth estimation went from something I would have had to derive to a model I can use. What remains is engineering: making the picture hold together.

Travel landscapes are beautiful and easy to scroll past. A little camera movement brings the space back. I did not want to upload private photos to a service for that, so the goal was fixed from the start: **everything happens on your own device**.

It began as a single HTML file and was then rebuilt as a React + TypeScript component that drops into an Astro site.

## Highlights: the hard part comes after the depth map

A model hands you a depth map. Making the result look unbroken is the engineering.

**Occlusion-aware ray marching.** The first approach, fixed-point iteration, flickered between foreground and background at depth edges. Marching from near to far and taking the first hit (48 steps plus linear refinement) means the foreground always wins and subjects keep their edges.

**A moving camera reveals what the photo never saw.** Sampling naively smears the subject's outline into the gap. So each photo gets a precomputed backdrop, a guess at what is behind near objects: the background on both sides is mirrored inwards row by row, which keeps horizons and ridges level, and only as far as depth and colour still match.

**Renderer separate from UI.** `ParallaxRenderer` is a WebGL2 class with no React dependency; camera motion is pure functions.

**Testing pictures automatically.** A script generates a scene where every object has a unique colour, with a fixed depth map and frozen time. Each frame can then be judged by **counting pixels**: is the near figure intact, was the far figure duplicated, does the photo's edge show? 3 moves × 3 strengths × 4 volumes, 36 loops in total.

## What is still unsolved

The old questions have not all gone away. The model gives relative depth; it does not know that a viaduct pier is a straight stone column. Turn "Subject volume" up too far and the piers twist, so you turn it back down. Whatever was hidden behind something can still only be guessed.

## Lessons learned

**1. Built, tested, and still removed.** I added "turn the photo into a 3D model and download it as .glb". Unit tests, end-to-end tests and the glTF validator all passed. Then I turned the model: outlines stretched into curtains and near objects left ghosts on the background. I reverted it the same day. **A single-view depth map is not a 3D model**, and a valid file is not a good result.

**2. Edge cases are very concrete.** A distant person at the same depth as the ground got copied into the gap behind the near one. Depth alone could not tell them apart; adding a colour check did. That case now lives in the test scene.

**3. Privacy is a question of defaults.** Location is sensitive, so "include the map in the video" starts unticked and resets with every new photo. The map data is bundled; no map service is called.

**4. Open data has holes.** The world map data was missing several small Taiwanese islands, so photos taken there were labelled with another country or nothing. I had to add them.

## Next in the series

Inside the renderer: depth clean-up, the ray-march sampling, and how the backdrop is made.
