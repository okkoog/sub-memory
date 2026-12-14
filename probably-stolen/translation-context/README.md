# Probably Translated — 번역 컨텍스트 인벤토리

이 문서는 한국어팩 번역 작업의 시작점이다. 기준 시점: 2026-11-30. 런타임에 읽는 파일이 아니라 번역 작업자가 참조하는 자료다.

## 최신 본편 용어 기준
Korean Translation (워크샵 3828896687) v1.0.11의 `Data/ko.tsv`, `Data/ko_hardcoded.tsv`를 우선 적용한다. [공통 용어집](GLOSSARY.md)의 2026-11-30 변경표 및 [전환 기록](TERMINOLOGY_MIGRATION_2026-11-30.md)을 참조한다. 아래 모드별 문서의 과거 표기·검수 기록은 역사적 기록이며 최신 공통 용어를 덮어쓸 수 없다.

## 매 작업 시작 절차 (필수)

1. 저장소 최상단 AGENTS.md와 이 문서, [공통 번역 규칙](COMMON_RULES.md), [게임 공통 용어집](GLOSSARY.md)을 읽는다.
2. 이번 작업 대상 모드의 내부 ID 및 워크샵 ID를 manifest.xml과 기존 번역 파일에서 확인한다. 아래 모드별 컨텍스트를 읽는다. 문서가 없는 모드는 원문·기존 번역에서 관련 규칙을 먼저 도출한다.
3. [기존 번역키 대조 규칙](../LOCALIZATION_AUDIT_RULES.md)도 확인한다. 단, 최신 사용자 지시 및 공통 완료 게이트에 우선권이 있다.
4. 최신 mods 미러와 직전 원문, 실제 번역 모드/Localization 데이터의 차이를 비교한다. mods/3834117650은 배포본 미러이므로 번역 작업의 수정 대상인 번역 모드와 혼동하지 않는다.
5. 각 원문을 직접 읽고 인물·상황·고유명사·시간/진행 분기에 따라 번역한다. 번역 일괄 자동 생성 금지. 프로그램으로 비교, 추출, 포맷 검증하는 것은 허용한다.
6. [공통 번역 규칙](COMMON_RULES.md)의 의미·문맥 검증 절차와 완료 게이트를 모두 적용한다. 기존 번역과 과거 완료 기록을 정확성의 증거로 간주하지 않는다. 기능·UI·아이템·설명서·대사·공유 키를 교차 검증하고 업데이트로 영향받는 기존 문구까지 확인한다. 발견한 위반 사항은 해당 작업 내에서 수정한 뒤 최종 파일의 의미·문맥과 기술적 무결성을 각각 다시 검증한다. 검수 완료 이전에 최종 CSV를 지정 폴더에 반영하거나 완료로 표시하지 않는다. 신규 확정 기준과 근거를 기록한다.

## 모드별 컨텍스트

| 모드 | 내부 ID / 워크샵 ID | 문서 |
|---|---|---|
| More Girls | more_girls / 3847467464 | [More Girls](mods/More_Girls.md) |
| Snake Ranch v0.8.0 | snake_ranch / 3837113302 | [Snake Ranch](mods/Snake_Ranch.md) |
| Proficiency System | prof.system / 3828910575 | [Proficiency System](mods/Proficiency_System.md) |
| Stack Storage | 3829085054 | [Stack Storage](mods/Stack_Storage.md) |
| AI Emporium | ai.emporium / 3832941698 | [AI Emporium](mods/AI_Emporium.md) |
| Dr. Jackson's Shop Stock Manager | mokap.jackson_shop_pages / 3831077199 | [Dr. Jackson](mods/Dr_Jackson.md) |

| MyGO!!!!! Character Expansion | mygo_expansion_dev / 3836005870 | [MyGO](mods/MyGO.md) |

