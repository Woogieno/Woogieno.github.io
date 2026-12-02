/** 여러 화면에 나오는 수치. Markdown 본문에서는 {{이름}}으로 가져다 쓴다. */
export const numbers = {
  matchBefore: '약 14분',
  matchAfter: '3.5초',
  frameRows: '약 2,710만 행',
  frameRowsNow: '약 4,854만 행',
  collected30d: '130,585건',
  frameSize: 'HNSW 인덱스를 만들기 전 기존 인덱스 포함 48GB',
  recallNormal: '97.7%',
  recallCapped: '11.5%',
  recallAll: '93.6%',
  downtime: '약 83초',
  baselineRows: '31,619행',
  tables: '11개',
  files: '68개',
};

const n = numbers;

export const site = {
  name: '김진욱',
  role: '데이터 · 백엔드 엔지니어',
  intro:
    '미완성 서비스를 이어받아 출시했고, 느린 곳을 측정해 고칩니다.',
  email: 'nass5858@gmail.com',
  github: 'https://github.com/Woogieno',
};

export const results = [
  {
    project: 'deepscan',
    value: `${n.matchBefore} → ${n.matchAfter}`,
    label: '기준 영상 1건 대조 (pgvector HNSW)',
    condition: `기준 5건 측정(기준당 60프레임, 합계 약 17초). 적용 전은 기준 4건 평균(기준당 16프레임)이라 프레임 수가 다릅니다. 당시 프레임 해시 ${n.frameRows}, ${n.frameSize}. 근사 검색이며 재현율은 일반 기준 평균 ${n.recallNormal}, 후보 상한에 걸린 60개는 중앙값 ${n.recallCapped}(정답에서 저정보 수집 행 제외). 과거 데이터 백필에만 적용`,
  },
  {
    project: 'migration',
    value: `앱 API 중단 ${n.downtime}`,
    label: '앱 API AWS → Linux 이관 (설계 담당)',
    condition: `2026.09 운영 이관 시 측정. 설계는 본인, 구현과 실행은 팀원. 이관 전 기준선 15개 테이블 ${n.baselineRows}, 이관 뒤 테이블별 행 수 일치`,
  },
  {
    project: 'drphishing',
    value: `테이블 ${n.tables}로 통합`,
    label: 'MongoDB → PostgreSQL',
    condition: `2026.10. 기존 ObjectId와 API 응답 형식 유지, ${n.files} 파일 변경`,
  },
];

/** 요약 화면의 프로젝트 카드. 자세한 조건은 results에 둔다. */
export const cards = [
  {
    project: 'deepscan',
    value: `${n.matchBefore} → ${n.matchAfter}`,
    note: `영상 대조 시간(기준당 16프레임 → 60프레임). 기준 5건 측정, 근사 검색(일반 기준 재현율 평균 ${n.recallNormal}), 과거 데이터 백필에 적용`,
  },
  {
    project: 'drphishing',
    value: 'Google Play 1만+',
    note: `다운로드 기준. 앱 · 백엔드 1인 개발, 출시. MongoDB를 PostgreSQL 테이블 ${n.tables}로 통합`,
  },
  {
    project: 'migration',
    value: '이관 설계 · 배포 준비',
    note: '앱 API를 AWS에서 Linux로 이관. 구현과 실행은 팀원',
  },
  {
    project: 'drphishing-web',
    value: 'Nuxt 2 → 4 · Express 5 · Node 22',
    note: '외주로 제작한 서비스를 넘겨받아 유지보수. UI 개편, 보안 패치, 프레임워크 업그레이드',
  },
  {
    project: 'collab',
    value: '수정 요청 → Claude → PR',
    note: '사내 서비스. 레포 권한이 없는 협업자의 수정 요청이 관리자 승인을 거쳐 Claude 작업과 PR로 이어짐. 1인 개발 PoC',
  },
];

export const timeline = [
  { when: '2024.08', what: '아크링크 연구소 입사, 마케팅 업무' },
  { when: '2025.11 ~ 2026.01', what: '개발 업무 시작. 닥터피싱 앱 개발 · 출시(이후 계속 업데이트)' },
  { when: '2026.05 ~ 현재', what: 'DeepScan을 이어받아 출시 · 운영' },
  { when: '2026.07 · 2026.11', what: '닥터피싱 웹(외주 제작) UI 개편, 보안 패치, 프레임워크 업그레이드' },
  { when: '2026.09', what: '닥터피싱 앱 API AWS → Linux 이관 설계 · 준비' },
  { when: '2026.10 ~ 2026.11', what: '닥터피싱 백엔드 DB 통합, 구독 검증' },
  { when: '2026.11', what: '사내 협업 관리 앱(수정 요청이 Claude 작업과 PR로 이어짐) 설계 · 개발' },
];

export const contributions = [
  {
    project: 'deepscan',
    name: 'DeepScan',
    commits: '1,651 / 2,129 (77.5%)',
    lines: '82.4%',
    note: '2026.05 이후 구간. 이전 약 1,400커밋은 팀원이 만든 기반이고, 전체 기간으로는 46.5%',
  },
  { project: 'drphishing', name: '닥터피싱 앱', commits: '300 / 318 (94.3%)', lines: '99.7%', note: '' },
  {
    project: 'drphishing-web',
    name: '닥터피싱 웹',
    commits: '215 / 346 (62.1%)',
    lines: '',
    note: '외주 인수본을 올린 최초 커밋 2개 제외. 줄 수는 인수본과 문서가 섞여 싣지 않음',
  },
];

export const contributionBasis =
  '팀 저장소(비공개) 커밋 작성자 기준. merge 커밋 · 락파일 · 빌드 산출물 · 이미지 제외. 커밋과 줄 수는 작업량의 근사치이며 중요도를 뜻하지 않습니다.';
