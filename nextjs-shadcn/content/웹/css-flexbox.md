---
title: "CSS Flexbox 완벽 가이드"
description: "Flexbox 레이아웃 속성 정리"
date: "2026-01-05"
tags: ["CSS", "Flexbox", "레이아웃"]
---

# CSS Flexbox 완벽 가이드

## Flex Container 속성

### display: flex

```css
.container {
  display: flex;
}
```

### flex-direction

- `row`: 가로 방향 (기본값)
- `column`: 세로 방향
- `row-reverse`: 가로 역방향
- `column-reverse`: 세로 역방향

### justify-content

주축 정렬을 담당합니다.

- `flex-start`
- `flex-end`
- `center`
- `space-between`
- `space-around`

### align-items

교차축 정렬을 담당합니다.

## Flex Item 속성

### flex-grow

남은 공간을 얼마나 차지할지 결정합니다.

### flex-shrink

공간이 부족할 때 얼마나 줄어들지 결정합니다.
