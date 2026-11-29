# Stack Storage — 스택 수납

워크샵 3829085054 / 기준 v1.7.2.
원문 ../../mods/3829085054/Localization/{zh,en}.csv
번역 **../../번역 모드/Localization/ko.csv** (예외 형식, 일반 pskb 파일 아님).

| 원문 의미 | 기존 표기 | 근거 키 |
|---|---|---|
| storage box | 수납함 | is_cfg_slot_mode_name |
| slot limit | 칸당 수량 상한 | is_cfg_slot_limit_name |
| durability | 내구도 | is_cfg_zero_durability_name |
| zero energy battery | 방전 배터리 | is_cfg_zero_energy_name |
| market requests see box stock | 시장 의뢰에 수납함 재고 포함 | is_cfg_request_box_name |
| customer demand highlight | 고객 수요 강조 표시 | is_cfg_hl_slots_name |
| highlight storage boxes | 수납함 강조 표시 | is_cfg_hl_box_name |
| search contraband | 수납함 내 금지품 수색 | is_cfg_hl_inspect_name |

- 재고 집계와 납품 시 차감, 수납함 창 내부 아이템 테두리와 수납함 자체 테두리를 구분한다.
- 금지품 경고와 압수, LOW 같은 내부 설정 값을 구분하고 숫자 범위를 보존한다.
- UI 설정명은 간결한 명사형, 설명은 존댓말로 작성한다.
- ko.csv 주석과 BOM을 유지한다. 사용자가 지정한 번역 모드의 Localization/ko.csv에만 반영한다.

## 2026-11-29 전체 문맥 검수
- 수납함·고객·카운터·금지품·시장 의뢰·납품 기준 적용. 자동 수납/전체 수납/자동 진열/전체 진열 명칭을 설명서와 통일. 수납할 물품이 없는 상황과 매장 복귀 안내 구분. 칸당 수량 설정의 원문 외 설명 삭제. 동물 200마리 이하(중문 기준; 영문은 under 200), 칸 등록 정보 보존, 카운터 직접 꺼내기, 박사 방문 재고, 컨테이너 연결 범위 보완. 고유 모드명 深空装机는 원문 식별명 보존. 공통 목록 안내와 설명서 간 전역 범위 표현 차이는 상세 설명서 및 제외 목록 원문에 맞춰 연결·거부는 전역, 개별 제외는 세이브별 유지. 기존 원문 외 보조 키 8개 보존.
- 원문 273키 전체 확인, 기존 38개 수정. 신규/삭제 0. zh 7f60e034ec1104c69ef94ec063749a35aac0b142, en d316e03ac4b226984cc56e9c3859e6fd30b9c976, 최종 한국어 8316c4943f5180c374bcb44c6c2918c9cf4d1135. 번역 커밋 07073a8f7dbbda896e6db95ebcb2fc2507ec8d82.
- 저장 후 키 커버리지, 중복, 빈 번역, 인용부호, 자리표시자·태그·줄바꿈 검사 통과. 수정 외 레코드 보존.

## 2026-11-29 v1.7.3 업데이트 대응
- 신규 2키: 수납함 간 위치 교환 및 물품 합치기 완료 안내. `ko.csv`의 BOM 및 기존 보조 8키 유지.
- 원문 275키, 신규 2, 수정 0, 삭제 0. zh `4953d04d023a525c5ba249e588f125aff8ac0ca3`, en `5de7a5dc6654558e62ce9b07a1728de72dc7ccc1`, 최종 ko `75517bddcb084ef211fbee15a38df8624379e242`.
