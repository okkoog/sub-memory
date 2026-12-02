# 요리 확장 (Probably Delicious) v0.11.36

- 내부 ID: snack_lab.sausage_grill
- 워크샵 ID: 3848647497
- 원문 기준: mods 갱신 e2cc07adf9982f180bc9de31277ae78b3f5672ad (2026-12-02)
- 영어 원문 blob: e6f47c1d7d8f26921d1aa87859b89dae9e6b802d
- 중국어 원문 blob: 88871526eb64e32d236c939aa062ff45c3816519
- 번역: 번역 모드/Localization/pskb__3848647497.csv
- 2026-12-02: 신규 2,077키. 영어 원문 직접 읽고 번역, 중국어 모호한 문구 대조, 기능 및 안내서 간 교차 확인, 본편 v1.0.11 용어 정합성 검토. CSV 열 수·키 중복/누락/추가·빈 값·영문 기준 변수 및 마크업 차이 0건. 형식 전용 11키는 원문 표현 유지. 게임 실행 검증은 수행하지 않음.

## 용어
- Culinary reputation: 요리 평판. Aroma: 향기. Diner: 식객.
- Sweet potato: 고구마. Sweet potato pocket: 포켓 고구마. Pocket Potato: 포켓 감자.
- Great Wave Chef's Knife: 파도 무늬 주방칼. Premium octopus: 고급 문어.
- 공통 본편 용어 우선: 드림 더스트, 돋보기, 소수확/다수확, 파워블록, 효모 바이오리액터, 식량 배급표, 순환 여과 양식 시스템, 중위험 밀수품.
- UI 판매·구매 카운터는 중국어의 次/份 기준으로 횟수와 누적 수량을 구분한다.

## 원문 차이
- premium_octopus_feed_ras는 공동 수조에서 대상 선택을 안내하나 handbook_35_1_body는 단독 수조만 추가 급여가 가능하다고 안내한다. 각 원문 의미를 보존했으며 실제 동작은 확인되지 않았다.
- sushi_two_rice 영어는 완성 초밥 가치를 재료 합으로 설명하지만 handbook_24_2_body는 1.5배로 설명한다. 중국어 sushi_two_rice는 밥 두 분량만 표시한다. 원문별 설명을 임의 통일하지 않았다.
- chef_order_sushi는 최소 매입가, handbook_24_3_body는 기본 가치 기준을 설명한다. 각각 유지한다.
