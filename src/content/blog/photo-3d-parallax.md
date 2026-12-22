---
title: 'photo-3d (1): Making a Landscape Photo Move, Entirely in the Browser'
description: 'Turn one photo into a 2.5D video with a slowly moving camera. Depth estimation and rendering run in the browser and the photo is never uploaded. Part one of a series: summary, motivation, rendering and testing highlights, and lessons learned, including a feature I built and then removed.'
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

Travel landscapes are beautiful and easy to scroll past. A little camera movement brings the space back. I did not want to upload private photos to a service for that, so the goal was fixed from the start: **everything happens on your own device**.

It began as a single HTML file and was then rebuilt as a React + TypeScript component that drops into an Astro site.

## Highlights: the hard part comes after the depth map

A model hands you a depth map. Making the result look unbroken is the engineering.

**Occlusion-aware ray marching.** The first approach, fixed-point iteration, flickered between foreground and background at depth edges. Marching from near to far and taking the first hit (48 steps plus linear refinement) means the foreground always wins and subjects keep their edges.

**A moving camera reveals what the photo never saw.** Sampling naively smears the subject's outline into the gap. So each photo gets a precomputed backdrop, a guess at what is behind near objects: the background on both sides is mirrored inwards row by row, which keeps horizons and ridges level, and only as far as depth and colour still match.

**Renderer separate from UI.** `ParallaxRenderer` is a WebGL2 class with no React dependency; camera motion is pure functions.

**Testing pictures automatically.** A script generates a scene where every object has a unique colour, with a fixed depth map and frozen time. Each frame can then be judged by **counting pixels**: is the near figure intact, was the far figure duplicated, does the photo's edge show? 3 moves × 3 strengths × 4 volumes, 36 loops in total.

## Lessons learned

**1. Built, tested, and still removed.** I added "turn the photo into a 3D model and download it as .glb". Unit tests, end-to-end tests and the glTF validator all passed. Then I turned the model: outlines stretched into curtains and near objects left ghosts on the background. I reverted it the same day. **A single-view depth map is not a 3D model**, and a valid file is not a good result.

**2. Edge cases are very concrete.** A distant person at the same depth as the ground got copied into the gap behind the near one. Depth alone could not tell them apart; adding a colour check did. That case now lives in the test scene.

**3. Privacy is a question of defaults.** Location is sensitive, so "include the map in the video" starts unticked and resets with every new photo. The map data is bundled; no map service is called.

**4. Open data has holes.** The world map data was missing several small Taiwanese islands, so photos taken there were labelled with another country or nothing. I had to add them.

## Next in the series

Inside the renderer: depth clean-up, the ray-march sampling, and how the backdrop is made.
