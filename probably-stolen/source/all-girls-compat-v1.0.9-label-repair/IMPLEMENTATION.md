# All Girl 호환 패치 v1.0.9 — 라벨 분류 에러 수정

- 기준: 워크샵 3839921110 v1.0.8 DLL, blob 137836d58c35134d2a0ef50741e94747279416f8. 수정본 blob 526e8d8f11b7a34da53694613655a4e289300e3e.
- 기존 액체 36종 / 주괴 6종 복구 유지. 본편 ItemConditionList의 16개 공용 목록에 있는 56개 상태(고유 mech_condition_ 키 49개) 추가 대응. LabelerElement.CreateOptionList의 실제 lookup 14개 분류 및 별도 목록 2개(신선도·모듈) 포함.
- 기존 소유권 추적/Disable 복원 재사용. 정확한 오류 문자열만 매칭. 정상 상태·타 모드 고유 키·실제 수치·세이브 미변경. 기존 루틴 성공 후 해당 키만 독립 준비 스냅샷을 만들고, 실패 시 해당 항목만 재시도. 기존 액체/순도 복구를 새 키 미준비로 차단하지 않음.
- 최신 v1.0.8의 다른 기능을 잃지 않도록 DLL의 기존 IL을 직접 보존·확장. build-label-repair.js는 재현 가능한 바이너리 생성기이며 C# 재컴파일을 수행하지 않았다. 변경: IngotPurityCompatibility.RefreshReady 확장, LiquidNameCompatibility.Refresh의 Pending 순서, set_Pending의 어셈블리 내부 접근성. 다른 메서드 바디/RVA는 유지.
- PE/메타데이터와 새 IL 2,130개 명령, 369개 분기, 스택 검증 통과. 독립 모의 IL 실행으로 56개 상태 복구·언어 갱신·외부 정상값 보존·미준비 키 격리/재시도 4개 시나리오 통과. 최종 DLL은 모의 실행본에서 setter 접근성 비트 1바이트만 변경되었으며 독립 비교 완료. 실제 게임 실행은 이 환경에서 수행하지 않았다.
- 배포: probably-stolen/deliveries/AllGirlsCompat_v1.0.9_AllLabels.zip (ZIP 336072 bytes; 두 항목 CRC32/원본 바이트 대조 완료). 워크샵 미러, 통합 한국어팩, More Girls, 본편 DLL 미변경.
- 사용: 호환 패치 폴더의 DLL 및 manifest 두 파일만 교체. 다른 모드 변경 없음.

## ZIP 무결성
- manifest.xml: 1474 bytes, CRC32 e8193bf3
- AllGirlsKoreanBountiesCompat.dll: 334336 bytes, CRC32 694ff5c9
