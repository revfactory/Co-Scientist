// Project Volta - AI Co-Scientist Dashboard
// Main Application Logic

// ============================================================
// Data
// ============================================================

const compounds = [
  { id: "VOLTA-001", name: "LiPF6-EC/DMC", formula: "LiPF6 + EC/DMC", conductivity: 10.2, stability: 45, status: "baseline" },
  { id: "VOLTA-002", name: "LiFSI-EMC", formula: "LiFSI + EMC", conductivity: 11.5, stability: 62, status: "promising" },
  { id: "VOLTA-003", name: "LiTFSI-DOL/DME", formula: "LiTFSI + DOL/DME", conductivity: 8.7, stability: 71, status: "promising" },
  { id: "VOLTA-004", name: "LiBOB-GBL", formula: "LiBOB + GBL", conductivity: 6.3, stability: 85, status: "stable" },
  { id: "VOLTA-005", name: "LiDFOB-FEC/EMC", formula: "LiDFOB + FEC/EMC", conductivity: 9.8, stability: 78, status: "candidate" },
  { id: "VOLTA-006", name: "LiFSI-DMC/FEC", formula: "LiFSI + DMC/FEC", conductivity: 12.1, stability: 68, status: "promising" },
  { id: "VOLTA-STAR", name: "LiFSI-FEC/EMC + Additive-A", formula: "LiFSI + FEC/EMC + A(2%)", conductivity: 13.8, stability: 91, status: "optimal" }
];

const simulationTrials = [
  { trial_id: 401, compound: "LiPF6-EC/PC", conductivity: 9.8, stability: 42 },
  { trial_id: 402, compound: "LiPF6-EC/DMC", conductivity: 10.2, stability: 45 },
  { trial_id: 403, compound: "LiFSI-EMC", conductivity: 11.5, stability: 62 },
  { trial_id: 404, compound: "LiClO4-EC", conductivity: 8.1, stability: 38 },
  { trial_id: 405, compound: "LiTFSI-DOL", conductivity: 7.9, stability: 68 },
  { trial_id: 406, compound: "LiBF4-GBL", conductivity: 5.4, stability: 52 },
  { trial_id: 407, compound: "LiFSI-DMC", conductivity: 10.8, stability: 58 },
  { trial_id: 408, compound: "LiDFOB-EC", conductivity: 8.9, stability: 74 },
  { trial_id: 409, compound: "LiFSI-FEC", conductivity: 11.2, stability: 66 },
  { trial_id: 410, compound: "LiPF6-VC", conductivity: 9.3, stability: 71 },
  { trial_id: 411, compound: "LiFSI-EMC/FEC", conductivity: 12.1, stability: 68 },
  { trial_id: 412, compound: "LiBOB-PC", conductivity: 5.8, stability: 82 },
  { trial_id: 413, compound: "LiTFSI-DME", conductivity: 8.4, stability: 69 },
  { trial_id: 414, compound: "LiFSI-SN", conductivity: 7.2, stability: 85 },
  { trial_id: 415, compound: "LiPF6-PS", conductivity: 9.0, stability: 73 },
  { trial_id: 416, compound: "LiFSI-TFSI(IL)", conductivity: 5.1, stability: 94 },
  { trial_id: 417, compound: "LiTFSI-PEO", conductivity: 0.7, stability: 97 },
  { trial_id: 418, compound: "LiFSI-DMC/VC", conductivity: 10.5, stability: 70 },
  { trial_id: 419, compound: "LiDFOB-FEC", conductivity: 9.6, stability: 77 },
  { trial_id: 420, compound: "LiFSI-FEC+A(2%)", conductivity: 13.8, stability: 91, highlight: true }
];

