---
title: Can a heat map beat a simple distance map?
description: I tested explanations of a CT segmentation model against a map that never looks at the model. The simple map was hard to beat.
date: 2026-12-23
category: Medical imaging
tags: [Explainable AI, CT, Evaluation]
featured: true
---

Heat maps are a common way to show what a medical imaging model “looks at”. For a model that outlines organs in CT scans, they tend to light up around the organ. That looks convincing, but a map that lights up around the organ for every model would look just as convincing.

So for [Veriscope](https://github.com/yasssssssserrr/xai-toolbox-ts) I compared the heat maps with something much simpler: a map of the distance to the organ. It knows where the organ is and nothing about how the model works.

## The test

The model is [TotalSegmentator](https://github.com/wasserth/TotalSegmentator) in its fast 3 mm version. I compared six explanation methods on the liver and the pancreas, with 18 CT cases each.

The tests change the image and watch the model. If a map marks regions the model relies on, removing them should hurt the result more than removing other regions. I used three versions of this idea:

- **ROAD** checks whether the model relies on the highlighted voxels.
- **Deletion** removes the highlighted voxels step by step.
- **Insertion** starts without them and adds them back.

A method counts as better or worse than the distance map only if the 95 % interval of the paired difference excludes zero.

## The result

On ROAD, no method beat the distance map on average, for either organ. LayerCAM came closest. On the pancreas it was level with it (0.930 against 0.931, and better in 10 of 18 cases). On the liver it won in only 2 of 18. Deletion also favoured the distance map.

Insertion told a different story. There, Integrated Gradients and Expected Gradients beat the distance map in 16 to 18 of 18 cases.

![Scorecard comparing six explanation methods with the distance map on ROAD, deletion and insertion for liver and pancreas](./img/scorecard.png)

## What I take from it

**A baseline changes the question.** Without the distance map, LayerCAM’s 0.930 looks like a strong score. With it, we know that a map which never looks at the model scores the same.

**One test isn’t enough.** Had I run only insertion, I would have recommended the gradient methods. Had I run only ROAD, I would have dismissed them.

It does not show that TotalSegmentator works by measuring distance. The distance map is only something to compare against.

## Limits

This is one version of one model on 18 cases per organ, and the many comparisons aren’t corrected for their number. I also chose the network layer for the CAM methods on the same cases I report, so their scores may be slightly optimistic. Read the numbers as an example, not as a benchmark.

The [live demo](https://xai-toolbox.amplify.app) shows the maps case by case, and the [method notes](https://github.com/yasssssssserrr/xai-toolbox-ts/blob/main/docs/GLOBAL.md) describe the statistics. It is a research demo and not for clinical use.
