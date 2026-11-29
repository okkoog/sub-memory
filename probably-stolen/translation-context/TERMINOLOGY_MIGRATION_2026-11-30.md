# 2026-11-30 본편 한국어 용어 기준 전환

- 사용자 지정 기준: Korean Translation (3828896687) v1.0.11, [ko.tsv](../mods/3828896687/Data/ko.tsv) blob `d2d726f85b95713ee9db401747da3c7813b63ce7` 및 ko_hardcoded.tsv.
- 이전 기준 커밋: `724055edafa99004705e001612b6b57197a9beb7`.
- 범위: 지원 중인 CSV 85개, K/is_ 번역 레코드 41,376개. 지원 종료 파일 1개 제외. 수정 59개 CSV, 1,114개 레코드, 신규/삭제 0. 변경 없는 대상 레코드 40,262개.
- 이번 작업은 신규 원문 번역/전수 문맥 재검수가 아니라 기존 한국어 값의 용어 기준 전환이다. 이전 및 새 본편 데이터에서 명칭을 대조하고 동일 대상 표기를 변경하는 규칙을 적용했다. 보안대/보안부, 물 등급과 일반 하수, 모드 고유 아이템의 문맥을 구분하고 조사 교정을 적용했다. 실제 저장본에서 발견한 사건 전표, 보안부 보급 상자·증거물 보관실, 베이스워터 조사를 보정했다. 기준 패치 자체의 이형 표기는 표시명 우선.
- 원래 키, 변수, HTML 태그, 리터럴 줄바꿈, 주요 리소스 참조, CSV 인용부호는 변경 대상에서 제외. 저장된 CSV의 Git diff에서 추가/삭제 각각 1,114줄, 변경 파일 59개 확인. 아래 blob은 실제 저장된 CSV의 식별자다.
- 각 모드별 컨텍스트의 과거 공통 명칭은 최신 [공통 용어집](GLOSSARY.md)보다 우선하지 않는다. Stack Storage의 수납함은 본편 보관함과 별개다.

