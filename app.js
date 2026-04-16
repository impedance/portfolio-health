const SCENARIO_FILES = {
  healthy: "data/healthy_portfolio.json",
  watch: "data/watch_portfolio.json",
  action_required: "data/action_required_portfolio.json"
};

const STATUS_COPY = {
  "В норме": "Портфель соответствует текущему мандату. Существенных отклонений, требующих внимания комитета, не выявлено.",
  "Внимание": "Портфель остаётся в рамках мандата. Показатели требуют мониторинга перед следующим инвестиционным комитетом.",
  "Требует действий": "Одно из ограничений мандата требует немедленного пересмотра. Необходимо подготовить обсуждение для следующего заседания комитета.",
  // English fallback
  "Healthy": "Портфель соответствует текущему мандату. Существенных отклонений, требующих внимания комитета, не выявлено.",
  "Watch": "Портфель остаётся в рамках мандата. Показатели требуют мониторинга перед следующим инвестиционным комитетом.",
  "Action Required": "Одно из ограничений мандата требует немедленного пересмотра. Необходимо подготовить обсуждение для следующего заседания комитета."
};

const KPI_EXPLANATIONS = {
  returnYtd: "Доходность портфеля с начала года. Представлено как фактическое демонстрационное значение, не являющееся прогнозом или гарантией.",
  objective: "Базовый ориентир для обсуждения и мониторинга. Не является гарантией будущей доходности.",
  liquidity: "Доля активов в денежных средствах, депозитах и высоколиквидных инструментах. Используется для оценки краткосрочной гибкости и соблюдения мандата.",
  riskLevel: "Управленческая оценка уровня риска на основе выбранного демонстрационного сценария. Детальные модели риска выходят за рамки MVP.",
  mandateStatus: "Сводка предупреждений и нарушений относительно демонстрационного мандата."
};

let currentScenario = "watch";
let currentData = null;
let activeKpi = null;
let expandedAttentionIndex = null;
let memoVisible = false;
let memoText = "";

async function loadScenario(scenarioKey) {
  if (!SCENARIO_FILES[scenarioKey]) {
    console.error(`event: scenario_load_error`, { error: `Unknown scenario: ${scenarioKey}` });
    return;
  }

  try {
    const response = await fetch(SCENARIO_FILES[scenarioKey]);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    const isValid = validateFixture(data);
    if (!isValid) {
      console.error(`event: scenario_load_error`, { error: "Validation failed" });
      return;
    }

    currentScenario = scenarioKey;
    currentData = data;

    logEvent("scenario_loaded", { scenario: scenarioKey });
    renderAll();
  } catch (error) {
    logEvent("scenario_load_error", { error: error.message });
    renderDataLoadError();
  }
}

function renderDataLoadError() {
  const cockpit = document.getElementById("cockpitRoot");
  cockpit.innerHTML = `
    <div class="card" style="text-align: center; padding: 32px;">
      <p style="color: var(--color-action); font-weight: 600;">Demo data could not be loaded.</p>
      <p style="color: var(--color-muted); font-size: 14px; margin-top: 8px;">Please check the local data files.</p>
    </div>
  `;
}

