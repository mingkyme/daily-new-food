import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { products, productHighlights, briefing } from './briefings.ts';

test('extracts mixed product formats in order without source or purchase labels', () => {
  assert.deepEqual(productHighlights(`### 1. 브랜드 — 상품 (출시 10월 1일)
- **출처:** [기사](https://example.com)
- **브랜드(한국) — 두 번째 상품 (10월 2일 발표)**
### 기타 안내
3. **브랜드 — 세 번째 상품 (10월 3일 발표)**
### 브랜드 — 네 번째 상품`), ['브랜드 — 상품', '브랜드(한국) — 두 번째 상품', '브랜드 — 세 번째 상품']);
});
test('supports absent products and a single product', () => {
  assert.deepEqual(productHighlights(), []);
  assert.deepEqual(productHighlights('이번 조사에서 추가 신상은 없습니다.'), []);
  assert.deepEqual(productHighlights('- **bhc — 콰삭모짜킹 (9월 24일 출시)**'), ['bhc — 콰삭모짜킹']);
});

test('Dec 26 separates snacks and announcement dates from scheduled launches', () => {
  const body = readFileSync(new URL('../content/news/2026-12-26-new-food.md', import.meta.url), 'utf8');
  const { rows, title, description } = briefing({ body, data: {
    title: '신상 식품', description: '첫 상품', publishedAt: new Date('2026-12-26'),
  } });
  assert.match(body, /## 스낵·간편식\s+### 노브랜드/);
  assert.deepEqual(rows.map(r => r.launch), [undefined, undefined, '2026년 12월 29일 출시 예정', '2027년 1월 5일 출시 예정']);
  assert.equal(rows[1].sources.length, 2);
  assert.equal(rows[0].price, undefined);
  assert.match(rows[3].price, /3,600원.*1월 18일/);
  assert.match(title, /카발란 란/);
  assert.match(description, /노브랜드.*생딸기라떼/);
});

test('guards against inherited alcohol category and unsupported launch claims', () => {
  assert.throws(() => products('## 주류\n### 브랜드 — 샤퀴테리 활용 식품 7종'), /주류/);
  const article = '### 브랜드 — 상품 (12월 27일 출시)\n- 출처: [기사](https://example.org/test)';
  assert.throws(() => products(article, '2026-12-27'), /출시일 근거/);
  for (const proof of ['12월 25일부터 판매 시작', '출시했다고 12월 27일 밝혔다']) {
    assert.throws(() => products(article + '\n출시일 근거: ' + proof, '2026-12-27'), /출시일 근거/);
  }
  assert.equal(products(article + '\n출시일 근거: 12월 27일부터 판매 시작', '2026-12-27')[0].launch, '12월 27일 출시');
});

test('legacy bullets retain sales terms, omit menu references and ambiguous dates', () => {
  const [a, b] = products(`- **A — 제품 (출시 보도 10월 1일)**
  - **구매처/기간:** CU, 3캔 9,000원 행사.
  - 참고: [공식 메뉴](https://example.org/)
1. **B — 제품 (10월 2일)**
  - 출처: [기사](https://example.org/b)`);
  assert.equal(a.store, 'CU');
  assert.equal(a.price, '3캔 9,000원 행사');
  assert.deepEqual(a.sources, []);
  assert.equal(b.price, undefined);
  assert.equal(a.launch, undefined);
  assert.equal(b.launch, undefined);
});
