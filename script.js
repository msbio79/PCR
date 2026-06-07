// DNA Sequence Constants
const TOP_SEQUENCE = "ATGCTCACTCTCGATCGATCGATCGATCGATCGATCGATCGATCGATCGATCTTACGCGT".split(""); // 60 bases
const BOTTOM_SEQUENCE = TOP_SEQUENCE.map(base => {
  if (base === 'A') return 'T';
  if (base === 'T') return 'A';
  if (base === 'C') return 'G';
  if (base === 'G') return 'C';
});

const BASE_COLORS = {
  'A': '#0d9488', // Teal
  'T': '#ea580c', // Orange-red
  'G': '#d97706', // Amber/Yellow
  'C': '#2563eb'  // Blue
};

// Simulation Steps definitions
const STEPS = [
  {
    cycle: 0,
    temp: 25,
    stage: 'ready',
    name: '준비 완료 (Ready)',
    desc: '시뮬레이션 재생 버튼을 눌러 PCR(중합효소 연쇄 반응) 과정을 시작하세요. 각 단계별 분자 수준의 변화가 오른쪽 화면에 나타납니다.'
  },
  {
    cycle: 1,
    temp: 95,
    stage: 'denature',
    name: '1사이클: 열변성 (Denaturation)',
    desc: '약 95°C의 높은 열로 DNA 가닥을 가열합니다. 이중 가닥 DNA의 염기 사이 수소 결합(점선)이 끊어지며 2개의 단일 가닥(주형 가닥)으로 분리됩니다.'
  },
  {
    cycle: 1,
    temp: 55,
    stage: 'anneal',
    name: '1사이클: 프라이머 결합 (Annealing)',
    desc: '온도를 약 55°C로 낮춥니다. 표적 DNA 영역의 양 끝자리에 상보적인 염기 서열을 가진 프라이머(분홍색 가닥)가 와서 결합합니다. 복제의 시작점 역할을 합니다.'
  },
  {
    cycle: 1,
    temp: 72,
    stage: 'extend',
    name: '1사이클: 신장 (Extension)',
    desc: '온도를 약 72°C로 높입니다. 열에 강한 Taq DNA 중합효소(붉은색 원)가 프라이머 3\' 말단에 부착하여 상보적인 뉴클레오타이드를 덧붙여 새로운 가닥을 연장(합성)합니다.'
  },
  {
    cycle: 2,
    temp: 95,
    stage: 'denature',
    name: '2사이클: 열변성 (Denaturation)',
    desc: '다시 95°C로 가열하여 새로 합성된 2쌍의 이중 가닥 DNA를 다시 분리합니다. 이제 복제할 수 있는 단일 주형 가닥이 4개로 늘어납니다.'
  },
  {
    cycle: 2,
    temp: 55,
    stage: 'anneal',
    name: '2사이클: 프라이머 결합 (Annealing)',
    desc: '55°C로 냉각하여 4개의 단일 가닥 주형 각각에 맞는 프라이머 4개를 다시 결합시킵니다.'
  },
  {
    cycle: 2,
    temp: 72,
    stage: 'extend',
    name: '2사이클: 신장 (Extension)',
    desc: '72°C에서 Taq DNA 중합효소가 프라이머들을 연장하여 새로운 가닥을 합성합니다. 1사이클에 합성되었던 가닥은 주형 크기가 제한적이어서, 이번 단계부터 한쪽 끝이 제한된 가닥이 보입니다.'
  },
  {
    cycle: 3,
    temp: 95,
    stage: 'denature',
    name: '3사이클: 열변성 (Denaturation)',
    desc: '95°C로 가열하여 복제된 4쌍의 이중 가닥 DNA를 분리합니다. 총 8개의 단일 가닥이 주형이 됩니다.'
  },
  {
    cycle: 3,
    temp: 55,
    stage: 'anneal',
    name: '3사이클: 프라이머 결합 (Annealing)',
    desc: '55°C에서 8개의 단일 가닥 각각에 프라이머를 결합시킵니다.'
  },
  {
    cycle: 3,
    temp: 72,
    stage: 'extend',
    name: '3사이클: 신장 (Extension)',
    desc: '72°C에서 중합효소가 새로운 가닥을 합성합니다. 이 단계에서 마침내 양쪽 끝이 모두 프라이머 서열로 규정된, 원하는 크기의 Target DNA 단편(황금빛 테두리) 2쌍이 최초로 탄생하게 됩니다!'
  },
  {
    cycle: 4,
    temp: 95,
    stage: 'denature',
    name: '4사이클: 열변성 (Denaturation)',
    desc: '95°C로 가열하여 복제된 8쌍의 이중 가닥 DNA를 분리합니다. 총 16개의 단일 가닥이 주형이 됩니다.'
  },
  {
    cycle: 4,
    temp: 55,
    stage: 'anneal',
    name: '4사이클: 프라이머 결합 (Annealing)',
    desc: '55°C에서 16개의 단일 가닥 각각에 프라이머를 결합시킵니다.'
  },
  {
    cycle: 4,
    temp: 72,
    stage: 'extend',
    name: '4사이클: 신장 (Extension)',
    desc: '72°C에서 중합효소가 새로운 가닥을 합성합니다. 복제를 진행하면서 순수한 Target DNA 단편(황금빛 테두리)의 비율이 훨씬 증가하게 됩니다.'
  },
  {
    cycle: 4,
    temp: 72,
    stage: 'complete',
    name: '4사이클 완료 (PCR Cycle 4 Complete)',
    desc: '총 4회의 사이클을 마쳤습니다. 최초 1쌍의 이중 가닥 DNA가 총 16쌍으로 증폭되었으며, 그중 8쌍이 순수한 Target DNA 조각입니다. 이후 사이클을 거듭하면 이 Target DNA 가닥이 기하급수적으로 증가하게 됩니다.'
  }
];

