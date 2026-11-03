/**
 * Avance Curricular LICD - Pontificia Universidad Católica de Chile
 * Script interactivo optimizado para Desktop y Celulares (Touch, Bottom Sheet, Flechas Miro Bézier).
 */

const FALLBACK_MALLA = {
  creditos_totales: 405,
  areas: {
    "IIC": { "nombre": "Computación", "color": "#3b82f6" },
    "MAT": { "nombre": "Matemáticas", "color": "#a855f7" },
    "IMT": { "nombre": "Ciencia de Datos / IMC", "color": "#ef4444" },
    "EYP": { "nombre": "Estadística", "color": "#10b981" },
    "ETI": { "nombre": "Ética", "color": "#14b8a6" },
    "OFG": { "nombre": "Formación General", "color": "#f97316" },
    "OPR": { "nombre": "OPR / Minor", "color": "#64748b" },
    "REQ": { "nombre": "Transversal", "color": "#eab308" }
  },
  cursos: [
    { id: "IIC1103", nombre: "Introducción a la Programación", area: "IIC", creditos: 10, semestre: 1, prerequisitos: [] },
    { id: "MAT1107", nombre: "Introducción al Cálculo", area: "MAT", creditos: 10, semestre: 1, prerequisitos: [] },
    { id: "MAT1207", nombre: "Introducción al Álgebra y Geometría", area: "MAT", creditos: 10, semestre: 1, prerequisitos: [] },
    { id: "MAT007", nombre: "Taller de Matemáticas para Estadística", area: "MAT", creditos: 5, semestre: 1, prerequisitos: [] },
    { id: "FIL2001", nombre: "Filosofía: ¿Para Qué?", area: "OFG", creditos: 10, semestre: 1, prerequisitos: [] },
    { id: "VRA100C", nombre: "Examen de Comunicación Escrita", area: "REQ", creditos: 0, semestre: 1, prerequisitos: [] },

    { id: "IIC2233", nombre: "Programación Avanzada", area: "IIC", creditos: 10, semestre: 2, prerequisitos: ["IIC1103"] },
    { id: "IMT2200", nombre: "Introducción a la Ciencia de Datos", area: "IMT", creditos: 10, semestre: 2, prerequisitos: ["IIC1103", "MAT1207"] },
    { id: "IMT2210", nombre: "Álgebra Lineal para Ciencia de Datos", area: "IMT", creditos: 10, semestre: 2, prerequisitos: ["IIC1103", "MAT1107", "MAT1207"] },
    { id: "MAT1610", nombre: "Cálculo I", area: "MAT", creditos: 10, semestre: 2, prerequisitos: ["MAT1107"] },
    { id: "TTF001", nombre: "Electivo Formación Teológica", area: "OFG", creditos: 10, semestre: 2, prerequisitos: [] },
    { id: "VRA2000", nombre: "Test de Inglés", area: "REQ", creditos: 0, semestre: 2, prerequisitos: [] },

    { id: "IIC1253", nombre: "Matemáticas Discretas", area: "IIC", creditos: 10, semestre: 3, prerequisitos: ["IMT2210"] },
    { id: "IMT2220", nombre: "Cálculo para Ciencia de Datos", area: "IMT", creditos: 10, semestre: 3, prerequisitos: ["IMT2210", "MAT1610"] },
    { id: "IMT2230", nombre: "Álgebra Lineal Avanzada y Modelamiento", area: "IMT", creditos: 10, semestre: 3, prerequisitos: ["IMT2210", "MAT1610"] },
    { id: "ETI195", nombre: "Ética para Ciencia de Datos y Estadística", area: "ETI", creditos: 10, semestre: 3, prerequisitos: ["IIC2233", "IMT2200"] },
    { id: "OFG1", nombre: "Electivo Formación General 1", area: "OFG", creditos: 10, semestre: 3, prerequisitos: [] },

    { id: "EYP1025", nombre: "Modelos Probabilísticos", area: "EYP", creditos: 10, semestre: 4, prerequisitos: ["IMT2210", "IMT2230"] },
    { id: "IIC2133", nombre: "Estructuras de Datos y Algoritmos", area: "IIC", creditos: 10, semestre: 4, prerequisitos: ["IIC2233", "IIC1253"] },
    { id: "IIC2413", nombre: "Bases de Datos", area: "IIC", creditos: 10, semestre: 4, prerequisitos: ["IIC2233"] },
    { id: "IMT2250", nombre: "Optimización para Ciencia de Datos", area: "IMT", creditos: 10, semestre: 4, prerequisitos: ["IMT2210", "IMT2220"] },
    { id: "OFG2", nombre: "Electivo Formación General 2", area: "OFG", creditos: 10, semestre: 4, prerequisitos: [] },

    { id: "EYP2114", nombre: "Inferencia Estadística", area: "EYP", creditos: 10, semestre: 5, prerequisitos: ["EYP1025"] },
    { id: "IIC2613", nombre: "Inteligencia Artificial", area: "IIC", creditos: 10, semestre: 5, prerequisitos: ["IIC2233", "EYP1025"] },
    { id: "IIC2440", nombre: "Procesamiento de Datos Masivos", area: "IIC", creditos: 10, semestre: 5, prerequisitos: ["IIC2133", "IIC2413"] },
    { id: "OPR1", nombre: "Optativo de Profundización / Minor 1", area: "OPR", creditos: 10, semestre: 5, prerequisitos: [] },
    { id: "OFG3", nombre: "Electivo Formación General 3", area: "OFG", creditos: 10, semestre: 5, prerequisitos: [] },

    { id: "EYP210I", nombre: "Procesos Estocásticos Aplicados", area: "EYP", creditos: 10, semestre: 6, prerequisitos: ["EYP2114"] },
    { id: "EYP230I", nombre: "Análisis de Regresión", area: "EYP", creditos: 10, semestre: 6, prerequisitos: ["EYP2114"] },
    { id: "IIC2026", nombre: "Visualización de Información", area: "IIC", creditos: 10, semestre: 6, prerequisitos: ["IIC1103"] },
    { id: "IIC2433", nombre: "Minería de Datos", area: "IIC", creditos: 10, semestre: 6, prerequisitos: ["IIC1103", "IMT2210", "EYP1025"] },
    { id: "OFG4", nombre: "Electivo Formación General 4", area: "OFG", creditos: 10, semestre: 6, prerequisitos: [] },

    { id: "EYP211I", nombre: "Simulación Estocástica", area: "EYP", creditos: 10, semestre: 7, prerequisitos: ["EYP210I"] },
    { id: "EYP280I", nombre: "Métodos Bayesianos", area: "EYP", creditos: 10, semestre: 7, prerequisitos: ["EYP2114"] },
    { id: "IMT2260", nombre: "Teoría de Aprendizaje Automático", area: "IMT", creditos: 10, semestre: 7, prerequisitos: ["IMT2250", "EYP2114"] },
    { id: "OPR2", nombre: "Optativo de Profundización / Minor 2", area: "OPR", creditos: 10, semestre: 7, prerequisitos: [] },
    { id: "OFG5", nombre: "Electivo Formación General 5", area: "OFG", creditos: 10, semestre: 7, prerequisitos: [] },

    { id: "IMT2270", nombre: "Proyecto de Graduación", area: "IMT", creditos: 10, semestre: 8, prerequisitos: ["ETI195", "IMT2250", "EYP280I", "IMT2260"] },
    { id: "OPR3", nombre: "Optativo de Profundización / Minor 3", area: "OPR", creditos: 10, semestre: 8, prerequisitos: [] },
    { id: "OPR4", nombre: "Optativo de Profundización / Minor 4", area: "OPR", creditos: 10, semestre: 8, prerequisitos: [] },
    { id: "OPR5", nombre: "Optativo de Profundización / Minor 5", area: "OPR", creditos: 10, semestre: 8, prerequisitos: [] },
    { id: "OFG6", nombre: "Electivo Formación General 6", area: "OFG", creditos: 10, semestre: 8, prerequisitos: [] },
    { id: "VRA0001", nombre: "Integridad Académica", area: "REQ", creditos: 0, semestre: 1, prerequisitos: [] }
  ]
};

