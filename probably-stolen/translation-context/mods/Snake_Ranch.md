# Snake Ranch — 뱀 사육 확장

> **2026-11-30 용어 기준 전환:** Korean Translation (3828896687) v1.0.11 기준 [공통 용어집](../GLOSSARY.md) 및 [전환 기록](../TERMINOLOGY_MIGRATION_2026-11-30.md)이 아래 과거 공통 표기보다 우선한다. 기존 번역 7키 변경; 최종 한국어 blob `425c3903c03fee008b04e6929134c98cfc8bc45c`. 모드 고유 명칭 및 기존 문맥 규칙은 유지한다.


내부 ID snake_ranch / 워크샵 3837113302 / 기준 v0.7.19.8.
원문 ../../mods/3837113302/Localization/{zh,en}.csv
번역 ../../번역 모드/Localization/pskb__3837113302.csv

| 원문/의미 | 기존 표기 | 근거 키 |
|---|---|---|
| Snake Lady | 뱀 부인 | name_snake_merchant |
| snake cage | 뱀 우리 | snake_cage_name |
| cobra | 코브라 | species_cobra_name |
| king cobra | 킹코브라 | species_king_name |
| corn snake | 콘스네이크 | species_corn_name |
| common cobra bone | 코브라 뼈 | product_bone_cobra_name |
| king cobra bone | 킹코브라 뼈 | product_bone_king_name |
| snake-bone wine | 뱀뼈술 | wine_snake_bone_t3_name |
| low-quality snake-bone wine | 저품질 뱀뼈술 | wine_snake_bone_low_name |
| Rat Challenge Incense | 쥐 도전 향 | item_rat_challenge_incense_name |
| Challenger | 도전자 | egg_guard_enclosed |

- 사육 단계(유체·아성체·성체), 먹이 소화·비축·포만도, 독 생산·배출, 번식·보호 설정을 구분한다.
- 뱀의 종류, 품질 등급(T3/T4/T5), 실제 품질과 라벨 표시 품질, 재료 수량, 숙성 기간을 혼동하지 않는다.
- king을 무조건 킹스네이크로 번역하지 않는다. 이 모드의 species_king은 기존 번역 킹코브라.
- 우리 내부 주 보관 공간과 급이기 슬롯, 우리 단위와 쥐 단위 도전 횟수를 구분한다.
- 도감/안내서는 원문 리터럴 줄바꿈(\\n)을 유지한다. 수치 및 조건 변경은 관련 아이템·툴팁·도감에 함께 반영.
- 음광 베리주/형광 베리주, 레드 맥주, 누드카는 2026-11-29 번역에서 사용한 표기이며 게임 공식 명칭은 미확인. 신규 사용 전 실제 게임 명칭 대조 필요.

## 2026-11-29 전체 문맥 검수
- 사육 공간과 일반 보관 공간, 먹이 비축량과 산란용 확보량, 독 생산과 실제 배출을 구분한다. contraband/违禁品은 공통 용어집의 금지품으로 번역한다.
- 정양 조건에는 밤 정산 시점의 포만도 기준이 포함된다. 뱀 물림 중상은 일반 의료로 회복 기간을 앞당길 수 없다.
- 원문 자체의 불일치: handbook_shed_body는 허물 합치기 같은 창 제한/직접 판매 불가/7일 후 무료 제작품 수령을 설명하나 shed_desc와 shed_order_recipe는 보관함 제한 없음/잔량 1g당 3크레딧 판매/즉시 제작을 설명한다. 또한 merchant_weekly_hint는 코브라만 언급하지만 npc_merchant_stock 및 merchant_phone_hint는 코브라 또는 콘스네이크 쌍을 명시한다. 실제 DLL 동작 확인 전 번역자가 임의로 통일하지 않는다.
- 뱀 포획 도구/집게와 기본 게임 아이템의 정확한 한국어 UI 명칭은 실게임 확인이 필요하다.

- 2026-11-29 준수 재검증 22개 수정: 뱀 부인, 뱀 우리, 뱀 가죽, 허물 잔량, 정제수, 감정 이의 제기 대상. 문서/테스트 안내의 동일 아이템 이름도 맞췄다. 게임 자체 模组는 모드이며 장비 모듈과 구분한다.

## 2026-11-29 v0.7.19.9 업데이트 대응
- 우리 밖 같은 플레이어 소유 보관 구역의 낱개 고기 열량 40% 제한 삭제, 실제 열량 동일 적용 및 급이기 직접 배치 반영. 정양은 별도 우리 필요. 교배 시작·분리 공간 부족 및 고유 ID 대기 안내 추가.
- 원문 1,020키, 신규 3, 수정 2, 삭제 0. zh `b1f680b1bdee71cfcd6faecbf359b4cc7b243a9c`, en `61024311ef7ee9d3ddc93462f7cebdfc7b22a0f4`, 최종 ko `0c6f83e603cb3d7f2306d6ecdd0560e21bcd129c`.

## 2026-12-01 v0.7.19.11 업데이트
- 신규 14, 재번역 14, 삭제 6. 최종 1,028키. 원문 en 1d45ec973e3c0c4cfb14a79c1c118ea277aa9ac8, zh ef49e564ba62282044c06dd989a6b57141fa4da1, 최종 ko 3028d1ec40c37919c333aea9a1ad37c1a4cd1ee0.
- 수정란은 소유한 동물 우리 주 보관 공간에서 밤 정산 시 부화. 보관 장소 이동 시 중지. 콘스네이크 도색 세척은 물 200 mL 사용, 실패 시 미차감. 알 보호 도전은 기본 성공률 5%, 설정 0~100% 및 즉시 적용, 도전 자격·횟수 유지. 야간 결과 알림과 상인 재진열 추가. 독액 설명 단일 키로 통합, 폐기 6키 제거.
- 변경 28키의 중·영 원문, 기존 번역, 수치·자리표시자 및 리터럴 줄바꿈 대조. 최종 키 집합 1,028개, 중복·누락 0. 기존 미변경 키 보존.