// Dynamically generated Strand Definitions and Y Coordinates (up to Cycle 4)
const STRAND_DEFS = {};
const STRAND_Y_STEPS = {};

const STRAND_LISTS_BY_CYCLE = {
  0: ['A1', 'B1']
};

const Y_CENTERS_BY_CYCLE = {
  0: [0],
  1: [-120, 120],
  2: [-200, -60, 60, 200],
  3: [-350, -250, -150, -50, 50, 150, 250, 350],
  4: [-600, -520, -440, -360, -280, -200, -120, -40, 40, 120, 200, 280, 360, 440, 520, 600]
};

// Seed initial templates
STRAND_DEFS['A1'] = { id: 'A1', type: 'template', dir: '5-3', start: 0, end: 59, seq: TOP_SEQUENCE, parent: null, cycle: 0 };
STRAND_DEFS['B1'] = { id: 'B1', type: 'template', dir: '3-5', start: 0, end: 59, seq: BOTTOM_SEQUENCE, parent: null, cycle: 0 };

function generateStrandsAndYSteps() {
  let list = ['A1', 'B1'];
  let bCounter = 2;
  let aCounter = 2;
  
  for (let c = 1; c <= 4; c++) {
    const newList = [];
    for (const id of list) {
      const parent = STRAND_DEFS[id];
      if (parent.dir === '5-3') {
        newList.push(id);
        
        const childId = 'B' + bCounter++;
        STRAND_DEFS[childId] = {
          id: childId,
          type: 'synthesized',
          dir: '3-5',
          start: parent.start,
          end: 47,
          seq: BOTTOM_SEQUENCE.slice(parent.start, 48),
          parent: id,
          cycle: c,
          primerStart: 42,
          primerEnd: 47,
          isTarget: (parent.start === 12)
        };
        newList.push(childId);
      } else {
        const childId = 'A' + aCounter++;
        STRAND_DEFS[childId] = {
          id: childId,
          type: 'synthesized',
          dir: '5-3',
          start: 12,
          end: parent.end,
          seq: TOP_SEQUENCE.slice(12, parent.end + 1),
          parent: id,
          cycle: c,
          primerStart: 12,
          primerEnd: 17,
          isTarget: (parent.end === 47)
        };
        newList.push(childId);
        newList.push(id);
      }
    }
    list = newList;
    STRAND_LISTS_BY_CYCLE[c] = [...list];
  }

  function getStrandYInCycle(id, cycle) {
    const def = STRAND_DEFS[id];
    const targetCycle = Math.max(def.cycle, cycle);
    const cList = STRAND_LISTS_BY_CYCLE[targetCycle];
    const idx = cList.indexOf(id);
    if (idx === -1) return 0;
    
    const pIdx = Math.floor(idx / 2);
    const centerY = Y_CENTERS_BY_CYCLE[targetCycle][pIdx];
    return idx % 2 === 0 ? centerY - 14 : centerY + 14;
  }

  // Pre-populate STRAND_Y_STEPS for all step indices (0 to 13)
  Object.keys(STRAND_DEFS).forEach(id => {
    STRAND_Y_STEPS[id] = new Array(14).fill(0);
    
    // Step 0: Ready
    STRAND_Y_STEPS[id][0] = getStrandYInCycle(id, 0);
    
    for (let c = 1; c <= 4; c++) {
      STRAND_Y_STEPS[id][3 * c - 2] = getStrandYInCycle(id, c);
      STRAND_Y_STEPS[id][3 * c - 1] = getStrandYInCycle(id, c);
      STRAND_Y_STEPS[id][3 * c] = getStrandYInCycle(id, c);
    }
    
    // Step 13: Complete
    STRAND_Y_STEPS[id][13] = getStrandYInCycle(id, 4);
  });
}

generateStrandsAndYSteps();

// Simulation State
let stepIndex = 0;
let animationProgress = 1.0; // 0.0 to 1.0
let isPlaying = false;
let playSpeed = 1.0;
let lastTime = 0;

// Canvas Viewport State
const canvas = document.getElementById('pcr-canvas');
const ctx = canvas.getContext('2d');
let zoom = 1.0;
let panX = 0;
let panY = 0;

// Interaction states
let isDragging = false;
let startDragX = 0;
let startDragY = 0;
let startPanX = 0;
let startPanY = 0;

// Touch Zoom
let touchStartDist = 0;
let touchStartZoom = 1;
let touchStartMidX = 0;
let touchStartMidY = 0;

const BASE_SPACING = 20; // Horizontal distance between nucleotides
const BASE_SIZE = 16;    // Width/Height of nucleotide block

// Document elements
const infoCycle = document.getElementById('info-cycle');
const infoTemp = document.getElementById('info-temp');
const infoStageName = document.getElementById('info-stage-name');
const infoStageDesc = document.getElementById('info-stage-desc');
const statTotalDsDna = document.getElementById('stat-total-dsdna');
const statTargetDsDna = document.getElementById('stat-target-dsdna');
const dialProgress = document.getElementById('dial-progress');
const dialTempText = document.getElementById('dial-temp-text');
const speedValue = document.getElementById('speed-value');

