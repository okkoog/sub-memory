# All Girls — 모드별 번역 컨텍스트

> **2026-11-30 용어 기준 전환:** Korean Translation (3828896687) v1.0.11 기준 [공통 용어집](../GLOSSARY.md) 및 [전환 기록](../TERMINOLOGY_MIGRATION_2026-11-30.md)이 아래 과거 공통 표기보다 우선한다. 기존 번역 172키 변경; 최종 한국어 blob `0d4800f64acd12fbf6df94fec2d45c36f61a7dde`. 모드 고유 명칭 및 기존 문맥 규칙은 유지한다.


- Workshop 3838352006, v0.5.0, 내부 ID all_girls. 중국어 2,885개 고유 키를 한국어와 직접 비교하고 필요한 영어 원문(2,100개, 중국어의 부분집합)을 교차 확인. 시작 한국어 blob 15a9d75181adbc89a2376040e4b53ffe08008486, 최종 03c95c108877c2ba923baf7fb84dc79aa5f7917c. 기존 148개 수정, 추가·삭제 없음.
- 본편 고유명사 및 세력, 감정/감정가, 상환/초기 납입금, 품질/순도, 금지품, 물 등급, 개조체, 장물, 의뢰/납품, 상품 거래 주체 및 진행 조건을 구별. 원문 숫자, 변수, 태그 및 리터럴 줄바꿈 유지. 캐릭터별 말투 및 대사의 이어지는 순서를 보존.
- 엘리너 및 세르피코의 분기, 루의 수배 대사, 조르지오와 넬리스, 정 아주머니, 발명가·멘토·집주인, 감정위원회, 하층·상층 구역 방문객, 대출·카르텔·지하 거래소·치안부 검문·정보상·전화 주문 문맥을 확인.
- 현재 원문 밖의 기존 보조 84키는 삭제하지 않는다. 그중 제작자명 `清明葬花祭`가 들어 있는 책자 키 3개는 출처 표기 및 검색 정확성을 위해 원문 고유명사를 보존한다. JSON 가이드북은 기존 별도 호환 모드 대응 범위다.
- portrait: 값은 번역문이 아닌 리소스 식별자다. 현재 원문과 다른 기존 한국어팩 매핑 27건은 이번 문맥 번역 범위에서 변경하지 않았다. 리소스 매핑 차이: portrait:augULMale2 (원문 10, 기존 11); portrait:augLLMale2 (원문 19, 기존 20); portrait:augBMMale2 (원문 31, 기존 32); portrait:augBMMale3 (원문 186, 기존 30); portrait:augBMFemale2 (원문 187, 기존 31); portrait:augBMFemale3 (원문 188, 기존 31); portrait:augLLMale3 (원문 189, 기존 18); portrait:augLLFemale2 (원문 190, 기존 19); portrait:augLLFemale3 (원문 191, 기존 19); portrait:augULMale3 (원문 192, 기존 9); portrait:augULFemale2 (원문 193, 기존 10); portrait:augULFemale3 (원문 194, 기존 10); portrait:maleEng5 (원문 195, 기존 58); portrait:maleEng6 (원문 196, 기존 59); portrait:femaleEng2 (원문 197, 기존 60); portrait:maleFarmer3 (원문 198, 기존 67); portrait:femaleRev3 (원문 199, 기존 46); portrait:maleRev3 (원문 200, 기존 46); portrait:maleRev1 (원문 201, 기존 39); portrait:maleRev2 (원문 202, 기존 44); portrait:femaleRev6 (원문 203, 기존 45); portrait:femaleScav9 (원문 204, 기존 41); portrait:femaleScav12 (원문 205, 기존 42); portrait:maleScav3 (원문 206, 기존 103); portrait:maleSecOff2 (원문 207, 기존 51); portrait:maleSecOff1 (원문 208, 기존 51); portrait:maleSecOff3 (원문 209, 기존 80). 런타임 리소스 재매핑 작업과 혼합하지 않는다.
- 19차 원문 비교 범위 1–2885. 최종 기술 검수: 누락·중복·빈 번역·대응 원문 변수/태그/줄바꿈 불일치·K 레코드 열 구조 이상 없음.

## 2026-11-29 v0.5.1 업데이트 비교
- 신규 원문 8키는 모두 기존 팩의 portrait: 리소스 식별자에 존재한다. 번역 신규·변경 없음. 새 원문과 기존 값 차이 5건(courrier_b 75/76, admin_a 79/149, admin_b 79/148, blackmailer_a 84/85, blackmailer_b 84/86). 기존 보조 매핑을 임의로 덮어쓰지 않는 기존 기준에 따라 유지. 런타임 리소스 재매핑은 번역 작업과 분리.
