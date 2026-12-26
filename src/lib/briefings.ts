type Product = {
  name: string;
  launch?: string;
  price?: string;
  store?: string;
  sources: string[];
};

function heading(line: string) {
  const match = line.match(/^###\s+(.+)$/) ?? line.match(/^(?:- |\d+\. )\*\*(.+?)\*\*\s*$/);
  if (!match?.[1].includes(' — ')) return;
  return match[1].replace(/^\d+\.\s*/, '').trim();
}

const dateNote = /\s*\(([^()]*(?:월|\d{4}-|출시|발표|보도|판매)[^()]*)\)$/;
const calendarDate = /(?:\d{4}년 )?\d+월 \d+일|\d{4}-\d\d-\d\d/;
const release = /^(?:출시(?: 예정)? )?(?:(?:\d{4}년 )?\d+월 \d+일|\d{4}-\d\d-\d\d)(?:부터)?(?: (?:순차 )?출시(?: 예정)?| 판매 시작(?: 예정)?)?$/;

// Keep each fact within its own Markdown item, including legacy bold lists.
export function products(body = '', published = '') {
  const rows: Product[] = [];
  let section = '';
  let item: Product | undefined;
  let lines: string[] = [];
  function finish() {
    if (!item) return;
    const text = lines.join('\n').replaceAll('**', '');
    const field = (key: string) => text.match(new RegExp('^\\s*(?:- )?(?:' + key + '):[ \\t]*(.+)$', 'm'))?.[1].trim();
    const purchase = field('구매처(?:/기간)?|판매처|구매')?.split(/\.\s|\.$/)[0];
    const store = purchase?.split(/, (?=.*\d원)/)[0];
    if (store && !/확인|미정|미기재|미공개|불명|명시|보이나|추정|가격|\d원|https?:|\[/.test(store)) item.store = store;
    // Preserve size, event dates and multi-buy conditions instead of isolating a number.
    const price = field('가격') ?? text.split(/\n|\.\s/).map(s => s.trim())
      .find(s => /\d원/.test(s) && /가격|정상가|구매처|판매처/.test(s)
        && !/적립|경품|구매 시|이상 구매|https?:/.test(s) && s.length <= 100)
      ?.replace(/^(?:- )?(?:구매처(?:\/기간)?|판매처):\s*[^,]+, /, '');
    if (price && /\d원/.test(price)) item.price = price;
    for (const line of lines) {
      if (!/출처|원문/.test(line) || line.includes('공식 메뉴')) continue;
      for (const link of line.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)) {
        if (URL.canParse(link[1])) item.sources.push(link[1]);
      }
    }
    if (/^주류$/.test(section) && /샤퀴테리|간편식|스낵|파스타|리조또/.test(item.name)
        && !/위스키|와인|맥주|소주|막걸리|하이볼/.test(item.name)) {
      throw new Error(`${item.name}의 주류 분류를 확인하고 별도 ## 식품 분류를 추가하세요.`);
    }
    // Newly written briefs must distinguish a confirmed launch from a report.
    const proof = field('출시일 근거');
    const day = item.launch?.match(calendarDate)?.[0];
    if (published >= '2026-12-27' && item.launch && !item.launch.includes('예정')
        && (!day || proof?.match(calendarDate)?.[0] !== day || !proof || !/출시|판매 시작/.test(proof)
            || /밝혔|발표|보도|예정/.test(proof) || !item.sources.length)) {
      throw new Error(`${item.name}의 출시일 근거를 적거나 발표·보도일로 표시하세요.`);
    }
  }
  for (const line of body.split(/\r?\n/)) {
    const title = heading(line);
    if (!title && !/^#{1,3} /.test(line)) {
      if (item) lines.push(line);
      continue;
    }
    finish();
    lines = [];
    item = undefined;
    if (line.startsWith('## ')) section = line.slice(3).trim();
    if (!title) continue;
    const note = title.match(dateNote)?.[1];
    item = { name: title.replace(dateNote, '').trim(), sources: [] };
    if (note && release.test(note) && /출시|판매 시작/.test(note)) item.launch = note;
    rows.push(item);
  }
  finish();
  return rows;
}

export function productHighlights(body = ''): string[] {
  return products(body).slice(0, 3).map(row => row.name);
}

export function briefing(post: {body?: string; data: {title: string; description: string; publishedAt: Date}}) {
  const {title, description, publishedAt} = post.data;
  const rows = products(post.body, publishedAt.toISOString().slice(0, 10));
  const names = rows.map(row => row.name.replace(' — ', ' '));
  const primary = names[0];
  return {
    rows,
    title: primary && !title.includes(rows[0].name.split(' — ')[1]) ? `${title} | ${primary}` : title,
    description: names.length > 1
      ? `${names.slice(0, 4).join(', ')}${names.length > 4 ? ' 등' : ''} 신상품 소식을 정리했습니다.`
      : description,
  };
}