// Application State
let mallaData = FALLBACK_MALLA;
let approvedCourses = new Set();
let selectedCourseId = null;
let hoveredCourseId = null;
let showAllArrows = false;
let activeAreaFilter = "ALL";
let searchQuery = "";

// Course lookup map
let courseMap = new Map();

// Initialize App
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch("data/malla.json");
    if (res.ok) {
      mallaData = await res.json();
    }
  } catch (e) {
    console.warn("Usando datos locales embebidos (CORS o file://)");
  }

  // Populate course map
  mallaData.cursos.forEach(c => courseMap.set(c.id, c));

  // Load persistence
  loadStorage();

  // Setup DOM elements
  initFilters();
  initListeners();
  initSemesterNav();
  renderBoard();
  updateStats();

  // Initial draw of connections
  setTimeout(() => {
    drawConnections();
  }, 120);
});

// Load progress from LocalStorage
function loadStorage() {
  try {
    const saved = localStorage.getItem("licd_approved_v2");
    if (saved) {
      approvedCourses = new Set(JSON.parse(saved));
    }
    const savedArrows = localStorage.getItem("licd_show_all_arrows");
    if (savedArrows !== null) {
      showAllArrows = JSON.parse(savedArrows);
      const checkbox = document.getElementById("toggle-all-arrows");
      if (checkbox) checkbox.checked = showAllArrows;
      updateToggleText();
    }
  } catch (e) {
    console.error("Error al cargar localStorage:", e);
  }
}

