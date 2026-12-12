// route flow — Controller for 4-Menu App, Night Shift / Light Themes, Routing & Maps

(function () {
  const { NODES, LINES } = window.TRANSIT_DATA;
  const { getSearchCatalog, planRoutes, formatMinutes, isPeakHour } = window.TRANSIT_ROUTER;

  const catalog = getSearchCatalog();
  const SAVED_KEY = "routeflow_saved_routes_v1";
  const THEME_KEY = "routeflow_theme_v1";

  // DOM Elements
  const sidebar = document.getElementById("rfSidebar");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navItems = document.querySelectorAll(".rf-nav-item");
  const views = {
    plan: document.getElementById("viewPlan"),
    result: document.getElementById("viewResult"),
    network: document.getElementById("viewNetwork"),
    schedule: document.getElementById("viewSchedule"),
    saved: document.getElementById("viewSaved")
  };

  // Theme Controls
  const sidebarThemeBtn = document.getElementById("sidebarThemeBtn");
  const headerThemeBtn = document.getElementById("headerThemeBtn");
  const mobileThemeBtn = document.getElementById("mobileThemeBtn");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const headerThemeDot = document.getElementById("headerThemeDot");
  const headerThemeText = document.getElementById("headerThemeText");

  // Header Status
  const headerDateLabel = document.getElementById("headerDateLabel");
  const liveClockDisplay = document.getElementById("liveClockDisplay");
  const peakPeriodBadge = document.getElementById("peakPeriodBadge");

  // Planner Controls
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const originInput = document.getElementById("originInput");
  const destInput = document.getElementById("destInput");
  const originDropdown = document.getElementById("originDropdown");
  const destDropdown = document.getElementById("destDropdown");
  const swapBtn = document.getElementById("swapBtn");
  const departureTimeInput = document.getElementById("departureTimeInput");
  const setNowBtn = document.getElementById("setNowBtn");
  const routePrefSelect = document.getElementById("routePrefSelect");
  const findRouteBtn = document.getElementById("findRouteBtn");
  const homeQuickPresets = document.getElementById("homeQuickPresets");
  const pickOriginMapBtn = document.getElementById("pickOriginMapBtn");
  const pickDestMapBtn = document.getElementById("pickDestMapBtn");

  // Result View Controls
  const backToPlanBtn = document.getElementById("backToPlanBtn");
  const resultRouteTitle = document.getElementById("resultRouteTitle");
  const resultRouteSub = document.getElementById("resultRouteSub");
  const toggleCompareBtn = document.getElementById("toggleCompareBtn");
  const saveCurrentRouteBtn = document.getElementById("saveCurrentRouteBtn");
  const routeOptionsList = document.getElementById("routeOptionsList");
  const efficiencyBanner = document.getElementById("efficiencyBanner");
  const effTitle = document.getElementById("effTitle");
  const effDesc = document.getElementById("effDesc");
  const resultKpiGrid = document.getElementById("resultKpiGrid");
  const routeTimelineBody = document.getElementById("routeTimelineBody");
  const boardingSummaryCard = document.getElementById("boardingSummaryCard");
  const preDepartureTipsCard = document.getElementById("preDepartureTipsCard");
  const fitMapBtn = document.getElementById("fitMapBtn");

  // Network View Controls
  const networkModeSwitch = document.getElementById("networkModeSwitch");
  const schematicMapWrap = document.getElementById("schematicMapWrap");
  const networkLiveMapWrap = document.getElementById("networkLiveMapWrap");
  const networkLinesList = document.getElementById("networkLinesList");
  const selectedLineBadge = document.getElementById("selectedLineBadge");
  const netToPlanBtn = document.getElementById("netToPlanBtn");

  // Schedule View Controls
  const schedOriginSelect = document.getElementById("schedOriginSelect");
  const schedLineSelect = document.getElementById("schedLineSelect");
  const schedTimeInput = document.getElementById("schedTimeInput");
  const schedApplyBtn = document.getElementById("schedApplyBtn");
  const schedTableTitle = document.getElementById("schedTableTitle");
  const schedTableSub = document.getElementById("schedTableSub");
  const schedTableBody = document.getElementById("schedTableBody");
  const schedNextCard = document.getElementById("schedNextCard");

  // Saved View Controls
  const savedFeaturedSlot = document.getElementById("savedFeaturedSlot");
  const savedRoutesList = document.getElementById("savedRoutesList");
  const savedToPlanBtn = document.getElementById("savedToPlanBtn");

  // Global Map Pick Modal
  const globalPickModal = document.getElementById("globalPickModal");
  const gpTitle = document.getElementById("gpTitle");
  const gpCloseBtn = document.getElementById("gpCloseBtn");

  // State
  let selectedOrigin = findCatalogByName("Universitas Indonesia (UI Depok)");
  let selectedDest = findCatalogByName("SCBD / Pacific Place");
  let currentResult = null;
  let selectedRouteIdx = 0;
  let showInefficientOverlay = false;
  let activeLineFilter = null;
  let lastRouteBounds = null;
  const stopMarkersByNodeId = new Map();

  // Maps
  let resultMap = null;
  let resultNetBgLayer = null;
  let resultInefficientLayer = null;
  let resultActiveLayer = null;
  let resultMarkersLayer = null;

  let networkMap = null;
  let networkMapLayer = null;

  let pickerMap = null;
  let pickTarget = null; // 'origin' | 'dest'

  // Utilities
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findCatalogByName(name) {
    return (
      catalog.find((c) => c.name.toLowerCase() === name.toLowerCase()) ||
      catalog.find((c) => c.name.toLowerCase().includes(name.toLowerCase())) ||
      catalog[0]
    );
  }

  function formatRupiah(amount) {
    if (!amount) return "Gratis";
    return "Rp " + amount.toLocaleString("id-ID");
  }

  function kindBadgeLabel(kind) {
    switch (kind) {
      case "krl":
        return "Stasiun KRL";
      case "kai":
        return "Stasiun KAI";
      case "tj":
        return "Halte TJ";
      case "hub":
        return "Hub Transit";
      default:
        return "Lokasi";
    }
  }

  // Theme Management (Night Shift / Light)
  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem(THEME_KEY, t);
    const isDark = t === "dark";
    themeIcon.textContent = isDark ? "🌙" : "☀️";
    themeLabel.textContent = isDark ? "Night shift" : "Light mode";
    headerThemeDot.textContent = isDark ? "🌙" : "☀️";
    headerThemeText.textContent = isDark ? "Night shift" : "Light";
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  // Navigation (4 Menus + Subview Result)
  function switchView(viewKey) {
    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle("active", key === viewKey);
    });

    const navTarget = viewKey === "result" ? "plan" : viewKey;
    navItems.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === navTarget);
    });

    sidebar.classList.remove("open");

    if (viewKey === "result") {
      initResultMap();
      setTimeout(() => {
        resultMap.invalidateSize();
        if (lastRouteBounds) {
          resultMap.fitBounds(lastRouteBounds, { padding: [36, 36], maxZoom: 14, animate: false });
        }
      }, 100);
    } else if (viewKey === "network") {
      renderSchematicMap();
      if (!networkLiveMapWrap.hidden) {
        initNetworkMap();
        setTimeout(() => networkMap.invalidateSize(), 100);
      }
    } else if (viewKey === "schedule") {
      renderScheduleTable();
    } else if (viewKey === "saved") {
      renderSavedRoutes();
    }
  }

  // Header Date & Clock
  function updateDateAndClock() {
    const now = new Date();
    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const months = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    headerDateLabel.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    updateClockBadge();
  }

  function setTimeToNow() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const val = `${hh}:${mm}`;
    departureTimeInput.value = val;
    schedTimeInput.value = val;
    updateClockBadge();
  }

  function parseMinutes(val, fallback = 8 * 60) {
    if (!val) return fallback;
    const [hh, mm] = val.split(":").map((n) => parseInt(n, 10));
    if (Number.isNaN(hh) || Number.isNaN(mm)) return fallback;
    return hh * 60 + mm;
  }

  function updateClockBadge() {
    const mins = parseMinutes(departureTimeInput.value);
    liveClockDisplay.textContent = `${formatMinutes(mins)} WIB`;
    if (mins >= 23 * 60 + 30 || mins < 4 * 60 + 15) {
      peakPeriodBadge.textContent = "Malam";
      peakPeriodBadge.className = "rf-peak-tag is-peak";
    } else if (isPeakHour(mins)) {
      peakPeriodBadge.textContent = "Jam Sibuk";
      peakPeriodBadge.className = "rf-peak-tag is-peak";
    } else {
      peakPeriodBadge.textContent = "Normal";
      peakPeriodBadge.className = "rf-peak-tag";
    }
  }

  // Autocomplete
  function setupAutocomplete(inputEl, dropdownEl, onSelect) {
    let activeIdx = -1;
    let currentMatches = [];

    function renderList(query) {
      const q = (query || "").trim().toLowerCase();
      currentMatches = q
        ? catalog
            .filter(
              (item) =>
                item.name.toLowerCase().includes(q) || item.area.toLowerCase().includes(q)
            )
            .slice(0, 10)
        : catalog.slice(0, 10);

      activeIdx = -1;
      dropdownEl.innerHTML = "";
      if (currentMatches.length === 0) {
        dropdownEl.classList.remove("open");
        return;
      }

      currentMatches.forEach((item) => {
        const div = document.createElement("div");
        div.className = "ac-item";
        div.innerHTML = `
          <div>
            <div class="ac-name">${escapeHtml(item.name)}</div>
            <div class="ac-sub">${escapeHtml(item.area)}</div>
          </div>
          <span class="ac-badge">${kindBadgeLabel(item.kind)}</span>
        `;
        div.addEventListener("mousedown", (ev) => {
          ev.preventDefault();
          choose(item);
        });
        dropdownEl.appendChild(div);
      });
      dropdownEl.classList.add("open");
    }

    function choose(item) {
      inputEl.value = item.name;
      dropdownEl.classList.remove("open");
      onSelect(item);
    }

    inputEl.addEventListener("focus", () => renderList(inputEl.value));
    inputEl.addEventListener("input", () => renderList(inputEl.value));
    inputEl.addEventListener("keydown", (e) => {
      if (!dropdownEl.classList.contains("open")) return;
      const items = dropdownEl.querySelectorAll(".ac-item");
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = Math.min(items.length - 1, activeIdx + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = Math.max(0, activeIdx - 1);
      } else if (e.key === "Enter" && activeIdx >= 0 && currentMatches[activeIdx]) {
        e.preventDefault();
        choose(currentMatches[activeIdx]);
        return;
      } else if (e.key === "Escape") {
        dropdownEl.classList.remove("open");
        return;
      }
      items.forEach((el, idx) => el.classList.toggle("active", idx === activeIdx));
    });
    inputEl.addEventListener("blur", () => {
      setTimeout(() => dropdownEl.classList.remove("open"), 150);
    });
  }

  // Result Leaflet Map
  function initResultMap() {
    if (resultMap) return;
    resultMap = L.map("map", { zoomControl: true }).setView([-6.22, 106.825], 12);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(resultMap);

    resultNetBgLayer = L.layerGroup().addTo(resultMap);
    resultInefficientLayer = L.layerGroup().addTo(resultMap);
    resultActiveLayer = L.layerGroup().addTo(resultMap);
    resultMarkersLayer = L.layerGroup().addTo(resultMap);

    for (const line of LINES) {
      const coords = line.stops.map((s) => [NODES[s.nodeId].lat, NODES[s.nodeId].lng]);
      L.polyline(coords, { color: line.color, weight: 2, opacity: 0.16 }).addTo(resultNetBgLayer);
    }

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => resultMap.invalidateSize()).observe(document.getElementById("map"));
    }
  }

  // Execute Route Search & Render Result View
  function runRouteSearch() {
    if (originInput.value && selectedOrigin && originInput.value !== selectedOrigin.name) {
      const m = catalog.find((c) => c.name.toLowerCase().includes(originInput.value.toLowerCase()));
      if (m) selectedOrigin = m;
    }
    if (destInput.value && selectedDest && destInput.value !== selectedDest.name) {
      const m = catalog.find((c) => c.name.toLowerCase().includes(destInput.value.toLowerCase()));
      if (m) selectedDest = m;
    }

    if (!selectedOrigin || !selectedDest) return;
    if (selectedOrigin.lat === selectedDest.lat && selectedOrigin.lng === selectedDest.lng) {
      alert("Lokasi awal dan tujuan tidak boleh sama.");
      return;
    }

    const startMin = parseMinutes(departureTimeInput.value);
    updateClockBadge();
    currentResult = planRoutes(selectedOrigin, selectedDest, startMin, routePrefSelect.value);
    selectedRouteIdx = 0;

    if (!currentResult || currentResult.routes.length === 0) {
      alert("Tidak ditemukan rute yang terhubung untuk lokasi tersebut.");
      return;
    }

    resultRouteTitle.textContent = `${selectedOrigin.name} → ${selectedDest.name}`;
    resultRouteSub.textContent = `Berangkat ${formatMinutes(startMin)} WIB • Rute dioptimalkan untuk menghindari jalan memutar`;

    switchView("result");
    renderResultOptions();
    renderEfficiencyBanner();
    renderActiveRouteUI();
    syncSaveButtonState();
  }

  function renderResultOptions() {
    routeOptionsList.innerHTML = "";
    currentResult.routes.forEach((route, idx) => {
      const card = document.createElement("div");
      card.className = "rf-option-card" + (idx === selectedRouteIdx ? " selected" : "");
      const pills = route.legs
        .map((leg) => {
          if (leg.kind === "walk" || leg.kind === "feeder") {
            return `<span class="mode-pill" style="background:#10B981">${leg.kind === "feeder" ? "JakLingko/Ojol" : "Jalan"} ${leg.duration}m</span>`;
          }
          if (leg.kind === "transfer") {
            return `<span class="mode-pill" style="background:#F59E0B">Transit ${leg.duration}m</span>`;
          }
          return `<span class="mode-pill" style="background:${leg.color}">${escapeHtml(leg.shortName)}</span>`;
        })
        .join(`<span class="mode-arrow">›</span>`);

      card.innerHTML = `
        <div class="rf-opt-top">
          <span class="rf-opt-tag">${escapeHtml(route.badge)}</span>
          <span class="rf-opt-dur mono">${route.totalDuration} mnt</span>
        </div>
        <div class="rf-opt-pills">${pills}</div>
        <div class="rf-opt-meta">
          <span class="mono">${formatMinutes(route.startTime)} → ${formatMinutes(route.endTime)}</span>
          <span>${route.transfersCount === 0 ? "0 transit" : `${route.transfersCount}x transit`} • ${formatRupiah(route.totalFare)}</span>
        </div>
      `;

      card.addEventListener("click", () => {
        selectedRouteIdx = idx;
        renderResultOptions();
        renderActiveRouteUI();
      });
      routeOptionsList.appendChild(card);
    });
  }

  function renderEfficiencyBanner() {
    const best = currentResult.routes[0];
    const slow = currentResult.inefficient;
    if (!slow || slow.totalDuration <= best.totalDuration + 4) {
      efficiencyBanner.hidden = true;
      return;
    }
    const savedMin = slow.totalDuration - best.totalDuration;
    const trDiff = slow.transfersCount - best.transfersCount;
    const slowNames = slow.legs.filter((l) => l.kind === "transit").map((l) => l.shortName).join(" → ");
    const bestNames = best.legs.filter((l) => l.kind === "transit").map((l) => l.shortName).join(" → ");

    efficiencyBanner.hidden = false;
    effTitle.textContent = `Hemat ${savedMin} menit${trDiff > 0 ? ` & ${trDiff}x transit lebih sedikit` : ""} dibanding rute memutar`;
    effDesc.innerHTML = `Rekomendasi <strong>${escapeHtml(bestNames || "Optimal")}</strong> (${best.totalDuration} mnt) lebih cepat dibandingkan rute kurang efisien via <em>${escapeHtml(slowNames)}</em> (${slow.totalDuration} mnt).`;
  }

  function renderActiveRouteUI() {
    const route = currentResult.routes[selectedRouteIdx];
    const firstTransit = route.legs.find((l) => l.kind === "transit");

    // 3 KPI Cards
    const nextDepStr = firstTransit ? `${formatMinutes(firstTransit.departureTime)} WIB` : `${formatMinutes(route.startTime)} WIB`;
    const nextDepSub = firstTransit
      ? `Tiba di titik naik ${formatMinutes(firstTransit.arrivalAtStop)} • Tunggu ${firstTransit.waitMinutes} mnt (tiap ${firstTransit.headway} mnt)`
      : "Berangkat langsung berjalan kaki";

    const transitStatus = route.transfersCount === 0 ? "Tanpa transit" : `${route.transfersCount}x Transit`;
    const transitSub = `${route.totalStops} pemberhentian • Estimasi ${formatRupiah(route.totalFare)}`;

    resultKpiGrid.innerHTML = `
      <div class="rf-kpi-card">
        <div class="rf-kpi-label">Keberangkatan Berikutnya</div>
        <div class="rf-kpi-value mono">${nextDepStr}</div>
        <div class="rf-kpi-sub">${escapeHtml(nextDepSub)}</div>
      </div>
      <div class="rf-kpi-card">
        <div class="rf-kpi-label">Estimasi Perjalanan</div>
        <div class="rf-kpi-value mono">± ${route.totalDuration} menit</div>
        <div class="rf-kpi-sub">Estimasi tiba ${formatMinutes(route.endTime)} WIB</div>
      </div>
      <div class="rf-kpi-card">
        <div class="rf-kpi-label">Status Transit</div>
        <div class="rf-kpi-value">${transitStatus}</div>
        <div class="rf-kpi-sub">${escapeHtml(transitSub)}</div>
      </div>
    `;

    // Timeline
    const timelineHtml = route.legs
      .map((leg, legIdx) => {
        if (leg.kind === "walk" || leg.kind === "feeder" || leg.kind === "transfer") {
          return `
            <div class="leg-step">
              <div class="leg-rail is-walk"></div>
              <div class="leg-dot" style="background:${leg.color}"></div>
              <div class="leg-head">
                <div class="leg-title">${escapeHtml(leg.modeLabel)}</div>
                <div class="leg-time mono">${formatMinutes(leg.startTime)} – ${formatMinutes(leg.endTime)} (${leg.duration}m)</div>
              </div>
              <div class="leg-sub">${escapeHtml(leg.guide)}</div>
              ${leg.tip ? `<div class="leg-guide-tip">💡 ${escapeHtml(leg.tip)}</div>` : ""}
            </div>
          `;
        }

        const stopsCount = Math.max(0, leg.stops.length - 1);
        const stopsRows = leg.stops
          .map((s) => {
            const bColor = s.role === "Naik" ? "#10B981" : s.role === "Turun" ? "#E11D48" : leg.color;
            return `
              <div class="stop-row" data-node-id="${s.nodeId}">
                <div class="stop-row-left">
                  <span class="stop-bullet" style="background:${bColor}"></span>
                  <span class="stop-name">${escapeHtml(s.name)}</span>
                  <span class="stop-kind">(${s.role})</span>
                </div>
                <span class="stop-eta mono">${formatMinutes(s.eta)}</span>
              </div>
            `;
          })
          .join("");

        return `
          <div class="leg-step">
            <div class="leg-rail" style="background:${leg.color}"></div>
            <div class="leg-dot" style="background:${leg.color}"></div>
            <div class="leg-head">
              <div class="leg-title">${escapeHtml(leg.fromName)} → ${escapeHtml(leg.toName)}</div>
              <div class="leg-time mono">${formatMinutes(leg.departureTime)} – ${formatMinutes(leg.endTime)}</div>
            </div>
            <div>
              <span class="leg-line-badge" style="background:${leg.color}">${escapeHtml(leg.lineName)} • ${escapeHtml(leg.directionLabel)}</span>
            </div>
            <div class="leg-schedule-box">
              <div>🕒 Tiba di stasiun/halte: <strong class="mono">${formatMinutes(leg.arrivalAtStop)}</strong> • Tunggu: <strong class="mono">${leg.waitMinutes} mnt</strong></div>
              <div>🚆 Berangkat: <strong class="mono">${formatMinutes(leg.departureTime)}</strong> → Tiba: <strong class="mono">${formatMinutes(leg.endTime)}</strong> (${leg.rideMinutes} mnt perjalanan)</div>
            </div>
            <button type="button" class="stops-toggle" data-target="rf-stops-${legIdx}">
              <span>Lihat ${leg.stops.length} stasiun/halte yang dilewati (${stopsCount} segmen)</span>
              <span>▾</span>
            </button>
            <div class="stops-list open" id="rf-stops-${legIdx}">${stopsRows}</div>
          </div>
        `;
      })
      .join("");

    routeTimelineBody.innerHTML = `<div class="timeline">${timelineHtml}</div>`;

    routeTimelineBody.querySelectorAll(".stops-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.dataset.target);
        if (el) {
          const open = el.classList.toggle("open");
          btn.querySelector("span:last-child").textContent = open ? "▴" : "▾";
        }
      });
    });

    routeTimelineBody.querySelectorAll(".stop-row").forEach((row) => {
      row.addEventListener("click", () => {
        const m = stopMarkersByNodeId.get(row.dataset.nodeId);
        if (m && resultMap) {
          resultMap.setView(m.getLatLng(), 14, { animate: true });
          m.openPopup();
        }
      });
    });

    // Right Column: Boarding Summary Card
    if (firstTransit) {
      const pills = firstTransit.upcomingDepartures
        .map((t, i) => {
          const wait = Math.max(0, Math.round(t - firstTransit.arrivalAtStop));
          return `<span class="dep-pill mono ${i === 0 ? "is-primary" : ""}">${formatMinutes(t)} (${wait === 0 ? "Berangkat" : `+${wait}m`})</span>`;
        })
        .join("");

      boardingSummaryCard.innerHTML = `
        <div class="rf-info-badge">TITIK KEBERANGKATAN UTAMA</div>
        <h3 class="rf-card-title" style="margin-top:8px;">Naik di ${escapeHtml(firstTransit.fromName)}</h3>
        <p class="rf-card-sub" style="margin-top:4px;">${escapeHtml(firstTransit.lineName)} • ${escapeHtml(firstTransit.directionLabel)}</p>
        <div class="dep-pills">${pills}</div>
        <button id="jumpToSchedBtn" class="rf-btn-primary" type="button" style="margin-top:14px;width:100%;">
          Lihat jadwal lengkap stasiun →
        </button>
      `;
      document.getElementById("jumpToSchedBtn").addEventListener("click", () => {
        schedOriginSelect.value = firstTransit.fromNodeId;
        populateSchedLines();
        schedTimeInput.value = departureTimeInput.value;
        switchView("schedule");
      });
    } else {
      boardingSummaryCard.innerHTML = `
        <div class="rf-info-badge">AKSES LANGSUNG</div>
        <h3 class="rf-card-title" style="margin-top:8px;">Jalan kaki langsung</h3>
        <p class="rf-card-sub" style="margin-top:4px;">Jarak lokasi awal dan tujuan sangat dekat, tidak perlu naik kereta atau bus.</p>
      `;
    }

    // Pre-departure Tips Card
    const tipText = firstTransit?.tip || "Siapkan kartu uang elektronik (KMT / e-Money / JakLingko) sebelum memasuki gate.";
    preDepartureTipsCard.innerHTML = `
      <div class="rf-info-badge">PANDUAN LAPANGAN</div>
      <h3 class="rf-card-title" style="margin-top:8px;">Cek posisi sebelum berangkat</h3>
      <p class="rf-card-sub" style="margin-top:6px;line-height:1.55;">${escapeHtml(tipText)}</p>
    `;

    renderResultMapLayers(route);
  }

  function renderResultMapLayers(route) {
    initResultMap();
    resultActiveLayer.clearLayers();
    resultInefficientLayer.clearLayers();
    resultMarkersLayer.clearLayers();
    stopMarkersByNodeId.clear();

    const boundsPts = [
      [selectedOrigin.lat, selectedOrigin.lng],
      [selectedDest.lat, selectedDest.lng]
    ];

    if (showInefficientOverlay && currentResult.inefficient) {
      for (const leg of currentResult.inefficient.legs) {
        if (leg.kind === "transit") {
          const coords = leg.stops.map((s) => [s.lat, s.lng]);
          L.polyline(coords, {
            color: "#DC2626",
            weight: 4.5,
            opacity: 0.75,
            dashArray: "8, 8"
          })
            .bindTooltip(`Rute Lambat: ${leg.shortName} (${currentResult.inefficient.totalDuration} mnt)`, { sticky: true })
            .addTo(resultInefficientLayer);
          coords.forEach((c) => boundsPts.push(c));
        }
      }
    }

    for (const leg of route.legs) {
      if (leg.kind === "walk" || leg.kind === "feeder" || leg.kind === "transfer") {
        L.polyline([leg.fromCoords, leg.toCoords], {
          color: leg.color,
          weight: 4,
          opacity: 0.9,
          dashArray: "6, 8"
        })
          .bindTooltip(`${leg.modeLabel} (${leg.duration} mnt)`)
          .addTo(resultActiveLayer);
        boundsPts.push(leg.fromCoords, leg.toCoords);
      } else if (leg.kind === "transit") {
        const coords = leg.stops.map((s) => [s.lat, s.lng]);
        coords.forEach((c) => boundsPts.push(c));

        L.polyline(coords, { color: "#ffffff", weight: 8.5, opacity: 0.9 }).addTo(resultActiveLayer);
        L.polyline(coords, { color: leg.color, weight: 5, opacity: 0.96 })
          .bindTooltip(`${leg.shortName} • ${leg.rideMinutes} mnt`)
          .addTo(resultActiveLayer);

        leg.stops.forEach((s) => {
          const isEnd = s.role === "Naik" || s.role === "Turun";
          const marker = L.circleMarker([s.lat, s.lng], {
            radius: isEnd ? 7 : 4.5,
            color: isEnd ? "#0f172a" : leg.color,
            weight: isEnd ? 2.5 : 2,
            fillColor: "#ffffff",
            fillOpacity: 1
          }).addTo(resultMarkersLayer);

          const n = NODES[s.nodeId];
          marker.bindPopup(`
            <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:185px;color:#0f172a">
              <div style="font-size:10.5px;font-weight:800;color:${leg.color};text-transform:uppercase">${escapeHtml(leg.shortName)} • ${s.role}</div>
              <div style="font-size:13px;font-weight:800;margin-top:2px">${escapeHtml(s.name)}</div>
              <div style="font-size:11px;color:#475569">${escapeHtml(s.area)}</div>
              <div style="font-size:11.5px;font-weight:700;margin-top:5px">Estimasi: ${formatMinutes(s.eta)} WIB</div>
              ${n?.tip ? `<div style="font-size:10.5px;color:#0c4a6e;background:#f0f9ff;padding:5px 7px;border-radius:5px;margin-top:5px">${escapeHtml(n.tip)}</div>` : ""}
            </div>
          `);
          stopMarkersByNodeId.set(s.nodeId, marker);
        });
      }
    }

    L.marker([selectedOrigin.lat, selectedOrigin.lng], {
      icon: L.divIcon({
        className: "",
        html: `<div class="custom-pin" style="width:28px;height:28px;background:#10B981;">A</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      })
    })
      .bindPopup(`<strong>Lokasi Awal (A)</strong><br>${escapeHtml(selectedOrigin.name)}`)
      .addTo(resultMarkersLayer);

    L.marker([selectedDest.lat, selectedDest.lng], {
      icon: L.divIcon({
        className: "",
        html: `<div class="custom-pin" style="width:28px;height:28px;background:#E11D48;">B</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      })
    })
      .bindPopup(`<strong>Lokasi Tujuan (B)</strong><br>${escapeHtml(selectedDest.name)}`)
      .addTo(resultMarkersLayer);

    lastRouteBounds = L.latLngBounds(boundsPts);
    resultMap.invalidateSize();
    resultMap.fitBounds(lastRouteBounds, { padding: [36, 36], maxZoom: 14, animate: false });
  }

  // VIEW 2: JARINGAN KRL & TRANSJAKARTA
  function renderSchematicMap() {
    const dimOthers = activeLineFilter !== null;
    const op = (id) => (!dimOthers || activeLineFilter === id ? "1" : "0.18");

    const svg = `
      <svg viewBox="0 0 640 380" width="100%" style="max-height:360px;font-family:'Plus Jakarta Sans',sans-serif;">
        <!-- Lin Tangerang (Purple) -->
        <polyline points="60,120 140,120 190,120" fill="none" stroke="#9333EA" stroke-width="5" stroke-linecap="round" opacity="${op("KRL_TANGERANG")}" />
        <!-- KA Bandara (Amber) -->
        <polyline points="85,65 140,120 190,120 280,190 340,210" fill="none" stroke="#D97706" stroke-width="4" stroke-dasharray="6,4" stroke-linecap="round" opacity="${op("KAI_BANDARA")}" />
        <!-- Lin Cikarang (Blue) -->
        <polyline points="265,68 190,120 220,175 280,190 340,210 420,200 520,200 585,200" fill="none" stroke="#0284C7" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" opacity="${op("KRL_CIKARANG_MANGGARAI")}" />
        <polyline points="265,68 375,115 420,200" fill="none" stroke="#0369A1" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="${op("KRL_CIKARANG_SENEN")}" />
        <!-- Lin Bogor (Red) -->
        <polyline points="245,55 285,105 340,210 340,275 340,320 340,356" fill="none" stroke="#E11D48" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="${op("KRL_BOGOR")}" />
        <!-- Lin Rangkasbitung (Green) -->
        <polyline points="220,175 170,220 115,270 60,315" fill="none" stroke="#16A34A" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" opacity="${op("KRL_RANGKAS")}" />
        <!-- TransJakarta Koridor 1 Backbone (Royal Blue dashed) -->
        <polyline points="245,55 245,145 280,190 255,255" fill="none" stroke="#1D4ED8" stroke-width="4" stroke-dasharray="5,4" opacity="${op("TJ_1")}" />

        <!-- Hub & Station Nodes -->
        ${renderSvgNode(245, 55, "Jakarta Kota", "st_kota", -8, -10, "end")}
        ${renderSvgNode(265, 68, "Kp. Bandan", "st_kampung_bandan", 10, 3)}
        ${renderSvgNode(85, 65, "Bandara Soetta", "st_bandara_soetta", 10, 4)}
        ${renderSvgNode(60, 120, "Tangerang", "st_tangerang", 0, -12, "middle")}
        ${renderSvgNode(190, 120, "Duri", "st_duri", -10, -10, "end")}
        ${renderSvgNode(375, 115, "Ps. Senen", "st_pasar_senen", 10, 4)}
        ${renderSvgNode(285, 105, "Juanda", "st_juanda", 10, 4)}
        ${renderSvgNode(220, 175, "Tanah Abang", "st_tanah_abang", -10, -10, "end")}
        ${renderSvgNode(280, 190, "Sudirman / Dukuh Atas", "st_sudirman", -8, -12, "end")}
        ${renderSvgNode(340, 210, "Manggarai", "st_manggarai", 10, -8)}
        ${renderSvgNode(420, 200, "Jatinegara", "st_jatinegara", 0, -12, "middle")}
        ${renderSvgNode(520, 200, "Bekasi", "st_bekasi", 0, -12, "middle")}
        ${renderSvgNode(585, 200, "Cikarang", "st_cikarang", 0, 18, "middle")}
        ${renderSvgNode(170, 220, "Kebayoran", "st_kebayoran", -10, -8, "end")}
        ${renderSvgNode(115, 270, "Jurangmangu", "st_jurangmangu", -10, -8, "end")}
        ${renderSvgNode(60, 315, "Serpong", "st_serpong", 0, 18, "middle")}
        ${renderSvgNode(255, 255, "Blok M / CSW", "tj_blok_m", -10, 4, "end")}
        ${renderSvgNode(340, 252, "Cawang", "st_cawang", 10, 4)}
        ${renderSvgNode(340, 290, "UI Depok", "st_ui", 10, 4)}
        ${renderSvgNode(340, 323, "Depok", "st_depok", 10, 4)}
        ${renderSvgNode(340, 356, "Bogor", "st_bogor", 10, 4)}
      </svg>
    `;
    schematicMapWrap.innerHTML = svg;

    schematicMapWrap.querySelectorAll("[data-svg-node]").forEach((el) => {
      el.addEventListener("click", () => {
        const nodeId = el.getAttribute("data-svg-node");
        if (NODES[nodeId]) {
          schedOriginSelect.value = nodeId;
          populateSchedLines();
          switchView("schedule");
        }
      });
    });

    renderNetworkLinesSidebar();
  }

  function renderSvgNode(x, y, label, nodeId, dx = 9, dy = 4, anchor = "start") {
    return `
      <g class="svg-station" data-svg-node="${nodeId}" style="cursor:pointer">
        <circle cx="${x}" cy="${y}" r="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-size="10.5" font-weight="700" fill="currentColor" style="paint-order:stroke;stroke:var(--bg-input);stroke-width:4px;stroke-linejoin:round;">${escapeHtml(label)}</text>
      </g>
    `;
  }

  function renderNetworkLinesSidebar() {
    networkLinesList.innerHTML = "";
    LINES.forEach((line) => {
      const startN = NODES[line.stops[0].nodeId];
      const endN = NODES[line.stops[line.stops.length - 1].nodeId];
      const item = document.createElement("div");
      item.className = "rf-line-item" + (activeLineFilter === line.id ? " active" : "");
      item.innerHTML = `
        <div class="rf-line-left">
          <span class="rf-line-swatch" style="background:${line.color}"></span>
          <div>
            <div class="rf-line-name">${escapeHtml(line.shortName)}</div>
            <div class="rf-line-meta">${escapeHtml(startN.name.replace(/^(Stasiun|Halte TJ|Halte TransJakarta)\s+/i, ""))} ↔ ${escapeHtml(endN.name.replace(/^(Stasiun|Halte TJ|Halte TransJakarta)\s+/i, ""))}</div>
          </div>
        </div>
        <span class="ac-badge mono">~${line.headwayPeak}–${line.headwayOffPeak}m</span>
      `;
      item.addEventListener("click", () => {
        activeLineFilter = activeLineFilter === line.id ? null : line.id;
        selectedLineBadge.textContent = activeLineFilter ? line.shortName : "Semua Jalur";
        renderSchematicMap();
        if (!networkLiveMapWrap.hidden) renderNetworkLiveLayers();
      });
      networkLinesList.appendChild(item);
    });
  }

  function initNetworkMap() {
    if (networkMap) return;
    networkMap = L.map("networkMap").setView([-6.22, 106.825], 11);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(networkMap);
    networkMapLayer = L.layerGroup().addTo(networkMap);
    renderNetworkLiveLayers();
  }

  function renderNetworkLiveLayers() {
    if (!networkMapLayer) return;
    networkMapLayer.clearLayers();
    for (const line of LINES) {
      const isSelected = !activeLineFilter || activeLineFilter === line.id;
      const coords = line.stops.map((s) => [NODES[s.nodeId].lat, NODES[s.nodeId].lng]);
      L.polyline(coords, {
        color: line.color,
        weight: isSelected ? 4.5 : 2,
        opacity: isSelected ? 0.92 : 0.2
      })
        .bindTooltip(line.name)
        .addTo(networkMapLayer);
    }
    for (const key of Object.keys(NODES)) {
      const n = NODES[key];
      L.circleMarker([n.lat, n.lng], {
        radius: n.type === "hub" ? 5 : 3.2,
        color: "#0f172a",
        weight: 1.5,
        fillColor: "#ffffff",
        fillOpacity: 1
      })
        .bindPopup(`<strong>${escapeHtml(n.name)}</strong><br>${escapeHtml(n.area)}`)
        .addTo(networkMapLayer);
    }
  }

  // VIEW 3: JADWAL KERETA & BUS
  function initScheduleSelectors() {
    const nodeList = Object.values(NODES).sort((a, b) => a.name.localeCompare(b.name));
    schedOriginSelect.innerHTML = nodeList
      .map((n) => `<option value="${n.id}">${escapeHtml(n.name)}</option>`)
      .join("");
    schedOriginSelect.value = "st_manggarai";
    populateSchedLines();
  }

  function populateSchedLines() {
    const originId = schedOriginSelect.value;
    const options = [];
    for (const line of LINES) {
      const idx = line.stops.findIndex((s) => s.nodeId === originId);
      if (idx === -1) continue;
      if (idx < line.stops.length - 1) {
        const destN = NODES[line.stops[line.stops.length - 1].nodeId];
        options.push({
          val: `${line.id}|FWD|${idx}`,
          label: `${line.shortName} — Arah ${destN.name.replace(/^(Stasiun|Halte TJ|Halte TransJakarta)\s+/i, "")}`,
          line,
          dir: "FWD",
          idx
        });
      }
      if (idx > 0) {
        const destN = NODES[line.stops[0].nodeId];
        options.push({
          val: `${line.id}|BWD|${idx}`,
          label: `${line.shortName} — Arah ${destN.name.replace(/^(Stasiun|Halte TJ|Halte TransJakarta)\s+/i, "")}`,
          line,
          dir: "BWD",
          idx
        });
      }
    }
    schedLineSelect.innerHTML = options
      .map((o) => `<option value="${o.val}">${escapeHtml(o.label)}</option>`)
      .join("");
    renderScheduleTable();
  }

  function renderScheduleTable() {
    const originId = schedOriginSelect.value;
    const val = schedLineSelect.value;
    if (!val || !NODES[originId]) return;
    const [lineId, dir, idxStr] = val.split("|");
    const idx = parseInt(idxStr, 10);
    const line = LINES.find((l) => l.id === lineId);
    if (!line) return;

    const originNode = NODES[originId];
    const destNode =
      dir === "FWD" ? NODES[line.stops[line.stops.length - 1].nodeId] : NODES[line.stops[0].nodeId];

    // Compute offset to station and ride duration to terminus
    let totalDur = 0;
    for (let i = 0; i < line.stops.length - 1; i++) totalDur += line.stops[i].minutesToNext;
    let offsetFwd = 0;
    for (let i = 0; i < idx; i++) offsetFwd += line.stops[i].minutesToNext;
    const offsetAtStop = dir === "FWD" ? offsetFwd : totalDur - offsetFwd;
    const rideToEnd = dir === "FWD" ? totalDur - offsetFwd : offsetFwd;

    const startMin = parseMinutes(schedTimeInput.value);
    schedTableTitle.textContent = `${originNode.name} → ${destNode.name}`;
    schedTableSub.textContent = `${line.name} • Mulai pukul ${formatMinutes(startMin)} WIB`;

    const departures = [];
    let dep = line.firstDep + offsetAtStop;
    const last = line.lastDep + offsetAtStop;
    while (dep <= last) {
      const hw = isPeakHour(dep) ? line.headwayPeak : line.headwayOffPeak;
      if (dep >= startMin) {
        departures.push({ dep, arr: dep + rideToEnd, peak: isPeakHour(dep) });
        if (departures.length >= 10) break;
      }
      dep += hw;
    }

    if (departures.length === 0) {
      schedTableBody.innerHTML = `<tr><td colspan="4" style="color:var(--text-muted)">Tidak ada keberangkatan tersisa hari ini setelah ${formatMinutes(startMin)} WIB.</td></tr>`;
      schedNextCard.innerHTML = `
        <div class="rf-info-badge">KEBERANGKATAN TERDEKAT</div>
        <div class="rf-big-clock mono">${formatMinutes(line.firstDep + offsetAtStop)}</div>
        <p class="rf-card-sub" style="margin-top:6px;">Kereta/bus pertama besok pagi.</p>
      `;
      return;
    }

    schedTableBody.innerHTML = departures
      .map(
        (d) => `
        <tr data-dep="${formatMinutes(d.dep)}">
          <td class="mono"><strong>${formatMinutes(d.dep)}</strong></td>
          <td class="mono">${formatMinutes(d.arr)}</td>
          <td><span class="mode-pill" style="background:${line.color}">${escapeHtml(line.shortName)}</span></td>
          <td>${d.peak ? '<span style="color:var(--accent-amber);font-weight:700">Jam Sibuk</span>' : '<span style="color:var(--accent-green-text);font-weight:700">Normal • Langsung</span>'}</td>
        </tr>
      `
      )
      .join("");

    schedTableBody.querySelectorAll("tr[data-dep]").forEach((row) => {
      row.addEventListener("click", () => {
        selectedOrigin = catalog.find((c) => c.nodeId === originNode.id) || selectedOrigin;
        selectedDest = catalog.find((c) => c.nodeId === destNode.id) || selectedDest;
        originInput.value = selectedOrigin.name;
        destInput.value = selectedDest.name;
        departureTimeInput.value = row.dataset.dep;
        runRouteSearch();
      });
    });

    const first = departures[0];
    const wait = Math.max(0, first.dep - startMin);
    schedNextCard.innerHTML = `
      <div class="rf-info-badge">KEBERANGKATAN TERDEKAT</div>
      <div class="rf-big-clock mono">${formatMinutes(first.dep)} <span style="font-size:15px;font-weight:600">WIB</span></div>
      <p class="rf-card-sub" style="margin-top:6px;">
        Dalam <strong>${wait} menit</strong> dari ${escapeHtml(originNode.name)} menuju ${escapeHtml(destNode.name)}.
      </p>
      <button id="planFromSchedBtn" class="rf-btn-primary" type="button" style="margin-top:14px;width:100%;">
        Pilih keberangkatan ini →
      </button>
    `;
    document.getElementById("planFromSchedBtn").addEventListener("click", () => {
      selectedOrigin = catalog.find((c) => c.nodeId === originNode.id) || selectedOrigin;
      selectedDest = catalog.find((c) => c.nodeId === destNode.id) || selectedDest;
      originInput.value = selectedOrigin.name;
      destInput.value = selectedDest.name;
      departureTimeInput.value = formatMinutes(first.dep);
      runRouteSearch();
    });
  }

  // VIEW 4: TERSIMPAN
  function getSavedRoutes() {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    const defaults = [
      {
        id: "fav_ui_scbd",
        fromName: "Universitas Indonesia (UI Depok)",
        toName: "SCBD / Pacific Place",
        note: "Komuter KRL Bogor + TJ Koridor 9"
      },
      {
        id: "fav_mri_kota",
        fromName: "Stasiun Manggarai (Hub Sentral)",
        toName: "Stasiun Jakarta Kota",
        note: "Lin Bogor Langsung (0 Transit)"
      },
      {
        id: "fav_bks_blokm",
        fromName: "Stasiun Bekasi",
        toName: "Blok M Square",
        note: "KRL Cikarang + TJ Koridor 1"
      }
    ];
    localStorage.setItem(SAVED_KEY, JSON.stringify(defaults));
    return defaults;
  }

  function saveRouteList(list) {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  }

  function isCurrentRouteSaved() {
    const list = getSavedRoutes();
    return list.some(
      (r) =>
        r.fromName.toLowerCase() === selectedOrigin.name.toLowerCase() &&
        r.toName.toLowerCase() === selectedDest.name.toLowerCase()
    );
  }

  function syncSaveButtonState() {
    const saved = isCurrentRouteSaved();
    saveCurrentRouteBtn.classList.toggle("active", saved);
    saveCurrentRouteBtn.innerHTML = saved ? "<span>✓ Tersimpan</span>" : "<span>🔖 Simpan rute</span>";
  }

  function renderSavedRoutes() {
    const list = getSavedRoutes();
    if (list.length === 0) {
      savedFeaturedSlot.innerHTML = "";
      savedRoutesList.innerHTML = `<p class="rf-card-sub">Belum ada rute tersimpan. Cari rute di menu Rencanakan lalu klik "Simpan rute".</p>`;
      return;
    }

    const [featured, ...others] = list;
    const featOrigin = findCatalogByName(featured.fromName);
    const featDest = findCatalogByName(featured.toName);
    const previewPlan = planRoutes(featOrigin, featDest, parseMinutes(departureTimeInput.value), "fastest");
    const best = previewPlan.routes[0];

    savedFeaturedSlot.innerHTML = `
      <div class="rf-card rf-saved-featured">
        <div>
          <div class="rf-info-badge">RUTE UTAMA TERSIMPAN</div>
          <h2 class="rf-result-title" style="margin-top:8px;font-size:21px;">${escapeHtml(featured.fromName)} → ${escapeHtml(featured.toName)}</h2>
          <p class="rf-card-sub" style="margin-top:4px;">${escapeHtml(featured.note || "Rute favorit komuter Jabodetabek")}</p>
          <div style="display:flex;gap:8px;margin-top:14px;">
            <button id="openFeaturedSavedBtn" class="rf-btn-primary" type="button">Buka rute →</button>
            <button data-del-id="${featured.id}" class="rf-pill-btn" type="button">Hapus</button>
          </div>
        </div>
        <div class="rf-sidebar-card" style="padding:14px 16px;">
          <div class="rf-sc-title">Estimasi Saat Ini: ${best ? `${best.totalDuration} menit` : "-"}</div>
          <div class="rf-sc-desc" style="margin-top:6px;">
            ${best ? best.legs.filter((l) => l.kind === "transit").map((l) => `${l.shortName} (${l.fromName} → ${l.toName})`).join(" • ") : ""}
          </div>
        </div>
      </div>
    `;

    document.getElementById("openFeaturedSavedBtn").addEventListener("click", () => {
      selectedOrigin = featOrigin;
      selectedDest = featDest;
      originInput.value = featOrigin.name;
      destInput.value = featDest.name;
      runRouteSearch();
    });

    savedFeaturedSlot.querySelector("[data-del-id]")?.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-del-id");
      saveRouteList(list.filter((x) => x.id !== id));
      renderSavedRoutes();
    });

    savedRoutesList.innerHTML =
      others.length === 0
        ? `<p class="rf-card-sub">Tidak ada rute tambahan lainnya.</p>`
        : others
            .map(
              (item) => `
          <div class="rf-saved-row">
            <div>
              <div class="rf-quick-name">${escapeHtml(item.fromName)} → ${escapeHtml(item.toName)}</div>
              <div class="rf-quick-meta">${escapeHtml(item.note || "Rute tersimpan")}</div>
            </div>
            <div class="rf-saved-actions">
              <button class="rf-mini-btn" data-open-from="${escapeHtml(item.fromName)}" data-open-to="${escapeHtml(item.toName)}" type="button">Buka →</button>
              <button class="rf-mini-btn" data-del-id="${item.id}" type="button">✕</button>
            </div>
          </div>
        `
            )
            .join("");

    savedRoutesList.querySelectorAll("[data-open-from]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedOrigin = findCatalogByName(btn.dataset.openFrom);
        selectedDest = findCatalogByName(btn.dataset.openTo);
        originInput.value = selectedOrigin.name;
        destInput.value = selectedDest.name;
        runRouteSearch();
      });
    });

    savedRoutesList.querySelectorAll("[data-del-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delId;
        saveRouteList(getSavedRoutes().filter((x) => x.id !== id));
        renderSavedRoutes();
      });
    });
  }

  // Global Map Picker Modal (when user clicks pin icon in Rencanakan view)
  function openGlobalPicker(target) {
    pickTarget = target;
    gpTitle.textContent =
      target === "origin"
        ? "Klik di peta untuk menentukan Lokasi Awal (A)"
        : "Klik di peta untuk menentukan Lokasi Tujuan (B)";
    globalPickModal.hidden = false;

    if (!pickerMap) {
      pickerMap = L.map("pickerMap").setView([-6.22, 106.825], 11);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
      }).addTo(pickerMap);

      pickerMap.on("click", (e) => {
        const { lat, lng } = e.latlng;
        const pt = {
          id: "custom_" + Date.now(),
          name: `Titik Peta (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
          area: "Koordinat Pilihan di Peta",
          lat,
          lng,
          kind: "poi",
          nodeId: null
        };
        if (pickTarget === "origin") {
          selectedOrigin = pt;
          originInput.value = pt.name;
        } else {
          selectedDest = pt;
          destInput.value = pt.name;
        }
        globalPickModal.hidden = true;
      });
    }

    setTimeout(() => pickerMap.invalidateSize(), 100);
  }

  // Wire Events
  navItems.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  brandHomeBtn.addEventListener("click", () => switchView("plan"));
  mobileMenuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

  sidebarThemeBtn.addEventListener("click", toggleTheme);
  headerThemeBtn.addEventListener("click", toggleTheme);
  mobileThemeBtn.addEventListener("click", toggleTheme);

  setupAutocomplete(originInput, originDropdown, (item) => {
    selectedOrigin = item;
  });
  setupAutocomplete(destInput, destDropdown, (item) => {
    selectedDest = item;
  });

  swapBtn.addEventListener("click", () => {
    const tmp = selectedOrigin;
    selectedOrigin = selectedDest;
    selectedDest = tmp;
    originInput.value = selectedOrigin ? selectedOrigin.name : "";
    destInput.value = selectedDest ? selectedDest.name : "";
  });

  setNowBtn.addEventListener("click", setTimeToNow);
  departureTimeInput.addEventListener("change", updateClockBadge);
  findRouteBtn.addEventListener("click", runRouteSearch);
  backToPlanBtn.addEventListener("click", () => switchView("plan"));

  homeQuickPresets.querySelectorAll(".rf-quick-row").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedOrigin = findCatalogByName(btn.dataset.from);
      selectedDest = findCatalogByName(btn.dataset.to);
      originInput.value = selectedOrigin.name;
      destInput.value = selectedDest.name;
      runRouteSearch();
    });
  });

  toggleCompareBtn.addEventListener("click", () => {
    showInefficientOverlay = !showInefficientOverlay;
    toggleCompareBtn.classList.toggle("danger-active", showInefficientOverlay);
    toggleCompareBtn.querySelector("span").textContent = showInefficientOverlay
      ? "Sembunyikan Rute Lambat"
      : "⚡ Bandingkan Rute Lambat";
    if (currentResult) renderResultMapLayers(currentResult.routes[selectedRouteIdx]);
  });

  fitMapBtn.addEventListener("click", () => {
    if (resultMap && lastRouteBounds) {
      resultMap.invalidateSize();
      resultMap.fitBounds(lastRouteBounds, { padding: [36, 36], maxZoom: 14 });
    }
  });

  saveCurrentRouteBtn.addEventListener("click", () => {
    const list = getSavedRoutes();
    if (isCurrentRouteSaved()) {
      const next = list.filter(
        (r) =>
          !(
            r.fromName.toLowerCase() === selectedOrigin.name.toLowerCase() &&
            r.toName.toLowerCase() === selectedDest.name.toLowerCase()
          )
      );
      saveRouteList(next);
    } else {
      const best = currentResult?.routes?.[0];
      const note = best
        ? best.legs.filter((l) => l.kind === "transit").map((l) => l.shortName).join(" + ")
        : "Rute tersimpan";
      list.unshift({
        id: "fav_" + Date.now(),
        fromName: selectedOrigin.name,
        toName: selectedDest.name,
        note
      });
      saveRouteList(list);
    }
    syncSaveButtonState();
  });

  networkModeSwitch.querySelectorAll(".rf-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      networkModeSwitch.querySelectorAll(".rf-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.netmode;
      schematicMapWrap.hidden = mode !== "schematic";
      networkLiveMapWrap.hidden = mode !== "live";
      if (mode === "live") {
        initNetworkMap();
        setTimeout(() => networkMap.invalidateSize(), 100);
      }
    });
  });

  netToPlanBtn.addEventListener("click", () => switchView("plan"));
  savedToPlanBtn.addEventListener("click", () => switchView("plan"));

  schedOriginSelect.addEventListener("change", populateSchedLines);
  schedLineSelect.addEventListener("change", renderScheduleTable);
  schedApplyBtn.addEventListener("click", renderScheduleTable);

  pickOriginMapBtn.addEventListener("click", () => openGlobalPicker("origin"));
  pickDestMapBtn.addEventListener("click", () => openGlobalPicker("dest"));
  gpCloseBtn.addEventListener("click", () => {
    globalPickModal.hidden = true;
  });

  // Boot
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  updateDateAndClock();
  setTimeToNow();
  originInput.value = selectedOrigin.name;
  destInput.value = selectedDest.name;
  initScheduleSelectors();
})();