| 셔터 이벤트 | 3829019153 | [Shutter Events](mods/Shutter_Events.md) |
| 금속 주괴 냉장고 확장 | 3835275628 | [Fridge Ingot Upgrade](mods/Fridge_Ingot_Upgrade.md) |
| 종자 보관함 | 3842724162 | [Seed Archive](mods/Seed_Archive.md) |
| 자가학습 강화기 | 3828925546 | [Self Learning Reinforcer](mods/Self_Learning_Reinforcer.md) |

| 실험용 피펫 | 3829409725 | [Pipette](mods/Pipette.md) |
| 폐품 수집 도구 업그레이드 | 3829922293 | [Scavenging Tool Upgrades](mods/Scavenging_Tool_Upgrades.md) |
| 물품 상세 정보 개선 | 3830180473 | [Better Item Tooltips](mods/Better_Item_Tooltips.md) |
| 쥐 정보 표시 개선 | 3835385518 | [Rat Lens](mods/Rat_Lens.md) |
| 보관 구역 외형 변경 | 3837983447 | [Storage Bay Appearance](mods/Storage_Bay_Appearance.md) |

| Vanilla Overhaul - Drinks | 3838213693 | [Vanilla Overhaul Drinks](mods/Vanilla_Overhaul_Drinks.md) |
| NicoKobo Forge | 3831025262 | [NicoKobo Forge](mods/NicoKobo_Forge.md) |
| 동방 음악 팩 | 3831752512 | [Touhou Cassette Pack](mods/Touhou_Cassette_Pack.md) |
| 신문 자동 폐기 | 3832253334 | [Read and Recycle](mods/Read_and_Recycle.md) |
| 투영기 전시 공간 | 3837855513 | [Projector Showcase](mods/Projector_Showcase.md) |
| Vanilla Overhaul - Machines | 3838213739 | [Vanilla Overhaul Machines](mods/Vanilla_Overhaul_Machines.md) |
| 자동 양어장 | 3846285252 | [Auto Fish Farm](mods/Auto_Fish_Farm.md) |
| 쥐 우유·치즈 확장 v1.3.0 | rat_milk_cheese / 3834778779 | [Deep Space Rat Dairy](mods/Deep_Space_Rat_Dairy.md) |
| Probably It's MyGO!!!!! | 3838460172 | [Probably Its MyGO](mods/Probably_Its_MyGO.md) |
| 다중 배출 호퍼 | 3839701139 | [Multi Outlet Hopper](mods/Multi_Outlet_Hopper.md) |

| Vanilla Overhaul - Food | 3838213378 | [Vanilla Overhaul Food](mods/Vanilla_Overhaul_Food.md) |
| 가브리엘 작업장 | 3830758908 | [Gabrielle Workshop](mods/Gabrielle_Workshop.md) |

| Vanilla Overhaul - Bounties | 3838215414 | [Bounties](mods/Vanilla_Overhaul_Bounties.md) |
| 담배 확장 | 3832840208 | [Tobacco Expansion](mods/Tobacco_Expansion.md) |
| 낚시 요리 확장 | 3830031787 | [Fishing Cuisine Expansion](mods/Fishing_Cuisine_Expansion.md) |

| Go Fishing | ps-fishing-gameplay / 3829110153 | [Go Fishing](mods/Go_Fishing.md) |

| Reputation Pop v1.1.0 | 3829053332 | [Reputation Pop](mods/Reputation_Pop.md) |
| Vanilla Overhaul - Farming v0.6.3 | 3838213447 | [Vanilla Overhaul Farming](mods/Vanilla_Overhaul_Farming.md) |
| Vanilla Overhaul - Trading v0.6.6 | 3838215260 | [Vanilla Overhaul Trading](mods/Vanilla_Overhaul_Trading.md) |
| Vanilla Overhaul - Neighborhood v0.6.5 | 3838215373 | [Vanilla Overhaul Neighborhood](mods/Vanilla_Overhaul_Neighborhood.md) |
| Pen Integrated Chip v0.7.0 | 3838216859 | [Pen Integrated Chip](mods/Pen_Integrated_Chip.md) |
| Pen Request UI v1.1.1 | 3843488628 | [Pen Request UI](mods/Pen_Request_UI.md) |
| PC Expansion v1.5.6 | 3829413447 | [PC Expansion](mods/PC_Expansion.md) |
| Brewing Expansion v3.6.8.7 | 3829730904 | [Brewing Expansion](mods/Brewing_Expansion.md) |

