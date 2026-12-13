---
permalink: /
title: "About"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am a Master's student in Computer Science and Research Assistant at [SAINTS Lab](https://saintslab.org/), [Department of Computer Science (DIKU)](https://di.ku.dk/), University of Copenhagen, working with [Prof. Raghavendra Selvan](https://raghavian.saintslab.org/).

My research explores **model compression**, **algorithmic complexity**, and **recursive self-improvement (RSI)**—from how deep neural networks represent information in low-precision, structured weights to how agents in closed-loop reinforcement learning can continually expand their capabilities by shaping their own weights or environments.

## Research Interests

- **Model Compression** — quantization, pruning, and structured low-precision representations for efficient neural networks.
- **Algorithmic Complexity** — understanding compressibility, simplicity, and generalization in deep learning.
- **Recursive Self-Improvement (RSI)** — iterative self-modification and continual capability expansion.
- **Closed-Loop Agent–Environment Systems** — reinforcement learning, persistent environment modification, and open-endedness.

## Current Research Projects

<div class="focus-grid">
  <a class="focus-card" href="/projects/environment-based-rsi/">
    <div class="focus-card__title">Environment-Based RSI &amp; Open-Endedness</div>
    <p class="focus-card__body">
      Studying closed-loop agent&ndash;environment systems in reinforcement learning, where agents shape persistent environments to expand capability and unlock novel tasks.
    </p>
    <span class="focus-card__more">Read more &rarr;</span>
  </a>
  <a class="focus-card" href="/projects/weight-space-programming/">
    <div class="focus-card__title">Weight-Space Programming for Self-Compressing LLMs</div>
    <p class="focus-card__body">
      Exploring iterative weight-space transformations in which language models participate in compressing and refining their own weights.
    </p>
    <span class="focus-card__more">Read more &rarr;</span>
  </a>
</div>

## Latest Publications

<div class="pub-list">
{% for post in site.publications reversed limit:5 %}
  {% include pub-item.html %}
{% endfor %}
</div>

<p class="pub-more"><a href="/publications/">See all publications &rarr;</a></p>
