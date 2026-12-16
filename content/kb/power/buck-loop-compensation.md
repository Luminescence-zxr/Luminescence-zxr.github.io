---
title: Buck 降压拓扑推导与 Type III 环路补偿实战
date: 2026-12-16
tags:
  - 开关电源
  - Buck
  - 环路补偿
draft: false
---

> 示例笔记：本文演示 LaTeX 开关电源公式渲染效果，后续可在网页后台自由增删。

## 一、控制到输出传递函数

$$G_{vd}(s) = V_{in} \cdot \frac{1 + s R_{ESR} C}{1 + s\left(\frac{L}{R} + R_{ESR} C\right) + s^2 L C}$$

## 二、环路设计工程经验值

- **穿越频率 $f_c$**：建议取开关频率 $f_{sw}$ 的 $1/10 \sim 1/6$。
- **相位裕度（PM）**：实测建议 $\ge 45^\circ$（理想 $55^\circ \sim 65^\circ$）。