function validateFixture(data) {
  const requiredFields = [
    "scenario",
    "client.name",
    "client.type",
    "client.mandate",
    "dataStatus.valuationDate",
    "mandateSnapshot.objective",
    "portfolio.returnYtdPct",
    "portfolio.objectivePct",
    "portfolio.liquidityPct",
    "portfolio.durationYears",
    "portfolio.riskLevel",
    "mandate.status",
    "mandate.warnings",
    "mandate.hardBreaches",
    "allocation",
    "attentionPoints",
    "discussionPoints"
  ];

  for (const field of requiredFields) {
    const keys = field.split(".");
    let value = data;
    for (const key of keys) {
      if (value === null || value === undefined || !(key in value)) {
        console.error(`Validation failed: missing field '${field}'`);
        return false;
      }
      value = value[key];
    }
  }

  return true;
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function calculatePortfolioStatus(data) {
  if (data.mandate.hardBreaches > 0) return "Требует действий";
  if (data.mandate.warnings > 0 || data.portfolio.riskLevel === "Повышенный") return "Внимание";
  return "В норме";
}

function getStatusClass(status) {
  if (status === "В норме" || status === "Healthy") return "status-healthy";
  if (status === "Внимание" || status === "Watch") return "status-watch";
  if (status === "Требует действий" || status === "Action Required") return "status-action";
  return "status-neutral";
}

function getStatusClass(status) {
  if (status === "Healthy") return "status-healthy";
  if (status === "Watch") return "status-watch";
  if (status === "Action Required") return "status-action";
  return "status-neutral";
}

function formatPercent(value) {
  const num = parseFloat(value);
  if (isNaN(num)) return value;
  return num > 0 ? `+${num}%` : `${num}%`;
}

function formatRub(value) {
  const num = parseFloat(value);
  if (isNaN(num)) return value;
  return `${(num / 1e9).toFixed(1)}B ₽`;
}

function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  const str = String(value);
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
  return str.replace(/[&<>"']/g, (m) => map[m]);
}

function logEvent(eventName, payload = {}) {
  console.log(`event: ${eventName}`, {
    ...payload,
    timestamp: new Date().toISOString()
  });
}

function getBadgeClass(status) {
  const normalized = status.toLowerCase();
  if (normalized === "в норме" || normalized === "healthy") return "badge-healthy";
  if (normalized === "требует действий" || normalized === "action required") return "badge-action";
  return "badge-watch";
}

function getSeverityClass(severity) {
  const normalized = severity.toLowerCase();
  if (normalized === "high" || normalized === "высокий") return "chip-high";
  if (normalized === "medium" || normalized === "средний") return "chip-medium";
  return "chip-low";
}

function getAllocationClass(assetClass) {
  const normalized = assetClass.toLowerCase();
  if (normalized.includes("офз") || normalized.includes("ofz")) return "ofz";
  if (normalized.includes("корпоративн") || normalized.includes("corporate")) return "corp";
  if (normalized.includes("депозит") || normalized.includes("deposit")) return "deposits";
  if (normalized.includes("денежн") || normalized.includes("cash")) return "cash";
  return "other";
}

function renderHeader(data) {
  const header = document.getElementById("appHeader");
  header.innerHTML = `
    <div class="app-header-inner">
      <div class="product-title" id="productTitle">TRINFICO Панель управления портфелем</div>
      <div class="client-name">${escapeHtml(data.client.name)}</div>
      <div class="client-type">${escapeHtml(data.client.type)} · ${escapeHtml(data.client.mandate)}</div>
      <div class="meta-row">
        <span>Дата оценки: ${formatDate(data.dataStatus.valuationDate)}</span>
        <span class="separator"></span>
        <span class="demo-label">Демо-данные</span>
      </div>
    </div>
  `;
}

function renderStatusCard(data) {
  const section = document.getElementById("statusSection");
  const status = calculatePortfolioStatus(data);
  const warnings = data.mandate.warnings;
  const breaches = data.mandate.hardBreaches;

  let statusText = STATUS_COPY[status] || STATUS_COPY["Healthy"];
  if (status === "Watch" && warnings > 0) {
    statusText = `Портфель остаётся в рамках мандата. ${warnings} показател${warnings === 1 ? "ь" : (warnings >= 2 && warnings <= 4 ? "я" : "ей")} требую${warnings === 1 ? "т" : "т"} мониторинга перед следующим инвестиционным комитетом.`;
  }

  section.innerHTML = `
    <article class="card status-card ${getStatusClass(status)}" aria-labelledby="statusHeading">
      <div class="section-label" id="statusSectionLabel">Статус портфеля</div>
      <div class="status-badge ${getBadgeClass(status)}" role="status" aria-live="polite">${escapeHtml(status)}</div>
      <h1 id="statusHeading">${escapeHtml(getStatusHeading(status))}</h1>
      <p class="status-explanation">${escapeHtml(statusText)}</p>
      <div class="warning-count" aria-label="${warnings} предупреждений, ${breaches} нарушений">
        ${warnings > 0 ? `${warnings} предупреждени${warnings === 1 ? "е" : (warnings >= 2 && warnings <= 4 ? "я" : "й")}` : ""}
        ${warnings > 0 && breaches > 0 ? " · " : ""}
        ${breaches > 0 ? `${breaches} нарушени${breaches === 1 ? "е" : (breaches >= 2 && breaches <= 4 ? "я" : "й")}` : ""}
        ${warnings === 0 && breaches === 0 ? "Нет предупреждений или нарушений" : ""}
      </div>
    </article>
  `;
}

function getStatusHeading(status) {
  switch (status) {
    case "Action Required": return "Портфель требует внимания";
    case "Watch": return "Портфель в рамках мандата";
    case "Healthy": return "Портфель в норме";
    default: return "Статус портфеля";
  }
}

function renderMandateSnapshot(data) {
  const section = document.getElementById("mandateSection");
  const ms = data.mandateSnapshot;

  section.innerHTML = `
    <div class="card mandate-snapshot" aria-labelledby="mandateSectionLabel">
      <div class="section-label" id="mandateSectionLabel">Параметры мандата</div>
      <div class="mandate-row" role="listitem">
        <span class="mandate-label">Цель</span>
        <span class="mandate-value">${escapeHtml(ms.objective)}</span>
      </div>
      <div class="mandate-row" role="listitem">
        <span class="mandate-label">Риск-профиль</span>
        <span class="mandate-value">${escapeHtml(ms.riskProfile)}</span>
      </div>
      <div class="mandate-row" role="listitem">
        <span class="mandate-label">Требование к ликвидности</span>
        <span class="mandate-value">${ms.liquidityRequirementPct}%+</span>
      </div>
      <div class="mandate-row" role="listitem">
        <span class="mandate-label">Дюрация</span>
        <span class="mandate-value">${escapeHtml(ms.durationRangeYears)} лет</span>
      </div>
      <div class="mandate-row" role="listitem">
        <span class="mandate-label">Кредитное качество</span>
        <span class="mandate-value">${escapeHtml(ms.creditQualityRule)}</span>
      </div>
    </div>
  `;
}

function renderKPIGrid(data) {
  const section = document.getElementById("kpiSection");
  const p = data.portfolio;
  const kpis = [
    { key: "returnYtd", label: "Доходность YTD", value: formatPercent(p.returnYtdPct), helper: `Годовая цель: ${p.objectivePct}%` },
    { key: "objective", label: "Цель / Бенчмарк", value: formatPercent(p.objectivePct), helper: "Доходность бенчмарка" },
    { key: "liquidity", label: "Ликвидный буфер", value: `${p.liquidityPct}%`, helper: `Требуется: ${data.mandateSnapshot.liquidityRequirementPct}%+` },
    { key: "riskLevel", label: "Уровень риска", value: escapeHtml(p.riskLevel), helper: escapeHtml(data.mandateSnapshot.riskProfile) },
    { key: "mandateStatus", label: "Статус мандата", value: escapeHtml(data.mandate.status), helper: `${data.mandate.warnings > 0 ? `${data.mandate.warnings} предупреждени${data.mandate.warnings === 1 ? "е" : (data.mandate.warnings >= 2 && data.mandate.warnings <= 4 ? "я" : "й")}` : "Нет предупреждений"}${data.mandate.warnings > 0 && data.mandate.hardBreaches > 0 ? " · " : ""}${data.mandate.hardBreaches > 0 ? `${data.mandate.hardBreaches} нарушени${data.mandate.hardBreaches === 1 ? "е" : (data.mandate.hardBreaches >= 2 && data.mandate.hardBreaches <= 4 ? "я" : "й")}` : ""}`, featured: true }
  ];

  section.innerHTML = `
    <div class="kpi-grid" role="group" aria-labelledby="kpiSectionLabel">
      <h2 id="kpiSectionLabel" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;">Ключевые показатели</h2>
      ${kpis.map(kpi => `
        <div class="kpi-card ${kpi.featured ? 'kpi-featured' : ''}" data-kpi="${kpi.key}" onclick="handleKpiTap('${kpi.key}')" onkeydown="handleKpiKeydown(event, '${kpi.key}')" role="button" tabindex="0" aria-expanded="${activeKpi === kpi.key ? 'true' : 'false'}" aria-label="${kpi.label}: ${kpi.value}. Нажмите для пояснения.">
          <div class="kpi-label">${kpi.label}</div>
          <div class="kpi-value">${kpi.value}</div>
          <div class="kpi-helper">${kpi.helper}</div>
          ${activeKpi === kpi.key ? `<div class="kpi-explanation">${escapeHtml(KPI_EXPLANATIONS[kpi.key])}</div>` : ""}
        </div>
      `).join("")}
    </div>
  `;
}

function renderAttentionPoints(data) {
  const section = document.getElementById("attentionSection");
  const points = data.attentionPoints.slice(0, 3);

  if (points.length === 0) {
    section.innerHTML = `
      <div class="card" aria-labelledby="attentionSectionLabel">
        <div class="section-label" id="attentionSectionLabel">Точки внимания</div>
        <p class="status-explanation">Нет существенных точек внимания для текущего сценария.</p>
      </div>
    `;
    return;
  }

  section.innerHTML = `
    <div class="section-label" id="attentionSectionLabel">Точки внимания</div>
    ${points.map((point, i) => `
      <div class="attention-card">
        <button class="attention-toggle" aria-expanded="${expandedAttentionIndex === i ? 'true' : 'false'}" aria-controls="attentionDetail${i}" onclick="handleAttentionToggle(${i})">
          <div class="attention-header">
            <div class="attention-number">${i + 1}</div>
            <div class="attention-title">${escapeHtml(point.title)}</div>
            <span class="severity-chip ${getSeverityClass(point.severity)}">${escapeHtml(point.severity)}</span>
          </div>
          <div class="attention-summary">Текущее: ${escapeHtml(point.current)}</div>
          <div class="attention-reference">Ориентир: ${escapeHtml(point.reference)}</div>
        </button>
        ${expandedAttentionIndex === i ? `
          <div class="attention-detail" id="attentionDetail${i}" role="region">
            <p class="attention-explanation">${escapeHtml(point.explanation)}</p>
            <p class="attention-discussion"><strong>Обсуждение:</strong> ${escapeHtml(point.discussionPoint)}</p>
          </div>
        ` : ""}
      </div>
    `).join("")}
  `;
}

function renderDiscussionPoints(data) {
  const section = document.getElementById("discussionSection");

  if (!data.discussionPoints || data.discussionPoints.length === 0) {
    section.innerHTML = `
      <div class="card" aria-labelledby="discussionSectionLabel">
        <div class="section-label" id="discussionSectionLabel">Предлагаемые темы для обсуждения</div>
        <p class="status-explanation">Нет дополнительных тем для обсуждения для этого сценария.</p>
      </div>
    `;
    return;
  }

  section.innerHTML = `
    <div class="card" aria-labelledby="discussionSectionLabel">
      <div class="section-label" id="discussionSectionLabel">Предлагаемые темы для обсуждения</div>
      <ul class="discussion-list" role="list">
        ${data.discussionPoints.map(dp => `<li role="listitem">${escapeHtml(dp)}</li>`).join("")}
      </ul>
    </div>
  `;
}

function renderMemoCTA() {
  const section = document.getElementById("memoSection");

  if (memoVisible) return;

  section.innerHTML = `
    <div class="card memo-cta" aria-labelledby="memoSectionLabel">
      <h2 id="memoSectionLabel" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;">Мемо для инвесткома</h2>
      <button class="button-primary" onclick="handleMemoGeneration()" aria-label="Сформировать мемо для инвестиционного комитета">Сформировать мемо для инвесткома</button>
      <p class="memo-helper">Создайте готовое для комитета резюме по текущему сценарию.</p>
    </div>
  `;
}

function renderAllocationSummary(data) {
  const section = document.getElementById("allocationSection");
  const allocation = data.allocation;
  const total = allocation.reduce((sum, a) => sum + a.weightPct, 0);

  const segments = allocation.map(a => `
    <div class="allocation-segment ${getAllocationClass(a.assetClass)}"
         style="flex: 0 0 ${a.weightPct}%;"
         title="${escapeHtml(a.assetClass)}: ${a.weightPct}%"
         role="img"
         aria-label="${escapeHtml(a.assetClass)}: ${a.weightPct}%"></div>
  `).join("");

  const labels = allocation.map(a => `
    <div class="allocation-label">
      <span class="dot ${getAllocationClass(a.assetClass)}"></span>
      <span>${escapeHtml(a.assetClass)} ${a.weightPct}%</span>
    </div>
  `).join("");

  const ariaLabel = `Структура_allocation: ${allocation.map(a => `${a.assetClass} ${a.weightPct}%`).join(", ")}. Итого: ${total}%`;

  section.innerHTML = `
    <div class="card" aria-labelledby="allocationSectionLabel">
      <h2 id="allocationSectionLabel" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;">Структура портфеля</h2>
      <div class="section-label">Структура портфеля</div>
      <div class="allocation-bar-container">
        <div class="allocation-bar" role="img" aria-label="${escapeHtml(ariaLabel)}">${segments}</div>
        <div class="allocation-labels" aria-hidden="true">${labels}</div>
      </div>
      <div class="allocation-text">${allocation.map(a => `${escapeHtml(a.assetClass)} ${a.weightPct}%`).join(" · ")}</div>
    </div>
  `;
}

function renderDataStatus(data) {
  const section = document.getElementById("dataStatusSection");

  section.innerHTML = `
    <div class="data-status-block" aria-labelledby="dataStatusSectionLabel">
      <div class="section-label" id="dataStatusSectionLabel">Статус данных</div>
      <div class="status-row">
        <span class="status-key">Дата оценки</span>
        <span class="status-value">${formatDate(data.dataStatus.valuationDate)}</span>
      </div>
      <div class="status-row">
        <span class="status-key">Источник</span>
        <span class="status-value">${escapeHtml(data.dataStatus.source)}</span>
      </div>
      <div class="status-row">
        <span class="status-key">Достоверность</span>
        <span class="status-value">${escapeHtml(data.dataStatus.confidence)}</span>
      </div>
    </div>
  `;
}

function renderScenarioSwitcher() {
  const section = document.getElementById("scenarioSection");

  section.innerHTML = `
    <div class="scenario-switcher" role="group" aria-labelledby="scenarioSectionLabel">
      <h2 id="scenarioSectionLabel" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;">Выбор сценария</h2>
      <button class="scenario-chip ${currentScenario === "healthy" ? "active" : ""}"
              data-scenario="healthy"
              onclick="handleScenarioSwitch('healthy')"
              aria-pressed="${currentScenario === "healthy" ? "true" : "false"}">
        <span class="chip-indicator healthy" aria-hidden="true"></span>
        В норме
      </button>
      <button class="scenario-chip ${currentScenario === "watch" ? "active" : ""}"
              data-scenario="watch"
              onclick="handleScenarioSwitch('watch')"
              aria-pressed="${currentScenario === "watch" ? "true" : "false"}">
        <span class="chip-indicator watch" aria-hidden="true"></span>
        Внимание
      </button>
      <button class="scenario-chip ${currentScenario === "action_required" ? "active" : ""}"
              data-scenario="action_required"
              onclick="handleScenarioSwitch('action_required')"
              aria-pressed="${currentScenario === "action_required" ? "true" : "false"}">
        <span class="chip-indicator action" aria-hidden="true"></span>
        Требует действий
      </button>
    </div>
  `;
}

function renderDisclaimer() {
  const footer = document.getElementById("disclaimerFooter");

  footer.innerHTML = `
    <div class="disclaimer-footer">
      Демонстрационный прототип. Все значения портфеля являются вымышленными. Данный экран не является инвестиционной рекомендацией, офертой, прогнозом или гарантией будущей доходности.
    </div>
  `;
}

function renderAll() {
  if (!currentData) return;

  renderHeader(currentData);
  renderStatusCard(currentData);
  renderMandateSnapshot(currentData);
  renderKPIGrid(currentData);
  renderAttentionPoints(currentData);
  renderDiscussionPoints(currentData);
  renderMemoCTA();
  renderAllocationSummary(currentData);
  renderDataStatus(currentData);
  renderScenarioSwitcher();
  renderDisclaimer();
  logEvent("view_cockpit", { scenario: currentData.scenario });
}

function handleKpiTap(kpiKey) {
  logEvent("tap_kpi", { kpi: kpiKey, scenario: currentData.scenario });
  if (activeKpi === kpiKey) {
    activeKpi = null;
  } else {
    activeKpi = kpiKey;
  }
  renderKPIGrid(currentData);
}

function handleKpiKeydown(event, kpiKey) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    handleKpiTap(kpiKey);
  }
}

