import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const pages = ['/', '/projects/deepscan/', '/projects/migration/', '/projects/drphishing/'];
const file = (path) => new URL(`../dist${path}index.html`, import.meta.url);
const read = (path) => readFileSync(file(path), 'utf8').replaceAll('&gt;', '>').replaceAll('&#39;', "'");

const results = [
  ['deepscan', '약 14분 → 3.5초', '기준 5건 측정'],
  ['migration', '앱 API 중단 약 83초', '2026.09 운영 이관 시 측정'],
  ['drphishing', '테이블 11개로 통합', '68개 파일 전환'],
];

test('네 페이지가 모두 만들어진다', () => {
  for (const page of pages) assert.ok(existsSync(file(page)), page);
});

test('핵심 결과와 측정 조건이 요약과 상세에 함께 있다', () => {
  for (const [slug, value, condition] of results) {
    for (const page of ['/', `/projects/${slug}/`]) {
      assert.ok(read(page).includes(value), `${page} ${value}`);
      assert.ok(read(page).includes(condition), `${page} ${condition}`);
    }
  }
});

test('DeepScan 기여도는 두 구간을 함께 쓴다', () => {
  for (const page of ['/', '/projects/deepscan/']) {
    assert.ok(read(page).includes('77.5%') && read(page).includes('46.5%'), page);
  }
});

test('비공개 정보와 스크립트가 없다', () => {
  const banned = [/01[016789][-. ]?\d{3,4}[-. ]?\d{4}/, /(?:19|20)\d\d\.\d\d\.\d\d/, /생년월일/, /MAU/, /고객사/, /CPC|CPA|CTR/, /<script/];
  for (const page of pages) for (const pattern of banned) assert.doesNotMatch(read(page), pattern, page);
});

test('내부 링크가 실제 페이지와 위치를 가리킨다', () => {
  for (const page of pages) {
    for (const [, href] of read(page).matchAll(/<a\b[^>]*\bhref="([/#][^"]*)"/g)) {
      const [path, hash] = href.split('#');
      const target = path || page;
      assert.ok(existsSync(file(target)), `${page} -> ${href}`);
      if (hash) assert.ok(read(target).includes(`id="${hash}"`), `${page} -> ${href}`);
    }
  }
});