// Theme Switcher & Sidebar collapse
const sidebar = document.getElementById('sidebar');
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
const sidebarExpandBtn = document.getElementById('sidebar-expand-btn');
const floatingControls = document.getElementById('floating-controls');

// Initialize Layout and Viewport
window.addEventListener('load', () => {
  resizeCanvas();
  fitToScreen();
  updateUI();
  setupEventListeners();
  
  // Show touch guide initially on mobile/tablets
  if (window.innerWidth <= 1024) {
    document.getElementById('gesture-guide').classList.add('visible');
  }
});

// Window resize handler
window.addEventListener('resize', () => {
  resizeCanvas();
  fitToScreen();
});

// Setup drag listeners for floating control panel
setupFloatingControlsDrag();

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.resetTransform();
  ctx.scale(dpr, dpr);
}

function fitToScreen() {
  const rect = canvas.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;
  
  // Molecular box size
  const contentWidth = 1300;
  const contentHeight = 1350;
  
  zoom = Math.min((width - 40) / contentWidth, (height - 100) / contentHeight);
  zoom = Math.max(0.25, Math.min(3.6, zoom)); // Reasonable clamps
  
  panX = width / 2;
  panY = height / 2;
  
  requestAnimationFrame(draw);
}

// Event Listeners
function setupEventListeners() {
  // Navigation Buttons
  const prevBtn = document.getElementById('control-prev');
  const playBtn = document.getElementById('control-play');
  const nextBtn = document.getElementById('control-next');
  const resetBtn = document.getElementById('control-reset');
  
  const floatPrevBtn = document.getElementById('float-control-prev');
  const floatPlayBtn = document.getElementById('float-control-play');
  const floatNextBtn = document.getElementById('float-control-next');
  const floatResetBtn = document.getElementById('float-control-reset');

  const prevHandler = () => { if (stepIndex > 0) transitionToStep(stepIndex - 1); };
  const nextHandler = () => { if (stepIndex < STEPS.length - 1) transitionToStep(stepIndex + 1); };
  const playHandler = () => { togglePlay(); };
  const resetHandler = () => { resetSimulation(); };

  prevBtn.addEventListener('click', prevHandler);
  floatPrevBtn.addEventListener('click', prevHandler);
  
  nextBtn.addEventListener('click', nextHandler);
  floatNextBtn.addEventListener('click', nextHandler);
  
  playBtn.addEventListener('click', playHandler);
  floatPlayBtn.addEventListener('click', playHandler);
  
  resetBtn.addEventListener('click', resetHandler);
  floatResetBtn.addEventListener('click', resetHandler);

  // Speed Slider
  const speedSlider = document.getElementById('speed-slider');
  speedSlider.addEventListener('input', (e) => {
    playSpeed = parseFloat(e.target.value);
    speedValue.textContent = `${playSpeed.toFixed(2)}x`;
  });

  // Canvas zoom actions
  document.getElementById('zoom-in').addEventListener('click', () => {
    const rect = canvas.getBoundingClientRect();
    zoomOnPoint(rect.width / 2, rect.height / 2, 1.3);
  });
  document.getElementById('zoom-out').addEventListener('click', () => {
    const rect = canvas.getBoundingClientRect();
    zoomOnPoint(rect.width / 2, rect.height / 2, 1 / 1.3);
  });
  document.getElementById('zoom-fit').addEventListener('click', fitToScreen);

  // Touch Guide Close
  document.getElementById('guide-close-btn').addEventListener('click', () => {
    document.getElementById('gesture-guide').classList.remove('visible');
  });

  // Sidebar toggles
  sidebarToggleBtn.addEventListener('click', () => toggleSidebar(true));
  sidebarExpandBtn.addEventListener('click', () => toggleSidebar(false));

  // Theme switch
  themeToggleBtn.addEventListener('click', toggleTheme);

  // Accordion educational sections
  const headers = document.querySelectorAll('.accordion-header');
  headers.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.parentElement;
      const isActive = parent.classList.contains('active');
      
      // Close others
      document.querySelectorAll('.accordion-item').forEach(item => item.classList.remove('active'));
      
      if (!isActive) {
        parent.classList.add('active');
      }
    });
  });

  // Default open first accordion item
  if (headers.length > 0) {
    headers[0].parentElement.classList.add('active');
  }

  // Mouse Wheel Zoom
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    zoomOnPoint(e.offsetX, e.offsetY, factor);
  });

  // Drag Panning (Mouse)
  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return; // Only left click
    isDragging = true;
    startDragX = e.clientX;
    startDragY = e.clientY;
    startPanX = panX;
    startPanY = panY;
    canvas.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startDragX;
    const dy = e.clientY - startDragY;
    panX = startPanX + dx;
    panY = startPanY + dy;
    requestAnimationFrame(draw);
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      canvas.style.cursor = 'grab';
    }
  });

  // Pinch & Drag (Touch)
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      startDragX = e.touches[0].clientX;
      startDragY = e.touches[0].clientY;
      startPanX = panX;
      startPanY = panY;
    } else if (e.touches.length === 2) {
      isDragging = false;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      touchStartDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      touchStartZoom = zoom;

      const rect = canvas.getBoundingClientRect();
      touchStartMidX = (t1.clientX + t2.clientX) / 2 - rect.left;
      touchStartMidY = (t1.clientY + t2.clientY) / 2 - rect.top;

      startPanX = panX;
      startPanY = panY;
    }
  });

  canvas.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
      e.preventDefault();
      const dx = e.touches[0].clientX - startDragX;
      const dy = e.touches[0].clientY - startDragY;
      panX = startPanX + dx;
      panY = startPanY + dy;
      requestAnimationFrame(draw);
    } else if (e.touches.length === 2) {
      e.preventDefault();
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      if (touchStartDist > 0) {
        const factor = dist / touchStartDist;
        const oldZoom = zoom;
        zoom = touchStartZoom * factor;
        zoom = Math.max(0.25, Math.min(3.6, zoom));

        panX = touchStartMidX - (touchStartMidX - startPanX) * (zoom / oldZoom);
        panY = touchStartMidY - (touchStartMidY - startPanY) * (zoom / oldZoom);

        requestAnimationFrame(draw);
      }
    }
  });

  canvas.addEventListener('touchend', () => {
    isDragging = false;
    touchStartDist = 0;
  });
}

