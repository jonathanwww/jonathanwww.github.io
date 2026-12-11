---
layout: single
title: "Weight-Space Programming for Self-Compressing LLMs"
permalink: /projects/weight-space-programming/
author_profile: true
---

<p class="project-back"><a href="/projects/">&larr; All Projects</a></p>

This project explores recursive self-improvement in the weight space of large language models—developing an agentic harness and self-compression loop in which an LLM iteratively analyzes and transforms its own weights to push compression–capability boundaries.

## Motivation & Core Questions

Rather than treating model compression purely as a fixed, hand-engineered post-processing recipe, weight-space programming treats weight transformations as an iterative, verifiable programming problem driven by the model itself.

- **Agentic Self-Compression Loop:** Designing a structured harness and evaluation protocol that allows an LLM to propose, execute, and verify transformations directly on model weights.
- **Pushing Compression–Capability Trade-offs:** Investigating whether iterative weight-space transformations can outperform static compression pipelines across sparsity, precision, and architectural structure.
- **Measuring Compounding Limits:** Empirically characterizing how far self-modification compounds across iterations before hitting fundamental information-theoretic or optimization plateaus.
