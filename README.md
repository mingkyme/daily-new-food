# 오늘의 신상 식품

편의점과 식품업계의 신상품 소식을 날짜별 Markdown으로 발행하는 Astro 정적 사이트입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

## 새 글 추가

`src/content/news/YYYY-MM-DD-slug.md` 파일을 추가합니다.

```markdown
---
title: "2026년 9월 15일 신상 식품 소식"
description: "오늘 확인한 편의점과 식품업계의 신제품"
publishedAt: 2026-09-15
category: "신상 식품"
tags: [CU, GS25, 세븐일레븐, 이마트24]
draft: false
---

## 편의점 신상품

본문과 공식 출처를 작성합니다.
```

홈의 대표 상품은 본문 순서대로 최대 3개를 표시합니다. `### 브랜드 — 상품명 (출시일)` 또는 `- **브랜드 — 상품명 (출시일)**` 형식(번호 목록도 지원)을 사용하며, 상품이 하나뿐이면 하나만 표시합니다. 해당 형식이 없으면 글 설명을 표시합니다.

출처 링크는 목적지를 구분해 표기합니다. 언론 기사는 `출처: 언론 기사 · [기사 보기](URL)`, 확인된 공식 보도자료는 `출처: 공식 보도자료 · [보도자료 보기](URL)`, 브랜드 전체 메뉴는 `참고: 공식 메뉴 · [공식 메뉴 보기](URL)`로 적습니다. 전체 메뉴는 개별 출시 근거가 아니므로 그 한계를 함께 밝힙니다.

## 조사 완료 검사

조사·추출·실패 복구 규칙은 [조사 워크플로](docs/research-workflow.md)를 따른다. Orca Browser(`orca browser`)만 사용해 실행별 페이지 증거와 `coverage.json`을 저장하고, `python3 scripts/research_gate.py /이번실행/coverage.json --date YYYY-MM-DD`가 성공한 뒤 빌드한다. 16개 독립 검색·7개 출처 시도·3개 전문 매체 정상 목록과 비어 있지 않은 개별 원문 검증이 필수다. 공식 목록 실패는 오류 이유·최초/홈페이지 복구 증거와 해당 브랜드의 검증 원문을 참조하는 명시적 `alternative_source` 모드로만 보완한다(독립 빈 검색은 별도 제한 모드). 대안 통과 시에도 `warnings`의 미확인 범위를 보고하며 전체 조사 완료·신상 없음으로 표현하지 않는다. 오류 페이지·메뉴 링크·빈 DOM 추출은 완료 증거가 아니다.

## 검증

```bash
python3 -m unittest discover -s scripts -p 'test_*.py' -v
node --experimental-strip-types --test src/lib/*.test.mjs
npm run astro -- check
npm run build
```

## 선택적 Microsoft Clarity

Project ID 미설정 시 완전히 비활성입니다. 실제 활성화에는 운영자가 생성한 프로젝트 ID와 방문자의 Clarity 분석 허용이 모두 필요합니다. [설정·동의·검증 안내](docs/clarity.md)를 참고하세요. 기존 Google Analytics의 동작은 변경하지 않습니다.

## 배포

`main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 GitHub Pages로 자동 배포합니다.

GitHub 저장소의 **Settings → Pages → Source**는 **GitHub Actions**를 사용합니다.

공개 URL: `https://food.mingky.me/`

커스텀 도메인은 `public/CNAME`과 GitHub Pages 설정 양쪽에 `food.mingky.me`로 지정합니다.