function zoomOnPoint(screenX, screenY, factor) {
  const oldZoom = zoom;
  zoom *= factor;
  zoom = Math.max(0.25, Math.min(3.6, zoom));
  
  // Shift panning to zoom centered on target point
  panX = screenX - (screenX - panX) * (zoom / oldZoom);
  panY = screenY - (screenY - panY) * (zoom / oldZoom);
  
  requestAnimationFrame(draw);
}

// Draggable Floating Controls Panel
function setupFloatingControlsDrag() {
  const dragHandle = floatingControls.querySelector('.floating-drag-handle');
  let isFloatDragging = false;
  let offsetFloatX = 0;
  let offsetFloatY = 0;

  const startDrag = (clientX, clientY) => {
    isFloatDragging = true;
    offsetFloatX = clientX - floatingControls.offsetLeft;
    offsetFloatY = clientY - floatingControls.offsetTop;
  };

  const moveDrag = (clientX, clientY) => {
    if (!isFloatDragging) return;
    floatingControls.style.left = `${clientX - offsetFloatX}px`;
    floatingControls.style.top = `${clientY - offsetFloatY}px`;
    floatingControls.style.bottom = 'auto';
    floatingControls.style.right = 'auto';
  };

  dragHandle.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
  window.addEventListener('mouseup', () => { isFloatDragging = false; });

  dragHandle.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  });
  window.addEventListener('touchmove', (e) => {
    if (isFloatDragging && e.touches.length === 1) {
      moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  });
  window.addEventListener('touchend', () => { isFloatDragging = false; });
}

// Toggle Sidebar layout
function toggleSidebar(collapse) {
  if (collapse) {
    sidebar.classList.add('collapsed');
    sidebarExpandBtn.style.display = 'flex';
    floatingControls.style.display = 'flex';
    
    // Position floating controls at default bottom left of canvas
    floatingControls.style.left = '24px';
    floatingControls.style.top = 'auto';
    floatingControls.style.bottom = '24px';
    floatingControls.style.right = 'auto';
  } else {
    sidebar.classList.remove('collapsed');
    sidebarExpandBtn.style.display = 'none';
    floatingControls.style.display = 'none';
  }
  
  // Let layout adjust, then recalculate size
  setTimeout(() => {
    resizeCanvas();
    fitToScreen();
  }, 450); // Match CSS transition duration
}

// Light / Dark Theme toggler
function toggleTheme() {
  const body = document.body;
  const sunIcon = themeToggleBtn.querySelector('.sun-icon');
  const moonIcon = themeToggleBtn.querySelector('.moon-icon');
  
  if (body.classList.contains('light-mode')) {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    sunIcon.style.display = 'block';
    moonIcon.style.display = 'none';
  } else {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
  }
  
  requestAnimationFrame(draw);
}

// Simulation Step Controls
function transitionToStep(targetIndex) {
  stepIndex = targetIndex;
  animationProgress = 0.0; // Trigger slide-in/grow animations
  updateUI();
  
  if (!isPlaying) {
    // If not playing, run a one-time animation sequence
    lastTime = performance.now();
    requestAnimationFrame(animateSingleStep);
  }
}

function resetSimulation() {
  isPlaying = false;
  stepIndex = 0;
  animationProgress = 1.0;
  updateUI();
  fitToScreen();
  requestAnimationFrame(draw);
}

function togglePlay() {
  isPlaying = !isPlaying;
  updateUI();
  if (isPlaying) {
    lastTime = performance.now();
    requestAnimationFrame(animationLoop);
  }
}

// Main Animation Loops
function animateSingleStep(timestamp) {
  if (isPlaying) return; // Delegate to main loop if playing
  
  const dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;
  
  // Rate of transition depends on stage type for realism
  const duration = STEPS[stepIndex].stage === 'extend' ? 5.0 : 1.8;
  animationProgress += (dt * playSpeed) / duration;
  
  if (animationProgress >= 1.0) {
    animationProgress = 1.0;
    draw();
  } else {
    draw();
    requestAnimationFrame(animateSingleStep);
  }
}

function animationLoop(timestamp) {
  if (!isPlaying) return;
  
  const dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;
  
  const duration = STEPS[stepIndex].stage === 'extend' ? 5.0 : 1.8;
  animationProgress += (dt * playSpeed) / duration;
  
  if (animationProgress >= 1.0) {
    animationProgress = 1.0;
    draw();
    
    // Auto advance if playing
    if (stepIndex < STEPS.length - 1) {
      setTimeout(() => {
        if (isPlaying) {
          stepIndex++;
          animationProgress = 0.0;
          updateUI();
          lastTime = performance.now();
          requestAnimationFrame(animationLoop);
        }
      }, 1000); // 1s pause between steps
    } else {
      isPlaying = false;
      updateUI();
    }
  } else {
    draw();
    requestAnimationFrame(animationLoop);
  }
}