function saveStorage() {
  localStorage.setItem("licd_approved_v2", JSON.stringify([...approvedCourses]));
  localStorage.setItem("licd_show_all_arrows", JSON.stringify(showAllArrows));
}

// Quick Semester Navigator
function initSemesterNav() {
  const btns = document.querySelectorAll(".sem-nav-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      const semNum = btn.dataset.sem;
      const targetCol = document.getElementById(`sem-col-${semNum}`);
      if (targetCol) {
        targetCol.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Track scroll position to update active semester pill
  const boardWrapper = document.getElementById("board-wrapper");
  boardWrapper.addEventListener("scroll", () => {
    updateActiveSemesterNav();
  }, { passive: true });
}

function updateActiveSemesterNav() {
  const boardWrapper = document.getElementById("board-wrapper");
  const scrollLeft = boardWrapper.scrollLeft + (boardWrapper.clientWidth / 2);

  for (let s = 1; s <= 8; s++) {
    const col = document.getElementById(`sem-col-${s}`);
    if (col) {
      const colLeft = col.offsetLeft;
      const colRight = colLeft + col.offsetWidth;
      if (scrollLeft >= colLeft && scrollLeft <= colRight) {
        document.querySelectorAll(".sem-nav-btn").forEach(b => {
          b.classList.toggle("active", b.dataset.sem === String(s));
        });
        break;
      }
    }
  }
}

// Initialize Filters
function initFilters() {
  const container = document.getElementById("area-filters");
  container.innerHTML = "";

  // 'All' Pill
  const allPill = document.createElement("button");
  allPill.className = `pill ${activeAreaFilter === 'ALL' ? 'active' : ''}`;
  allPill.innerHTML = `<span class="pill-dot" style="background:#fff"></span> Todos`;
  allPill.addEventListener("click", () => {
    activeAreaFilter = "ALL";
    updatePills();
    applyFilter();
  });
  container.appendChild(allPill);

  // Discipline Pills
  Object.entries(mallaData.areas).forEach(([code, data]) => {
    const pill = document.createElement("button");
    pill.className = `pill ${activeAreaFilter === code ? 'active' : ''}`;
    pill.style.setProperty("--pill-color", data.color);
    pill.style.setProperty("--pill-bg", data.color);
    pill.innerHTML = `<span class="pill-dot" style="background:${data.color}"></span> ${data.nombre}`;
    pill.addEventListener("click", () => {
      activeAreaFilter = (activeAreaFilter === code) ? "ALL" : code;
      updatePills();
      applyFilter();
    });
    container.appendChild(pill);
  });
}

function updatePills() {
  const pills = document.querySelectorAll("#area-filters .pill");
  pills.forEach((p, idx) => {
    if (idx === 0) {
      p.classList.toggle("active", activeAreaFilter === "ALL");
    } else {
      const code = Object.keys(mallaData.areas)[idx - 1];
      p.classList.toggle("active", activeAreaFilter === code);
    }
  });
}

// Event Listeners
function initListeners() {
  // Toggle All Arrows (Miro style)
  const arrowToggle = document.getElementById("toggle-all-arrows");
  arrowToggle.addEventListener("change", (e) => {
    showAllArrows = e.target.checked;
    updateToggleText();
    saveStorage();
    drawConnections();
  });

  // Search input
  const searchInput = document.getElementById("input-search");
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    applyFilter();
  });

  // Reset progress
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("¿Estás seguro de que deseas reiniciar tu avance? Todos los ramos quedarán en estado pendiente.")) {
      approvedCourses.clear();
      saveStorage();
      renderBoard();
      updateStats();
      drawConnections();
    }
  });

  // Export JSON
  document.getElementById("btn-export").addEventListener("click", exportProgress);

  // Import JSON
  document.getElementById("input-import").addEventListener("change", importProgress);

  // Drawer Close
  document.getElementById("drawer-close-btn").addEventListener("click", closeDrawer);

  // Drawer Backdrop (Mobile tap outside bottom sheet)
  const backdrop = document.getElementById("drawer-backdrop");
  if (backdrop) {
    backdrop.addEventListener("click", closeDrawer);
  }

  // Drawer Toggle Approval
  document.getElementById("drawer-toggle-btn").addEventListener("click", () => {
    if (selectedCourseId) {
      toggleCourseApproval(selectedCourseId);
      updateDrawer(selectedCourseId);
    }
  });

  // Window Resize & Board Scroll listener for arrows
  let isDrawing = false;
  const requestDraw = () => {
    if (!isDrawing) {
      isDrawing = true;
      requestAnimationFrame(() => {
        drawConnections();
        isDrawing = false;
      });
    }
  };

  window.addEventListener("resize", requestDraw, { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(requestDraw, 150), { passive: true });

  const boardWrapper = document.getElementById("board-wrapper");
  boardWrapper.addEventListener("scroll", requestDraw, { passive: true });
}

