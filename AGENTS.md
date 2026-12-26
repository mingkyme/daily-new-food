## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## 신상품 작성·추가

- 기존 일자 글에 추가할 때도 상품마다 분류를 새로 판단하고 적절한 `##` 아래에 넣는다. 샤퀴테리·간편식은 주류에 넣지 않는다.
- `### 브랜드 — 제품명 (2026년 12월 23일 발표)`처럼 날짜의 의미를 표시한다. 기사 입력일, URL 날짜, “출시했다고 23일 밝혔다”는 실제 출시일 근거가 아니다. 예정은 “출시 예정”으로 쓴다.
- 2026-12-27 이후 글에서 확정 출시일을 표기할 때는 같은 상품 문단에 `출시일 근거: 12월 23일부터 판매 시작`처럼 제목과 같은 형식으로 원문이 명시한 날짜와 행위를 쓰고 직접 출처를 단다. 근거가 없으면 발표일 또는 보도일로 표시한다.
- 가격과 판매처는 확인된 항목만 별도 줄에 `가격: 용량·행사 조건 포함 금액`, `판매처: 판매 채널`로 쓴다. `- 출처: 언론 기사 · [기사 보기](URL)` 등 직접 링크를 상품별로 붙인다.
- 발행 전 기존 조사 검사, Node 테스트, 빌드를 실행하고 분류·날짜 오류가 있으면 원문과 대조해 수정한다.
