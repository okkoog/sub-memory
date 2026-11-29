# SarronaTheDragon — 세로나 진귀품 거래

> **2026-11-30 용어 기준 전환:** Korean Translation (3828896687) v1.0.11 기준 [공통 용어집](../GLOSSARY.md) 및 [전환 기록](../TERMINOLOGY_MIGRATION_2026-11-30.md)이 아래 과거 공통 표기보다 우선한다. 기존 번역 12키 변경; 최종 한국어 blob `06903fe6a5872a21eb7295a05bec6f85b7eddca1`. 모드 고유 명칭 및 기존 문맥 규칙은 유지한다.


- 원본: local-mods/TentacleMod/[SRW-STM]SarronaTheDragon, v0.9.16, 내부 ID `sarrona_the_dragon` (Nexus, 워크샵 ID 없음).
- 통합팩: `번역 모드/Localization/pskb__sarrona_the_dragon.csv`; M|sarrona_the_dragon 및 K|키 방식. 원본 DLL/JSON을 수정하지 않는다.
- 2026-11-29: 현행 통합팩 DLL의 Build/Apply가 내부 ID 별칭 및 ko/ko-KR의 Localization 등록을 사용하며, 원본 ModEntry.Text는 sarrona_the_dragon을 지정하여 GetLocalized를 호출하는 것을 IL에서 확인. Books의 loc는 동일 모드의 키를 참조한다.
- 원본 en.csv SHA 294ff7e19f21e211da68e82430871e1bdb2cfc63, zh.csv SHA a045710e71925a73524964601239869fc0c7afe3. 이전 v0.9.3 원문/번역은 0de41d5c48357f44fc4582f505343c1af6b4a211에서 참조.
- 현재 676개 원문 키(영어/중국어 동일), 신규 130, 변경 48, 삭제 7, 원문 불변 498. 기존 불변 문구 중 23개를 용어·의미 및 관련 업데이트 문맥에 맞게 교정. 원문 양쪽이 빈 milk_can_empty_flavor, milk_dryer_flavor는 등록하지 않으며, 나머지 674개에 대해 키·자리표시자·인용부호·원문 문자 잔존을 검증. 한국어 파일 blob SHA 4c4a3cc66c8203dd69e6cc9daeff84108f8c4cd3.
- 명함 1개 및 안내서 4개에서 loc 참조 256회(1+89+49+45+72), 미대응 0. 직접 텍스트인 페이지 숫자/전화번호는 유지. JSON 최상위 title 메타데이터는 loc 본문과 구별. 별도 JSON 후킹 불필요.
- 표기: 세로나, 용유, 용의 침, 용연향, 용 비늘, 용담 여과기, 아룡 뼈 벽돌, 용골, 화룡린. 공통 용어인 고객, 카운터, 인벤토리, 기본수/고품질 물/정제수, 크레딧을 적용.
- 세로나는 친근하고 직설적인 반말, UI·시스템 알림은 존댓말, 물품/안내서는 설명체.
- 변경된 기능의 주의점: 용연향은 알코올 100mL 이상 및 40°C 저온 추출 후 건조·성형. 용담 여과기는 보유 인벤토리 또는 장착 시 내구도 회복. 프린터·용광로의 초과 배출/손실 조건과 캔 전력 4/5/9를 최신 원문으로 교정. 명함 방문 예약, 제거용 복제본 안내 및 디버그 메뉴 신규 대응.
- 원문 불일치: 예약 설명/추가 공급 수량 등은 영문 상세 설명을 반영하고, 중단 사유 및 전용 안내서는 중국어의 추가 설명을 보존. 원문 불변 부분은 중국어와 기존 한국어를 직접 대조했으며 영어/중국어 신규·변경 항목을 함께 확인.
- 실제 인게임 실행이 아닌 정적 검증이다. 원본 및 MentorToSarrona는 변경하지 않는다.