| 기업 확장 v1.3.4 | CorpPresence / 3828913695 | [CorpPresence](mods/CorpPresence.md) |
| 세력 평판 확장 v1.6.2 | faction_reputation_expansion / 3828971731 | [Faction Reputation Expansion](mods/Faction_Reputation_Expansion.md) |

| 기계핵 프로토콜: 오그 승천 v1.0.12 | nicokobo.mechcore_protocol / 3831045337 | [기계핵 프로토콜: 오그 승천](mods/Mechcore_Protocol.md) |
| 장치 업그레이드 추가 v1.9.111 | more_device_upgrades / 3831439549 | [장치 업그레이드 추가](mods/More_Device_Upgrades.md) |
| 잿불 프로토콜 v2.1.10 | echo_protocol / 3829381036 | [잿불 프로토콜](mods/Ember_Protocol.md) |
| 야간 경매 v2.1.11 | xiaowo_night_auction / 3829429358 | [야간 경매](mods/Night_Auction.md) |
| Pen 편의 기능 개선 v1.2.1 | Pen_mod_QoL_Tweaks / 3829957165 | [Pen 편의 기능 개선](mods/Pen_QoL_Tweaks.md) |

| 화학 확장 v1.11.1 | vanilla_chem_ext / 3832077837 | [화학 확장](mods/Vanilla_Chemistry_Expansion.md) |
| 요리 확장 (Probably Delicious) v0.11.39 | snack_lab.sausage_grill / 3848647497 | [Probably Delicious](mods/Probably_Delicious.md) |
| 새벽: 바닐라 확장 (Dawn: Vanilla Expansion) v0.2.79 | basic_brewing_expansion / 3846699585 | [Dawn: Vanilla Expansion](mods/Dawn_Vanilla_Expansion.md) |
| 사이버 볶음밥 v0.5.25 | cyber_fried_rice / 3834071305 | [사이버 볶음밥](mods/Cyber_Fried_Rice.md) |
| 바닐라 오버홀 - 건스미스 (Vanilla Overhaul - Gunsmith) v3.0.1 | gunsmith_expansion / 3834619049 | [바닐라 오버홀 - 건스미스](mods/Gunsmith_Expansion.md) |
| 감정 확장 v0.9.3 | ryohto.appraisal-buyout / 3834694965 | [감정 확장](mods/Appraisal_Buyout.md) |
| 감정+ (Appraiser+) v1.1.8 | appraiser_plus / 3843582575 | [감정+](mods/Appraiser_Plus.md) |
| 와이프 바 v1.0.1 | egirl_bar / 3834908067 | [와이프 바](mods/Waifu_Bar.md) |
| Vanilla Overhaul - Storage v0.6.5 | vanilla_overhaul_storage / 3838215296 | [Vanilla Overhaul - Storage](mods/Vanilla_Overhaul_Storage.md) |
| Vanilla Overhaul - Velvet Quay Collective v0.6.4 | vanilla_overhaul_faction_velvet_quay / 3838215537 | [Vanilla Overhaul - Velvet Quay Collective](mods/Vanilla_Overhaul_Velvet_Quay_Collective.md) |
| 물 확장 v1.2.0 | water_expansion / 3834513542 | [물 확장](mods/Water_Expanded.md) |

