# binaryflavor.com

Astro로 만드는 한국어 기술 블로그입니다. HTML, CSS, 폰트를 함께 빌드하며 글을 읽을 때 JavaScript가 필요하지 않습니다.

## 실행과 배포

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Cloudflare Pages에서는 저장소 루트에서 `npm run build`를 실행하고 `dist`를 배포합니다. 정적 사이트라 어댑터가 필요하지 않습니다. 기존 GitHub Pages 워크플로도 남아 있어 `main` 푸시 시 동작합니다.

## 글 쓰기

`src/posts`의 Markdown 파일마다 `title`과 `date`를 지정합니다. 주소는 `slug`로 고정할 수 있습니다. 생략하면 파일명이 주소가 됩니다.

````md
---
title: 재시도 간격
date: 2026-12-04
slug: retry-delay
---

```python
def cap_ms(n):
    return min(200 * 2**n, 3200)
```

첫 재시도는 $n = 0$이다. 균등하게 뽑은 대기 시간의 기댓값은 다음과 같다.

$$
\mathbb E[D_n] = \frac{\min(200 \cdot 2^n, 3200)}{2}
$$

![같은 키로 재시도하면 기존 주문 번호를 반환한다.](./retry.drawio.svg)
````

코드는 Shiki, 수식은 KaTeX로 빌드합니다. draw.io에서는 SVG를 내보내 Markdown 파일 옆에 둡니다. 다시 편집하려면 원본을 별도로 보관하거나 내보낼 때 다이어그램 사본을 포함합니다. 사본에는 숨긴 레이어와 다른 페이지도 들어갈 수 있으므로 공개할 내용을 확인합니다.

Pretendard Variable과 Geist Mono를 사이트에서 직접 제공합니다. 폰트와 라이브러리, Flink 도식의 라이선스는 `static/licenses`에 있습니다.
