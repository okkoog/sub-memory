# More Girls — 여성화 NPC 추가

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
- 纯水 / pure water는 '순수한 물', 일반 clean water는 '깨끗한 물'로 구별한다. 基础水 / basic water는 '일반 물'로 잠정 번역했으며 실제 게임 공식 아이템명 확인 필요.
