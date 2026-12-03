# 요리 확장 (Probably Delicious) v0.11.39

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

## 2026-12-03 v0.11.39 업데이트 대응
- 원문 en `0859f0f19b012e3b685e1193bc121d6d253d5f9c`, zh `62e06fefc13e79d550f7d190580354a3c14027d0`, 최종 ko `9e4812dd7193f461acc376ceec979f977b0565e7`. 신규 11키, 기존 실제 수정 20키 (원문 변경 30키 대조), 삭제 4키. 최신 원문 2084키 커버리지 및 중복·공란·변경 변수/줄바꿈·비대상 보존 검사 통과.
- 소스 3종과 범위 선택, 접시 개별 2×2 공간 및 부분 해체, 절구 회전 조작과 카페인 한 바퀴, 저장 재시도 및 요리 콘텐츠 해금, 만두 식수/전력 조건 반영. 중영 원문 보완 관계인 아이템 설명은 양쪽의 상충하지 않는 정보를 함께 유지. 변경 범위 및 관련 UI·안내서 대조, 전체 기존 키 의미 재검수로 집계하지 않음.
- 삭제: mortar_pound_phase, mortar_current_pound, handbook_26_2_title, handbook_26_2_body.
- 수정: sauce_desc, octopus_arm_desc, mash_done, mash_failed, mortar_meat_hint, plate_pack_desc, plate_pack_no_room, market_equipment_hint, premium_octopus_arm_desc, octopus_head_desc, fixed_stove_retry_prompt, mash_meat_desc, mash_octopus_desc, cage_chicken_meat_desc, quick_opening_body, quick_streetref_tip, quick_street_body, handbook_10_1_body, handbook_12_intro, mortar_pill_hint.
