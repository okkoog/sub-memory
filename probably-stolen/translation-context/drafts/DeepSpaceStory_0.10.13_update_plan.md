# 2026-12-02 — v0.10.13 translation working notes (NOT RELEASE)

Scope: commit 4bf2fc185b249c36848ded8d906086a08a5491c7.
Title: 비탈레에 오신 것을 환영합니다: 아마도 상층 구역 (欢迎来到 Vitale：可能是上层区).
Internal ID deep_space_story / workshop 3843037096.

Source: Localization/{en,zh}.csv 12 unique keys; TranslatorKit/zh.csv 1904 unique keys, distinct from settings. The DLL contains DeepSpaceStory.VitaleText, LocaleChain, EnabledTranslationMods and vitale.* identifiers. The DLL also includes ReadModFileBytes and ReadModDataFileText identifiers. Actual external translation lookup route remains to be verified before choosing deployment format; no foreign DLL hook will be added to the general pack.
Working draft DeepSpaceStory_0.10.13_working.csv includes 195 story keys. Draft is not deployable or a claim of final dialogue context review.

## Settings drafts (12)
```csv
settings.section,비탈레에 오신 것을 환영합니다: 아마도 상층 구역
settings.retry,정밀 검사기 재시도 허용
settings.retry_help,기본 주파수 조정 검사는 한 번만 시도할 수 있습니다. 이 옵션을 켜면 실패 후 재검사할 수 있으며 끄면 기본 난이도로 진행합니다.
settings.wave,파형 검사 추가 허용 범위
settings.wave_help,"녹색 성공 범위를 바깥쪽으로 넓힙니다. 0%는 기존 범위, 100%는 파형 영역 전체입니다. 난이도가 크게 낮아지며 다음 검사 시작 시 적용됩니다."
settings.speed,게임 속도 2배
settings.speed_help,"영업, 캐릭터 이동 및 장치 작동 속도를 높입니다. 대사 표시, 자동 진행 및 타자기 효과는 기존 속도를 유지합니다."
settings.portraits,캐릭터 일러스트 교체 모드 연동
settings.portrait_source,일러스트 모드 ID (공란이면 자동 선택)
settings.report,로컬 오류 보고 및 진단 로그
settings.reputation,비탈레 평판 최대치로 채우기 (평상시 사용 비권장)
settings.reputation_help,게임 균형에 큰 영향을 줍니다. 이후 막에서 되돌릴 수 없는 지점에 대비한 비상 수단으로 사용하세요.
```

## Faction Reputation Expansion 1.6.2 — five changed source keys, draft
```csv
fre.reputation_0_0_1_2_the_final_40_of_the_daily_91da3bb4,"현재 평판 {0:0.##}     {1}     {2}\n평판 100 이상에서는 거래 평판 획득량이 절반으로 줄고 세력별로 하루 최대 6점까지 증가합니다. 일반 평판은 의뢰 단계 제한에 걸리면 최대 10점까지 적립되며 의뢰 완료 후 돌려받습니다."
fre.reputation_0_0_200_1_2_304f2285,현재 평판 {0:0.##}/{3}   ·   {1}\n{2}
fre.today_s_trade_reputation_0_0_1_0_final_40_of_753a5a82,오늘 거래 평판 {0:0.##} / {1:0}
fre.daily_trade_reputation_cap_6_default_49e7fe32,일일 거래 평판 상한
fre.enter_a_number_then_click_apply_the_five_ori_a01047e9,기존 다섯 세력과 신생은 각각 일일 거래 평판 한도 6점을 가집니다. 평판 100 이상에서 얻는 거래 평판만 이 한도에 포함됩니다.
```

## Snake Ranch 0.8.0 — three new source keys, draft
```csv
mating_blocked_neutered,중성화된 개체는 번식할 수 없습니다.
compat_known_overlap,기능 중복이 알려진 모드를 감지했습니다: {0}. 테스트 전에 저장 파일을 백업하세요. 해당 모드는 자동으로 비활성화하지 않습니다.
panel_gestation_eggs,이번 산란에서 아직 낳지 않은 알 {0}개
```

These drafts are not release data. Existing pack untouched. Remaining story keys: 1709. Full context/format QA, integration, packaging and batch delivery remain open.