| Vanilla Overhaul - Animals v0.6.7 | vanilla_overhaul_animals / 3838213526 | [Vanilla Overhaul - Animals](mods/Vanilla_Overhaul_Animals.md) |
| 상층 구역 v0.9.34.1 | upper_levels / 3838944803 | [Upper Levels](mods/Upper_Levels.md) |

| Madoka Story v0.5.2 | local.madoka_story / 3833572288 | [Madoka Story](mods/Madoka_Story.md) |
| Kessoku Band v0.2.3 | local.kessoku_band / 3833616855 | [Kessoku Band](mods/Kessoku_Band.md) |
| Backpack Hook v1.0.3 | 3837866000 | [Backpack Hook](mods/Backpack_Hook.md) |
| All Girls v0.5.0 | all_girls / 3838352006 | [All Girls](mods/All_Girls.md) |

| Black Market Arsenal v0.3.0 | 3832503109 | [Black Market Arsenal v0.3.0](mods/Black_Market_Arsenal.md) |
| Better Merchants v2.0.4 | 3834518042 | [Better Merchants v2.0.4](mods/Better_Merchants.md) |
| Brewing & Winemaking v1.2.0 | 3834518086 | [Brewing & Winemaking v1.2.0](mods/Brewing_Winemaking.md) |
| Wilde Network Expansion v1.4.22 | 3834776998 | [Wilde Network Expansion v1.4.22](mods/Wilde_Network_Expansion.md) |
| Extended Appraisals v0.3.11 | 3836549936 | [Extended Appraisals v0.3.11](mods/Extended_Appraisals.md) |
| Fried Rice Girls v0.1.1 | 3836614401 | [Fried Rice Girls v0.1.1](mods/Fried_Rice_Girls.md) |
| Fence Case Expansion v0.1.0 | 3837619429 | [Fence Case Expansion v0.1.0](mods/Fence_Case_Expansion.md) |
| Vanilla Overhaul - Advanced Chemistry v0.6.5 | 3838213583 | [Vanilla Overhaul - Advanced Chemistry v0.6.5](mods/Vanilla_Overhaul_Advanced_Chemistry.md) |
| Vanilla Overhaul - Water v0.6.3 | 3838213636 | [Vanilla Overhaul - Water v0.6.3](mods/Vanilla_Overhaul_Water.md) |
| Vanilla Overhaul - Customers v0.6.4 | 3838215334 | [Vanilla Overhaul - Customers v0.6.4](mods/Vanilla_Overhaul_Customers.md) |
| Vanilla Overhaul - Colossus Dock Cooperative v0.6.5 | 3838215593 | [Vanilla Overhaul - Colossus Dock Cooperative v0.6.5](mods/Vanilla_Overhaul_Colossus.md) |
| Vanilla Overhaul - Brinewake Free Fleet v0.6.5 | 3838215637 | [Vanilla Overhaul - Brinewake Free Fleet v0.6.5](mods/Vanilla_Overhaul_Brinewake.md) |
| Vanilla Overhaul - Order of the Last Spring v0.6.5 | 3838215696 | [Vanilla Overhaul - Order of the Last Spring v0.6.5](mods/Vanilla_Overhaul_Last_Spring.md) |
| Vanilla Overhaul - Valveworkers Union v0.6.5 | 3838215740 | [Vanilla Overhaul - Valveworkers Union v0.6.5](mods/Vanilla_Overhaul_Valveworkers.md) |
| Vanilla Overhaul - Mercy Circuit v0.6.5 | 3838215789 | [Vanilla Overhaul - Mercy Circuit v0.6.5](mods/Vanilla_Overhaul_Mercy_Circuit.md) |
| Vanilla Overhaul - Glassmarket Exchange v0.6.5 | 3838215833 | [Vanilla Overhaul - Glassmarket Exchange v0.6.5](mods/Vanilla_Overhaul_Glassmarket.md) |
| Hydroponic Auto Replant v0.2.0 | 3831429588 | [Hydroponic Auto Replant v0.2.0](mods/Hydroponic_Auto_Replant.md) |
| Composter v1.0.2 | 3844184685 | [Composter v1.0.2](mods/Composter.md) |

