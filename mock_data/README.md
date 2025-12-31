# Project Volta - Demo Mock Data

AI Co-Scientist 데모 시연을 위한 Mock 데이터 세트입니다.

## 파일 구조

```
mock_data/
├── compounds.json          # 화합물 후보 데이터 (12개 화합물)
├── simulation_stream.json  # 실시간 스트리밍용 순차 데이터 (20개 trial)
├── agent_reports.json      # 에이전트 가설/리포트 데이터 (9개 리포트)
├── terminal_logs.txt       # 터미널 로그 형식 데이터
├── README.md               # 이 파일
└── molecules/              # 3Dmol.js용 분자 구조 파일
    ├── lipf6.mol           # LiPF6 (기준선)
    ├── lifsi.mol           # LiFSI
    ├── litfsi.mol          # LiTFSI
    └── optimal.mol         # 최적 조합 (STAR 후보)
```

## 데이터 설명

### compounds.json
- 12개의 리튬 이온 배터리 전해질 후보 물질
- 각 화합물별 전도도(conductivity), 안정성(stability), 온도 범위, 비용 지수 포함
- `VOLTA-STAR`: 데모 하이라이트용 최적 후보 (Nature Energy 2024 참조)

### simulation_stream.json
- 실시간 시뮬레이션 시각화용 순차 데이터
- 800ms 간격으로 UI에 점진적으로 표시
- 마지막 데이터(Trial 420)에 `highlight: true` 플래그로 강조 표시

### agent_reports.json
- 에이전트의 사고 과정을 보여주는 리포트
- 리포트 타입: status, analysis, hypothesis, simulation, discovery, literature, alert, result, recommendation
- `action_required: true`인 항목은 사용자 승인 필요 (HITL 시연용)

### terminal_logs.txt
- 발표 Part 1용 "텍스트 감옥" 시각화 데이터
- 순수 터미널 로그 형식

### molecules/*.mol
- 3Dmol.js에서 렌더링 가능한 MOL V2000 형식
- 마우스로 회전/확대 가능한 3D 분자 구조

## 사용 예시

### JavaScript에서 데이터 로드
```javascript
// 화합물 데이터 로드
const compounds = await fetch('/mock_data/compounds.json').then(r => r.json());

// 실시간 스트리밍 시뮬레이션
const stream = await fetch('/mock_data/simulation_stream.json').then(r => r.json());
stream.trials.forEach((trial, i) => {
  setTimeout(() => {
    addPointToChart(trial.conductivity, trial.stability);
    if (trial.highlight) showStarMarker();
  }, i * stream.stream_interval_ms);
});

// 3D 분자 구조 렌더링 (3Dmol.js)
const viewer = $3Dmol.createViewer('container');
const molData = await fetch('/mock_data/molecules/optimal.mol').then(r => r.text());
viewer.addModel(molData, 'mol');
viewer.setStyle({}, {stick: {colorscheme: 'Jmol'}});
viewer.zoomTo();
viewer.render();
```

## 주요 수치

| 지표 | 기준선 (LiPF6) | 최적 후보 | 개선율 |
|------|---------------|----------|-------|
| 전도도 | 10.2 mS/cm | 13.8 mS/cm | +35% |
| 안정성 | 45점 | 91점 | +102% |
| 사이클 수명 | ~800회 | 2,000회 | +150% |
| 온도 범위 | -20~60°C | -40~80°C | 확장 |

## 데모 시나리오 흐름

1. **The Problem**: `terminal_logs.txt` 표시 (텍스트만 보이는 한계)
2. **The Build**: Claude Code로 대시보드 생성
3. **The Simulation**: `simulation_stream.json` 순차 재생
4. **The Collaboration**: `agent_reports.json`의 RPT-007 Alert 표시 → 승인
5. **The Result**: `compounds.json`의 VOLTA-STAR 강조 표시