// Sync UI components
function updateUI() {
  const currentStep = STEPS[stepIndex];
  
  // Update sidebar info
  infoCycle.textContent = `${currentStep.cycle} / 4`;
  infoTemp.textContent = `${currentStep.temp}°C`;
  infoStageName.textContent = currentStep.name;
  infoStageDesc.innerHTML = currentStep.desc;
  
  // Badge colors
  infoStageName.className = 'stage-badge';
  if (currentStep.stage === 'ready') infoStageName.classList.add('stage-ready');
  else if (currentStep.stage === 'denature') infoStageName.classList.add('stage-denature');
  else if (currentStep.stage === 'anneal') infoStageName.classList.add('stage-anneal');
  else if (currentStep.stage === 'extend') infoStageName.classList.add('stage-extend');
  else if (currentStep.stage === 'complete') infoStageName.classList.add('stage-complete');

  // Stats updates
  let dsDnaCount = 1;
  let targetDsDnaCount = 0;
  if (stepIndex >= 3 && stepIndex < 6) {
    dsDnaCount = 2;
  } else if (stepIndex >= 6 && stepIndex < 9) {
    dsDnaCount = 4;
  } else if (stepIndex >= 9 && stepIndex < 12) {
    dsDnaCount = 8;
    targetDsDnaCount = 2;
  } else if (stepIndex >= 12) {
    dsDnaCount = 16;
    targetDsDnaCount = 8;
  }
  statTotalDsDna.textContent = dsDnaCount;
  statTargetDsDna.textContent = targetDsDnaCount;

  // Temperature dial sync
  // Math: stroke-dashoffset = 264 - (264 * percentage)
  // Max temperature is 95, min is 25.
  const tempPercentage = Math.max(0, (currentStep.temp - 20) / 75);
  const offset = 264 - (264 * tempPercentage);
  dialProgress.style.strokeDashoffset = offset;
  dialTempText.textContent = `${currentStep.temp}°C`;
  
  // Dial color shifts based on temperature
  if (currentStep.temp >= 90) {
    dialProgress.style.stroke = '#ef4444'; // Hot red
  } else if (currentStep.temp <= 60) {
    dialProgress.style.stroke = '#3b82f6'; // Cool blue
  } else {
    dialProgress.style.stroke = '#84cc16'; // Greenish 72°C
  }

  // Sync Prev/Next button disabled state
  document.getElementById('control-prev').disabled = (stepIndex === 0);
  document.getElementById('float-control-prev').disabled = (stepIndex === 0);
  
  document.getElementById('control-next').disabled = (stepIndex === STEPS.length - 1);
  document.getElementById('float-control-next').disabled = (stepIndex === STEPS.length - 1);

  // Sync play button state
  const playSVGs = document.querySelectorAll('.play-svg');
  const pauseSVGs = document.querySelectorAll('.pause-svg');
  const playTexts = document.querySelectorAll('#play-text');
  
  if (isPlaying) {
    playSVGs.forEach(el => el.style.display = 'none');
    pauseSVGs.forEach(el => el.style.display = 'block');
    playTexts.forEach(el => el.textContent = '일시 정지');
  } else {
    playSVGs.forEach(el => el.style.display = 'block');
    pauseSVGs.forEach(el => el.style.display = 'none');
    playTexts.forEach(el => el.textContent = '자동 재생');
  }
}

// Ease calculations
function easeInOutQuad(x) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}
function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

// Dynamic Theme Colors Loader from body style
function getThemeColors() {
  const isLight = document.body.classList.contains('light-mode');
  return {
    bg: isLight ? '#f8fafc' : '#0f172a',
    text: isLight ? '#0f172a' : '#f8fafc',
    textMuted: isLight ? '#64748b' : '#94a3b8',
    border: isLight ? '#e2e8f0' : '#334155',
    backboneTemplate: isLight ? '#94a3b8' : '#475569',
    hBond: isLight ? 'rgba(0, 0, 0, 0.15)' : 'rgba(255, 255, 255, 0.15)',
    parentLine: isLight ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.15)'
  };
}

// DRAW ENGINE
function draw() {
  // Clear with background color
  const colors = getThemeColors();
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.save();
  // Transform camera view
  ctx.translate(panX, panY);
  ctx.scale(zoom, zoom);

  const currentStep = STEPS[stepIndex];
  
  // 1. Draw Parent-Child Connection Genealogy Lines (during Denaturation steps)
  if (currentStep.stage === 'denature') {
    drawGenealogyLines(colors.parentLine);
  }

  // 2. Compute animated properties for all active strands at this frame
  const strandsToDraw = getStrandsForStep(stepIndex, animationProgress);

  // 3. Draw Hydrogen bonds first (so they render behind base squares)
  drawHydrogenBonds(strandsToDraw, colors.hBond);

  // 4. Draw DNA strands (backbone & bases)
  strandsToDraw.forEach(s => {
    drawStrand(s, colors);
  });

  // 5. Draw Taq Polymerase enzyme overlay
  strandsToDraw.forEach(s => {
    if (s.polymerase) {
      drawTaqPolymerase(s.polymerase);
    }
  });

  ctx.restore();
}

