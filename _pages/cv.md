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
* **Research Assistant**, Machine Learning Section / [SAINTS Lab](https://saintslab.org/)
  * Department of Computer Science (DIKU), University of Copenhagen
  * Research on neural network quantization, joint model compression, and algorithmic complexity in deep learning.

## Education
* **University of Copenhagen**, Department of Computer Science (DIKU)

## Publications
<ul>{% for post in site.publications reversed %}
  {% include archive-single-cv.html %}
{% endfor %}</ul>
