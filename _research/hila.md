---
title: "HiLA: Historical-Layer Attention for Low-Rank Adaptation"
date: 2026-01-01
selected: true
cover: "/assets/images/research/hila-architecture.webp"
authors: "Keran Qiao*, Yuxin He, Wei Zhang, Yuling Tan, Hao Wang†"
meta: "ICLR 2027 · Accepted"
summary: "A low-rank adaptation method that uses historical cross-layer state differences and attention to retrieve task-relevant representation changes."
links:
  - label: "Paper"
    url: "https://openreview.net/forum?id=7KnDxmvLka"
---
HiLA addresses the limited use of historical representations in layer-wise parameter-efficient fine-tuning. It constructs cross-layer state differences and uses the current adapter bottleneck as a query to retrieve and inject relevant representation evolution through Historical-Layer Attention.