const agentReports = [
  { type: "status", title: "초기화", message: "전해질 스크리닝을 시작합니다. 15,847개 후보 물질 분석 중...", time: "09:00:01" },
  { type: "analysis", title: "기준선 설정", message: "LiPF6-EC/DMC를 기준선으로 설정했습니다. 전도도: 10.2 mS/cm, 안정성: 45", time: "09:00:05" },
  { type: "hypothesis", title: "가설 생성", message: "FSI 기반 리튬염이 낮은 해리 에너지로 인해 PF6 대비 15-20% 높은 전도도를 보일 것으로 예측됩니다.", time: "09:00:10" },
  { type: "literature", title: "문헌 발견", message: "Nature Energy 2024: 첨가제 A가 SEI 형성을 강화하여 사이클 안정성을 약 30% 향상시킵니다.", time: "09:00:15", reference: "Zhang et al., Nature Energy (2024)" },
  { type: "alert", title: "승인 요청", message: "수석님, 문헌(Nature Energy 2024)에 따르면 LiFSI-FEC/EMC에 첨가제 A를 2% 추가하면 안정성이 30% 향상될 수 있습니다. 시뮬레이션 큐에 추가할까요?", time: "09:00:18", isAlert: true },
  { type: "result", title: "최적 후보 발견!", message: "LiFSI-FEC/EMC + 첨가제 A (2%): 전도도 13.8 mS/cm (+35%), 안정성 91 (+102%). 예상 사이클 수명: 2,000회.", time: "09:00:25" }
];

const moleculeData = {
  lipf6: { formula: "LiPF6 + EC/DMC", conductivity: "10.2 mS/cm", stability: "45/100" },
  lifsi: { formula: "LiFSI + EMC", conductivity: "11.5 mS/cm", stability: "62/100" },
  litfsi: { formula: "LiTFSI + DOL/DME", conductivity: "8.7 mS/cm", stability: "71/100" },
  optimal: { formula: "LiFSI + FEC/EMC + A(2%)", conductivity: "13.8 mS/cm", stability: "91/100" }
};

// Molecule structures (simplified XYZ-like for 3Dmol.js)
const moleculeStructures = {
  lipf6: `
7
LiPF6 - Lithium Hexafluorophosphate
P    0.000   0.000   0.000
F    1.560   0.000   0.000
F   -1.560   0.000   0.000
F    0.000   1.560   0.000
F    0.000  -1.560   0.000
F    0.000   0.000   1.560
F    0.000   0.000  -1.560
`,
  lifsi: `
10
LiFSI - Lithium Bis(fluorosulfonyl)imide
N    0.000   0.000   0.000
S   -1.400   0.500   0.000
S    1.400   0.500   0.000
O   -2.000   1.800   0.000
O   -2.000  -0.800   0.000
F   -2.500   0.500   1.200
O    2.000   1.800   0.000
O    2.000  -0.800   0.000
F    2.500   0.500   1.200
Li   3.500   0.000   2.000
`,
  litfsi: `
16
LiTFSI - Lithium Bis(trifluoromethanesulfonyl)imide
N    0.000   0.000   0.000
S   -1.400   0.500   0.000
S    1.400   0.500   0.000
O   -2.000   1.800   0.000
O   -2.000  -0.800   0.000
C   -2.800   0.500   0.000
F   -3.300   1.500   0.500
F   -3.300  -0.500   0.500
F   -3.300   0.500  -1.000
O    2.000   1.800   0.000
O    2.000  -0.800   0.000
C    2.800   0.500   0.000
F    3.300   1.500   0.500
F    3.300  -0.500   0.500
F    3.300   0.500  -1.000
Li   4.500   0.000   2.000
`,
  optimal: `
18
Optimal Electrolyte - LiFSI + FEC + Additive A
N    0.000   0.000   0.000
S   -1.400   0.500   0.000
S    1.400   0.500   0.000
O   -2.000   1.800   0.000
O   -2.000  -0.800   0.000
F   -2.500   0.500   1.200
O    2.000   1.800   0.000
O    2.000  -0.800   0.000
F    2.500   0.500   1.200
C    5.000   0.000   0.000
C    6.200   0.800   0.000
C    6.200  -0.800   0.000
O    7.000   0.000   0.000
O    5.000   0.000   1.200
F    6.200   1.800   0.500
P   -4.000   0.000   0.000
O   -4.500   1.000   0.000
Li   8.000   0.000   2.000
`
};

// ============================================================
// State
// ============================================================

let chart = null;
let viewer = null;
let simulationRunning = false;
let currentTrialIndex = 0;
let chartData = [];

