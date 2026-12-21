---
title: 'scan-inventory (1): Turning a 150-Million-Point Plant Scan into a Reviewable Inventory'
description: 'A web platform for annotated laser scans: stream 151.9M points in the browser, list every object, and check it against the P&ID in a review queue. Part one of a series: summary, motivation, key technical decisions and lessons learned.'
pubDate: 2026-12-21
cover: '/images/blog/scan-inventory-overview.jpg'
category: 'Engineering & Insights'
lang: 'en'
draft: false
---

## Summary

**scan-inventory** turns an annotated laser scan of an industrial plant into an equipment inventory you can search, review and export.

- The source scan is one 3.25 GB file with **151.9M points**, streamed to the browser as Potree octree tiles with at most 3 million points per view.
- 263 objects, filterable by zone, system, class, review status or tag. Click one in 3D or in the table and the camera flies to it.
- Rules compare the annotations with the P&ID and produce **45 issues** to review. Every human decision keeps its history.
- One UI, two data sources: a local full mode (FastAPI + PostgreSQL) and an invitation-only static demo.

To be clear: the "detections" come from the dataset's **human annotations** and the review queue comes from rules. **I did not train a model.** The project is about what happens *after* a model: presenting, verifying, correcting and reporting its results.

![The plant scan coloured by class, with filters, inventory and 3D view](/images/blog/scan-inventory-overview.jpg)

## Why I built it

AI can find valves and pipes in a 3D scan, but a plant planner asks different questions: what is out there, where is it, does it match the P&ID, and which results can I trust? Answering those takes a product workflow, not a higher accuracy score.

The second reason is about method. I wanted to find out how far I can get with an AI coding agent while **every product and engineering decision stays mine** and I can explain every part of the system.

## Key technical decisions

I measured the data first, then designed. Each decision answers a finding:

| Finding | Decision |
| --- | --- |
| 3.25 GB, 151.9M points: too big for a browser, and Python should not load it whole | Chunked offline pipeline (272 MB peak on the full file) → Potree level-of-detail tiles |
| Structure and floor are 74% of all points and hide the equipment | Light grey with a toggle; class colours go to equipment |
| Only 263 objects, so metadata is tiny | Filtering, summaries and CSV export run in the browser, shared by both modes |
| P&ID and annotations disagree | Six rule functions → 45 issues → an append-only review history |
| 24 of 85 pipes are bent or branched | Lengths labelled as estimates, with the unreliable share shown |
| The static host allows 25 MB per file; demo tiles are about 400 MB | Private R2 bucket, read through a Pages Function with HTTP Range |

![The review queue: a safety valve class mismatch with a suggested class](/images/blog/scan-inventory-review-queue.jpg)

Three points worth a closer look:

- **One interface, two implementations.** `ApiDataSource` and `StaticDataSource` run the **same contract test suite**, so the demo cannot quietly become a different product.
- **One source of types.** The API's OpenAPI schema generates the frontend's TypeScript types, and a test fails when they drift.
- **A detection is not an object.** After retraining, the same pipe gets a new id, may be split in two or merged with a neighbour. I ran a spike on matching two runs (IoU plus containment) before touching the schema. Review decisions belong to the object, not to one run.

## Lessons learned

**1. "It looks blurry" is something to measure.** The whole-plant view of the live demo looked coarse. It was neither memory nor frame rate: the loader's default detail threshold (200 px) never refined past the root tile, so a 3M point budget drew **13,105 points**. I moved to 50 px after comparing points, download size and frame times.

**2. Some defects only a person sees.** No test caught the blur or the white specks up close. I saw them in the browser. Automation proves that things work; looking at the product still matters.

**3. Tests can lie.** An independent review found that the browser smoke test **still passed with a broken point cloud**. Since then, a new test has to turn red when the implementation is broken.

**4. Written rules beat clever prompts.** A spec, a `CLAUDE.md`, one ADR per decision. The agent proposes two or three options with trade-offs and I choose. The agent that wrote the code never reviews it; a reviewer that has not seen the conversation does.

## Next in the series

Streaming and rendering point clouds: octree level of detail, GPU picking, and Eye-Dome Lighting to make points read as surfaces.

---

*Data: NORA dataset (SENAI ISI-SIM), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.5281/zenodo.21775624](https://doi.org/10.5281/zenodo.21775624). The live demo is invitation-only and the source is not public yet.*
