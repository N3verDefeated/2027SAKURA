
window.replaceWithFallbackSvg = function(imgEl, svgKey) {
  if (!imgEl || !svgKey || typeof getSpotSvgIllustration !== "function") return;
  const wrapper = document.createElement("div");
  wrapper.innerHTML = getSpotSvgIllustration(svgKey);
  if (wrapper.firstElementChild) {
    imgEl.replaceWith(wrapper.firstElementChild);
  }
};

// 春櫻漫旅 2027 — 主程式邏輯 (100% 離線運作)

let currentTab = "day-1";
let animFrameId = null;
const STORAGE_KEY_EXPENSES = "sakura2027_companion_expenses_v1";
const STORAGE_KEY_RATE = "sakura2027_rate_v1";
const STORAGE_KEY_PREFS = "sakura2027_prefs_v1";

function loadExpenses() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_EXPENSES) || "[]");
  } catch {
    return [];
  }
}

function saveExpenses(list) {
  localStorage.setItem(STORAGE_KEY_EXPENSES, JSON.stringify(list));
}

function loadRate() {
  const r = parseFloat(localStorage.getItem(STORAGE_KEY_RATE));
  return isNaN(r) || r <= 0 ? TRIP_META.rate : r;
}

function formatNum(n) {
  return Math.round(n).toLocaleString("zh-TW");
}