// ============================================================
// Initialization
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initMoleculeViewer();
  initChart();
  initCompoundList();
  initEventListeners();
  updateAgentStatus('시뮬레이션 준비 완료');
});

// ============================================================
// 3D Molecule Viewer
// ============================================================

function initMoleculeViewer() {
  const container = document.getElementById('molecule-viewer');
  viewer = $3Dmol.createViewer(container, {
    backgroundColor: '#0f1419',
    antialias: true
  });

  loadMolecule('optimal');
}

function loadMolecule(molId) {
  if (!viewer) return;

  viewer.removeAllModels();

  const xyz = moleculeStructures[molId];
  if (xyz) {
    viewer.addModel(xyz, 'xyz');
    viewer.setStyle({}, {
      stick: { radius: 0.15, colorscheme: 'Jmol' },
      sphere: { scale: 0.3, colorscheme: 'Jmol' }
    });
    viewer.zoomTo();
    viewer.render();
    viewer.spin('y', 1);
  }

  // Update info panel
  const data = moleculeData[molId];
  if (data) {
    document.getElementById('mol-formula').textContent = data.formula;
    document.getElementById('mol-conductivity').textContent = data.conductivity;
    document.getElementById('mol-stability').textContent = data.stability;
  }
}

// ============================================================
// Scatter Chart
// ============================================================

function initChart() {
  const ctx = document.getElementById('scatter-chart').getContext('2d');

  chart = new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [{
        label: 'Trials',
        data: [],
        backgroundColor: (context) => {
          const point = context.raw;
          if (!point) return 'rgba(139, 152, 165, 0.6)';
          return getPointColor(point.x, point.y, point.highlight);
        },
        pointRadius: (context) => {
          const point = context.raw;
          return point && point.highlight ? 12 : 6;
        },
        pointHoverRadius: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 300
      },
      scales: {
        x: {
          title: {
            display: true,
            text: '전도도 (mS/cm)',
            color: '#8b98a5'
          },
          min: 0,
          max: 16,
          grid: {
            color: 'rgba(47, 53, 66, 0.5)'
          },
          ticks: {
            color: '#8b98a5'
          }
        },
        y: {
          title: {
            display: true,
            text: '안정성 점수',
            color: '#8b98a5'
          },
          min: 0,
          max: 100,
          grid: {
            color: 'rgba(47, 53, 66, 0.5)'
          },
          ticks: {
            color: '#8b98a5'
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#1a1f2e',
          titleColor: '#e7e9ea',
          bodyColor: '#8b98a5',
          borderColor: '#2f3542',
          borderWidth: 1,
          callbacks: {
            label: (context) => {
              const point = context.raw;
              return [
                `화합물: ${point.compound || '알 수 없음'}`,
                `전도도: ${point.x} mS/cm`,
                `안정성: ${point.y}`
              ];
            }
          }
        }
      }
    }
  });

  // Draw target zone
  drawTargetZone();
}

function getPointColor(conductivity, stability, highlight) {
  if (highlight) return '#1d9bf0';
  if (conductivity >= 10 && stability >= 70) return '#6bcb77';
  if (conductivity >= 7 && stability >= 50) return '#ffd93d';
  return '#ff6b6b';
}

function drawTargetZone() {
  // Add annotation for high-performance zone
  const annotation = {
    type: 'box',
    xMin: 10,
    xMax: 16,
    yMin: 70,
    yMax: 100,
    backgroundColor: 'rgba(107, 203, 119, 0.1)',
    borderColor: 'rgba(107, 203, 119, 0.3)',
    borderWidth: 1
  };
}

function addDataPoint(trial) {
  const point = {
    x: trial.conductivity,
    y: trial.stability,
    compound: trial.compound,
    highlight: trial.highlight || false
  };

  chartData.push(point);
  chart.data.datasets[0].data = chartData;
  chart.update('none');
}

// ============================================================
// Compound List
// ============================================================