function updateToggleText() {
  const textEl = document.getElementById("toggle-status-text");
  if (showAllArrows) {
    textEl.innerText = "Todas las flechas";
    textEl.style.color = "#10b981";
  } else {
    textEl.innerText = "Al seleccionar curso";
    textEl.style.color = "var(--accent-blue)";
  }
}

// Render the 8 Semester Columns
function renderBoard() {
  const row = document.getElementById("semesters-row");
  row.innerHTML = "";

  for (let s = 1; s <= 8; s++) {
    const col = document.createElement("div");
    col.className = "semester-col";
    col.id = `sem-col-${s}`;

    const semCourses = mallaData.cursos.filter(c => c.semestre === s);
    const semCredits = semCourses.reduce((acc, c) => acc + c.creditos, 0);

    col.innerHTML = `
      <div class="sem-header">
        <span class="sem-title">Semestre ${s}</span>
        <span class="sem-credits">${semCredits} Créditos</span>
      </div>
      <div class="sem-courses-list" id="sem-list-${s}"></div>
    `;

    const listContainer = col.querySelector(`#sem-list-${s}`);

    semCourses.forEach(c => {
      const card = createCourseCard(c);
      listContainer.appendChild(card);
    });

    row.appendChild(col);
  }

  applyFilter();
}

