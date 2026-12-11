---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

## Research Experience
* **Research Assistant**, Machine Learning Section
  * Department of Computer Science (DIKU), University of Copenhagen
  * Research on neural network quantization, joint model compression, and algorithmic complexity in deep learning.

## Education
* **University of Copenhagen**, Department of Computer Science (DIKU)

## Publications

<div class="pub-list">
{% for post in site.publications reversed %}
  {% include pub-item.html %}
{% endfor %}
</div>
