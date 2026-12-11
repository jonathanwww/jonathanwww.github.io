---
permalink: /
title: "About"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am a machine learning researcher at the [Department of Computer Science (DIKU)](https://di.ku.dk/), University of Copenhagen. My work focuses on neural network quantization, model compression, and the algorithmic complexity of deep neural networks.

## Publications

<div class="pub-list">
{% for post in site.publications reversed %}
  {% include pub-item.html %}
{% endfor %}
</div>