function handleAttentionToggle(index) {
  const point = currentData.attentionPoints[index];
  logEvent("expand_attention_point", {
    title: point.title,
    scenario: currentData.scenario
  });
  if (expandedAttentionIndex === index) {
    expandedAttentionIndex = null;
  } else {
    expandedAttentionIndex = index;
  }
  renderAttentionPoints(currentData);
}

function handleScenarioSwitch(scenario) {
  if (scenario === currentScenario) return;
  const previousScenario = currentScenario;
  logEvent("switch_scenario", { from: previousScenario, to: scenario });
  activeKpi = null;
  expandedAttentionIndex = null;
  memoVisible = false;
  memoText = "";
  loadScenario(scenario);
}

function generateIcMemo(data) {
  const status = calculatePortfolioStatus(data);
  const statusSummary = getStatusSummary(data);
  const attentionPoints = data.attentionPoints.slice(0, 3);
  const discussionPoints = data.discussionPoints || [];

  let memo = `Мемо для инвестиционного комитета\nКлиент: ${data.client.name}\nМандат: ${data.client.mandate}\nДата оценки: ${formatDate(data.dataStatus.valuationDate)}\n\nСтатус портфеля: ${status}\n${statusSummary}\n\nКлючевые точки внимания:\n`;

  if (attentionPoints.length === 0 || status === "Healthy") {
    memo += "Нет существенных точек внимания для текущего сценария.\n";
  } else {
    attentionPoints.forEach((point, i) => {
      memo += `${i + 1}. ${point.title}\n`;
    });
  }

  memo += "\nПредлагаемые темы для обсуждения:\n";

  if (discussionPoints.length === 0) {
    memo += "- Нет дополнительных тем для обсуждения для этого сценария.\n";
  } else {
    discussionPoints.forEach(dp => {
      memo += `- ${dp}\n`;
    });
  }

  memo += "\nПримечание: Данное мемо сформировано на основе демонстрационных данных и не является инвестиционной рекомендацией.";

  return memo;
}