function initCompoundList() {
  const list = document.getElementById('compound-list');

  // Sort by combined score (conductivity * stability)
  const sorted = [...compounds].sort((a, b) =>
    (b.conductivity * b.stability) - (a.conductivity * a.stability)
  );

  list.innerHTML = sorted.map((compound, index) => `
    <div class="compound-item ${compound.status === 'optimal' ? 'optimal' : ''}"
         data-id="${compound.id}"
         onclick="selectCompound('${compound.id}')">
      <div class="compound-rank">${compound.status === 'optimal' ? '★' : index + 1}</div>
      <div class="compound-details">
        <div class="compound-name">${compound.name}</div>
        <div class="compound-stats">σ: ${compound.conductivity} mS/cm | S: ${compound.stability}</div>
      </div>
      ${compound.status === 'optimal' ? '<span class="compound-star">⭐</span>' : ''}
    </div>
  `).join('');
}

function selectCompound(id) {
  const compound = compounds.find(c => c.id === id);
  if (!compound) return;

  // Map to molecule viewer
  const molMap = {
    'VOLTA-001': 'lipf6',
    'VOLTA-002': 'lifsi',
    'VOLTA-003': 'litfsi',
    'VOLTA-STAR': 'optimal'
  };

  const molId = molMap[id] || 'optimal';
  document.getElementById('molecule-select').value = molId;
  loadMolecule(molId);

  // Highlight in chart
  highlightInChart(compound.conductivity, compound.stability);
}

function highlightInChart(x, y) {
  // Flash effect on the point
  const existingPoint = chartData.find(p =>
    Math.abs(p.x - x) < 0.5 && Math.abs(p.y - y) < 5
  );

  if (existingPoint) {
    existingPoint.highlight = true;
    chart.update();

    setTimeout(() => {
      existingPoint.highlight = existingPoint.compound?.includes('A(2%)');
      chart.update();
    }, 1000);
  }
}

// ============================================================
// Simulation
// ============================================================

function startSimulation() {
  if (simulationRunning) return;

  simulationRunning = true;
  currentTrialIndex = 0;
  chartData = [];

  document.getElementById('btn-start').disabled = true;
  document.getElementById('btn-start').innerHTML = '<span class="btn-icon">⏸</span> 실행 중...';

  clearChatMessages();
  runNextTrial();
}

function runNextTrial() {
  if (!simulationRunning || currentTrialIndex >= simulationTrials.length) {
    endSimulation();
    return;
  }

  const trial = simulationTrials[currentTrialIndex];

  // Update progress
  const progress = ((currentTrialIndex + 1) / simulationTrials.length) * 100;
  document.getElementById('progress-bar').style.width = `${progress}%`;
  document.getElementById('progress-text').textContent = `${currentTrialIndex + 1} / ${simulationTrials.length} 실험`;

  // Update status
  updateAgentStatus(`${trial.compound} 분석 중...`);

  // Add point to chart
  addDataPoint(trial);

  // Add agent reports at specific points
  if (currentTrialIndex === 0) {
    addChatMessage(agentReports[0]);
  } else if (currentTrialIndex === 2) {
    addChatMessage(agentReports[1]);
  } else if (currentTrialIndex === 6) {
    addChatMessage(agentReports[2]);
  } else if (currentTrialIndex === 12) {
    addChatMessage(agentReports[3]);
  } else if (currentTrialIndex === 17) {
    // Show alert modal
    showAlertModal();
    return; // Wait for user approval
  }

  currentTrialIndex++;

  // Schedule next trial
  setTimeout(runNextTrial, 600);
}

function endSimulation() {
  simulationRunning = false;

  document.getElementById('btn-start').disabled = false;
  document.getElementById('btn-start').innerHTML = '<span class="btn-icon">▶</span> 시뮬레이션 시작';

  updateAgentStatus('시뮬레이션 완료');

  // Add final result message
  addChatMessage(agentReports[5]);

  // Highlight optimal point
  const optimal = chartData.find(p => p.highlight);
  if (optimal) {
    chart.update();
  }
}

