---
layout: single
title: "Environment-Based RSI & Open-Endedness"
permalink: /projects/environment-based-rsi/
author_profile: true
---

<p class="project-back"><a href="/projects/">&larr; All Projects</a></p>

This project investigates closed-loop settings in reinforcement learning where agents continually modify persistent environments—both to extend their effective capabilities and to sustain an open-ended loop through niche creation that unlocks novel tasks.

## Motivation & Core Questions

When an agent can write to and reshape a persistent environment, part of what would otherwise require internal controller capacity (such as memory or extra compute steps) can be offloaded into the environment itself. Understanding when this leads to genuine recursive self-improvement (RSI) versus brittle workarounds requires measuring that displacement directly.

- **Measuring Externalization:** Developing a rigorous framework to quantify controller-side resources displaced into persistent environment modifications in coupled agent–environment systems.
- **Diagnosing Failure Modes:** Characterizing environment-induced failure modes when target performance is not met, distinguishing genuine capability expansion from degenerate or fragile environment dependencies.
- **Compounding Gains:** Testing under what conditions environment-mediated modifications sustain open-ended niche creation and yield improvements that genuinely compound over time.