// Genealogy lines mapping parent template positions to child positions
function drawGenealogyLines(strokeColor) {
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);

  const pIndex = Math.max(0, stepIndex - 1);
  const t = easeInOutQuad(animationProgress);

  // Go through all strands and link to their parents
  Object.keys(STRAND_DEFS).forEach(id => {
    const def = STRAND_DEFS[id];
    if (def.parent) {
      // Parent Y position in previous step vs current step Y
      const parentYPrev = STRAND_Y_STEPS[def.parent][pIndex];
      const childYPrev = STRAND_Y_STEPS[id][pIndex];
      
      const parentYCurr = STRAND_Y_STEPS[def.parent][stepIndex];
      const childYCurr = STRAND_Y_STEPS[id][stepIndex];
      
      // Interpolate current position
      const parentY = parentYPrev + (parentYCurr - parentYPrev) * t;
      const childY = childYPrev + (childYCurr - childYPrev) * t;
      
      // Draw vertical dash connecting parent and child if child is appearing
      const currentOpacity = getStrandOpacity(id, stepIndex, animationProgress);
      if (currentOpacity > 0.05) {
        ctx.globalAlpha = currentOpacity * 0.7;
        
        ctx.beginPath();
        // Draw diagonal line connecting parent line to split child line
        ctx.moveTo(-650, parentY);
        ctx.lineTo(-630, childY);
        ctx.lineTo(650, childY);
        ctx.stroke();
      }
    }
  });
  ctx.restore();
}

// Retrieve opacity of a strand at a given step/progress
function getStrandOpacity(id, step, progress) {
  const def = STRAND_DEFS[id];
  if (def.cycle === 0) return 1;
  const annealStep = 3 * def.cycle - 1;
  if (step < annealStep) return 0;
  if (step === annealStep) return progress;
  return 1;
}

// Generate the list of strands and their active states for the current frame
function getStrandsForStep(step, progress) {
  const strands = [];
  const prevStep = Math.max(0, step - 1);
  const t = easeInOutQuad(progress);

  Object.keys(STRAND_DEFS).forEach(id => {
    const def = STRAND_DEFS[id];
    const opacity = getStrandOpacity(id, step, progress);
    
    if (opacity <= 0.01) return;

    // Y Interpolation
    const yStart = STRAND_Y_STEPS[id][prevStep];
    const yEnd = STRAND_Y_STEPS[id][step];
    const currentY = yStart + (yEnd - yStart) * t;

    // X floating offset for primers during Annealing stage
    let xOffset = 0;
    const currentStep = STEPS[step];
    if (currentStep.stage === 'anneal' && def.cycle === currentStep.cycle) {
      // floats in from left if 5-3, right if 3-5
      const side = def.dir === '5-3' ? -1 : 1;
      xOffset = side * 400 * (1 - progress);
    }

    // Synthesis progress logic
    let renderBases = [...def.seq];
    let isGrowing = false;
    let polymerase = null;
    let synthPercent = 1.0;

    // 1. Annealing phase (show ONLY the primer sequence)
    if (currentStep.stage === 'anneal' && def.cycle === currentStep.cycle) {
      if (def.dir === '5-3') {
        renderBases = def.seq.slice(0, 6);
      } else {
        renderBases = def.seq.slice(def.seq.length - 6);
      }
    }
    // 2. Extension phase (animate sequence growth starting from primer length)
    else if (currentStep.stage === 'extend' && def.cycle === currentStep.cycle) {
      isGrowing = true;
      const primerLength = 6;
      const totalBases = def.seq.length;
      
      // Map progress: 0.1 to 0.8 is DNA synthesis action
      if (progress < 0.1) {
        synthPercent = 0.0;
      } else if (progress > 0.8) {
        synthPercent = 1.0;
      } else {
        synthPercent = (progress - 0.1) / 0.7;
      }

      const activeBasesCount = Math.floor(primerLength + (totalBases - primerLength) * synthPercent);
      
      // Limit drawn bases based on direction
      if (def.dir === '5-3') {
        // Synthesizes from left to right (primer is at start index, extends right)
        renderBases = def.seq.slice(0, activeBasesCount);
        
        // Polymerase position is at the growing 3' tip (1 base ahead of synthesized nucleotides)
        if (activeBasesCount < totalBases && synthPercent > 0) {
          const currentBasesIndex = def.start + activeBasesCount;
          polymerase = {
            x: (currentBasesIndex - 29.5) * BASE_SPACING,
            y: currentY,
            dir: 'right'
          };
        }
      } else {
        // Synthesizes from right to left (primer is at end index, extends left)
        const sliceCount = activeBasesCount;
        renderBases = def.seq.slice(def.seq.length - sliceCount);
        
        // Polymerase position is at the growing 3' tip (1 base ahead of synthesized nucleotides)
        if (activeBasesCount < totalBases && synthPercent > 0) {
          const currentBasesIndex = def.end - activeBasesCount;
          polymerase = {
            x: (currentBasesIndex - 29.5) * BASE_SPACING,
            y: currentY,
            dir: 'left'
          };
        }
      }
    }

    strands.push({
      ...def,
      y: currentY,
      xOffset: xOffset,
      opacity: opacity,
      bases: renderBases,
      isGrowing: isGrowing,
      synthPercent: synthPercent,
      polymerase: polymerase
    });
  });

  return strands;
}

