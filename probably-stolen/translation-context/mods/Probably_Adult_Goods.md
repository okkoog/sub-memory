# Probably Adult Goods — 아마도 성인용품

> **2026-11-30 용어 기준 전환:** Korean Translation (3828896687) v1.0.11 기준 [공통 용어집](../GLOSSARY.md) 및 [전환 기록](../TERMINOLOGY_MIGRATION_2026-11-30.md)이 아래 과거 공통 표기보다 우선한다. 기존 번역 1키 변경; 최종 한국어 blob `942293b13b02f2a3ad8ff8b33d9fdad00d5fe132`. 모드 고유 명칭 및 기존 문맥 규칙은 유지한다.


- 원본: `local-mods/TentacleMod/Probably Adult Goods 1532 v1.1.4`, Nexus 1532, 내부 ID `probably_adult_goods`. 이전 Workshop ID 3842259965와 동일한 내부 ID이므로 동시에 활성화하지 않는다.
- 1.1.1과 1.1.4 원본의 en/zh 내장 CSV는 바이트 단위 동일(각 181키). 1.1.4 수정본은 기존 181개 한국어 값을 이관하고 표시용 신규 키 15개를 추가한다. 총 196키. 기존 값의 전면 재번역/의미 재검수 작업이 아니라 통합팩 이관이다.
- 통합팩: `번역 모드/Localization/pskb__probably_adult_goods.csv`, M|probably_adult_goods 및 K|키 규격. 모드 자체에 한국어 CSV 또는 한국어 내장 리소스를 넣지 않는다.
- DLL 수정본: `local-mods/TentacleMod번역/Probably Adult Goods 1532 v1.1.4`. 기존 원본/번역본을 보존한다. 공식 ModHelper.GetLocalized를 통해 표시용 문자열을 조회하며 en/zh fallback 추가. 설정 카테고리는 Init에서 원문 fallback을 사용하고 OnModAssetsLoaded에서 표시용 Section만 갱신한다. 번역팩 등록 순서 차이에 대응하기 위해 해당 팩의 자체 카탈로그에서 카테고리 및 모드 이름 값을 보조 조회한다. 한국어팩 DLL 후킹 추가 없음.
- 검증: 원본 375개 메서드 중 6개 수정, 369개 동일, 보조 메서드 4개 추가. 표시 문자열 14곳과 설정 카테고리 4곳. 비번역 리소스 56개 해시 동일, 원문 en/zh에만 신규 키 15개 추가. 내부 태그와 데이터 파일명 보존. 정적 검증 및 ZIP 검증 통과, 실제 게임 실행은 하지 않음.
- 신규 표기: 고순도/초고순도, 금속 주괴, 폐금속, 금속 나사, 초첨단 전자 부품, 환룡 진열함, 추가 콘텐츠. 기존 CSV의 수집장 명칭은 이관 범위에서 유지됨.
- 원본 DLL SHA256 9d929e789a36a6df82a92620e005551fa00ebf558d87a3c559932db82585d080, 수정 DLL SHA256 b224c5aaf57d74616770f677068098868e9cdac610e4640d83030c0504d6e8c3, 카탈로그 SHA256 7035ccce100679fef1c02c7df5442b16d0a97c49489bf00e17bfdc86e3845547. 근거: 8e505ddd7dcd09a24c26bc73d9f83f7bcf3c0cb1 및 수정본 폴더 LOCALIZATION_BRIDGE_AUDIT.json.