function getStatusSummary(data) {
  const status = calculatePortfolioStatus(data);

  if (status === "Healthy") {
    return "Портфель соответствует текущему мандату. Существенных отклонений, требующих внимания комитета, не выявлено.";
  }

  if (status === "Watch") {
    return `Портфель остаётся в рамках мандата. ${data.mandate.warnings} показател${data.mandate.warnings === 1 ? "ь" : (data.mandate.warnings >= 2 && data.mandate.warnings <= 4 ? "я" : "ей")} требую${data.mandate.warnings === 1 ? "т" : "т"} мониторинга перед следующим инвестиционным комитетом.`;
  }

  return "Одно из ограничений мандата требует немедленного пересмотра. Необходимо подготовить обсуждение для следующего заседания комитета.";
}

function showMemo(text) {
  memoVisible = true;
  memoText = text;
  const section = document.getElementById("memoSection");

  section.innerHTML = `
    <div class="memo-backdrop" onclick="handleMemoClose()" aria-hidden="true"></div>
    <div class="memo-bottom-sheet" role="dialog" aria-modal="true" aria-labelledby="memoDialogTitle">
      <div class="memo-header">
        <span class="memo-title" id="memoDialogTitle">Предпросмотр мемо для инвесткома</span>
        <button class="memo-close-btn" onclick="handleMemoClose()" aria-label="Закрыть мемо">&times;</button>
      </div>
      <div class="memo-content"><pre>${escapeHtml(memoText)}</pre></div>
      <div class="memo-actions">
        <button class="button-secondary" onclick="handleMemoCopy()" aria-label="Скопировать текст мемо в буфер обмена">Скопировать мемо</button>
        <button class="button-tertiary" onclick="handleMemoClose()">Закрыть</button>
      </div>
    </div>
  `;
}