| SarronaTheDragon v0.9.16 | sarrona_the_dragon / 로컬(Nexus) | [SarronaTheDragon](mods/SarronaTheDragon.md) |

| 정수탑 v0.5.4 | purify_tower / 3834509812 | [Water Tower](mods/Water_Tower.md) |
| 택갈이 모드(임시명) v0.29.4 | cigarette_repair / 3835603083 | [Probably Forged](mods/Probably_Forged.md) |

| 자판기 자동화 v1.1.3 | vending_automation / 3834513599 | [자판기 자동화](mods/Automated_Vending.md) |
| 수경재배 자동화 v1.2.9 | hydroponics_expansion / 3834513637 | [수경재배 자동화](mods/Grow_Rack.md) |
| 행운의 수족관 v2.0.3 | fortune_aquarium / 3834518140 | [행운의 수족관](mods/Fortune_Aquarium.md) |
| 통합 교통 허브 v1.0.2 | unified_transit_hub / 3836809715 | [통합 교통 허브](mods/Unified_Transit_Hub.md) |

| 정수탑 Plus v1.1.9 | water_tower_plus / 3841871915 | [정수탑 Plus](mods/Water_Tower_Plus.md) |
| 선도야사 제어 프레임워크 v2.14.36 | yg_regulars / 3845197390 | [선도야사 제어 프레임워크](mods/Immortal_Night_Bazaar_Core.md) |
| 특허 의약품 제작 및 인증 v2026.11.29.2 | MedicineCraftingbyKuon / 3847108241 | [특허 의약품 제작 및 인증](mods/Patent_Medicine_Crafting.md) |

| 심우주 취업 지도 v1.2.0 | starport.quartet / 3845662029 | [심우주 취업 지도](mods/Starport_Quartet.md) |

| 비탈레에 오신 것을 환영합니다: 아마도 상층 구역 v0.10.13 | deep_space_story / 3843037096 | [DeepSpaceStory](mods/DeepSpaceStory.md) |

| 대형 항온 와인 저장고 v1.6.7 | everglint_thermo_cellar / 3842724410 | [Thermo Cellar](mods/Thermo_Cellar.md) |
| 무기 조립대 v1.0.0 | weapon_assembly_station / 3849027929 | [Weapon Assembly Station](mods/Weapon_Assembly_Station.md) |

| 인력 파견 (Probably Hired) v1.0.0 | wilde_human_mod / 로컬(Nexus) | [인력 파견 (Probably Hired)](mods/Probably_Hired.md) |
| 성매매 사업 (Probably a Pimp) v1.0.0 | probably_pimp / 로컬(Nexus) | [성매매 사업 (Probably a Pimp)](mods/Probably_Pimp.md) |

## 유지보수

- 초기 및 추가 컨텍스트는 현재 저장소 한국어 CSV에서 직접 확인한 표기와 예시를 기반으로 작성했다. 모든 문구의 의미 검수를 완료했다는 의미는 아니다.
- 새 모드의 번역이 시작될 때 해당 모드 문서를 만든다. 기존 모드 규칙에 필요한 사실만 추가한다.
- 규칙은 장황한 전체 번역문 복제 대신 핵심 용어, 근거 키, 말투와 분기, 예외, 미검증 항목을 담는다.
- 명칭 변경·사용자 정정은 근거와 날짜를 적고 기존 문서의 충돌하는 항목을 교체한다.
- 지원 종료: Eleanor Story Expand (3834588749), Scrapyard Expansion (3840982832)은 자체 한국어 제공에 따라 재등록하지 않는다. 사용자가 지원 재개를 지시하면 예외.
- More Girls의 구 워크샵 ID 3838820208을 신규 3847467464와 혼용하지 않는다. JSON 가이드북은 All Girls 호환 모드에서 별도 대응한다.
