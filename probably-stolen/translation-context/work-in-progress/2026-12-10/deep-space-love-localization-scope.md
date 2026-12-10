# 심우주 연애 (深空之恋：可能是真爱) v2.1.0 번역 가능 범위

- 2026-12-10 Steam 설치본 3829938658, manifest ID `shepherd.deepspacelove`. 우리 작업본에 개별 번역 CSV가 없다. 원본 `en/zh/ru.csv`는 동일 키 1,284개, 공백 값 0개.
- `DeepSpaceLove.Official.dll`의 `StoryLocalization.Text`는 중국어가 아닌 언어에서 카탈로그의 원문→키를 찾아 `ModHelper.GetLocalized`에 모드 ID와 키를 넘긴다. 이 경로는 한국어팩으로 대응할 수 있다. 내장 카탈로그 1,303줄 중 `dsl.story.1284`~`dsl.story.1302` 19개는 원본 CSV 셋 모두에 없지만 중국어 원문은 카탈로그에 있다. 작업 시 별도 후보로 추적하고 화면별 사용을 확인한다.
- `DeepSpaceLove.Alice.dll`의 별도 `StoryLocalization.Text`는 인수를 그대로 반환(`ldarg.0; ret`)한다. 앨리스 JSON 대사는 이 경로에서 CSV 조회가 되지 않아 현재 번역팩만으로 전부 덮을 수 없다. 일기 JSON 제목·쪽 이름도 카탈로그와 직접 일치하는 키가 확인되지 않았다. 전체 번역을 원하면 해당 표시 경로에 대해 모더의 로컬키 지원이 필요하다.
- 이번 작업은 가능 여부 확인만. 파일 수정, 게임 실행, 모더 연락은 하지 않았다. [Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3829938658) 설명은 콘텐츠 경고 화면만 노출되어 설치본과 DLL 정적 분석을 근거로 삼았다.
