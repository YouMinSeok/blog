---
title: "React Hooks 정리"
description: "useState, useEffect 등 주요 훅 정리"
date: "2026-01-10"
tags: ["React", "Hooks", "Frontend"]
---

# React Hooks 정리

## useState

컴포넌트의 상태를 관리하는 가장 기본적인 훅입니다.

```jsx
const [count, setCount] = useState(0);
```

## useEffect

사이드 이펙트를 처리하는 훅입니다.

```jsx
useEffect(() => {
  // 컴포넌트 마운트 시 실행
  return () => {
    // 클린업 함수
  };
}, [dependencies]);
```

## useCallback

함수를 메모이제이션하여 불필요한 리렌더링을 방지합니다.

## useMemo

계산 비용이 큰 값을 메모이제이션합니다.
