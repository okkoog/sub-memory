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
