---
title: STM32 HAL 库 DMA + ADC 多通道高速采样实战
date: 2026-12-16
tags:
  - STM32
  - 嵌入式
  - DMA
draft: false
---

## 一、核心初始化代码

```c
#define ADC_CH_NUM  3
uint16_t adc_raw_buf[ADC_CH_NUM];

void Power_ADC_Init(void) {
    HAL_ADCEx_Calibration_Start(&hadc1, ADC_SINGLE_ENDED);
    HAL_ADC_Start_DMA(&hadc1, (uint32_t *)adc_raw_buf, ADC_CH_NUM);
    HAL_TIM_Base_Start(&htim3);
}
```

## 二、实测注意事项

- **Cache 一致性（H7 系列）**：若开启了 D-Cache，需将 DMA 缓冲区放到非缓存 SRAM 区。