function hideMemo() {
  memoVisible = false;
  memoText = "";
  renderMemoCTA();
}

function copyMemoText() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(memoText).then(() => {
      logEvent("copy_memo", { scenario: currentData.scenario, status: currentData.mandate.status });
      showCopyConfirmation();
    }).catch(() => {
      showCopyFallback();
    });
  } else {
    showCopyFallback();
  }
}

function showCopyConfirmation() {
  const btn = document.querySelector(".button-secondary");
  if (btn) {
    const original = btn.textContent;
    btn.textContent = "Мемо скопировано";
    btn.classList.add("copy-success");
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("copy-success");
    }, 2000);
  }
}

function showCopyFallback() {
  logEvent("copy_memo_fallback", { scenario: currentData.scenario, status: currentData.mandate.status });
  const btn = document.querySelector(".button-secondary");
  if (btn) {
    btn.textContent = "Копирование недоступно в этом браузере. Пожалуйста, выделите текст мемо вручную.";
    setTimeout(() => {
      btn.textContent = "Скопировать мемо";
    }, 3000);
  }
}

function handleMemoGeneration() {
  if (!currentData) return;
  const memo = generateIcMemo(currentData);
  logEvent("generate_ic_memo", {
    client: currentData.client.name,
    scenario: currentData.scenario,
    status: currentData.mandate.status
  });
  showMemo(memo);
}

function handleMemoCopy() {
  copyMemoText();
}

function handleMemoClose() {
  logEvent("close_memo", { scenario: currentData.scenario });
  hideMemo();
}

function initApp() {
  logEvent("app_initialized");
  renderDisclaimer();
  loadScenario("watch");
}

document.addEventListener("DOMContentLoaded", initApp);