function resetSimulation() {
  simulationRunning = false;
  currentTrialIndex = 0;
  chartData = [];

  chart.data.datasets[0].data = [];
  chart.update();

  document.getElementById('progress-bar').style.width = '0%';
  document.getElementById('progress-text').textContent = '0 / 20 실험';
  document.getElementById('btn-start').disabled = false;
  document.getElementById('btn-start').innerHTML = '<span class="btn-icon">▶</span> 시뮬레이션 시작';

  clearChatMessages();
  updateAgentStatus('시뮬레이션 준비 완료');
}

// ============================================================
// Chat Messages
// ============================================================

function addChatMessage(report) {
  const container = document.getElementById('chat-messages');

  const avatarClass = report.type === 'alert' ? 'alert' :
                      report.type === 'result' ? 'success' : 'agent';
  const avatarIcon = report.type === 'alert' ? '🔔' :
                     report.type === 'result' ? '✓' : '🤖';

  const messageHtml = `
    <div class="chat-message">
      <div class="message-avatar ${avatarClass}">${avatarIcon}</div>
      <div class="message-content">
        <div class="message-header">
          <span class="message-type ${report.type}">${report.type.toUpperCase()}</span>
          <span class="message-time">${report.time}</span>
        </div>
        <div class="message-text">${report.message}</div>
        ${report.reference ? `<div class="message-reference">📄 ${report.reference}</div>` : ''}
      </div>
    </div>
  `;

  container.insertAdjacentHTML('beforeend', messageHtml);
  container.scrollTop = container.scrollHeight;
}

function clearChatMessages() {
  document.getElementById('chat-messages').innerHTML = '';
}

// ============================================================
// Alert Modal
// ============================================================

function showAlertModal() {
  const modal = document.getElementById('alert-modal');
  const alertReport = agentReports[4];

  document.getElementById('alert-message').textContent = alertReport.message;
  document.getElementById('alert-reference').innerHTML = '📄 참고문헌: Nature Energy 2024 - "차세대 리튬 배터리를 위한 첨가제 강화 전해질"';

  modal.classList.remove('hidden');

  // Add alert message to chat
  addChatMessage(alertReport);
}

function hideAlertModal() {
  document.getElementById('alert-modal').classList.add('hidden');
}

function approveAlert() {
  hideAlertModal();

  // Add approval message
  addChatMessage({
    type: 'status',
    title: '승인됨',
    message: '✓ 연구자 승인 완료. 첨가제 A를 포함한 시뮬레이션을 실행합니다...',
    time: '09:00:20'
  });

  updateAgentStatus('승인된 실험 실행 중...');

  // Continue simulation after short delay
  setTimeout(() => {
    currentTrialIndex++;
    runNextTrial();
  }, 1000);
}

function rejectAlert() {
  hideAlertModal();

  addChatMessage({
    type: 'status',
    title: '거부됨',
    message: '✕ 실험이 거부되었습니다. 대안 경로를 탐색합니다...',
    time: '09:00:20'
  });

  // Skip optimal trial and end
  currentTrialIndex = simulationTrials.length;
  endSimulation();
}

// ============================================================
// Utilities
// ============================================================

function updateAgentStatus(status) {
  document.getElementById('agent-status').textContent = status;
}

// ============================================================
// Event Listeners
// ============================================================

function initEventListeners() {
  // Molecule selector
  document.getElementById('molecule-select').addEventListener('change', (e) => {
    loadMolecule(e.target.value);
  });

  // Simulation controls
  document.getElementById('btn-start').addEventListener('click', startSimulation);
  document.getElementById('btn-reset').addEventListener('click', resetSimulation);

  // Modal buttons
  document.getElementById('btn-approve').addEventListener('click', approveAlert);
  document.getElementById('btn-modify').addEventListener('click', () => {
    hideAlertModal();
    addChatMessage({
      type: 'status',
      title: '수정됨',
      message: '✎ 파라미터가 수정되었습니다. 시뮬레이션을 조정합니다...',
      time: '09:00:20'
    });
    currentTrialIndex++;
    setTimeout(runNextTrial, 500);
  });
  document.getElementById('btn-reject').addEventListener('click', rejectAlert);

  // Close modal on background click
  document.getElementById('alert-modal').addEventListener('click', (e) => {
    if (e.target.id === 'alert-modal') {
      hideAlertModal();
    }
  });
}
