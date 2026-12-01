/* ==========================================================================
   Interaktiv kodsandlåda (Konsol-läge & Webb-läge med live iframe)
   Kör elevkod isolerat via iframe[sandbox="allow-scripts"] och fångar
   console.log / warn / error samt körtidsfel via postMessage.
   ========================================================================== */

(function () {
  const STORAGE_PREFIX = "py2js_draft_v1_";
  let activeMessageHandler = null;
  let runCounter = 0;

  function loadDraft(storageKey, defaults) {
    if (!storageKey) return { ...defaults };
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + storageKey);
      if (!raw) return { ...defaults };
      const parsed = JSON.parse(raw);
      return {
        html: typeof parsed.html === "string" ? parsed.html : defaults.html,
        css: typeof parsed.css === "string" ? parsed.css : defaults.css,
        js: typeof parsed.js === "string" ? parsed.js : defaults.js
      };
    } catch (e) {
      return { ...defaults };
    }
  }

  function saveDraft(storageKey, files) {
    if (!storageKey) return;
    try {
      localStorage.setItem(STORAGE_PREFIX + storageKey, JSON.stringify(files));
    } catch (e) {
      // Ignorera lagringsfel (t.ex. fullt eller privat läge)
    }
  }

  function clearDraft(storageKey) {
    if (!storageKey) return;
    try {
      localStorage.removeItem(STORAGE_PREFIX + storageKey);
    } catch (e) {
      // Ignorera
    }
  }

  function escapeScriptClose(code) {
    return String(code || "").replace(/<\/script>/gi, "<\\/script>");
  }

  function stripLocalExternalAssets(html) {
    return String(html || "")
      .replace(/<link\b[^>]*href=["']style\.css["'][^>]*>/gi, "")
      .replace(/<script\b[^>]*src=["']script\.js["'][^>]*>\s*<\/script>/gi, "");
  }

  function buildConsoleBridge(runId) {
    return `<script>
(function() {
  var RUN_ID = ${JSON.stringify(runId)};
  function formatArg(val) {
    if (val === null) return "null";
    if (val === undefined) return "undefined";
    if (typeof val === "string") return val;
    if (typeof val === "number" || typeof val === "boolean") return String(val);
    if (val instanceof Error) return val.name + ": " + val.message;
    try {
      return JSON.stringify(val);
    } catch (e) {
      return String(val);
    }
  }
  function send(level, args) {
    try {
      var text = Array.prototype.map.call(args, formatArg).join(" ");
      window.parent.postMessage({ type: "py2js-sandbox-log", runId: RUN_ID, level: level, text: text }, "*");
    } catch (e) {}
  }
  var origLog = console.log;
  var origWarn = console.warn;
  var origError = console.error;
  var origInfo = console.info;
  console.log = function() { send("log", arguments); origLog.apply(console, arguments); };
  console.warn = function() { send("warn", arguments); origWarn.apply(console, arguments); };
  console.error = function() { send("error", arguments); origError.apply(console, arguments); };
  console.info = function() { send("info", arguments); origInfo.apply(console, arguments); };
  window.addEventListener("error", function(ev) {
    var msg = ev.message || "Okänt fel";
    if (ev.lineno) msg += " (rad " + ev.lineno + ")";
    send("error", [msg]);
  });
  window.addEventListener("unhandledrejection", function(ev) {
    send("error", ["Obehandlat fel:", ev.reason]);
  });
})();
<\/script>`;
  }

  function buildSrcdoc({ mode, files, runId }) {
    const bridge = buildConsoleBridge(runId);
    const safeJs = escapeScriptClose(files.js);

    if (mode === "console") {
      return `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  ${bridge}
</head>
<body>
<script>
try {
${safeJs}
} catch (err) {
  console.error(err.name + ": " + err.message);
}
<\/script>
</body>
</html>`;
    }

    let cleanedHtml = stripLocalExternalAssets(files.html);
    if (!cleanedHtml.trim()) {
      cleanedHtml = "<!DOCTYPE html><html lang='sv'><head><meta charset='UTF-8'></head><body></body></html>";
    }

    const styleTag = `<style>\n${files.css || ""}\n</style>`;
    const userScript = `<script>\ntry {\n${safeJs}\n} catch (err) {\n  console.error(err.name + ": " + err.message);\n}\n<\/script>`;

    if (/<head[^>]*>/i.test(cleanedHtml)) {
      cleanedHtml = cleanedHtml.replace(/<head([^>]*)>/i, `<head$1>\n${bridge}`);
    } else {
      cleanedHtml = bridge + "\n" + cleanedHtml;
    }

    if (/<\/head>/i.test(cleanedHtml)) {
      cleanedHtml = cleanedHtml.replace(/<\/head>/i, `${styleTag}\n</head>`);
    } else {
      cleanedHtml = styleTag + "\n" + cleanedHtml;
    }

    if (/<\/body>/i.test(cleanedHtml)) {
      cleanedHtml = cleanedHtml.replace(/<\/body>/i, `${userScript}\n</body>`);
    } else {
      cleanedHtml = cleanedHtml + "\n" + userScript;
    }

    return cleanedHtml;
  }

  function mount(container, options) {
    if (activeMessageHandler) {
      window.removeEventListener("message", activeMessageHandler);
      activeMessageHandler = null;
    }

    const mode = options.mode === "web" ? "web" : "console";
    const defaults = {
      html: options.initialFiles?.html || "",
      css: options.initialFiles?.css || "",
      js: options.initialFiles?.js || ""
    };

    let files = loadDraft(options.storageKey, defaults);
    let activeTab = "js";
    let currentRunId = null;

    container.innerHTML = "";

    const shell = document.createElement("div");
    shell.className = "sandbox-shell";

    // Vänster panel: Kodredigerare
    const editorPane = document.createElement("div");
    editorPane.className = "sandbox-pane";

    const editorToolbar = document.createElement("div");
    editorToolbar.className = "sandbox-toolbar";

    const tabsWrap = document.createElement("div");
    tabsWrap.className = "file-tabs";

    const tabDefs = mode === "web"
      ? [
          { id: "js", label: "script.js" },
          { id: "html", label: "index.html" },
          { id: "css", label: "style.css" }
        ]
      : [{ id: "js", label: "script.js" }];

    const tabButtons = {};
    tabDefs.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "file-tab" + (t.id === activeTab ? " active" : "");
      btn.textContent = t.label;
      btn.addEventListener("click", () => switchTab(t.id));
      tabsWrap.appendChild(btn);
      tabButtons[t.id] = btn;
    });

    const editorBtns = document.createElement("div");
    editorBtns.style.display = "flex";
    editorBtns.style.gap = "6px";
    editorBtns.style.flexWrap = "wrap";

    const runBtn = document.createElement("button");
    runBtn.type = "button";
    runBtn.className = "btn btn-primary btn-sm";
    runBtn.textContent = "▶ Kör kod";
    runBtn.title = "Kör kod (Ctrl + Enter)";

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn-sm";
    resetBtn.textContent = "↺ Återställ";

    editorBtns.append(runBtn, resetBtn);
    editorToolbar.append(tabsWrap, editorBtns);

    const textarea = document.createElement("textarea");
    textarea.className = "code-input";
    textarea.spellcheck = false;
    textarea.setAttribute("aria-label", "Kodredigerare");
    textarea.value = files[activeTab];

    editorPane.append(editorToolbar, textarea);

    // Höger panel: Resultat (Webbförhandsgranskning + Konsol, eller bara Konsol)
    const outputPane = document.createElement("div");
    outputPane.className = "sandbox-pane";

    const outputToolbar = document.createElement("div");
    outputToolbar.className = "sandbox-toolbar";

    const outputTitle = document.createElement("strong");
    outputTitle.style.fontSize = "0.86rem";
    outputTitle.textContent = mode === "web" ? "Live-förhandsgranskning & Konsol" : "Konsol (DevTools-simulering)";

    const clearConsoleBtn = document.createElement("button");
    clearConsoleBtn.type = "button";
    clearConsoleBtn.className = "btn btn-sm";
    clearConsoleBtn.textContent = "Rensa konsol";

    outputToolbar.append(outputTitle, clearConsoleBtn);

    const iframe = document.createElement("iframe");
    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.setAttribute("title", "Kodresultat");
    if (mode === "web") {
      iframe.className = "preview-frame";
    } else {
      iframe.style.display = "none";
    }

    const consoleBox = document.createElement("div");
    consoleBox.className = "console-box" + (mode === "console" ? " console-only" : "");

    function resetConsolePlaceholder() {
      consoleBox.innerHTML = '<div class="console-empty">Tryck på "Kör kod" (eller Ctrl + Enter) för att se utskrifter här...</div>';
    }
    resetConsolePlaceholder();

    outputPane.append(outputToolbar);
    if (mode === "web") {
      outputPane.append(iframe);
    } else {
      outputPane.append(iframe);
    }
    outputPane.append(consoleBox);

    shell.append(editorPane, outputPane);
    container.appendChild(shell);

    function switchTab(tabId) {
      files[activeTab] = textarea.value;
      activeTab = tabId;
      Object.entries(tabButtons).forEach(([id, btn]) => {
        btn.classList.toggle("active", id === tabId);
      });
      textarea.value = files[tabId] || "";
    }

    function appendConsoleLine(level, text) {
      const empty = consoleBox.querySelector(".console-empty");
      if (empty) empty.remove();
      const line = document.createElement("div");
      line.className = "console-line " + (level || "log");
      const prefix = level === "error" ? "✖ " : level === "warn" ? "⚠ " : "› ";
      line.textContent = prefix + text;
      consoleBox.appendChild(line);
      consoleBox.scrollTop = consoleBox.scrollHeight;
    }

    function runCode() {
      files[activeTab] = textarea.value;
      saveDraft(options.storageKey, files);
      currentRunId = "run_" + (++runCounter) + "_" + Date.now();
      consoleBox.innerHTML = '<div class="console-empty">Körs...</div>';
      iframe.srcdoc = buildSrcdoc({ mode, files, runId: currentRunId });
      if (mode === "console") {
        setTimeout(() => {
          const onlyPlaceholder = consoleBox.children.length === 1 && consoleBox.querySelector(".console-empty");
          if (onlyPlaceholder) {
            onlyPlaceholder.textContent = "Koden kördes utan konsolutskrifter. Använd console.log(...) för att skriva ut värden.";
          }
        }, 250);
      } else {
        setTimeout(() => {
          const onlyPlaceholder = consoleBox.children.length === 1 && consoleBox.querySelector(".console-empty");
          if (onlyPlaceholder) {
            onlyPlaceholder.textContent = "Konsolen är tom (inga fel eller console.log-utskrifter).";
          }
        }, 250);
      }
      if (typeof options.onRun === "function") {
        options.onRun(files);
      }
    }

    activeMessageHandler = function (event) {
      const data = event.data;
      if (!data || data.type !== "py2js-sandbox-log") return;
      if (data.runId !== currentRunId) return;
      appendConsoleLine(data.level, data.text);
    };
    window.addEventListener("message", activeMessageHandler);

    textarea.addEventListener("input", () => {
      files[activeTab] = textarea.value;
      saveDraft(options.storageKey, files);
    });

    textarea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runCode();
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const val = textarea.value;
        textarea.value = val.slice(0, start) + "  " + val.slice(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        files[activeTab] = textarea.value;
        saveDraft(options.storageKey, files);
      }
    });

    runBtn.addEventListener("click", runCode);

    resetBtn.addEventListener("click", () => {
      files = { ...defaults };
      clearDraft(options.storageKey);
      textarea.value = files[activeTab] || "";
      if (mode === "web") {
        runCode();
      } else {
        resetConsolePlaceholder();
      }
    });

    clearConsoleBtn.addEventListener("click", resetConsolePlaceholder);

    // Kör automatiskt i webb-läge så sidan syns direkt när övningen öppnas
    if (mode === "web") {
      runCode();
    }

    return {
      getFiles: () => {
        files[activeTab] = textarea.value;
        return { ...files };
      },
      setJs: (newJs) => {
        files.js = newJs;
        if (activeTab !== "js") switchTab("js");
        textarea.value = newJs;
        saveDraft(options.storageKey, files);
        runCode();
      },
      run: runCode
    };
  }

  window.SANDLADA = {
    mount
  };
})();
