# 다음 성과물 후보 (2026-12-28)

필드원랩 이름으로 새로 만들 수 있는 작은 공개 도구·예제. 원칙: 공개 자료·공개 알고리즘·오픈소스만 쓰고, 고객 자료와 비공개 자료는 쓰지 않는다. 각 후보는 만든 뒤 `works.json` 에 한 항목으로 더한다.
라이선스는 2026-12-28 GitHub API 로 확인한 값. 「우리 코드」는 직접 작성, 벤치마킹 대상은 **읽고 비교만** 하며 코드를 복사하지 않는다(쓰려면 라이선스 고지 포함).

| # | 후보 | 분야 | 벤치마킹할 오픈소스(라이선스) | 공개 자료만? | 크기 | 메모 |
|---|---|---|---|---|---|---|
| 1 | **[구현: fieldonelab/kr-smallbiz-utils]** 사업자등록번호 검증 + 한국 공휴일 예제 | SW 개발 | `vacanza/holidays` (MIT), `usingsky/korean_lunar_calendar_py` (MIT) | 예. 사업자번호 검증은 공개된 체크 숫자 규칙, 공휴일은 공공데이터포털 「특일 정보」 공개 API(이용약관 확인 필요) | 작음(0.5~1일) | 라이브러리가 아니라 「소규모 사업자용 예제」로 위치. 실제 번호·고객 데이터 없이 가짜 값으로만 시험 |
| 2 | **[구현: fieldonelab/analysis-postprocess-tools]** 공학 해석 후처리 스크립트 모음 | 공학 해석 | `pyvista/pyvista` (MIT), `nschloe/meshio` (MIT) | 예. simulation-cases 의 공개 결과로 시연. 참고: `fluiddyn/fluidfoam` 은 GPL-3.0 이라 **코드를 가져오지 않고** 비교만 | 중간(2~3일) | 힘계수 그래프, 단면 그림, 결과 요약표를 한 번에. simulation-cases 와 같은 라이선스(코드 MIT·그림 CC BY) |
| 3 | **[구현: fieldonelab/local-llm-redaction-demo]** 로컬 LLM + 개인정보 가림 처리 데모 | AI 솔루션 | `microsoft/presidio` (MIT), `ggml-org/llama.cpp` (MIT), `ollama/ollama` (MIT) | 예. 가짜 이름·번호가 든 합성 문서로만 시연. 모델 가중치 라이선스는 모델마다 달라 사용 전 확인 | 중간(3~4일) | 「자료가 PC 밖으로 나가지 않는다」는 장부의 원칙과 연결. 한국어 가림 규칙은 정규식 기반이라 한계를 README 에 명시 |
| 4 | **[구현: fieldonelab/vehicle-dynamics-examples]** 차량 동역학 1/4 차량 모델 예제 | 공학 해석(동역학) | `scipy/scipy` (BSD-3), `python-control/python-control` (BSD-3), `projectchrono/chrono` (BSD-3, 다물체 비교용) | 예. 교과서에 공개된 2자유도 운동방정식과 임의 값 변수만(실제 차량 제원 없음) | 작음~중간(1~2일) | 주파수 응답·단차 응답 그림. 동역학 해석 용역의 견본. 비공개 자료·특정 차량 제원 사용 금지 |
| 5 | **[구현: fieldonelab/control-estimation-examples]** PID·칼만 필터 시뮬레이션과 튜닝 리포트 | 공학 해석(제어) | `python-control/python-control` (BSD-3), `rlabbe/filterpy` (MIT), `m-lundberg/simple-pid` (MIT) | 예. 공개 문헌의 튜닝 규칙·칼만 식, 임의 단위의 예시 공정 | 중간 | 비교만 하고 코드는 새로 작성 |
| 6 | **[구현: fieldonelab/invoice-csv-tidy]** 견적서·세금계산서 CSV 정리·점검 | SW 개발(업무 자동화) | `wireservice/csvkit` (MIT), `petl-developers/petl` (MIT) | 예. 가짜 상호·번호·금액만 | 작음~중간 | 표준 라이브러리만 사용 |
| 7 | **[구현: fieldonelab/fem-verification-notes]** CalculiX 해석 검증 노트(외팔보·구멍 뚫린 판) | 공학 해석 | CalculiX(GPL-2, 실행만), gmsh(GPL-2.0+, 실행만), `FEniCS/dolfinx`(LGPL-3.0, 비교만) | 예. 교과서 해석해만 | 중간 | 해석기를 설치해 돌리는 CI |
| 8 | **[구현: fieldonelab/sensor-anomaly-examples]** 센서 시계열 이상 탐지 | AI 솔루션 | `scikit-learn/scikit-learn`(BSD-3, 기준선), 자료: UCI 유압 시험대(CC BY 4.0). `waico/SKAB`(GPL-3.0)는 자료 라이선스 때문에 제외 | 예. 공개 자료·출처 표시 | 중간 | 밸브를 못 찾는 한계까지 기록 |

## 우선순위 제안

1 → 4 → 2 → 3. 작고 공개 자료만 쓰는 것부터. 3번은 모델 라이선스 확인과 한계 기술에 시간이 들어 마지막.

## 공개 전 점검(모든 후보 공통)

- 사용한 외부 코드·자료의 라이선스 고지 포함, 복사한 코드 없음 확인.
- 성과 수치는 직접 돌려 확인한 값만, 고객사·실적 문구 없음.
- 개인 계정·개인 이름 연결 없음, 비공개 자료 없음.
