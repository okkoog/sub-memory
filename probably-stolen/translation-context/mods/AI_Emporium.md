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