// Helper to check if both strands of the pair are target DNA fragments
function isPerfectTargetDna(s, step) {
  if (!s.isTarget) return false;
  const pairs = getPairsForStep(step);
  const pair = pairs.find(p => p.includes(s.id));
  if (!pair) return false;
  const otherId = pair.find(id => id !== s.id);
  if (!otherId) return false;
  const otherStrandDef = STRAND_DEFS[otherId];
  return otherStrandDef && otherStrandDef.isTarget;
}

// Helper to retrieve the active double-stranded DNA pairings at each step
function getPairsForStep(step) {
  if (step === 0) return [['A1', 'B1']];
  const currentStep = STEPS[step];
  const c = currentStep.stage === 'denature' ? currentStep.cycle - 1 : currentStep.cycle;
  
  const list = STRAND_LISTS_BY_CYCLE[c];
  const pairs = [];
  for (let i = 0; i < Math.pow(2, c); i++) {
    pairs.push([list[2 * i], list[2 * i + 1]]);
  }
  return pairs;
}

// Draw hydrogen bonds between complementary strands
function drawHydrogenBonds(strands, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  
  const pairs = getPairsForStep(stepIndex);
  
  pairs.forEach(([id1, id2]) => {
    const s1 = strands.find(s => s.id === id1);
    const s2 = strands.find(s => s.id === id2);
    
    if (!s1 || !s2) return;
    
    // Sort so s1 is top, s2 is bottom (based on Y coordinate)
    const topStrand = s1.y < s2.y ? s1 : s2;
    const bottomStrand = s1.y < s2.y ? s2 : s1;
    
    // Check overlapping indices
    const startIdx = Math.max(topStrand.start, bottomStrand.start);
    const endIdx = Math.min(topStrand.end, bottomStrand.end);
    
    for (let idx = startIdx; idx <= endIdx; idx++) {
      // Check if both strands have the base currently present
      const base1 = getBaseAtGlobalIndex(topStrand, idx);
      const base2 = getBaseAtGlobalIndex(bottomStrand, idx);
      
      if (base1 && base2 && isComplementary(base1, base2)) {
        const x = (idx - 29.5) * BASE_SPACING;
        // Draw from bottom of top base to top of bottom base
        const y1 = topStrand.y + 8;
        const y2 = bottomStrand.y - 8;
        
        // Calculate bond alpha (opacity)
        const currentStep = STEPS[stepIndex];
        let bondAlpha = 1.0;
        
        if (currentStep.stage === 'denature') {
          // Fades out during denaturation
          bondAlpha = 1.0 - animationProgress;
        } else if (currentStep.stage === 'anneal') {
          // Fades in during annealing for new primer
          const newStrands = [topStrand, bottomStrand].filter(s => s.cycle === currentStep.cycle);
          if (newStrands.length > 0) {
            bondAlpha = animationProgress;
          }
        } else if (currentStep.stage === 'extend') {
          // Fades in during extension at the tip
          const newStrands = [topStrand, bottomStrand].filter(s => s.cycle === currentStep.cycle);
          if (newStrands.length > 0) {
            const ns = newStrands[0];
            const tipIdx = ns.dir === '5-3' ? (ns.start + ns.bases.length - 1) : (ns.end - ns.bases.length + 1);
            
            // Check if base has been synthesized yet
            if (ns.dir === '5-3') {
              if (idx > tipIdx) {
                bondAlpha = 0; // Not synthesized yet
              } else if (idx === tipIdx) {
                // Animate at the active synthesis tip
                bondAlpha = (animationProgress - 0.1) % 0.05 / 0.05;
              }
            } else {
              if (idx < tipIdx) {
                bondAlpha = 0; // Not synthesized yet
              } else if (idx === tipIdx) {
                // Animate at the active synthesis tip
                bondAlpha = (animationProgress - 0.1) % 0.05 / 0.05;
              }
            }
          }
        }
        
        if (bondAlpha <= 0) continue;
        ctx.globalAlpha = bondAlpha * topStrand.opacity * bottomStrand.opacity;
        
        const numBonds = (base1 === 'A' && base2 === 'T') || (base1 === 'T' && base2 === 'A') ? 2 : 3;
        drawBondDots(x, y1, y2, numBonds);
      }
    }
  });
  
  ctx.restore();
}

function getBaseAtGlobalIndex(strand, globalIdx) {
  let localIdx = -1;
  if (strand.dir === '5-3') {
    localIdx = globalIdx - strand.start;
  } else {
    localIdx = strand.bases.length - 1 - (strand.end - globalIdx);
  }
  return strand.bases[localIdx] || null;
}

function isComplementary(b1, b2) {
  if (!b1 || !b2) return false;
  return (b1 === 'A' && b2 === 'T') || 
         (b1 === 'T' && b2 === 'A') || 
         (b1 === 'G' && b2 === 'C') || 
         (b1 === 'C' && b2 === 'G');
}

function drawBondDots(x, y1, y2, count) {
  ctx.beginPath();
  if (count === 2) {
    // 2 columns of dots
    ctx.moveTo(x - 2, y1);
    ctx.lineTo(x - 2, y2);
    ctx.moveTo(x + 2, y1);
    ctx.lineTo(x + 2, y2);
  } else {
    // 3 columns of dots
    ctx.moveTo(x - 4, y1);
    ctx.lineTo(x - 4, y2);
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.moveTo(x + 4, y1);
    ctx.lineTo(x + 4, y2);
  }
  ctx.setLineDash([2, 3]);
  ctx.stroke();
}

