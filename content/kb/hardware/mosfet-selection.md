---
title: 功率 MOSFET 关键参数选型与驱动电阻计算
date: 2026-12-16
tags:
  - 硬件设计
  - MOSFET
draft: false
---

## 一、导通损耗与开关损耗权衡

$$P_{cond} = I_{RMS}^2 \cdot R_{DS(on)}, \qquad P_{sw} \approx \frac{1}{2} V_{DS} I_D (t_r + t_f) f_{sw}$$

## 二、驱动电阻调试要点

- 推荐采用**慢开快关**电路（驱动电阻并联反向快恢复二极管），既抑制开通振铃又降低关断损耗。