function initPetals() {
  const layer = document.getElementById("sakura-layer");
  if (!layer) return;
  layer.innerHTML = "";
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("div");
    p.className = "petal";
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${8 + Math.random() * 8}s`;
    p.style.animationDelay = `${Math.random() * 8}s`;
    const scale = 0.75 + Math.random() * 0.65;
    p.style.width = `${14 * scale}px`;
    p.style.height = `${10 * scale}px`;
    layer.appendChild(p);
  }
}

function initPrefs() {
  let prefs = { fontXL: false, petals: true };
  try {
    prefs = Object.assign(prefs, JSON.parse(localStorage.getItem(STORAGE_KEY_PREFS) || "{}"));
  } catch {}

  const applyPrefs = () => {
    document.body.classList.toggle("font-xl", !!prefs.fontXL);
    document.body.classList.toggle("no-petals", !prefs.petals);
    const fontBtn = document.getElementById("btn-font-size");
    const petalBtn = document.getElementById("btn-petals");
    if (fontBtn) {
      fontBtn.textContent = prefs.fontXL ? "🔍 超大字體中" : "🔍 放大字體";
      fontBtn.classList.toggle("active", !!prefs.fontXL);
    }
    if (petalBtn) {
      petalBtn.textContent = prefs.petals ? "🌸 飄櫻開" : "🌸 飄櫻關";
      petalBtn.classList.toggle("active", !!prefs.petals);
    }
    localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(prefs));
  };

  document.getElementById("btn-font-size")?.addEventListener("click", () => {
    prefs.fontXL = !prefs.fontXL;
    applyPrefs();
  });
  document.getElementById("btn-petals")?.addEventListener("click", () => {
    prefs.petals = !prefs.petals;
    applyPrefs();
  });

  applyPrefs();
}

function renderNav() {
  const nav = document.getElementById("day-nav");
  if (!nav) return;
  let html = DAYS_DATA.map(d => {
    const active = currentTab === `day-${d.id}` ? "active" : "";
    return `
      <button class="nav-pill ${active}" data-tab="day-${d.id}" type="button">
        <span>${d.shortLabel}</span>
        <small>${d.date.replace(/（.）/, "")}</small>
      </button>
    `;
  }).join("");

  const budgetActive = currentTab === "budget" ? "active" : "";
  html += `
    <button class="nav-pill budget-pill ${budgetActive}" data-tab="budget" type="button">
      <span>💰 預算</span>
      <small>隨手記帳</small>
    </button>
  `;
  nav.innerHTML = html;

  nav.querySelectorAll(".nav-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  const activeEl = nav.querySelector(".nav-pill.active");
  if (activeEl) {
    activeEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}

function stopVehicleAnimation() {
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
}

function startVehicleAnimation() {
  stopVehicleAnimation();
  const path = document.getElementById("route-motion-path");
  const progPath = document.getElementById("route-progress-path");
  const vehicle = document.getElementById("route-vehicle");
  if (!path || !vehicle) return;

  const totalLen = path.getTotalLength();
  if (progPath) {
    progPath.style.strokeDasharray = `${totalLen}`;
    progPath.style.strokeDashoffset = `${totalLen}`;
  }

  const duration = 5600; // 5.6 seconds cozy Ghibli journey
  let startTs = null;

  function step(ts) {
    if (!startTs) startTs = ts;
    const elapsed = ts - startTs;
    const rawT = Math.min(elapsed / duration, 1);
    // Ease-in-out cubic
    const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
    const dist = t * totalLen;
    const pt = path.getPointAtLength(dist);
    const nextPt = path.getPointAtLength(Math.min(dist + 2, totalLen));
    const dx = nextPt.x - pt.x;
    const dy = nextPt.y - pt.y;

    // Flip sprite horizontally if driving right-to-left
    const flipX = dx < -0.05 ? -1 : 1;
    // Gentle slope angle clamped so car stays upright and cute
    let angle = Math.atan2(dy, Math.abs(dx) < 0.01 ? 0.01 : Math.abs(dx)) * (180 / Math.PI);
    angle = Math.max(-18, Math.min(18, angle));

    vehicle.setAttribute(
      "transform",
      `translate(${pt.x.toFixed(1)}, ${(pt.y - 10).toFixed(1)}) scale(${flipX}, 1) rotate(${angle.toFixed(1)})`
    );

    if (progPath) {
      progPath.style.strokeDashoffset = `${(totalLen * (1 - t)).toFixed(1)}`;
    }

    if (rawT < 1) {
      animFrameId = requestAnimationFrame(step);
    } else {
      animFrameId = null;
    }
  }

  animFrameId = requestAnimationFrame(step);
}

function renderDayView(dayId) {
  const day = DAYS_DATA.find(d => d.id === dayId);
  if (!day) return;
  const main = document.getElementById("main-content");

  const spotsHtml = day.spots.map(sp => {
    let mediaHtml = "";
    if (sp.image && sp.secondImage) {
      mediaHtml = `
        <div class="spot-dual-photos">
          <img src="${sp.image}" alt="${sp.name}" loading="lazy">
          <img src="${sp.secondImage}" alt="${sp.name}" loading="lazy">
        </div>
      `;
    } else if (sp.image) {
      const onErr = sp.svgArt ? ` onerror="replaceWithFallbackSvg(this, '${sp.svgArt}')"` : "";
      mediaHtml = `<img class="spot-photo" src="${sp.image}" alt="${sp.name}" loading="lazy"${onErr}>`;
    } else if (sp.svgArt) {
      mediaHtml = getSpotSvgIllustration(sp.svgArt);
    }

    return `
      <article class="spot-card">
        <div class="spot-media">
          ${mediaHtml}
          <span class="spot-tag tag-${sp.tagType || 'sakura'}">${sp.tag}</span>
        </div>
        <div class="spot-body">
          <h3 class="spot-title">${sp.name}</h3>
          <div class="spot-romaji">${sp.romaji}</div>
          <p class="spot-desc">${sp.highlight}</p>
          <div class="spot-tip">${sp.eatOrTip}</div>
        </div>
      </article>
    `;
  }).join("");

  const hotelBadgesHtml = day.hotel.badges
    .map(b => `<span class="hotel-badge">${b}</span>`)
    .join("");

  const prevDisabled = day.id <= 1 ? "disabled" : "";
  const nextLabel = day.id < DAYS_DATA.length ? `下一天 Day ${day.id + 1} ➔` : "💰 查看預算與記帳 ➔";

  main.innerHTML = `
    <section class="day-hero-card">
      <div class="day-hero-top">
        <span class="day-badge">DAY ${day.id}・${day.date}</span>
        <span class="transport-badge">${day.transportLabel}</span>
      </div>
      <h2 class="day-theme-title">${day.theme}</h2>
      <div class="day-info-grid">
        <div class="info-box">
          <div class="info-box-label">🛣️ 今日移動參考</div>
          <div class="info-box-value">${day.areaTitle}</div>
          <div class="info-box-sub">${day.driveTime}</div>
        </div>
        <div class="info-box">
          <div class="info-box-label">🏨 今晚住宿</div>
          <div class="info-box-value">${day.hotelName}</div>
          <div class="info-box-sub">${day.hotelEn}</div>
        </div>
      </div>
    </section>

    <section class="route-card">
      <div class="section-head">
        <h3 class="section-title">🗺️ 今日區域路線圖</h3>
        <button id="btn-replay-car" class="replay-btn" type="button">
          ${day.transportMode === "train" ? "🚃 重播小火車" : "🚗 重播小車出發"}
        </button>
      </div>
      ${renderRegionalMapSVG(day)}
      <p class="route-summary-text">${day.routeSummary}</p>
    </section>

    <div class="section-head" style="margin: 4px 2px 12px;">
      <h3 class="section-title">🌸 今日景點與美食亮點</h3>
    </div>
    <section class="cards-stack">
      ${spotsHtml}
    </section>

    <section class="hotel-card">
      <div class="hotel-banner-label">🏨 ${day.id === 7 ? "旅程圓滿收尾" : "今晚入住・特色住宿介紹"}</div>
      <div>${day.hotel.image
        ? `<img class="spot-photo" src="${day.hotel.image}" alt="${day.hotel.name}" loading="lazy" onerror="replaceWithFallbackSvg(this, '${day.hotel.svgArt}')">`
        : getSpotSvgIllustration(day.hotel.svgArt)}${day.hotel.awardImage
        ? `<img src="${day.hotel.awardImage}" alt="${day.hotel.name} 獲獎紀錄" loading="lazy" style="width:100%;height:auto;display:block;border-top:2px solid #F5D5DE;">`
        : ""}</div>
      <div class="hotel-body">
        <h3 class="spot-title">${day.hotel.name}</h3>
        <div class="spot-romaji">${day.hotel.romaji}</div>
        <div class="hotel-badges">${hotelBadgesHtml}</div>
        <p class="spot-desc" style="margin-bottom:0;">${day.hotel.desc}</p>
      </div>
    </section>

    <div class="day-pager">
      <button id="btn-prev-day" class="pager-btn" type="button" ${prevDisabled}>⬅ 上一天</button>
      <button id="btn-next-day" class="pager-btn primary" type="button">${nextLabel}</button>
    </div>
  `;

  document.getElementById("btn-replay-car")?.addEventListener("click", startVehicleAnimation);
  document.getElementById("btn-prev-day")?.addEventListener("click", () => {
    if (day.id > 1) switchTab(`day-${day.id - 1}`);
  });
  document.getElementById("btn-next-day")?.addEventListener("click", () => {
    if (day.id < DAYS_DATA.length) switchTab(`day-${day.id + 1}`);
    else switchTab("budget");
  });

  // Start cute wobbling vehicle animation right away
  requestAnimationFrame(startVehicleAnimation);
}

function renderBudgetView() {
  stopVehicleAnimation();
  const main = document.getElementById("main-content");
  const rate = loadRate();
  const expenses = loadExpenses();

  let totalBudgetTwd = 0;
  const budgetRowsHtml = BUDGET_ITEMS.map(b => {
    const equivTwd = b.twd + b.jpy * rate;
    totalBudgetTwd += equivTwd;
    const primaryAmt = b.twd > 0 ? `NT$ ${formatNum(b.twd)}` : `¥ ${formatNum(b.jpy)}`;
    const subAmt = b.jpy > 0 ? `約 NT$ ${formatNum(b.jpy * rate)}` : "台幣計價";
    return `
      <div class="budget-row">
        <div class="budget-row-left">
          <div class="budget-cat">${b.cat}｜${b.item}</div>
          <div class="budget-note">${b.note}</div>
        </div>
        <div class="budget-amt">
          ${primaryAmt}
          <small>${subAmt}</small>
        </div>
      </div>
    `;
  }).join("");

  const perPersonTwd = totalBudgetTwd / 4;

  // Personal ledger sums
  let myJpy = 0;
  let myTwd = 0;
  expenses.forEach(e => {
    if (e.currency === "JPY") myJpy += Number(e.amount) || 0;
    else myTwd += Number(e.amount) || 0;
  });
  const myTotalEquivTwd = myTwd + myJpy * rate;

  const filterDay = document.getElementById("filter-day-select")?.value || "ALL";
  const filteredExpenses = filterDay === "ALL"
    ? expenses
    : expenses.filter(e => e.day === filterDay);

  const expensesHtml = filteredExpenses.length === 0
    ? `<p style="text-align:center; color:var(--text-sub); padding:16px 0;">還沒有記帳紀錄喔！上方選擇分類與金額即可輕鬆記錄 🌸</p>`
    : filteredExpenses.map(e => {
        const amtText = e.currency === "JPY"
          ? `¥ ${formatNum(e.amount)}`
          : `NT$ ${formatNum(e.amount)}`;
        const subEq = e.currency === "JPY"
          ? `<small>≈ NT$ ${formatNum(e.amount * rate)}</small>`
          : "";
        return `
          <div class="expense-item">
            <div>
              <div class="budget-cat">${e.category}・${escapeHtml(e.item)}</div>
              <div class="expense-meta">${e.day} ｜ ${e.payment}</div>
            </div>
            <div class="expense-right">
              <div class="budget-amt">${amtText}${subEq}</div>
              <button class="del-btn" data-id="${e.id}" type="button" aria-label="刪除">刪除</button>
            </div>
          </div>
        `;
      }).join("");

  main.innerHTML = `
    <section class="budget-card">
      <h2 class="section-title">💰 四人共同旅費預算概覽</h2>
      <p style="margin:6px 0 0; font-size:0.88em; color:var(--text-sub);">
        依行程表 v4 估算（4 位大人、參考匯率 1 日圓 ≈ ${rate} 台幣），實際金額依現場結算為主。
      </p>
      <div class="summary-kpi-grid">
        <div class="kpi-box">
          <div class="kpi-label">四人總預算（折合台幣）</div>
          <div class="kpi-value">NT$ ${formatNum(totalBudgetTwd)}</div>
        </div>
        <div class="kpi-box green">
          <div class="kpi-label">平均每人約</div>
          <div class="kpi-value">NT$ ${formatNum(perPersonTwd)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">天數與住宿</div>
          <div class="kpi-value">7 天 6 夜</div>
        </div>
      </div>

      <div class="budget-list">
        ${budgetRowsHtml}
      </div>

      <div class="flight-box">
        <div><strong>✈️ ${TRIP_META.flights.outbound}</strong></div>
        <div><strong>✈️ ${TRIP_META.flights.inbound}</strong></div>
      </div>
    </section>

    <section class="budget-card">
      <div class="section-head">
        <h2 class="section-title">📝 我的隨手記帳（離線保存）</h2>
        <div style="font-size:0.84em; color:var(--text-sub); font-weight:700;">
          僅存在自己手機中
        </div>
      </div>

      <div class="summary-kpi-grid">
        <div class="kpi-box">
          <div class="kpi-label">已記日圓總計</div>
          <div class="kpi-value">¥ ${formatNum(myJpy)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">已記台幣總計</div>
          <div class="kpi-value">NT$ ${formatNum(myTwd)}</div>
        </div>
        <div class="kpi-box green">
          <div class="kpi-label">合計約台幣</div>
          <div class="kpi-value">NT$ ${formatNum(myTotalEquivTwd)}</div>
        </div>
      </div>

      <form id="ledger-form" class="ledger-form">
        <div class="form-group">
          <label for="exp-day">📅 日期</label>
          <select id="exp-day" class="form-control">
            <option value="行前">行前準備</option>
            <option value="Day 1 (4/4)" selected>Day 1（4/4 名古屋）</option>
            <option value="Day 2 (4/5)">Day 2（4/5 伊那高遠）</option>
            <option value="Day 3 (4/6)">Day 3（4/6 高山下呂）</option>
            <option value="Day 4 (4/7)">Day 4（4/7 白川鄉富山）</option>
            <option value="Day 5 (4/8)">Day 5（4/8 舟川高田）</option>
            <option value="Day 6 (4/9)">Day 6（4/9 高岡金澤）</option>
            <option value="Day 7 (4/10)">Day 7（4/10 郡上返台）</option>
          </select>
        </div>

        <div class="form-group">
          <label for="exp-cat">🏷️ 分類</label>
          <select id="exp-cat" class="form-control">
            <option value="🍜 餐飲美食">🍜 餐飲美食</option>
            <option value="🎁 伴手禮">🎁 伴手禮</option>
            <option value="🛍️ 個人購物">🛍️ 個人購物</option>
            <option value="🚗 交通停車">🚗 交通停車</option>
            <option value="🎫 門票體驗">🎫 門票體驗</option>
            <option value="✨ 其他">✨ 其他</option>
          </select>
        </div>

        <div class="form-group">
          <label for="exp-pay">💳 付款方式</label>
          <select id="exp-pay" class="form-control">
            <option value="💴 現金">💴 現金</option>
            <option value="💳 信用卡">💳 信用卡</option>
            <option value="🚃 交通卡 IC">🚃 交通卡 IC</option>
            <option value="📱 行動支付">📱 行動支付</option>
          </select>
        </div>

        <div class="form-group">
          <label for="exp-cur">💱 幣別</label>
          <select id="exp-cur" class="form-control">
            <option value="JPY">日圓 JPY (¥)</option>
            <option value="TWD">台幣 TWD (NT$)</option>
          </select>
        </div>

        <div class="form-group">
          <label for="exp-item">✏️ 項目說明</label>
          <input id="exp-item" class="form-control" type="text" placeholder="例如：飛驒牛握壽司、蝦餅" required>
        </div>

        <div class="form-group">
          <label for="exp-amt">💵 金額</label>
          <input id="exp-amt" class="form-control" type="number" min="1" step="any" placeholder="輸入數字" required>
        </div>

        <button class="submit-expense-btn" type="submit">＋ 新增這筆花費</button>
      </form>

      <div class="expense-table-wrap">
        <div class="section-head" style="margin-top:16px;">
          <h3 class="section-title" style="font-size:1.02em;">📋 記帳明細（共 ${filteredExpenses.length} 筆）</h3>
          <select id="filter-day-select" class="form-control" style="width:auto; padding:6px 10px; font-size:0.86em;">
            <option value="ALL" ${filterDay === "ALL" ? "selected" : ""}>顯示全部日期</option>
            <option value="行前" ${filterDay === "行前" ? "selected" : ""}>行前</option>
            <option value="Day 1 (4/4)" ${filterDay === "Day 1 (4/4)" ? "selected" : ""}>Day 1 (4/4)</option>
            <option value="Day 2 (4/5)" ${filterDay === "Day 2 (4/5)" ? "selected" : ""}>Day 2 (4/5)</option>
            <option value="Day 3 (4/6)" ${filterDay === "Day 3 (4/6)" ? "selected" : ""}>Day 3 (4/6)</option>
            <option value="Day 4 (4/7)" ${filterDay === "Day 4 (4/7)" ? "selected" : ""}>Day 4 (4/7)</option>
            <option value="Day 5 (4/8)" ${filterDay === "Day 5 (4/8)" ? "selected" : ""}>Day 5 (4/8)</option>
            <option value="Day 6 (4/9)" ${filterDay === "Day 6 (4/9)" ? "selected" : ""}>Day 6 (4/9)</option>
            <option value="Day 7 (4/10)" ${filterDay === "Day 7 (4/10)" ? "selected" : ""}>Day 7 (4/10)</option>
          </select>
        </div>
        ${expensesHtml}
      </div>

      <div class="ledger-actions">
        <button id="btn-export-csv" class="tool-btn" type="button">📥 匯出我的記帳 CSV</button>
        <button id="btn-edit-rate" class="tool-btn" type="button">💱 調整換算匯率 (${rate})</button>
        <button id="btn-clear-exp" class="tool-btn" type="button">🗑️ 清空記帳</button>
      </div>
    </section>
  `;

  document.getElementById("ledger-form")?.addEventListener("submit", ev => {
    ev.preventDefault();
    const item = document.getElementById("exp-item").value.trim();
    const amount = parseFloat(document.getElementById("exp-amt").value);
    if (!item || isNaN(amount) || amount <= 0) return;

    const list = loadExpenses();
    list.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      day: document.getElementById("exp-day").value,
      category: document.getElementById("exp-cat").value,
      payment: document.getElementById("exp-pay").value,
      currency: document.getElementById("exp-cur").value,
      item,
      amount
    });
    saveExpenses(list);
    renderBudgetView();
  });

  document.getElementById("filter-day-select")?.addEventListener("change", () => {
    renderBudgetView();
  });

  main.querySelectorAll(".del-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const list = loadExpenses().filter(x => x.id !== id);
      saveExpenses(list);
      renderBudgetView();
    });
  });

  document.getElementById("btn-edit-rate")?.addEventListener("click", () => {
    const val = prompt("請輸入 1 日圓折合台幣的匯率（例如 0.207）：", String(loadRate()));
    if (val !== null) {
      const num = parseFloat(val);
      if (!isNaN(num) && num > 0 && num < 2) {
        localStorage.setItem(STORAGE_KEY_RATE, String(num));
        renderBudgetView();
      }
    }
  });

  document.getElementById("btn-clear-exp")?.addEventListener("click", () => {
    if (loadExpenses().length === 0) return;
    if (confirm("確定要清空所有個人記帳紀錄嗎？")) {
      saveExpenses([]);
      renderBudgetView();
    }
  });

  document.getElementById("btn-export-csv")?.addEventListener("click", () => {
    const list = loadExpenses();
    if (list.length === 0) {
      alert("目前還沒有記帳紀錄可以匯出喔！");
      return;
    }
    const header = "\uFEFF日期,分類,項目,付款方式,幣別,金額\n";
    const rows = list.map(e =>
      [e.day, e.category, `"${e.item.replace(/"/g, '""')}"`, e.payment, e.currency, e.amount].join(",")
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "2027賞櫻個人記帳.csv";
    a.click();
    URL.revokeObjectURL(url);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function switchTab(tabId) {
  currentTab = tabId;
  renderNav();
  if (tabId === "budget") {
    renderBudgetView();
  } else {
    const dayNum = parseInt(tabId.replace("day-", ""), 10) || 1;
    renderDayView(dayNum);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function registerSW() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").then(() => {
        const badge = document.getElementById("offline-badge");
        if (badge) badge.textContent = "✨ 已支援離線瀏覽";
      }).catch(() => {
        const badge = document.getElementById("offline-badge");
        if (badge) badge.textContent = "🌸 本機預覽模式";
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initPetals();
  initPrefs();
  renderNav();
  renderDayView(1);
  registerSW();
});
