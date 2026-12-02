import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const pages = ['/', '/projects/deepscan/', '/projects/migration/', '/projects/drphishing/', '/projects/drphishing-web/', '/projects/collab/'];
const withoutDiagram = ['/projects/drphishing-web/'];
const file = (path) => new URL(`../dist${path}index.html`, import.meta.url);
const read = (path) => readFileSync(file(path), 'utf8').replaceAll('&gt;', '>').replaceAll('&#39;', "'");

const results = [
  ['deepscan', '약 14분 → 3.5초', '기준 5건 측정'],
  ['migration', '앱 API 중단 약 83초', '2026.09 운영 이관 시 측정'],
  ['drphishing', '테이블 11개로 통합', '68개 파일 변경'],
];

test('네 페이지가 모두 만들어진다', () => {
  for (const page of pages) assert.ok(existsSync(file(page)), page);
});

const cards = [
  ['deepscan', '약 14분 → 3.5초', '기준 5건 측정'],
  ['drphishing', 'Google Play 1만+', '테이블 11개'],
  ['migration', '이관 설계 · 배포 준비', '구현과 실행은 팀원'],
  ['drphishing-web', 'Nuxt 2 → 4', '외주로 제작'],
  ['collab', '수정 요청 → Claude → PR', '1인 개발 PoC'],
];

test('상세에 핵심 결과와 측정 조건이 있다', () => {
  for (const [slug, value, condition] of results) {
    const html = read(`/projects/${slug}/`);
    assert.ok(html.includes(value) && html.includes(condition), slug);
  }
});

test('요약은 프로젝트 카드로 시작하고 카드마다 대표 결과와 조건이 있다', () => {
  const html = read('/');
  const at = cards.map(([slug]) => html.indexOf(`href="/projects/${slug}/"`));
  assert.ok(at.every((v, i) => v > 0 && (i === 0 || at[i - 1] < v)) && at[at.length - 1] < html.indexOf('걸어온 길'), String(at));
  for (const [slug, value, condition] of cards) {
    assert.ok(html.includes(value) && html.includes(condition), slug);
  }
  assert.ok(!html.includes('83초') && !html.includes('11.5%'));
});

test('DeepScan 기여도는 두 구간을 함께 쓴다', () => {
  for (const page of ['/', '/projects/deepscan/']) {
    assert.ok(read(page).includes('77.5%') && read(page).includes('46.5%'), page);
  }
});

test('비공개 정보와 스크립트가 없다', () => {
  const banned = [/01[016789][-. ]?\d{3,4}[-. ]?\d{4}/, /(?:19|20)\d\d\.\d\d\.\d\d/, /생년월일/, /MAU/, /고객사/, /CPC|CPA|CTR/, /<script/];
  // 로고 좌표의 숫자열은 검사에서 뺀다.
  const visible = (page) => read(page).replace(/<path d="[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+"/g, '<path');
  for (const page of pages) for (const pattern of banned) assert.doesNotMatch(visible(page), pattern, page);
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

test('상세 페이지마다 대체 설명이 있는 구조 그림이 있고 치환되지 않은 자리가 없다', () => {
  for (const page of pages.slice(1).filter((p) => !withoutDiagram.includes(p))) {
    const html = read(page);
    const figures = [...html.matchAll(/<figure class="diagram">(.*?)<\/figure>/gs)];
    assert.ok(figures.length >= 2, `${page} 그림 ${figures.length}개`);
    for (const [, body] of figures) {
      assert.match(body, /<svg[^>]*role="img"[^>]*aria-label="[^"]+"/, page);
    }
  }
  for (const page of pages) assert.doesNotMatch(read(page), /\{\{/, page);
});

test('기술 스택에 로고가 이름과 함께 나온다', () => {
  for (const page of pages) {
    const items = [...read(page).matchAll(/<li class="tech">(.*?)<\/li>/gs)].map(([, body]) => body);
    for (const name of ['PostgreSQL', 'Node.js', 'MongoDB', 'Airflow']) {
      const mine = items.filter((body) => body.includes(name));
      assert.ok(page !== '/' || mine.length > 0, `${page} ${name}`);
      for (const body of mine) assert.match(body, /<svg[^>]*aria-hidden="true"/, `${page} ${name}`);
    }
    assert.ok(items.length > 0, page);
  }
});
