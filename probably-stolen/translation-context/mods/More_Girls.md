# More Girls — 여성화 NPC 추가

> **2026-11-30 용어 기준 전환:** Korean Translation (3828896687) v1.0.11 기준 [공통 용어집](../GLOSSARY.md) 및 [전환 기록](../TERMINOLOGY_MIGRATION_2026-11-30.md)이 아래 과거 공통 표기보다 우선한다. 기존 번역 23키 변경; 최종 한국어 blob `96d62595d4c6a0d168f9d4cc107fa4af4acf4c2f`. 모드 고유 명칭 및 기존 문맥 규칙은 유지한다.


내부 ID more_girls / 신규 워크샵 ID 3847467464 / 구 ID 3838820208. 기준 v0.8.5.
원문: ../../mods/3847467464/Localization/{zh,en}.csv
기존 번역: ../../번역 모드/Localization/pskb__3847467464.csv

## 인물과 말투 (기존 번역 근거, 새 문맥에 따라 확인)
| 인물 / 키 | 말투·호칭 | 근거 |
|---|---|---|
| 우유 판매 여성 / milk_girl | 밝고 친근한 존댓말 | dialog_milk_girl_1~3, milk_help_1 |
| 마녀 / witch | 가볍고 친근한 반말 | witch_report_return |
| 인형 / doll | 차분하고 예의 있는 존댓말 | doll_shop_1~2 |
| 화가 / painter | 직설적이고 무뚝뚝한 반말 | painter_1~3 |
| 사탕 상인 / candy_merchant | 말더듬·말끝 흐림·웃음 유지 | candy_1~3 |
| 거지 / beggar | 까칠한 반말, 감사 표현도 직접적으로 드러내지 않음 | beggar_1~2, beggar_thanks |
| 딜러 / dealer | 점주님, 여유로운 존댓말 | dealer_r1~3 |
| 흡혈귀 / vampire | 점주님, 겉으로는 정중한 존댓말 | unholster_vampire |

## 용어
| 원문 | 기존 한국어 | 키 |
|---|---|---|
| 卖牛奶女 / milk seller | 우유 판매 여성 | name_milk_girl |
| 占卜师 | 점술사 | name_fortune_teller |
| 绿斗篷少女 | 녹색 망토 소녀 | name_green_cloak |
| 始祖血 | 시조의 피 | liquid_ancestor_blood |
| 魔女 | 마녀 | name_witch |
| wandering swordswoman | 떠돌이 여검객 | name_knight |
| 关节模组 | 관절 모듈 | item_joint_module_name |
| 发条模组 | 태엽 모듈 | item_clockwork_module_name |
| 替身模组 | 대역 모듈 | item_substitute_module_name |
| 杰作 | 「걸작」 | item_masterpiece_module_name |
| 糖果商 | 「사탕 상인」 | name_candy_merchant |
| 画师 | 「화가」 | name_painter |

## 작업 주의
- 행동 묘사 별표와 직접 대사를 구분한다. 원문의 묘사·정보를 줄여 버리지 않는다.
- 전화, 거래, 첫 방문, 반복 방문, 무기 반응, 관계 단계별 대사에서 호칭과 시점 확인.
- portrait: 등 리소스 키는 식별자이므로 한국어로 번역하지 않는다. 원문 CSV에 없는 보조 키는 실제 필요성을 확인하고 분리한다.
- Books/more_girls_guide_book.json 및 more_girls_guide_book_en.json은 All Girls 호환 모드(3839921110) 범위. 일반 pskb 번역과 분리. 중국어판/영어판의 페이지 수 및 텍스트 요소 배치가 다르므로 단순 행 번호 대조 금지.
- 기존 번역에 원문 행동 묘사가 빠진 사례가 있었음(dialog_milk_girl_1~3, 2026-11-29 수정). 동일 원문이라는 이유만으로 이전 번역을 검수 완료로 간주하지 않는다.
- 女侠客 / Wandering Swordswoman의 NPC 표시명은 떠돌이 여검객(name_knight)으로 통일한다. service_knight_butcher도 같은 인물로 2026-11-29 수정. 일반 협객의 지칭까지 강제 변경하지 않는다.
- 纯水 / pure water 등급은 공통 용어집의 '정제수', 일반 clean water는 '깨끗한 물'로 구별한다. 基础水 / basic water 등급은 '기본수'. 일반적인 순수함 묘사는 등급명으로 기계 치환하지 않는다.

## 2026-11-29 전수 문맥 검수
- 중국어 원문 1,289개 전부와 한국어를 직접 대조, 의미가 불분명한 문구는 영어판을 교차 확인. 기존 22개 보조 키는 이번 원문 범위 외에 있으므로 유지.
- 공통 아이템명과 대사/힌트의 불일치 교정: 얼음 결정(冰晶; 기존 눈 결정), 옥공이(玉杵), 왕녀의 왕실 서한(国书), 기묘한 세계(误入奇境), 화살깃(箭羽), 사인 사진(写真), 은제 술잔(银酒杯), 기본수(基础水). 모드의 실제 아이템명과 힌트가 맞도록 한다.
- 사신은 정중한 존댓말, 설녀 역시 조용한 존댓말, 흡혈귀와 엘프의 반응 대사도 기존 호칭·말투를 유지. 슬라임 噗啾는 기존 뿌쮸 표기를 유지.
- 원문에 없는 구버전 안내(하늘의 계시 그림 미완성 문구) 제거. 조건 및 단위(배급표 점수, 엘프 지불액, 주괴 생산 시점, 베팅 필요 금액 등)를 그대로 전달한다.
- 한국어 이름을 실제 UI에서 대조하지는 못했다. 중국어·영어 불일치 시 문맥상 어느 쪽이 최신인지 확정할 수 없는 경우 무리한 수정은 보류한다.

- 2026-11-29 준수 재검증 22개 수정: 물 등급, 카운터·치안부, 은제 술잔/왕실 서한/얼음 결정과 힌트 일치. 写真集는 사진집(사인 사진과 다른 자원), 게임 자체 模组는 모드. 인물별 기준 대사의 어체를 직접 대조했다.