// Create Card Element
function createCourseCard(course) {
  const isApproved = approvedCourses.has(course.id);
  const prereqsMet = checkPrereqsMet(course);
  
  let statusClass = "locked";
  let statusText = "Bloqueado";
  if (isApproved) {
    statusClass = "approved";
    statusText = "Aprobado";
  } else if (prereqsMet) {
    statusClass = "available";
    statusText = "Disponible";
  }

  const areaInfo = mallaData.areas[course.area] || { nombre: course.area, color: "#64748b" };

  const card = document.createElement("div");
  card.className = `course-card ${statusClass}`;
  card.id = `card-${course.id}`;
  card.dataset.id = course.id;
  card.dataset.area = course.area;
  card.style.borderLeftColor = areaInfo.color;

  card.innerHTML = `
    <div class="card-top">
      <span class="card-code" style="color:${areaInfo.color}">${course.id}</span>
      <span class="card-credits">${course.creditos} cr</span>
    </div>
    <div class="card-name">${course.nombre}</div>
    <div class="card-bottom">
      <span class="card-tag" style="background:${areaInfo.color}25; color:${areaInfo.color}">${course.area}</span>
      <div style="display:flex; align-items:center; gap:8px;">
        <span class="card-status-badge ${statusClass}">
          ${isApproved ? '✓' : (prereqsMet ? '●' : '🔒')} ${statusText}
        </span>
        <button class="check-btn" title="Marcar como aprobado">✓</button>
      </div>
    </div>
  `;

  // Checkmark Click: Toggle Approval
  const checkBtn = card.querySelector(".check-btn");
  checkBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleCourseApproval(course.id);
  });

  // Card Click: Select & Open Drawer / Bottom Sheet
  card.addEventListener("click", () => {
    if (selectedCourseId === course.id) {
      selectedCourseId = null;
      closeDrawer();
    } else {
      selectedCourseId = course.id;
      openDrawer(course.id);
    }
    updateCardHighlights();
    drawConnections();
  });

  // Hover Events for Dynamic Arrows (Desktops/Tablets)
  card.addEventListener("mouseenter", () => {
    hoveredCourseId = course.id;
    updateCardHighlights();
    drawConnections();
  });

  card.addEventListener("mouseleave", () => {
    hoveredCourseId = null;
    updateCardHighlights();
    drawConnections();
  });

  return card;
}

// Check if all prerequisites of a course are approved
function checkPrereqsMet(course) {
  if (!course.prerequisitos || course.prerequisitos.length === 0) return true;
  return course.prerequisitos.every(pid => approvedCourses.has(pid));
}

// Toggle Course Approval
function toggleCourseApproval(courseId) {
  if (approvedCourses.has(courseId)) {
    approvedCourses.delete(courseId);
  } else {
    approvedCourses.add(courseId);
  }
  saveStorage();
  renderBoard();
  updateStats();
  if (selectedCourseId) updateDrawer(selectedCourseId);
  drawConnections();
}

// Update Highlights on Cards (Dim non-connected, highlight prereqs & unlocks)
function updateCardHighlights() {
  const activeId = hoveredCourseId || selectedCourseId;

  document.querySelectorAll(".course-card").forEach(c => {
    c.classList.remove("selected", "highlight-prereq-node", "highlight-unlock-node", "dimmed");
  });

  if (!activeId) return;

  const activeCourse = courseMap.get(activeId);
  if (!activeCourse) return;

  const cardActive = document.getElementById(`card-${activeId}`);
  if (cardActive) cardActive.classList.add("selected");

  // Prerequisites of active
  const prereqs = activeCourse.prerequisitos || [];
  prereqs.forEach(pid => {
    const el = document.getElementById(`card-${pid}`);
    if (el) el.classList.add("highlight-prereq-node");
  });

  // Courses that active unlocks
  const unlocks = mallaData.cursos.filter(c => (c.prerequisitos || []).includes(activeId));
  unlocks.forEach(u => {
    const el = document.getElementById(`card-${u.id}`);
    if (el) el.classList.add("highlight-unlock-node");
  });
}

// Filter and Search Application
function applyFilter() {
  document.querySelectorAll(".course-card").forEach(card => {
    const id = card.dataset.id;
    const course = courseMap.get(id);
    if (!course) return;

    let matchesArea = (activeAreaFilter === "ALL" || course.area === activeAreaFilter);
    let matchesSearch = true;
    if (searchQuery) {
      const matchName = course.nombre.toLowerCase().includes(searchQuery);
      const matchCode = course.id.toLowerCase().includes(searchQuery);
      matchesSearch = matchName || matchCode;
    }

    if (matchesArea && matchesSearch) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });

  // Re-draw arrows after DOM adjustments
  requestAnimationFrame(drawConnections);
}

