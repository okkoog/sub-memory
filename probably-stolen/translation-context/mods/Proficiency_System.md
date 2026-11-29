# Proficiency System — 숙련도 시스템

> **2026-11-30 용어 기준 전환:** Korean Translation (3828896687) v1.0.11 기준 [공통 용어집](../GLOSSARY.md) 및 [전환 기록](../TERMINOLOGY_MIGRATION_2026-11-30.md)이 아래 과거 공통 표기보다 우선한다. 기존 번역 3키 변경; 최종 한국어 blob `81e4a95e0d8b9f3da1e1926ca59f148adcf0c6da`. 모드 고유 명칭 및 기존 문맥 규칙은 유지한다.


내부 ID prof.system / 워크샵 3828910575.
원문 ../../mods/3828910575/Localization/{zh,en}.csv
번역 ../../번역 모드/Localization/pskb__3828910575.csv

| 원문 의미 | 기존 표기 | 근거 키 |
|---|---|---|
| proficiency | 숙련도 | prof_toast_levelup |
| category perk | 카테고리 특전 | prof_ui_perk |
| module tuning | 모듈 조율 | prof_cfg_spec_specModuleBuffPct |
| performance priority | 성능 우선 | prof_cfg_spec_specModulePerfPct |
| module performance/quality/efficiency | 모듈 성능/품질/효율 | prof_cfg_spec_specModuleBuffPct_tip |
| level / points | Lv / 포인트 | prof_toast_levelup |

- 카테고리, 특전, 전문화, 고유 능력과 A/B 분기, 선택 확정 및 초기화 문구를 구별한다.
- 조건, 발동 시점, 확률, 수치의 부호, 상한, 포인트 비용 및 초기화 효과를 유지한다.
- 같은 효과라도 메뉴, 모듈 적용 후의 표시, 라벨, 특전 UI가 다른 키 또는 하드코딩 경로일 수 있다. 사용자 제보 기준으로 해당 표시 경로를 함께 검토하며 없는 로컬키를 임의로 만들지 않는다.
- 실제 모듈/라벨 표시 적용 여부는 인게임 확인 또는 호출 경로 확인 전까지 미검증으로 둔다.

## 2026-11-29 전체 문맥 검수 (v3.8.2)
- 공통 용어의 금지품, 고객, 평판, 숙련도, 모듈 성능/품질/효율 및 카테고리 특전 적용. 동일한 UI·설정·특전명은 매입가, 고객 증가/공급자 증가, 무기상, 숙성품 가격 책정, 대량 생산, 잔류물 재활용, 고효율 필터, 보급 상자로 통일한다. 장물을 처분하러 오는 고객은 장물상으로 단정하지 않는다.
- 중문 값이 없는 54개 설정 키는 영어 원문을 직접 기준으로 삼았다. 정밀 가공의 주괴 등급은 영어에서 명시한 순도(purity)로 유지; 총기 개조 부품은 총기용 부착물로 신경/기계 모듈과 구분. 와인 숙성은 병당 매일 밤 1회, 묶음 판매는 같은 고객의 한 거래에서 추가 식품마다 후속 판매가 증가, 과밀은 상태 자체가 아니라 판정을 억제한다.
- 원문 자체 차이: 기존 Lv5 달력 선택 안내는 언제든 재선택 가능, 신규 Lv5 전문화는 초기화 후 변경 가능; prof_msg_locked는 전체 초기화라고 명시하는 반면 prof_ui_spec_lock은 해당 카테고리 초기화라고 명시. 대량 생산 능력 설명은 스트리트 등급, 알림은 동일 등급이라고 기재. 각 원문 의미를 유지하고 실제 기능을 단정하지 않는다. 흥정 성공 +15포인트는 백분율 증가가 아니라 원문 포인트 가산이다.
- 330개 키 직접 대조, 기존 86개 수정, 신규/삭제 없음. 원문 zh 38ccefc600fc7fa3bbf2c9deb79a12ab3246ac66 / en 21bab8a175555e0d6836d73802e44dbdf38f1fbd / 최종 한국어 0b7e7908256ecbbadcec78aa690674c093eade96. 번역 커밋 eed0716b3530bfe9c1c3cb32ebd26dffdc76463b. 정적 최종 검증 통과; 본편 공식 한국어 리소스 및 DLL 호출/인게임 표시 미검증.
