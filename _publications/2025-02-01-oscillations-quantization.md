---
title: "Oscillations Make Neural Networks Robust to Quantization"
authors: "Jonathan Wenshøj, Bob Pepin, Raghavendra Selvan"
collection: publications
category: manuscripts
permalink: /publication/2025-oscillations-quantization
excerpt: 'We challenge the conventional view that weight oscillations during Quantization-Aware Training are harmful artifacts, showing both theoretically and empirically that inducing oscillations makes neural networks robust to post-training quantization.'
date: 2025-02-01
venue: 'Transactions on Machine Learning Research (TMLR)'
paperurl: 'https://arxiv.org/abs/2502.00490'
codeurl: 'https://github.com/saintslab/osc_reg'
citation: 'Wenshøj, J., Pepin, B., & Selvan, R. (2025). &quot;Oscillations Make Neural Networks Robust to Quantization.&quot; <i>Transactions on Machine Learning Research (TMLR)</i>.'
bibtex: |
  @article{wenshoj2025oscillations,
    title={Oscillations Make Neural Networks Robust to Quantization},
    author={Wensh{\o}j, Jonathan and Pepin, Bob and Selvan, Raghavendra},
    journal={Transactions on Machine Learning Research},
    year={2025},
    url={https://arxiv.org/abs/2502.00490}
  }
---

Weight oscillations observed during Quantization-Aware Training (QAT) are often treated as undesirable side-effects of the Straight-Through Estimator. Through a theoretical analysis and a novel oscillation-inducing regularizer, we show that weight oscillations are in fact an important mechanism behind quantization robustness, enabling models trained with our regularizer to match QAT performance using simple post-training quantization.
