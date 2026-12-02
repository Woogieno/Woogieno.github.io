---
order: 2
title: 닥터피싱
summary: 모바일 보안 앱 · 백엔드
period: 앱 개발 · 출시 2025.11 ~ 2026.01, 이후 업데이트 중 · 백엔드 DB 통합 2026.10 · 구독 검증 2026.11
team: 앱 · 백엔드 1인 개발
role: 앱 개발 · 출시, 백엔드 데이터 통합, 구독 검증. 웹(2인 팀)은 Nuxt 4 전환과 배포 자동화
stack: React Native · Nuxt · Node.js · PostgreSQL · MongoDB · Sequelize · AWS
link: https://drphishing.com
---

스팸 · 보이스피싱 전화 차단, 발신자 확인, 악성앱 검사, 딥페이크 탐지를 제공하는 보안 앱입니다(Google Play 설명 기준). Google Play 1만+ 다운로드, 회원 1,000명 이상입니다.

## 문제

도메인 데이터가 MongoDB에 흩어져 있었습니다.

{{diagram:drphishing-storage}}

## 내가 한 일

- React Native 보안 앱을 Claude Code로 개발하고 백엔드를 함께 운영합니다.
- MongoDB 데이터를 PostgreSQL 신규 테이블 {{tables}}로 통합했습니다.
- 기존 ObjectId와 API 응답 형식을 유지하며 라우트 · 서비스 · 스크립트를 Sequelize로 전환했습니다(커밋 1건, {{files}} 파일 변경).
- 이관 도구는 Preview · Upsert · Insert-only 모드로 나눠 여러 번 돌릴 수 있게 만들었습니다.
- Google Play Developer API 기반 구독 검증을 구현했습니다(구매 기록은 토큰 해시로 구분).

## 설계 결정과 이유

| 결정 | 이유 |
|---|---|
| 기존 ObjectId와 API 응답 형식 유지 | 이미 배포된 앱과의 하위 호환성 확보 |
| 이관 도구를 Preview · Upsert · Insert-only로 분리 | 실행 전 결과를 확인하고 재실행하기 위해 |
| 트랜잭션 · 토큰별 잠금 · 사용자 행 잠금 | 구독 처리의 동시성 경합 처리 |

{{diagram:drphishing-backend}}

## 웹: Nuxt 2에서 Nuxt 4로

- 화면을 새 Nuxt 4 앱으로 옮겨 기존 앱과 나란히 띄운 뒤 운영을 전환했습니다(2026.11). 전환 전에 사이트맵과 RSS가 날짜를 빼고 같은지 비교했습니다.
- 운영 폴더 밖에서 빌드하고, 임시 포트에서 점검한 뒤 교체하며, 교체 중 실패하면 직전 버전으로 되돌리는 배포 스크립트를 만들었습니다.
- 서버도 Express 5와 Mongoose 9로 올렸습니다.
