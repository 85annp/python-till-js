/* ==========================================================================
   Huvudapplikation: Routing, vyer, jämförelseläge & elevens framsteg
   ========================================================================== */

(function () {
  const PROGRESS_KEY = "py2js_progress_v1";
  const THEME_KEY = "py2js_theme_v1";

  const state = {
    view: "oversikt",
    activeModuleId: "modul-1",
    activeItemId: "modul-1-avsnitt-1",
    compareCategory: "alla",
    compareSearch: "",
    freeSandboxMode: "web",
    freeSandboxPreset: null,
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { completed: {}, subtasks: {}, projectChecks: {} };
      const parsed = JSON.parse(raw);
      return {
        completed: parsed.completed || {},
        subtasks: parsed.subtasks || {},
        projectChecks: parsed.projectChecks || {}
      };
    } catch (e) {
      return { completed: {}, subtasks: {}, projectChecks: {} };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress));
    } catch (e) {
      // Ignorera lagringsfel
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllTrackableIds() {
    const ids = [];
    window.KURS_DATA.modules.forEach((mod) => {
      mod.sections.forEach((s) => ids.push(s.id));
      mod.exercises.forEach((ex) => ids.push(ex.id));
    });
    return ids;
  }

  function getModuleProgress(mod) {
    const items = [...mod.sections, ...mod.exercises];
    const done = items.filter((item) => state.progress.completed[item.id]).length;
    return { done, total: items.length };
  }

  function updateGlobalProgressUI() {
    const allIds = getAllTrackableIds();
    const doneCount = allIds.filter((id) => state.progress.completed[id]).length;
    const pct = allIds.length ? Math.round((doneCount / allIds.length) * 100) : 0;

    const label = document.getElementById("progress-label");
    const fill = document.getElementById("progress-fill");
    if (label) label.textContent = `${doneCount} / ${allIds.length} klara`;
    if (fill) fill.style.width = `${pct}%`;
  }

  function toggleComplete(itemId) {
    state.progress.completed[itemId] = !state.progress.completed[itemId];
    saveProgress();
    updateGlobalProgressUI();
    render();
  }

  function setView(viewName, extra) {
    state.view = viewName;
    if (extra) {
      Object.assign(state, extra);
    }
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- Vy 1: Översikt ---------- */

  function renderOverview(root) {
    const data = window.KURS_DATA;
    const allIds = getAllTrackableIds();
    const doneCount = allIds.filter((id) => state.progress.completed[id]).length;

    const hero = document.createElement("section");
    hero.className = "hero";
    hero.innerHTML = `
      <div>
        <span class="badge badge-py">Python</span> → <span class="badge badge-js">Vanilla JavaScript</span>
        <h1>Välkommen till JavaScript på webben!</h1>
        <p>
          Du kan redan tänka som en programmerare från Python. Genom fyra tydliga moduler lär du dig
          översätta dina kunskaper till JavaScript och få dina egna HTML/CSS-sidor att leva.
        </p>
      </div>
      <div class="hero-actions">
        <button class="btn btn-primary" id="hero-start-btn">Börja med Modul 1 →</button>
        <button class="btn" id="hero-compare-btn">Se Python ↔ JS-ordlista</button>
      </div>
    `;

    root.appendChild(hero);
    hero.querySelector("#hero-start-btn").addEventListener("click", () => {
      setView("moduler", { activeModuleId: "modul-1", activeItemId: "modul-1-avsnitt-1" });
    });
    hero.querySelector("#hero-compare-btn").addEventListener("click", () => {
      setView("jamfor");
    });

    // Moduler / Roadmap
    const roadHeading = document.createElement("h2");
    roadHeading.className = "section-title";
    roadHeading.textContent = `🧭 Kursens moduler • ${doneCount} av ${allIds.length} moment klara`;
    root.appendChild(roadHeading);

    const roadmap = document.createElement("div");
    roadmap.className = "roadmap-grid";

    data.modules.forEach((mod) => {
      const mp = getModuleProgress(mod);
      const card = document.createElement("article");
      card.className = "card week-card";
      card.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="badge badge-js">${escapeHtml(mod.moduleLabel)}</span>
            <span class="badge ${mp.done === mp.total && mp.total > 0 ? "badge-done" : ""}">${mp.done}/${mp.total} klara</span>
          </div>
          <h3>${escapeHtml(mod.title)}</h3>
          <p>${escapeHtml(mod.connection)}</p>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.84rem; color:var(--text-muted);">
          <span>${mod.sections.length} avsnitt${mod.exercises.length ? ` • ${mod.exercises.length} övning${mod.exercises.length > 1 ? "ar" : ""}` : " • Examinationsprojekt"}</span>
          <strong style="color:var(--primary);">Öppna →</strong>
        </div>
      `;
      card.addEventListener("click", () => {
        const firstItem = mod.sections[0] || mod.exercises[0];
        setView("moduler", {
          activeModuleId: mod.id,
          activeItemId: firstItem ? firstItem.id : null
        });
      });
      roadmap.appendChild(card);
    });
    root.appendChild(roadmap);

    // Tre gyllene regler
    const rulesHeading = document.createElement("h2");
    rulesHeading.className = "section-title";
    rulesHeading.textContent = "🧭 Tre gyllene regler i det här momentet";
    root.appendChild(rulesHeading);

    const rulesGrid = document.createElement("div");
    rulesGrid.className = "grid-3";
    data.goldenRules.forEach((rule) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div style="font-size:1.5rem; margin-bottom:6px;">${rule.icon}</div>
        <h3 style="margin:0 0 8px; font-size:1.05rem;">${escapeHtml(rule.title)}</h3>
        <p style="margin:0; font-size:0.92rem; color:var(--text-muted);">${escapeHtml(rule.text)}</p>
      `;
      rulesGrid.appendChild(card);
    });
    root.appendChild(rulesGrid);
  }

  /* ---------- Vy 2: Moduler, Teoriavsnitt & Övningar ---------- */

  function renderModulesView(root) {
    const data = window.KURS_DATA;
    const mod = data.modules.find((m) => m.id === state.activeModuleId) || data.modules[0];
    const allModItems = [...mod.sections, ...mod.exercises];
    let currentItem = allModItems.find((i) => i.id === state.activeItemId);
    if (!currentItem) {
      currentItem = allModItems[0] || null;
      state.activeItemId = currentItem ? currentItem.id : null;
    }

    // Modulflikar
    const modTabs = document.createElement("div");
    modTabs.className = "week-tabs";
    data.modules.forEach((m) => {
      const mp = getModuleProgress(m);
      const btn = document.createElement("button");
      btn.className = "week-tab" + (m.id === mod.id ? " active" : "");
      btn.innerHTML = `<span>${escapeHtml(m.moduleLabel)}: ${escapeHtml(m.title)}</span> <span class="badge">${mp.done}/${mp.total}</span>`;
      btn.addEventListener("click", () => {
        const first = m.sections[0] || m.exercises[0];
        state.activeModuleId = m.id;
        state.activeItemId = first ? first.id : null;
        render();
      });
      modTabs.appendChild(btn);
    });
    root.appendChild(modTabs);

    // Modulöversikt
    const headerCard = document.createElement("section");
    headerCard.className = "card week-header-card";
    headerCard.innerHTML = `
      <div style="flex:1; min-width:260px;">
        <span class="badge badge-js">${escapeHtml(mod.moduleLabel)}</span>
        <h1 style="margin:6px 0 6px; font-size:1.45rem;">${escapeHtml(mod.title)} – ${escapeHtml(mod.subtitle)}</h1>
        <p class="muted" style="margin:0;">${escapeHtml(mod.connection)}</p>
        <ul class="goal-list">
          ${mod.goals.map((g) => `<li>${escapeHtml(g)}</li>`).join("")}
        </ul>
      </div>
      ${mod.id === "modul-4" ? `<div><button class="btn btn-primary" id="goto-projects-btn">Gå till de 3 examinationsprojekten →</button></div>` : ""}
    `;
    root.appendChild(headerCard);
    const projBtn = headerCard.querySelector("#goto-projects-btn");
    if (projBtn) {
      projBtn.addEventListener("click", () => setView("projekt"));
    }

    // Sidomeny + Innehåll
    const layout = document.createElement("div");
    layout.className = "module-layout";

    const sidebar = document.createElement("aside");
    sidebar.className = "card sidebar-list";

    if (mod.sections.length) {
      const h = document.createElement("div");
      h.className = "sidebar-heading";
      h.textContent = "Teori & Genomgångar";
      sidebar.appendChild(h);

      mod.sections.forEach((sec) => {
        const done = !!state.progress.completed[sec.id];
        const itemBtn = document.createElement("button");
        itemBtn.className = "sidebar-item" + (currentItem && currentItem.id === sec.id ? " active" : "");
        itemBtn.innerHTML = `<span>📖 ${escapeHtml(sec.title)}</span><span>${done ? "✅" : ""}</span>`;
        itemBtn.addEventListener("click", () => {
          state.activeItemId = sec.id;
          render();
        });
        sidebar.appendChild(itemBtn);
      });
    }

    if (mod.exercises.length) {
      const h = document.createElement("div");
      h.className = "sidebar-heading";
      h.textContent = "Praktiska övningar";
      sidebar.appendChild(h);

      mod.exercises.forEach((ex) => {
        const done = !!state.progress.completed[ex.id];
        const itemBtn = document.createElement("button");
        itemBtn.className = "sidebar-item" + (currentItem && currentItem.id === ex.id ? " active" : "");
        itemBtn.innerHTML = `<span>💻 ${escapeHtml(ex.title)}</span><span>${done ? "✅" : ""}</span>`;
        itemBtn.addEventListener("click", () => {
          state.activeItemId = ex.id;
          render();
        });
        sidebar.appendChild(itemBtn);
      });
    }

    const content = document.createElement("section");
    if (!currentItem) {
      content.className = "card";
      content.innerHTML = `<p>Välj ett moment i listan.</p>`;
    } else if (currentItem.blocks) {
      renderSection(content, mod, currentItem, allModItems);
    } else {
      renderExercise(content, mod, currentItem, allModItems);
    }

    layout.append(sidebar, content);
    root.appendChild(layout);
  }

  function renderSection(container, mod, section, allModItems) {
    container.className = "card";
    const done = !!state.progress.completed[section.id];

    let blocksHtml = "";
    section.blocks.forEach((b) => {
      if (b.type === "text") {
        blocksHtml += `
          <div class="lesson-block">
            <h3>${escapeHtml(b.heading)}</h3>
            <p>${escapeHtml(b.body)}</p>
          </div>
        `;
      } else if (b.type === "compare") {
        blocksHtml += `
          <div class="lesson-block">
            <h3>${escapeHtml(b.heading)}</h3>
            <div class="compare-pair">
              <div class="code-panel">
                <div class="code-panel-head"><span class="badge badge-py">Python</span></div>
                <pre><code>${escapeHtml(b.python)}</code></pre>
              </div>
              <div class="code-panel">
                <div class="code-panel-head"><span class="badge badge-js">JavaScript</span></div>
                <pre><code>${escapeHtml(b.javascript)}</code></pre>
              </div>
            </div>
          </div>
        `;
      } else if (b.type === "code") {
        blocksHtml += `
          <div class="lesson-block">
            <h3>${escapeHtml(b.heading)}</h3>
            <div class="code-panel">
              <div class="code-panel-head"><span>${escapeHtml(b.lang.toUpperCase())}</span></div>
              <pre><code>${escapeHtml(b.code)}</code></pre>
            </div>
          </div>
        `;
      } else if (b.type === "callout") {
        blocksHtml += `
          <div class="callout ${escapeHtml(b.variant || "info")}">
            <strong>${escapeHtml(b.title)}</strong>
            <div>${escapeHtml(b.body)}</div>
          </div>
        `;
      } else if (b.type === "list") {
        blocksHtml += `
          <div class="lesson-block">
            <h3>${escapeHtml(b.heading)}</h3>
            <ul>
              ${b.items.map((item) => `<li style="margin-bottom:6px;">${item}</li>`).join("")}
            </ul>
          </div>
        `;
      }
    });

    const idx = allModItems.findIndex((i) => i.id === section.id);
    const nextItem = idx >= 0 && idx < allModItems.length - 1 ? allModItems[idx + 1] : null;

    container.innerHTML = `
      <div class="card-top-row" style="margin-bottom:16px;">
        <div class="card-top-main">
          <span class="badge badge-py">${escapeHtml(mod.moduleLabel)}</span>
          <h2 style="margin:6px 0 4px;">${escapeHtml(section.title)}</h2>
          <p class="muted" style="margin:0;">${escapeHtml(section.summary)}</p>
        </div>
        <div class="card-top-actions">
          <button class="btn ${done ? "btn-success" : ""}" id="toggle-done-btn">
            ${done ? "✅ Läst & förstådd" : "Markera som läst"}
          </button>
        </div>
      </div>
      ${blocksHtml}
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:24px; padding-top:16px; border-top:1px solid var(--border); flex-wrap:wrap; gap:10px;">
        ${nextItem
          ? `<button class="btn btn-primary" id="section-next-btn">Nästa: ${escapeHtml(nextItem.title)} →</button>`
          : mod.id === "modul-4"
            ? `<button class="btn btn-primary" id="section-projects-btn">Visa de 3 valbara projekten →</button>`
            : `<span></span>`}
      </div>
    `;

    container.querySelector("#toggle-done-btn").addEventListener("click", () => toggleComplete(section.id));
    const nextBtn = container.querySelector("#section-next-btn");
    if (nextBtn && nextItem) {
      nextBtn.addEventListener("click", () => {
        state.activeItemId = nextItem.id;
        render();
      });
    }
    const projBtn = container.querySelector("#section-projects-btn");
    if (projBtn) {
      projBtn.addEventListener("click", () => setView("projekt"));
    }
  }

  function renderExercise(container, mod, ex) {
    const done = !!state.progress.completed[ex.id];
    const savedChecks = state.progress.subtasks[ex.id] || {};

    const topCard = document.createElement("div");
    topCard.className = "card exercise-top";
    topCard.innerHTML = `
      <div class="card-top-row">
        <div class="card-top-main">
          <span class="badge badge-js">${escapeHtml(ex.badge)}</span>
          <h2 style="margin:6px 0 6px;">${escapeHtml(ex.title)}</h2>
          <p class="muted" style="margin:0;">${escapeHtml(ex.description)}</p>
        </div>
        <div class="card-top-actions">
          ${(ex.templateId || ex.mode === "web") ? `<button class="btn btn-sm" id="dl-template-btn">⬇ Ladda ner startmall (.zip)</button>` : ""}
          <button class="btn btn-sm ${done ? "btn-success" : ""}" id="ex-done-btn">
            ${done ? "✅ Övning klar" : "Markera som klar"}
          </button>
        </div>
      </div>

      ${ex.pythonReference ? `
        <div style="margin-top:16px;" class="compare-pair">
          <div class="code-panel">
            <div class="code-panel-head"><span class="badge badge-py">Python-förebild</span><span>Att översätta / jämföra med</span></div>
            <pre><code>${escapeHtml(ex.pythonReference)}</code></pre>
          </div>
          <div>
            <strong style="font-size:0.92rem;">Checklista för uppgiften:</strong>
            <ul class="task-checklist" id="subtask-list"></ul>
          </div>
        </div>
      ` : `
        <div style="margin-top:14px;">
          <strong style="font-size:0.92rem;">Checklista för uppgiften:</strong>
          <ul class="task-checklist" id="subtask-list"></ul>
        </div>
      `}

      <div class="exercise-actions">
        <button class="btn btn-sm" id="hint-toggle-btn">💡 Visa ledtråd</button>
        ${ex.solutionJs ? `<button class="btn btn-sm" id="solution-toggle-btn">👀 Visa lösningsförslag</button>` : ""}
      </div>
      <div id="hint-area" class="hint-box" style="display:none;"></div>
      <div id="solution-area" class="hint-box" style="display:none;"></div>
    `;

    const subtaskList = topCard.querySelector("#subtask-list");
    ex.tasks.forEach((taskText, idx) => {
      const li = document.createElement("li");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!savedChecks[idx];
      cb.id = `sub_${ex.id}_${idx}`;
      cb.addEventListener("change", () => {
        if (!state.progress.subtasks[ex.id]) state.progress.subtasks[ex.id] = {};
        state.progress.subtasks[ex.id][idx] = cb.checked;
        saveProgress();
      });
      const lbl = document.createElement("label");
      lbl.setAttribute("for", cb.id);
      lbl.textContent = taskText;
      li.append(cb, lbl);
      subtaskList.appendChild(li);
    });

    const sandboxWrap = document.createElement("div");
    container.append(topCard, sandboxWrap);

    const sandboxInstance = window.SANDLADA.mount(sandboxWrap, {
      storageKey: ex.id,
      mode: ex.mode,
      initialFiles: ex.starterFiles,
      solutionJs: ex.solutionJs
    });

    topCard.querySelector("#ex-done-btn").addEventListener("click", () => toggleComplete(ex.id));

    const dlBtn = topCard.querySelector("#dl-template-btn");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        if (ex.templateId) {
          window.MALLAR.downloadKit(ex.templateId);
        } else {
          window.MALLAR.downloadFiles(`${ex.id}.zip`, [
            { name: `${ex.id}/index.html`, content: ex.starterFiles.html || "" },
            { name: `${ex.id}/style.css`, content: ex.starterFiles.css || "" },
            { name: `${ex.id}/script.js`, content: ex.starterFiles.js || "" }
          ]);
        }
      });
    }

    const hintBtn = topCard.querySelector("#hint-toggle-btn");
    const hintArea = topCard.querySelector("#hint-area");
    hintBtn.addEventListener("click", () => {
      const open = hintArea.style.display !== "none";
      hintArea.style.display = open ? "none" : "block";
      hintArea.textContent = "💡 Tips: " + ex.hint;
      hintBtn.textContent = open ? "💡 Visa ledtråd" : "💡 Dölj ledtråd";
    });

    const solBtn = topCard.querySelector("#solution-toggle-btn");
    const solArea = topCard.querySelector("#solution-area");
    if (solBtn) {
      solBtn.addEventListener("click", () => {
        const open = solArea.style.display !== "none";
        if (open) {
          solArea.style.display = "none";
          solBtn.textContent = "👀 Visa lösningsförslag";
        } else {
          solArea.style.display = "block";
          solArea.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
              <strong>Lösningsförslag (script.js):</strong>
              <button class="btn btn-sm btn-primary" id="load-solution-btn">Ladda in i redigeraren</button>
            </div>
            <div class="code-panel"><pre><code>${escapeHtml(ex.solutionJs)}</code></pre></div>
          `;
          solArea.querySelector("#load-solution-btn").addEventListener("click", () => {
            sandboxInstance.setJs(ex.solutionJs);
          });
          solBtn.textContent = "👀 Dölj lösningsförslag";
        }
      });
    }
  }

  /* ---------- Vy 3: Python <-> JS Jämförelseläge ---------- */

  function renderCompareView(root) {
    const data = window.KURS_DATA;

    const header = document.createElement("section");
    header.className = "card";
    header.style.marginBottom = "18px";
    header.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:16px; flex-wrap:wrap;">
        <div>
          <span class="badge badge-py">Python</span> ↔ <span class="badge badge-js">JavaScript</span>
          <h1 style="margin:6px 0 4px; font-size:1.5rem;">Översättningsguide: Python till JavaScript</h1>
          <p class="muted" style="margin:0;">Jämför syntax sida vid sida, se vanliga fallgropar och testa varje exempel direkt i sandlådan.</p>
        </div>
        <div style="min-width:240px;">
          <input id="compare-search" type="search" placeholder="Sök t.ex. loop, print, array..." value="${escapeHtml(state.compareSearch)}"
            style="width:100%; padding:9px 12px; border-radius:8px; border:1px solid var(--border); background:var(--surface-alt); color:var(--text); font:inherit;">
        </div>
      </div>
    `;
    root.appendChild(header);

    const filterBar = document.createElement("div");
    filterBar.className = "filter-bar";
    data.categories.forEach((cat) => {
      const chip = document.createElement("button");
      chip.className = "filter-chip" + (state.compareCategory === cat.id ? " active" : "");
      chip.textContent = cat.label;
      chip.addEventListener("click", () => {
        state.compareCategory = cat.id;
        render();
      });
      filterBar.appendChild(chip);
    });
    root.appendChild(filterBar);

    const listWrap = document.createElement("div");
    listWrap.style.display = "grid";
    listWrap.style.gap = "16px";
    root.appendChild(listWrap);

    function drawFiltered() {
      const q = state.compareSearch.trim().toLowerCase();
      const filtered = data.comparisons.filter((item) => {
        const matchCat = state.compareCategory === "alla" || item.category === state.compareCategory;
        if (!matchCat) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.python.toLowerCase().includes(q) ||
          item.javascript.toLowerCase().includes(q) ||
          item.explanation.toLowerCase().includes(q)
        );
      });

      listWrap.innerHTML = "";
      if (!filtered.length) {
        listWrap.innerHTML = `<div class="card"><p class="muted" style="margin:0;">Inga jämförelser matchade din sökning.</p></div>`;
        return;
      }

      filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
            <h2 style="margin:0; font-size:1.12rem;">${escapeHtml(item.title)}</h2>
            <button class="btn btn-sm btn-primary test-btn">▶ Testa i sandlådan</button>
          </div>
          <div class="compare-pair">
            <div class="code-panel">
              <div class="code-panel-head"><span class="badge badge-py">Python</span></div>
              <pre><code>${escapeHtml(item.python)}</code></pre>
            </div>
            <div class="code-panel">
              <div class="code-panel-head"><span class="badge badge-js">JavaScript</span></div>
              <pre><code>${escapeHtml(item.javascript)}</code></pre>
            </div>
          </div>
          <p style="margin:12px 0 6px; font-size:0.93rem;">${escapeHtml(item.explanation)}</p>
          <p style="margin:0; font-size:0.87rem; color:var(--warning);"><strong>⚠️ Se upp för:</strong> ${escapeHtml(item.gotcha)}</p>
        `;
        card.querySelector(".test-btn").addEventListener("click", () => {
          setView("sandlada", {
            freeSandboxMode: item.sandboxMode || "console",
            freeSandboxPreset: {
              html: "",
              css: "",
              js: item.sandboxJs || item.javascript
            }
          });
        });
        listWrap.appendChild(card);
      });
    }

    drawFiltered();
    header.querySelector("#compare-search").addEventListener("input", (e) => {
      state.compareSearch = e.target.value;
      drawFiltered();
    });
  }

  /* ---------- Vy 4: Fri Sandlåda ---------- */

  function renderSandboxView(root) {
    const presets = {
      konsol: {
        mode: "console",
        files: {
          html: "",
          css: "",
          js: `// Testa fritt i JavaScript-konsolen!\nconst namn = "Programmering 1";\nfor (let i = 1; i <= 3; i++) {\n  console.log(\`Varv \${i}: Hej \${namn}!\`);\n}\n`
        }
      },
      dom: {
        mode: "web",
        files: {
          html: `<!DOCTYPE html>\n<html lang="sv">\n<head>\n  <meta charset="UTF-8">\n  <link rel="stylesheet" href="style.css">\n  <script src="script.js" defer></script>\n</head>\n<body>\n  <main class="box">\n    <h1 id="rubrik">Hej webben!</h1>\n    <p>Antal klick: <strong id="antal">0</strong></p>\n    <button id="klick-knapp">Klicka på mig</button>\n  </main>\n</body>\n</html>`,
          css: `body { font-family: system-ui, sans-serif; padding: 24px; background: #f1f5f9; }\n.box { max-width: 420px; margin: 0 auto; background: white; padding: 24px; border-radius: 12px; text-align: center; }\nbutton { padding: 10px 18px; border: none; border-radius: 8px; background: #2563eb; color: white; font-size: 1rem; cursor: pointer; }`,
          js: `const knapp = document.querySelector("#klick-knapp");\nconst antalText = document.querySelector("#antal");\nlet klick = 0;\n\nknapp.addEventListener("click", () => {\n  klick++;\n  antalText.textContent = klick;\n  console.log("Klick:", klick);\n});`
        }
      },
      lista: {
        mode: "web",
        files: {
          html: `<!DOCTYPE html>\n<html lang="sv">\n<head>\n  <meta charset="UTF-8">\n  <link rel="stylesheet" href="style.css">\n  <script src="script.js" defer></script>\n</head>\n<body>\n  <main class="box">\n    <h1>Snabblista</h1>\n    <form id="form">\n      <input id="text" type="text" placeholder="Ny punkt..." required>\n      <button type="submit">Lägg till</button>\n    </form>\n    <ul id="lista"></ul>\n  </main>\n</body>\n</html>`,
          css: `body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; }\n.box { max-width: 440px; margin: 0 auto; background: white; padding: 24px; border-radius: 12px; }\nform { display: flex; gap: 8px; }\ninput { flex: 1; padding: 8px 10px; }\nbutton { padding: 8px 14px; background: #16a34a; color: white; border: none; border-radius: 6px; cursor: pointer; }`,
          js: `const form = document.querySelector("#form");\nconst input = document.querySelector("#text");\nconst lista = document.querySelector("#lista");\n\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const li = document.createElement("li");\n  li.textContent = input.value;\n  lista.appendChild(li);\n  input.value = "";\n});`
        }
      }
    };

    const top = document.createElement("section");
    top.className = "card";
    top.style.marginBottom = "16px";
    top.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
        <div>
          <h1 style="margin:0 0 4px; font-size:1.45rem;">🧪 Fri Sandlåda</h1>
          <p class="muted" style="margin:0;">Experimentera fritt med ren JavaScript i konsolen eller bygg en hel HTML/CSS/JS-sida.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-sm ${state.freeSandboxMode === "console" ? "btn-primary" : ""}" id="mode-console-btn">Konsol-läge (JS)</button>
          <button class="btn btn-sm ${state.freeSandboxMode === "web" ? "btn-primary" : ""}" id="mode-web-btn">Webb-läge (HTML + CSS + JS)</button>
          <button class="btn btn-sm" id="preset-dom-btn">Exempel: Klickräknare</button>
          <button class="btn btn-sm" id="preset-lista-btn">Exempel: Dynamisk lista</button>
          <button class="btn btn-sm" id="dl-sandbox-btn">⬇ Ladda ner som .zip</button>
        </div>
      </div>
    `;
    root.appendChild(top);

    const mountTarget = document.createElement("div");
    root.appendChild(mountTarget);

    let initialFiles = state.freeSandboxPreset
      ? state.freeSandboxPreset
      : (state.freeSandboxMode === "console" ? presets.konsol.files : presets.dom.files);

    const storageKey = state.freeSandboxPreset
      ? null
      : `free_${state.freeSandboxMode}`;

    // Clear one-shot preset after reading so switching tabs works normally next time
    state.freeSandboxPreset = null;

    const sb = window.SANDLADA.mount(mountTarget, {
      storageKey,
      mode: state.freeSandboxMode,
      initialFiles
    });

    top.querySelector("#mode-console-btn").addEventListener("click", () => {
      state.freeSandboxMode = "console";
      render();
    });
    top.querySelector("#mode-web-btn").addEventListener("click", () => {
      state.freeSandboxMode = "web";
      render();
    });
    top.querySelector("#preset-dom-btn").addEventListener("click", () => {
      state.freeSandboxMode = "web";
      state.freeSandboxPreset = presets.dom.files;
      render();
    });
    top.querySelector("#preset-lista-btn").addEventListener("click", () => {
      state.freeSandboxMode = "web";
      state.freeSandboxPreset = presets.lista.files;
      render();
    });
    top.querySelector("#dl-sandbox-btn").addEventListener("click", () => {
      const f = sb.getFiles();
      const zipFiles = state.freeSandboxMode === "web"
        ? [
            { name: "sandlada/index.html", content: f.html || presets.dom.files.html },
            { name: "sandlada/style.css", content: f.css || "" },
            { name: "sandlada/script.js", content: f.js || "" }
          ]
        : [
            {
              name: "sandlada/index.html",
              content: `<!DOCTYPE html>\n<html lang="sv">\n<head><meta charset="UTF-8"><title>Sandlåda</title><script src="script.js" defer></script></head>\n<body><h1>Öppna konsolen (F12)</h1></body>\n</html>`
            },
            { name: "sandlada/script.js", content: f.js || "" }
          ];
      const blob = window.MALLAR.createZipBlob(zipFiles);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "min-sandlada.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  /* ---------- Vy 5: Miniprojekt & Nedladdningsbara startmallar ---------- */

  function renderProjectsView(root) {
    const data = window.KURS_DATA;

    const header = document.createElement("section");
    header.className = "card";
    header.style.marginBottom = "20px";
    header.innerHTML = `
      <span class="badge badge-js">Modul 4 • Examination</span>
      <h1 style="margin:6px 0 6px; font-size:1.5rem;">Miniprojekt &amp; Startmallar för VS Code</h1>
      <p class="muted" style="margin:0;">
        Välj ett av de tre nedanstående projekten. Ladda ner startmallen som en <code>.zip</code>-fil,
        packa upp mappen och öppna den i VS Code. Kom ihåg: ren Vanilla JS, hårdkodad data i arrayer/objekt och <code>defer</code> på <code>&lt;script&gt;</code>!
      </p>
    `;
    root.appendChild(header);

    const projGrid = document.createElement("div");
    projGrid.style.display = "grid";
    projGrid.style.gap = "20px";

    data.projects.forEach((proj) => {
      const checks = state.progress.projectChecks[proj.id] || {};
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:12px;">
          <div>
            <span class="badge badge-py">${escapeHtml(proj.difficulty)}</span>
            <h2 style="margin:6px 0 4px;">${escapeHtml(proj.title)}</h2>
            <p class="muted" style="margin:0;">${escapeHtml(proj.tagline)}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm dl-proj-btn">⬇ Ladda ner startmall (.zip)</button>
            <button class="btn btn-sm open-sb-btn">🧪 Testa startmallen i sandlådan</button>
          </div>
        </div>

        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px;">
          ${proj.concepts.map((c) => `<span class="badge">${escapeHtml(c)}</span>`).join("")}
        </div>

        <div class="grid-2">
          <div>
            <h3 style="margin:0 0 8px; font-size:1rem;">Grundkrav (för godkänt)</h3>
            <ul style="margin:0 0 14px; padding-left:20px;">
              ${proj.requirements.grund.map((r) => `<li style="margin-bottom:4px;">${escapeHtml(r)}</li>`).join("")}
            </ul>
            <h3 style="margin:0 0 8px; font-size:1rem;">Extra utmaningar</h3>
            <ul style="margin:0; padding-left:20px;">
              ${proj.requirements.utmaning.map((r) => `<li style="margin-bottom:4px;">${escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>

          <div>
            <h3 style="margin:0 0 8px; font-size:1rem;">Exempel på datastruktur i JS</h3>
            <div class="code-panel" style="margin-bottom:14px;">
              <div class="code-panel-head"><span>script.js</span></div>
              <pre><code>${escapeHtml(proj.dataExample)}</code></pre>
            </div>
            <h3 style="margin:0 0 6px; font-size:1rem;">Checklista inför inlämning</h3>
            <ul class="task-checklist proj-checklist"></ul>
          </div>
        </div>
      `;

      const cl = card.querySelector(".proj-checklist");
      proj.checklist.forEach((text, idx) => {
        const li = document.createElement("li");
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = !!checks[idx];
        cb.id = `pcheck_${proj.id}_${idx}`;
        cb.addEventListener("change", () => {
          if (!state.progress.projectChecks[proj.id]) state.progress.projectChecks[proj.id] = {};
          state.progress.projectChecks[proj.id][idx] = cb.checked;
          saveProgress();
        });
        const lbl = document.createElement("label");
        lbl.setAttribute("for", cb.id);
        lbl.textContent = text;
        li.append(cb, lbl);
        cl.appendChild(li);
      });

      card.querySelector(".dl-proj-btn").addEventListener("click", () => {
        window.MALLAR.downloadKit(proj.id);
      });

      card.querySelector(".open-sb-btn").addEventListener("click", () => {
        const files = window.MALLAR.getKitFiles(proj.id);
        const htmlFile = files.find((f) => f.name.endsWith(".html"));
        const cssFile = files.find((f) => f.name.endsWith(".css"));
        const jsFile = files.find((f) => f.name.endsWith(".js"));
        setView("sandlada", {
          freeSandboxMode: "web",
          freeSandboxPreset: {
            html: htmlFile ? htmlFile.content : "",
            css: cssFile ? cssFile.content : "",
            js: jsFile ? jsFile.content : ""
          }
        });
      });

      projGrid.appendChild(card);
    });
    root.appendChild(projGrid);

    // Övriga startmallar
    const kitsTitle = document.createElement("h2");
    kitsTitle.className = "section-title";
    kitsTitle.textContent = "📦 Alla startmallar för VS Code";
    root.appendChild(kitsTitle);

    const kitsGrid = document.createElement("div");
    kitsGrid.className = "grid-2";
    ["modul1-konsol", "modul2-levande-sida", "modul3-gissa-talet", "projekt-startmall"].forEach((kitId) => {
      const kit = window.MALLAR.kits[kitId];
      if (!kit) return;
      const card = document.createElement("article");
      card.className = "card";
      card.style.display = "flex";
      card.style.flexDirection = "column";
      card.style.justifyContent = "space-between";
      card.style.gap = "12px";
      card.innerHTML = `
        <div>
          <h3 style="margin:0 0 6px; font-size:1.05rem;">${escapeHtml(kit.title)}</h3>
          <p class="muted" style="margin:0; font-size:0.9rem;">${escapeHtml(kit.description)}</p>
        </div>
        <div>
          <button class="btn btn-sm">⬇ Ladda ner ${escapeHtml(kit.zipName)}</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => window.MALLAR.downloadKit(kitId));
      kitsGrid.appendChild(card);
    });
    root.appendChild(kitsGrid);
  }

  /* ---------- Huvudrendering & Tema ---------- */

  function render() {
    const root = document.getElementById("app-root");
    if (!root) return;
    root.innerHTML = "";

    if (state.view === "oversikt") {
      renderOverview(root);
    } else if (state.view === "moduler") {
      renderModulesView(root);
    } else if (state.view === "jamfor") {
      renderCompareView(root);
    } else if (state.view === "sandlada") {
      renderSandboxView(root);
    } else if (state.view === "projekt") {
      renderProjectsView(root);
    } else {
      renderOverview(root);
    }
  }

  function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    let theme = "light";
    try {
      theme = localStorage.getItem(THEME_KEY) || "light";
    } catch (e) {}

    function applyTheme(t) {
      document.body.classList.toggle("theme-dark", t === "dark");
      if (toggleBtn) toggleBtn.textContent = t === "dark" ? "☀️" : "🌙";
      try {
        localStorage.setItem(THEME_KEY, t);
      } catch (e) {}
    }

    applyTheme(theme);
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        theme = document.body.classList.contains("theme-dark") ? "light" : "dark";
        applyTheme(theme);
      });
    }
  }

  function initNav() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setView(btn.dataset.view);
      });
    });

    const brand = document.querySelector(".brand");
    if (brand) {
      brand.addEventListener("click", (e) => {
        e.preventDefault();
        setView("oversikt");
      });
    }
  }

  initTheme();
  initNav();
  updateGlobalProgressUI();
  render();
})();
