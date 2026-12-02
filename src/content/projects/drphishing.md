---
order: 3
title: 닥터피싱
summary: 모바일 보안 앱 · 백엔드
period: 앱 개발 · 출시 2025.11 ~ 2026.01, 이후 업데이트 중 · 백엔드 데이터 개선 2026.08
team: 앱 · 백엔드 1인 개발
role: 앱 개발 · 출시, 백엔드 데이터 통합, 구독 검증
stack: React Native · Node.js · PostgreSQL · MongoDB · Sequelize · AWS
link: https://drphishing.com
---

스팸 · 보이스피싱 전화 차단, 발신자 확인, 악성앱 검사, 딥페이크 탐지를 제공하는 보안 앱입니다(Google Play 설명 기준). Google Play 1만+ 다운로드, 회원 1,000명 이상입니다.

## 문제

도메인 데이터가 MongoDB에 흩어져 있었습니다.

## 내가 한 일

- React Native 보안 앱을 Claude Code로 개발하고 백엔드를 함께 운영합니다.
- MongoDB 데이터를 PostgreSQL 신규 테이블 {{tables}}로 통합했습니다.
- 기존 ObjectId와 API 응답 형식을 유지하며 {{files}} 파일을 Sequelize로 전환했습니다.
- Preview · Upsert · Insert-only 모드를 분리한, 재실행 가능한 이관 도구를 구현했습니다.
- Google Play Developer API 기반 구독 검증을 구현했습니다(토큰은 해시로 저장).
- 트랜잭션 · 행 잠금 · 조건부 UPDATE로 구독 처리의 동시성 경합을 처리했습니다.

## 설계 결정과 이유

| 결정 | 이유 |
|---|---|
| 기존 ObjectId와 API 응답 형식 유지 | 이미 배포된 앱과의 하위 호환성 확보 |
| 이관 도구를 Preview · Upsert · Insert-only로 분리 | 실행 전 결과를 확인하고 재실행하기 위해 |
| 트랜잭션 · 행 잠금 · 조건부 UPDATE | 구독 처리의 동시성 경합 처리 |
