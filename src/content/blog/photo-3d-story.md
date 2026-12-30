---
title: 'The research topic I dropped over a decade ago, finally built'
description: 'Around 2010 I wanted to turn a single uploaded photo into a video with a sense of depth, and ended up changing topics. A look back at the related research, where I got stuck, and why it works now.'
pubDate: 2026-12-22
cover: '/images/blog/photo-3d-cover.jpg'
category: 'Engineering & Insights'
lang: 'en'
draft: false
---

Around 2010 I was in a computer graphics lab in grad school, looking for a research topic. Watching 3D photos or films meant wearing 3D glasses, and what I wanted to build was this: **upload one photo and get a video with a sense of depth.**

## Where I got stuck

Few papers addressed this directly, so I read around it. One question led to another:

- How do you pull the objects out of a photo?
- How do you know how far away each one is?
- The usual answers then involved filming with a camera or building 3D models by hand.

The math and Matlab work needed to compute depth were not my strengths. I changed topics: a first-person 3D tour system built in Unity, studying whether it could raise motivation to learn or learning outcomes.

## Where the research was at the time

This is a list I put together looking back, not a record of what I read then.

| Year | Work | What it did | Limits |
| --- | --- | --- | --- |
| 1997 | Horry, Anjyo, Arai, [Tour into the Picture](https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/horry97.pdf) (SIGGRAPH) | Animated a camera moving into a single picture | The scene structure was marked by hand in a GUI |
| 2005 | Hoiem, Efros, Hebert, [Automatic Photo Pop-up](https://dhoiem.cs.illinois.edu/projects/popup/) (SIGGRAPH) | Automatically split a photo into ground, sky and vertical surfaces and folded it like a pop-up book | Coarse geometry; the authors note it does not work on every photo |
| 2009 | Saxena, Sun, Ng, [Make3D](https://www.cs.cornell.edu/~asaxena/reconstruction3d/) (IEEE TPAMI) | Learned to infer 3D structure from one image | Qualitatively correct models for 64.9% of 588 internet images |
| 2010 | Liu, Gould, Koller, [Single Image Depth Estimation from Predicted Semantic Labels](https://users.cecs.anu.edu.au/~sgould/papers/cvpr10-depth.pdf) (CVPR) | Recognised what is in the scene (sky, ground…) first, then estimated depth | Focused on depth estimation, still some way from a tool you could just use |

The direction was there. What was missing was depth estimation reliable enough for any photo you throw at it.

## More than a decade later

Progress in AI made me think this could be built now. The result is [photo-3d](https://photo-3d.vercel.app):

- **Distance and depth:** a pretrained [Depth Anything V2](https://arxiv.org/abs/2406.09414) estimates relative depth, right in the browser.
- **Objects:** no need to cut them out first; the renderer uses per-pixel depth to decide what hides what.
- **Gaps revealed when the camera moves:** filled by inferring from the surrounding background.
- **Depth without glasses:** a slow camera move, where near and far shift by different amounts.

<video controls playsinline preload="metadata" poster="/images/blog/photo-3d-cover.jpg" src="/videos/photo-3d-promo.mp4" style="width:100%;border-radius:12px"></video>

## What is still unsolved

The old questions have not all gone away. The model gives relative depth; it does not know that a viaduct pier is a straight stone column. Turn "Subject volume" up too far and the piers twist, so you turn it back down. Whatever was hidden behind something can still only be guessed.

## Looking back

Changing topics was a reasonable call. It works this time mainly because depth estimation went from something I would have had to derive to a model I can use. What remains is engineering: making the picture hold together. That part is in [the first post](/blog/photo-3d-parallax/).