// ================= SVG ARROWS ENGINE (MIRO STYLE) =================
function drawConnections() {
  const svgAmbient = document.getElementById("svg-paths-ambient");
  const svgActive = document.getElementById("svg-paths-active");
  const board = document.getElementById("board-container");

  if (!svgAmbient || !svgActive || !board) return;

  svgAmbient.innerHTML = "";
  svgActive.innerHTML = "";

  const boardRect = board.getBoundingClientRect();
  const activeId = hoveredCourseId || selectedCourseId;

  // 1. Draw Ambient Connections if showAllArrows is active
  if (showAllArrows) {
    mallaData.cursos.forEach(course => {
      (course.prerequisitos || []).forEach(prereqId => {
        if (activeId && (course.id === activeId || prereqId === activeId)) return;

        const pathD = calculateBezierPath(prereqId, course.id, boardRect);
        if (pathD) {
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", pathD);
          path.setAttribute("class", "arrow-ambient");
          path.setAttribute("marker-end", "url(#arrow-ambient)");
          svgAmbient.appendChild(path);
        }
      });
    });
  }

  // 2. Draw Active Connections (Focused on Hover/Select)
  if (activeId) {
    const activeCourse = courseMap.get(activeId);
    if (activeCourse) {
      // Inbound: Prerequisites -> Active (Amber)
      (activeCourse.prerequisitos || []).forEach(prereqId => {
        const pathD = calculateBezierPath(prereqId, activeId, boardRect);
        if (pathD) {
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", pathD);
          path.setAttribute("class", "arrow-prereq");
          path.setAttribute("marker-end", "url(#arrow-prereq)");
          svgActive.appendChild(path);
        }
      });

      // Outbound: Active -> Unlocks (Cyan)
      mallaData.cursos
        .filter(c => (c.prerequisitos || []).includes(activeId))
        .forEach(unlocked => {
          const pathD = calculateBezierPath(activeId, unlocked.id, boardRect);
          if (pathD) {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", pathD);
            path.setAttribute("class", "arrow-unlock");
            path.setAttribute("marker-end", "url(#arrow-unlock)");
            svgActive.appendChild(path);
          }
        });
    }
  }
}

