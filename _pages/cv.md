---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<h2 class="pub-section-heading">Education</h2>

<div class="cv-list">
  <div class="cv-entry">
    <div class="cv-entry__header">
      <div class="cv-entry__title">MSc in Computer Science</div>
      <div class="cv-entry__date">2024 &ndash; Mar 2027 (Expected)</div>
    </div>
    <div class="cv-entry__sub">University of Copenhagen (DIKU) &middot; Copenhagen, Denmark</div>
    <ul class="cv-entry__bullets">
      <li><strong>Thesis:</strong> <em>Measuring Externalization in Coupled Systems</em> &mdash; Develops a rigorous method to quantify controller-side resources (e.g., memory or compute steps) displaced into persistent environment modifications in coupled agent&ndash;environment systems, characterizing environment-induced failure modes to support environment-based RSI.</li>
    </ul>
  </div>

  <div class="cv-entry">
    <div class="cv-entry__header">
      <div class="cv-entry__title">BSc in Machine Learning and Data Science</div>
      <div class="cv-entry__date">2021 &ndash; 2024</div>
    </div>
    <div class="cv-entry__sub">University of Copenhagen (DIKU) &middot; Copenhagen, Denmark</div>
    <ul class="cv-entry__bullets">
      <li><strong>Thesis:</strong> <em>Regularization through Quantization Error Maximization</em> &mdash; Explored how quantization affects neural network generalization and developed a regularizer derived from these insights.</li>
    </ul>
  </div>
</div>

<h2 class="pub-section-heading">Research Experience</h2>

<div class="cv-list">
  <div class="cv-entry">
    <div class="cv-entry__header">
      <div class="cv-entry__title">Research Assistant</div>
      <div class="cv-entry__date">2024 &ndash; Present</div>
    </div>
    <div class="cv-entry__sub">Department of Computer Science (DIKU), University of Copenhagen &middot; Supervisor: Prof. Raghavendra Selvan</div>
    <ul class="cv-entry__bullets">
      <li>Conduct theoretical and empirical research in neural network compression, low-precision training dynamics, and algorithmic complexity.</li>
      <li><strong>Quantization Dynamics (TMLR 2025, First Author):</strong> Analyzed weight oscillations during Quantization-Aware Training (QAT), showing oscillations are functional rather than harmful, and derived an oscillation-inducing regularizer enabling post-training quantization (PTQ) to recover QAT-level accuracy at low bit-widths.</li>
      <li><strong>Joint Sparsity &amp; Quantization (CoDeQ, First Author):</strong> Formulated a fully differentiable dead-zone quantizer unifying magnitude pruning and low-precision quantization end-to-end via backpropagation.</li>
      <li><strong>Algorithmic Complexity &amp; Compressibility (NeurIPS 2026, MoMos):</strong> Contributed to tractable algorithmic complexity analysis of deep learning dynamics and constrained motif-based parameterizations that induce weight compressibility during training.</li>
    </ul>
  </div>
</div>

<h2 class="pub-section-heading">Current Research: Recursive Self-Improvement</h2>

<div class="cv-list">
  <div class="cv-entry">
    <ul class="cv-entry__bullets">
      <li><strong>Environment-Based RSI &amp; Open-Endedness in RL:</strong> Investigating closed-loop settings where agents continually modify persistent environments both to extend capability and to sustain an open-ended loop through niche creation that unlocks novel tasks; building an evaluation framework to quantify resource externalization and diagnose environment-induced failure modes.</li>
      <li><strong>Weight-Space Programming for Self-Compressing LLMs:</strong> Developing the agentic harness and self-compression loop in which an LLM iteratively transforms its own weights to push compression&ndash;capability boundaries, empirically measuring how far self-modification compounds before plateauing.</li>
    </ul>
  </div>
</div>

<h2 class="pub-section-heading">Industry &amp; Software Engineering Experience</h2>

<div class="cv-list">
  <div class="cv-entry">
    <div class="cv-entry__header">
      <div class="cv-entry__title">Software Developer</div>
      <div class="cv-entry__date">2018 &ndash; 2025</div>
    </div>
    <div class="cv-entry__sub">Telanco &middot; Copenhagen, Denmark</div>
    <ul class="cv-entry__bullets">
      <li>Developed and shipped production web and mobile applications, handling end-to-end technical delivery and client communication.</li>
    </ul>
  </div>
</div>

<h2 class="pub-section-heading">Publications</h2>

<div class="pub-list">
{% for post in site.publications reversed %}
  {% include pub-item.html %}
{% endfor %}
</div>

<h2 class="pub-section-heading">Technical Skills</h2>

<div class="cv-skills">
  <div class="cv-skill-row">
    <span class="cv-skill-label">ML &amp; Systems</span>
    <span class="cv-skill-values">PyTorch, JAX, NumPy, CUDA / Triton, Agentic Systems, Harness Creation &amp; Evaluation, Quantization-Aware Training (QAT), PTQ, Pruning &amp; Sparsity, Model Compression, Reinforcement Learning</span>
  </div>
  <div class="cv-skill-row">
    <span class="cv-skill-label">Programming</span>
    <span class="cv-skill-values">Python, F#, TypeScript</span>
  </div>
  <div class="cv-skill-row">
    <span class="cv-skill-label">Languages</span>
    <span class="cv-skill-values">Danish (Native), English (Fluent)</span>
  </div>
</div>