| CSV | 변경 레코드 | 최종 blob | 컨텍스트 |
|---|---:|---|---|
| ko.csv | 6 | `b679114e25542a7c13bcb832172876c3f3c4f69e` | [기준](mods/Stack_Storage.md) |
| pskb__3828910575.csv | 3 | `81e4a95e0d8b9f3da1e1926ca59f148adcf0c6da` | [기준](mods/Proficiency_System.md) |
| pskb__3828913695.csv | 101 | `918783f75abe54cf033e952c1a66e4f9c6d1f7c8` | [기준](mods/CorpPresence.md) |
| pskb__3828971731.csv | 136 | `8151e2c476b7055b26b76fc07a019a559c411bce` | [기준](mods/Faction_Reputation_Expansion.md) |
| pskb__3829110153.csv | 46 | `6e4833948a8e79b41a9d5bf41daaed1ebbda372c` | [기준](mods/Go_Fishing.md) |
| pskb__3829381036.csv | 23 | `c419f9037f031dd0e74a88dd379b1d53f1f728d3` | [기준](mods/Ember_Protocol.md) |
| pskb__3829409725.csv | 7 | `3781f3bee06acba7f5304f787fa6c46f660bb194` | [기준](mods/Pipette.md) |
| pskb__3829413447.csv | 4 | `01ae35f90ac924025e5878c49dd8cfde6e15de3c` | [기준](mods/PC_Expansion.md) |
| pskb__3829429358.csv | 8 | `09e45397301515bdc285d0d614d19c05d2817edf` | [기준](mods/Night_Auction.md) |
| pskb__3829730904.csv | 16 | `87d7c087d68cf662a437600249bcb305ba685a61` | [기준](mods/Brewing_Expansion.md) |
| pskb__3829957165.csv | 7 | `dc99c7d8ec43f4e474b5ad404757ea58dfe1b125` | [기준](mods/Pen_QoL_Tweaks.md) |
| pskb__3830180473.csv | 3 | `8133b260fd98b80cc6d2b683d048cd469b232da9` | [기준](mods/Better_Item_Tooltips.md) |
| pskb__3830758908.csv | 17 | `07e4e5870bbc14a9fe37e907b99b03f7805e8d19` | [기준](mods/Gabrielle_Workshop.md) |
| pskb__3831025262.csv | 5 | `816e5bb71ca00000d0b341b4a041629a906335ee` | [기준](mods/NicoKobo_Forge.md) |
| pskb__3831045337.csv | 45 | `7dd620f22710c319ce09f04488854e45cf4a8807` | [기준](mods/Mechcore_Protocol.md) |
| pskb__3831429588.csv | 2 | `8df03aa8c1e8a70eec70dd6d7a2239848a8bf688` | [기준](mods/Hydroponic_Auto_Replant.md) |
| pskb__3831439549.csv | 46 | `bd17a56617012da7bb721fd745015eb7c3cbdb7c` | [기준](mods/More_Device_Upgrades.md) |
| pskb__3832077837.csv | 43 | `f5ecb038fd9cc568140c8c434395f655d714164c` | [기준](mods/Vanilla_Chemistry_Expansion.md) |
| pskb__3832503109.csv | 8 | `196d45807733def361f56debf1cda41fb728c568` | [기준](mods/Black_Market_Arsenal.md) |
| pskb__3832840208.csv | 13 | `1cc5e938d9b2af9d33869303cfc24386dfa0a632` | [기준](mods/Tobacco_Expansion.md) |
| pskb__3832941698.csv | 124 | `842bdd9fed4854773b6b4d68a69d54a96cb86bee` | [기준](mods/AI_Emporium.md) |
| pskb__3834071305.csv | 3 | `3713bb20747de55ce3b0216d294eb992cc8bd845` | [기준](mods/Cyber_Fried_Rice.md) |
| pskb__3834513542.csv | 11 | `a0be5792a749896d6165c08786c6c209f76c7d1b` | [기준](mods/Water_Expanded.md) |
| pskb__3834518042.csv | 3 | `5733e5d007ad04aacee56f19cd5b1739c9c48881` | [기준](mods/Better_Merchants.md) |
| pskb__3834518086.csv | 17 | `f6ef9152714e203b6cfb185b3a503ecf99a40397` | [기준](mods/Brewing_Winemaking.md) |
| pskb__3834619049.csv | 20 | `4f6cd4c9acc414660de434c91dba408a620ae3fd` | [기준](mods/Gunsmith_Expansion.md) |
| pskb__3834776998.csv | 19 | `be4f194489211e82e9bf6a07e2bd94d0e86c8a47` | [기준](mods/Wilde_Network_Expansion.md) |
| pskb__3834778779.csv | 5 | `e9acec4f3743defd4ca489bb7083dc446051af3b` | [기준](mods/Deep_Space_Rat_Dairy.md) |
| pskb__3836005870.csv | 3 | `6b60f0a9c1e8e6fcdf7340a5b692c933dd941fe6` | [기준](mods/MyGO.md) |
| pskb__3836614401.csv | 1 | `5073414c69193e6efbf81e2c5965f6cea625c09a` | [기준](mods/Fried_Rice_Girls.md) |
| pskb__3837113302.csv | 7 | `425c3903c03fee008b04e6929134c98cfc8bc45c` | [기준](mods/Snake_Ranch.md) |
| pskb__3837619429.csv | 17 | `3965b686bb5eb283a33e818b97887f6d81188d4b` | [기준](mods/Fence_Case_Expansion.md) |
| pskb__3837983447.csv | 2 | `394e6323b70493fbee4ef657c88a8e8384a87562` | [기준](mods/Storage_Bay_Appearance.md) |
| pskb__3838213378.csv | 8 | `e9037e57a07a3f8cbdf13a89a5bfffe5521c035c` | [기준](mods/Vanilla_Overhaul_Food.md) |
| pskb__3838213447.csv | 1 | `b6f20f8cdb5b6a7f7245d26d2f7fbc59e58bbb9c` | [기준](mods/Vanilla_Overhaul_Farming.md) |
| pskb__3838213526.csv | 1 | `ad87e394fb3f160f0e3289fed6246a5e590136cd` | [기준](mods/Vanilla_Overhaul_Animals.md) |
| pskb__3838213583.csv | 5 | `62ec99e839ef6e947857ab74ec419e9734482680` | [기준](mods/Vanilla_Overhaul_Advanced_Chemistry.md) |
| pskb__3838213636.csv | 2 | `4fced2c524cc420bbc951f6a30d17b676bc2c53e` | [기준](mods/Vanilla_Overhaul_Water.md) |
| pskb__3838213693.csv | 14 | `151cd5591afab2dffee99e1487bd516efa9eb4c5` | [기준](mods/Vanilla_Overhaul_Drinks.md) |
| pskb__3838215260.csv | 2 | `3d497bffdee431a05f5310e0a8e2c9509eb8bb15` | [기준](mods/Vanilla_Overhaul_Trading.md) |
| pskb__3838215296.csv | 4 | `b63b776c9910b5ec05c33685ded9ed46935018a4` | [기준](mods/Vanilla_Overhaul_Storage.md) |
| pskb__3838215334.csv | 3 | `f861bf96633dfa24755fb8f5df78c00422814d5d` | [기준](mods/Vanilla_Overhaul_Customers.md) |
| pskb__3838215373.csv | 1 | `393d4535fdd00bebae4acdcccc40ddef5bdd76eb` | [기준](mods/Vanilla_Overhaul_Neighborhood.md) |
| pskb__3838215414.csv | 5 | `c815a174d18c15e944eba4c9f1a5702c35a762a4` | [기준](mods/Vanilla_Overhaul_Bounties.md) |
| pskb__3838215537.csv | 2 | `1e4e9121f4fe2c61261fca9ac4d75d49b533f05b` | [기준](mods/Vanilla_Overhaul_Velvet_Quay_Collective.md) |
| pskb__3838215593.csv | 1 | `5f113017d975fde69bbb5ba1bea969029b05c1f5` | [기준](mods/Vanilla_Overhaul_Colossus.md) |
| pskb__3838215637.csv | 1 | `59f3849d0937c3b97b02e9eda3beb25209dd2173` | [기준](mods/Vanilla_Overhaul_Brinewake.md) |
| pskb__3838215696.csv | 1 | `8afd509b4b300ca458b2e65af3a4a2785326f343` | [기준](mods/Vanilla_Overhaul_Last_Spring.md) |
| pskb__3838215740.csv | 1 | `440c190cb10666230fa15078450a411da1bc1fea` | [기준](mods/Vanilla_Overhaul_Valveworkers.md) |
| pskb__3838215789.csv | 1 | `fa4f4da9be5af4e6b25002dd29ffe983054a86c4` | [기준](mods/Vanilla_Overhaul_Mercy_Circuit.md) |
| pskb__3838215833.csv | 1 | `42b6e3fc89222def0fbafa22488b0d08ed39f239` | [기준](mods/Vanilla_Overhaul_Glassmarket.md) |
| pskb__3838216859.csv | 3 | `93dce66b6633738b1a6320cdecc65993b1f64479` | [기준](mods/Pen_Integrated_Chip.md) |
| pskb__3838352006.csv | 172 | `0d4800f64acd12fbf6df94fec2d45c36f61a7dde` | [기준](mods/All_Girls.md) |
| pskb__3838460172.csv | 1 | `5fcacb9115e7efd51d9c5429fb382e73d5abc322` | [기준](mods/Probably_Its_MyGO.md) |
| pskb__3838944803.csv | 68 | `9eeea346044c6bae8b347a039886e9bceeb62f61` | [기준](mods/Upper_Levels.md) |
| pskb__3839701139.csv | 9 | `0baf0b9f684ff216616350d5e63896d266225dd4` | [기준](mods/Multi_Outlet_Hopper.md) |
| pskb__3847467464.csv | 23 | `96d62595d4c6a0d168f9d4cc107fa4af4acf4c2f` | [기준](mods/More_Girls.md) |
| pskb__probably_adult_goods.csv | 1 | `942293b13b02f2a3ad8ff8b33d9fdad00d5fe132` | [기준](mods/Probably_Adult_Goods.md) |
| pskb__sarrona_the_dragon.csv | 12 | `06903fe6a5872a21eb7295a05bec6f85b7eddca1` | [기준](mods/SarronaTheDragon.md) |
