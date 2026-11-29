# AI Emporium — AI 상점

내부 ID ai.emporium / 워크샵 3832941698.
원문 ../../mods/3832941698/Localization/{zh,en}.csv
번역 ../../번역 모드/Localization/pskb__3832941698.csv

## 인물과 진행 분기
- DeepSeek: 기존 character.deepseek.*, dialogue.deepseek.*에서는 플레이어를 '주인님'이라 부르고 친근한 존댓말을 사용한다. 집밥·가계부·장보기 표현과 메이드 말투를 유지한다. 관계 분기와 사건이 바뀌면 해당 원문을 우선한다.
- Claude 및 DeepSeek 등 AI 이름은 기존 영문 고유명사를 유지한다(book.card_claude.item.name, character.deepseek.name).
- 다른 인물의 말투는 현재 파일의 해당 화자 원문/번역을 읽고 새로 확정한다. DeepSeek 말투를 전원에게 적용하지 않는다.

| 원문 의미 | 기존 표기 | 근거 키 |
|---|---|---|
| annex | 별채 | book.card_deepseek.item.description |
| roommate | 룸메이트 | book.trade_guide.sell_deepseek |
| barter | 물물교환 | book.card_deepseek.item.description |
| household goods | 생활용품 | book.trade_guide.buy_deepseek |
| business card | 명함 | book.card_deepseek.item.name |
| food and household goods purchasing | 식품·생활용품 매입 | phone.role.deepseek |

- 거래·명함·전화·관계 변화·가계비·시설·재배·양식·배송 등 서브시스템마다 문맥을 분리한다.
- UI와 인물 대사를 구분하고 이전/이후 관계 및 시설 해금 상태에 따른 조건을 보존한다.
- 숫자 변수뿐 아니라 {订单号}, {状态} 같은 이름형 플레이스홀더도 변경하지 않는다(ds.business.report.delivery).
- 오역 의심 기존 표현은 원문 재검수 대상으로만 기록하고 임의로 공통 용어집에 승격하지 않는다.

## 2026-11-29 문맥 검수 1차 (v1.3.81, 원문 1–780)
- 방문객별 말투: Claude는 정중한 감정·계약 용어, Doubao는 결론 우선 및 상담원식 존댓말, Gemini는 자칭 '이 몸'과 '~냥', GLM은 피곤하고 건조한 반말, GPT는 논증·유보가 많은 격식체, Grok은 거칠고 직설적인 반말, Hunyuan은 장부·정산 비유의 반말, Kimi는 말줄임표가 많은 조용한 존댓말, Llama는 짧은 반말, MiMo는 말더듬과 사양 중심 존댓말, MiniMax는 촬영·편집 비유의 존댓말, Mistral은 거만한 술 전문가 말투, Qwen은 자칭 '이 아가씨'의 거만한 반말, Seed는 재배·발아율 중심의 존댓말을 유지한다. DeepSeek는 주인님 호칭 및 가계·집안일 말투 유지.
- 违禁品/contraband는 공통 용어집의 '금지품'으로 수정. 治安部/Security는 '치안부'. 改造体는 영어판에서 Aug로 표기하고 기존 모드 전체가 '오그'를 쓰므로 현 단계에서는 유지; 공통 용어집의 개조체와 실제 게임 한국어 명칭 대조 전 강제 통일하지 않는다.
- 配给水는 배급수, 前柜台는 앞쪽 카운터, 耗材는 소모품, 鱼苗는 치어. DeepSeek 명함 및 안내표에서 동거 관계의 보급품 선물과 서로의 선을 지키는 룸메이트 관계의 물물교환을 구분한다.
- ds.build.bridge.05s는 시설 이전 전의 미래 계획, ds.business.unrecovered.02b는 건설비·수도전기·소모품 모두 포함한 손익 문맥. 원문 중/영 차이가 있는 ds.decor.wall.01의 .02 참조 메모 및 ds.delivery.away.scene의 영어판 쪽지 묘사는 임의 변경하지 않았다.
- v1.3.81 중국어 원문 SHA 7af7a114e3f18575643ecf547fa5b4676b6ef739, 영어 SHA 450ac2f10bd48b769664072aeb92dcdde07ce41b. 1–780번째 항목 검수, 다음은 ds.home.talk.any2 (781번째). 남은 1,824개는 전체 문맥 검수 미완료.
