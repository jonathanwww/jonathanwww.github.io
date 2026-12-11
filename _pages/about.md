---
permalink: /
title: "About"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am an MSc student in Computer Science and Research Assistant at the [Department of Computer Science (DIKU)](https://di.ku.dk/), University of Copenhagen, working with Prof. Raghavendra Selvan.

My research sits at the intersection of **model compression**, **algorithmic complexity**, and **recursive self-improvement (RSI)**—studying both how deep neural networks compress information into low-precision, structured weights and how agents can continually expand their own capabilities.

## Current Research Projects

<div class="focus-grid">
  <a class="focus-card" href="/projects/environment-based-rsi/">
    <div class="focus-card__title">Environment-Based RSI &amp; Open-Endedness</div>
    <p class="focus-card__body">
      Studying closed-loop agent&ndash;environment systems where agents modify persistent environments to extend capability and unlock novel tasks via niche creation.
    </p>
    <span class="focus-card__more">Read more &rarr;</span>
  </a>
  <a class="focus-card" href="/projects/weight-space-programming/">
    <div class="focus-card__title">Weight-Space Programming for Self-Compressing LLMs</div>
    <p class="focus-card__body">
      Building agentic harnesses and self-compression loops where an LLM iteratively transforms its own weights to push compression&ndash;capability boundaries.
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