// Draw a single DNA strand (backbone line + nucleotide blocks)
function drawStrand(s, colors) {
  ctx.save();
  ctx.globalAlpha = s.opacity;

  // 1. Draw Backbone line
  let strokeColor = colors.backboneTemplate;
  let lineWidth = 4;
  
  if (s.type === 'synthesized') {
    // Check if base at index is primer or new
    // We draw primer part magenta, synthesized part lime green
    drawSplitBackbone(s);
  } else {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const startX = (s.start - 29.5) * BASE_SPACING + s.xOffset;
    const endX = (s.end - 29.5) * BASE_SPACING + s.xOffset;
    ctx.moveTo(startX, s.y);
    ctx.lineTo(endX, s.y);
    ctx.stroke();
  }

  // 2. Draw Nucleotides
  s.bases.forEach((base, localIdx) => {
    // Map local index to global index
    let globalIdx = 0;
    let isPrimerBase = false;

    if (s.dir === '5-3') {
      globalIdx = s.start + localIdx;
    } else {
      globalIdx = s.end - (s.bases.length - 1 - localIdx);
    }
    if (s.type === 'synthesized') {
      isPrimerBase = (globalIdx >= s.primerStart && globalIdx <= s.primerEnd);
    }

    const x = (globalIdx - 29.5) * BASE_SPACING + s.xOffset;
    const y = s.y;

    // Square colors
    let baseColor = BASE_COLORS[base];
    let borderColor = 'rgba(0,0,0,0.15)';
    let isTargetHighlight = (isPerfectTargetDna(s, stepIndex) && stepIndex >= 9);

    if (isTargetHighlight) {
      // Glow golden border for target DNA
      borderColor = '#f59e0b';
    }

    // Draw base rectangle
    ctx.fillStyle = baseColor;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = isTargetHighlight ? 3.5 : 1.5;
    
    // Smooth shadows
    ctx.shadowBlur = 4;
    ctx.shadowColor = baseColor;

    // Rounded rectangle drawing helper
    drawRoundedRect(x - BASE_SIZE/2, y - BASE_SIZE/2, BASE_SIZE, BASE_SIZE, 6);
    ctx.fill();
    ctx.stroke();

    // Reset shadow
    ctx.shadowBlur = 0;

    // Draw base text letter
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 8.5px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(base, x, y + 0.5);

    // Draw primer designation indicators (small dot under primers)
    if (s.type === 'synthesized' && isPrimerBase) {
      ctx.fillStyle = '#d946ef';
      ctx.beginPath();
      ctx.arc(x, y + (s.dir === '5-3' ? -13 : 13), 2, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // 3. Draw Direction Labels (5' and 3')
  ctx.fillStyle = colors.text;
  ctx.font = '700 11px Outfit, sans-serif';
  ctx.textBaseline = 'middle';

  const leftLabel = s.dir === '5-3' ? "5'" : "3'";
  const rightLabel = s.dir === '5-3' ? "3'" : "5'";

  // Left Label position
  const firstX = (s.start - 29.5) * BASE_SPACING - 20 + s.xOffset;
  ctx.textAlign = 'right';
  ctx.fillText(leftLabel, firstX, s.y);

  // Right Label position
  const lastX = (s.end - 29.5) * BASE_SPACING + 20 + s.xOffset;
  ctx.textAlign = 'left';
  ctx.fillText(rightLabel, lastX, s.y);

  // Target DNA badge display
  if (isPerfectTargetDna(s, stepIndex) && stepIndex >= 9 && s.id === 'A3') {
    ctx.fillStyle = '#ea580c';
    ctx.font = '700 11px Noto Sans KR, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("Target DNA 단편", 0, s.y - 22);
  }

  ctx.restore();
}

// Draw split backbone for newly synthesized strands (primer portion colored magenta)
function drawSplitBackbone(s) {
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';

  const totalBases = s.bases.length;

  for (let i = 0; i < totalBases - 1; i++) {
    let globalIdx1 = 0;
    let globalIdx2 = 0;

    if (s.dir === '5-3') {
      globalIdx1 = s.start + i;
      globalIdx2 = s.start + i + 1;
    } else {
      globalIdx1 = s.end - (totalBases - 1 - i);
      globalIdx2 = s.end - (totalBases - 1 - (i + 1));
    }

    const isPrimer1 = (globalIdx1 >= s.primerStart && globalIdx1 <= s.primerEnd);
    const isPrimer2 = (globalIdx2 >= s.primerStart && globalIdx2 <= s.primerEnd);

    ctx.strokeStyle = (isPrimer1 && isPrimer2) ? '#d946ef' : '#84cc16'; // Magenta or Lime green

    const x1 = (globalIdx1 - 29.5) * BASE_SPACING + s.xOffset;
    const x2 = (globalIdx2 - 29.5) * BASE_SPACING + s.xOffset;

    ctx.beginPath();
    ctx.moveTo(x1, s.y);
    ctx.lineTo(x2, s.y);
    ctx.stroke();
  }
}

// Rounded rectangle helper
function drawRoundedRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Draw Taq Polymerase Enzyme
function drawTaqPolymerase(poly) {
  ctx.save();
  
  // Outer glow
  ctx.shadowBlur = 10;
  ctx.shadowColor = '#f43f5e';
  
  // Body circle
  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.arc(poly.x, poly.y, 12, 0, Math.PI * 2);
  ctx.fill();

  // Reset shadow
  ctx.shadowBlur = 0;

  // Add border
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Text inside
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 7px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText("Taq", poly.x, poly.y);

  ctx.restore();
}