// Calculate Cubic Bezier Curve between two cards
function calculateBezierPath(fromId, toId, boardRect) {
  const fromEl = document.getElementById(`card-${fromId}`);
  const toEl = document.getElementById(`card-${toId}`);

  if (!fromEl || !toEl) return null;
  if (fromEl.style.display === "none" || toEl.style.display === "none") return null;

  const r1 = fromEl.getBoundingClientRect();
  const r2 = toEl.getBoundingClientRect();

  // Coordinates relative to board container
  const x1 = r1.right - boardRect.left;
  const y1 = (r1.top + r1.height / 2) - boardRect.top;

  const x2 = r2.left - boardRect.left;
  const y2 = (r2.top + r2.height / 2) - boardRect.top;

  // Horizontal curvature offset
  const dx = Math.max(25, (x2 - x1) * 0.45);

  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

// ================= STATS & DASHBOARD =================
function updateStats() {
  let approvedCr = 0;
  let approvedCount = 0;
  let availableCount = 0;

  mallaData.cursos.forEach(c => {
    if (approvedCourses.has(c.id)) {
      approvedCr += c.creditos;
      approvedCount++;
    } else if (checkPrereqsMet(c)) {
      availableCount++;
    }
  });

  const totalCr = mallaData.creditos_totales || 405;
  const pct = Math.min(100, Math.round((approvedCr / totalCr) * 100));

  document.getElementById("stat-credits").innerText = approvedCr;
  document.getElementById("stat-courses").innerText = approvedCount;
  document.getElementById("stat-percent").innerText = `${pct}%`;
  document.getElementById("stat-available").innerText = availableCount;
  document.getElementById("progress-bar-fill").style.width = `${pct}%`;
}

// ================= DRAWER / BOTTOM SHEET INSPECTOR =================
function openDrawer(courseId) {
  updateDrawer(courseId);
  document.getElementById("course-drawer").classList.add("open");
  const backdrop = document.getElementById("drawer-backdrop");
  if (backdrop) backdrop.classList.add("active");
}

function closeDrawer() {
  document.getElementById("course-drawer").classList.remove("open");
  const backdrop = document.getElementById("drawer-backdrop");
  if (backdrop) backdrop.classList.remove("active");
  selectedCourseId = null;
  updateCardHighlights();
  drawConnections();
}

function updateDrawer(courseId) {
  const course = courseMap.get(courseId);
  if (!course) return;

  const isApproved = approvedCourses.has(course.id);
  const prereqsMet = checkPrereqsMet(course);
  const areaInfo = mallaData.areas[course.area] || { nombre: course.area, color: "#64748b" };

  document.getElementById("drawer-name").innerText = course.nombre;
  document.getElementById("drawer-code").innerText = course.id;
  document.getElementById("drawer-sem").innerText = course.semestre;
  document.getElementById("drawer-credits").innerText = course.creditos;

  const badge = document.getElementById("drawer-area-badge");
  badge.innerText = areaInfo.nombre;
  badge.style.background = areaInfo.color;

  const statusEl = document.getElementById("drawer-status");
  if (isApproved) {
    statusEl.innerText = "Aprobado";
    statusEl.style.color = "var(--accent-green)";
  } else if (prereqsMet) {
    statusEl.innerText = "Disponible";
    statusEl.style.color = "var(--accent-blue)";
  } else {
    statusEl.innerText = "Bloqueado";
    statusEl.style.color = "var(--text-dim)";
  }

  // Prereqs list
  const prereqsList = document.getElementById("drawer-prereqs");
  prereqsList.innerHTML = "";
  if (!course.prerequisitos || course.prerequisitos.length === 0) {
    prereqsList.innerHTML = `<span style="font-size:0.82rem; color:var(--text-muted)">Sin prerrequisitos directos.</span>`;
  } else {
    course.prerequisitos.forEach(pid => {
      const pCourse = courseMap.get(pid);
      const pApproved = approvedCourses.has(pid);
      const item = document.createElement("div");
      item.className = `req-badge-item ${pApproved ? 'is-approved' : 'is-pending'}`;
      item.innerHTML = `
        <div>
          <strong>${pid}</strong> · ${pCourse ? pCourse.nombre : ''}
        </div>
        <span style="font-size:0.75rem; color:${pApproved ? 'var(--accent-green)' : 'var(--accent-amber)'}">
          ${pApproved ? 'Aprobado ✓' : 'Pendiente ⏳'}
        </span>
      `;
      prereqsList.appendChild(item);
    });
  }

  // Unlocks list
  const unlocksList = document.getElementById("drawer-unlocks");
  unlocksList.innerHTML = "";
  const unlocks = mallaData.cursos.filter(c => (c.prerequisitos || []).includes(course.id));
  if (unlocks.length === 0) {
    unlocksList.innerHTML = `<span style="font-size:0.82rem; color:var(--text-muted)">No desbloquea asignaturas adicionales.</span>`;
  } else {
    unlocks.forEach(u => {
      const uApproved = approvedCourses.has(u.id);
      const item = document.createElement("div");
      item.className = `req-badge-item ${uApproved ? 'is-approved' : ''}`;
      item.innerHTML = `
        <div>
          <strong>${u.id}</strong> · ${u.nombre}
        </div>
        <span style="font-size:0.75rem; color:var(--text-muted)">Semestre ${u.semestre}</span>
      `;
      unlocksList.appendChild(item);
    });
  }

  // Toggle button text
  const toggleBtn = document.getElementById("drawer-toggle-btn");
  if (isApproved) {
    toggleBtn.innerText = "Desmarcar Aprobado";
    toggleBtn.className = "btn btn-danger";
  } else {
    toggleBtn.innerText = "Marcar como Aprobado";
    toggleBtn.className = "btn btn-primary";
  }
}

// ================= EXPORT / IMPORT =================
function exportProgress() {
  const data = {
    carrera: "LICD - UC",
    fecha: new Date().toISOString(),
    aprobados: [...approvedCourses]
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `avance_licd_uc_${new Date().toISOString().split("T")[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importProgress(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target.result);
      if (Array.isArray(parsed.aprobados)) {
        approvedCourses = new Set(parsed.aprobados);
        saveStorage();
        renderBoard();
        updateStats();
        drawConnections();
        alert("¡Avance importado exitosamente!");
      } else {
        alert("El archivo no tiene el formato esperado.");
      }
    } catch (err) {
      alert("Error al leer el archivo JSON: " + err.message);
    }
  };
  reader.readAsText(file);
}
