# 서큐버스 행상 (Succubus Caravan)

- Workshop `3847140233`, 내부 ID `succubus_caravan`. 번역팩 파일 `Localization/pskb__3847140233.csv`.
- 2026-12-10 / 설치 원본 v1.1.9: 쿠쿠리가 플레이어에게 직접 말할 때 다정한 반말을 쓰고 자칭 ‘언니’를 유지한다. 플레이어 응답, 다른 NPC, 명함 사용 설명과 일반 UI 문구에는 이 규칙을 적용하지 않는다.
- 첫 방문(`CaravanMentor.CreateSupplier`), 전화(`SisterCard.RequestVisit`), 배달(`CaravanLiquid.CollectForDay`), 엔딩(`CaravanEnding.CreateEndingVisitor`)의 존댓말 8줄만 수정했다. 대상 키: `t_45d710dae95f6a4d`, `t_973b8ab202386965`, `t_a41c291479184d22`, `t_a7bfd8f35d5b5bc8`, `t_a86ba288cb4df7db`, `t_ada9a1ae390616fb`, `t_ba058c082b4232fc`, `t_e4e5e764417d5466`. 중국어 대사와 키를 FNV-1a 64비트 해시로 대조해 화자를 확인했다.
- 한국어팩 작업본과 게임 설치본에 직접 적용한 상태. 두 파일의 변경 후 SHA-256 `cf251a5fd5e09721f10beb19e1c822eca970f7ab7aaa145b2726bce5a7beab08`. 백업 파일명 `pskb__3847140233-v1.1.9-before-kukuri-11d9c084.csv`. Steam 재배포 및 사이트 갱신 없음. 다음 배치에서 수정본을 유지할 것.
