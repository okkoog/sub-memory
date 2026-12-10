# 회랑 RPG Girls (RPG_Girls)

- 원본 식별자: `corridor_online`, Workshop `3853334708`. 설치본 v0.6.1, 한국어팩 v0.9.83에서 번역 반영.
- 2026-12-10 (KST): 사용자 요청으로 **사이트의 공개 번역 지원 목록에서만 임시로 제외**. Steam 또는 게임 설치본의 파일과 한국어팩 CSV는 변경하지 않음. 창작마당 페이지에 접근되지 않았으며 이유는 확인되지 않음. 이미지 추가 작업은 중단 상태.
- 사이트 버전 187 (`0af69898ab514be8dfceb056513f741652fe0223`) 배포 후 공개 목록과 제보 목록에서 제외 확인. 기존 소개는 사이트 소스의 `unlisted-mod-guides.json`, 번역 이력은 `history.json`, 원본 v0.6.1 표기는 기존 버전 파일에 보존.
- 재등재 요청이 오면 창작마당 ID와 설치본을 대조하고 `source.md` 신규 콘텐츠 → 탐사·원정에 기존 항목을 복구한 뒤 보관 소개를 `mod-guides.json`으로 복원한다. 기존 번역과 이력을 다시 만들거나 중복 등록하지 않는다.

## v0.6.1 로컬 안내서 한글화

- 사용자 요청으로 Steam 설치본 `Books/corridor_manual.json` 한 파일에만 `locales`의 `ko` 및 7페이지 공통·개별 표시 문구 87개의 `translations.ko` 추가. 영어·중국어와 레이아웃·ID는 변경하지 않음. 번역팩 CSV·DLL·사이트에는 변경 없음.
- 본편 `PaperUI.ResolveText`는 현재 언어(`ko`)의 `translations` 값을 읽는다. 저장 후 JSON 및 원본 보존을 재검증했으며 게임 화면은 미확인.
- 원본 백업 `corridor_manual-v0.6.1-before-ko-452a7bc5.json` (크로 PC 다운로드 폴더). 수정본 SHA-256: `f0d002ddbed73953a670455293bd866cc2bfba2f4c623bd8aa8f64dd53382f20`.
