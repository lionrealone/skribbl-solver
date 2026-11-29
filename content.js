(() => {
  "use strict";

  const storage = (typeof browser !== "undefined" && browser.storage)
    ? browser.storage
    : chrome.storage;
  const runtime = (typeof browser !== "undefined" && browser.runtime)
    ? browser.runtime
    : chrome.runtime;

  const LANGUAGES = [
    { code: "en", label: "English", file: "words/en.json" },
    { code: "de", label: "German", file: "words/de.json" },
    { code: "es", label: "Spanish", file: "words/es.json" },
    { code: "fr", label: "French", file: "words/fr.json" },
    { code: "ko", label: "Korean", file: "words/ko.json" }
  ];

  const UI = {
    en: {
      waitingGame: "Join a game",
      waitingHints: "Join a game",
      drawing: (w) => `You are drawing: ${w}`,
      waitingWithDesc: () => "Join a game",
      loading: (l) => `Loading ${l}…`,
      wordsMissing: "Word list not loaded",
      pattern: (p) => `Pattern: ${p}`,
      hits: (n, c) => `${n} hits - ${c}`,
      show: (n) => ` (${n})`,
      noHits: "No matches for this pattern.",
      listMissing: "Word list missing – reload the extension.",
      favAll: "★ All",
      favOnly: "★ Favorites",
      langTitle: "Language",
      favTitle: "Favorites only",
      helpTitle: "Help",
      closeTitle: "Close",
      wordTitle: "Click: guess · Right-click: favorite",
      confidence: { low: "Low", medium: "Medium", high: "High" },
      helpBody: (l, n) =>
        "Skribbl Solver\n\n" +
        "1. Pick the language in the panel (live).\n" +
        "2. Use the same language in the game and guess.\n" +
        "3. Left-click: send word to chat.\n" +
        "4. Right-click: favorite.\n\n" +
        `Current: ${l} · ${n} words`
    },
    de: {
      waitingGame: "Spiel betreten",
      waitingHints: "Spiel betreten",
      drawing: (w) => `Du zeichnest: ${w}`,
      waitingWithDesc: () => "Spiel betreten",
      loading: (l) => `Lade ${l}…`,
      wordsMissing: "Wortliste nicht geladen",
      pattern: (p) => `Muster: ${p}`,
      hits: (n, c) => `${n} Treffer - ${c}`,
      show: (n) => ` (${n})`,
      noHits: "Keine Treffer für dieses Muster.",
      listMissing: "Wortliste fehlt – Extension neu laden.",
      favAll: "★ Alle",
      favOnly: "★ Favoriten",
      langTitle: "Sprache",
      favTitle: "Nur Favoriten",
      helpTitle: "Hilfe",
      closeTitle: "Schließen",
      wordTitle: "Klick: raten · Rechtsklick: Favorit",
      confidence: { low: "Niedrig", medium: "Mittel", high: "Hoch" },
      helpBody: (l, n) =>
        "Skribbl Solver\n\n" +
        "1. Sprache im Panel wählen (live).\n" +
        "2. Im Spiel dieselbe Sprache nutzen und raten.\n" +
        "3. Linksklick: Wort in den Chat.\n" +
        "4. Rechtsklick: Favorit.\n\n" +
        `Aktuell: ${l} · ${n} Wörter`
    },
    es: {
      waitingGame: "Entra a una partida",
      waitingHints: "Entra a una partida",
      drawing: (w) => `Estás dibujando: ${w}`,
      waitingWithDesc: () => "Entra a una partida",
      loading: (l) => `Cargando ${l}…`,
      wordsMissing: "Lista no cargada",
      pattern: (p) => `Patrón: ${p}`,
      hits: (n, c) => `${n} aciertos - ${c}`,
      show: (n) => ` (${n})`,
      noHits: "Sin coincidencias para este patrón.",
      listMissing: "Falta la lista – recarga la extensión.",
      favAll: "★ Todos",
      favOnly: "★ Favoritos",
      langTitle: "Idioma",
      favTitle: "Solo favoritos",
      helpTitle: "Ayuda",
      closeTitle: "Cerrar",
      wordTitle: "Clic: adivinar · Clic derecho: favorito",
      confidence: { low: "Bajo", medium: "Medio", high: "Alto" },
      helpBody: (l, n) =>
        "Skribbl Solver\n\n" +
        "1. Elige el idioma en el panel (en vivo).\n" +
        "2. Usa el mismo idioma en la partida.\n" +
        "3. Clic izquierdo: enviar al chat.\n" +
        "4. Clic derecho: favorito.\n\n" +
        `Actual: ${l} · ${n} palabras`
    },
    fr: {
      waitingGame: "Rejoins une partie",
      waitingHints: "Rejoins une partie",
      drawing: (w) => `Tu dessines: ${w}`,
      waitingWithDesc: () => "Rejoins une partie",
      loading: (l) => `Chargement ${l}…`,
      wordsMissing: "Liste non chargée",
      pattern: (p) => `Motif: ${p}`,
      hits: (n, c) => `${n} résultats - ${c}`,
      show: (n) => ` (${n})`,
      noHits: "Aucune correspondance pour ce motif.",
      listMissing: "Liste manquante – recharge l’extension.",
      favAll: "★ Tous",
      favOnly: "★ Favoris",
      langTitle: "Langue",
      favTitle: "Favoris seulement",
      helpTitle: "Aide",
      closeTitle: "Fermer",
      wordTitle: "Clic: proposer · Clic droit: favori",
      confidence: { low: "Faible", medium: "Moyen", high: "Élevé" },
      helpBody: (l, n) =>
        "Skribbl Solver\n\n" +
        "1. Choisis la langue dans le panneau (live).\n" +
        "2. Utilise la même langue dans la partie.\n" +
        "3. Clic gauche: envoyer au chat.\n" +
        "4. Clic droit: favori.\n\n" +
        `Actuel: ${l} · ${n} mots`
    },
    ko: {
      waitingGame: "게임에 참가하세요",
      waitingHints: "게임에 참가하세요",
      drawing: (w) => `그리는 중: ${w}`,
      waitingWithDesc: () => "게임에 참가하세요",
      loading: (l) => `${l} 불러오는 중…`,
      wordsMissing: "단어 목록 없음",
      pattern: (p) => `패턴: ${p}`,
      hits: (n, c) => `${n}개 결과 - ${c}`,
      show: (n) => ` (${n})`,
      noHits: "이 패턴에 맞는 단어 없음.",
      listMissing: "단어 목록 없음 – 확장 다시 로드.",
      favAll: "★ 전체",
      favOnly: "★ 즐겨찾기",
      langTitle: "언어",
      favTitle: "즐겨찾기만",
      helpTitle: "도움말",
      closeTitle: "닫기",
      wordTitle: "클릭: 입력 · 우클릭: 즐겨찾기",
      confidence: { low: "낮음", medium: "중간", high: "높음" },
      helpBody: (l, n) =>
        "Skribbl Solver\n\n" +
        "1. 패널에서 언어를 선택하세요 (즉시 적용).\n" +
        "2. 게임에서도 같은 언어를 사용하세요.\n" +
        "3. 왼쪽 클릭: 채팅에 입력.\n" +
        "4. 오른쪽 클릭: 즐겨찾기.\n\n" +
        `현재: ${l} · ${n} 단어`
    }
  };

  let wordEntries = [];
  let wordCache = {};
  let favoritesByLang = {};
  let currentLang = "de";
  let loadingLang = false;
  let solverPanel = null;
  let toggleButton = null;
  let showOnlyFavorites = false;
  let maxResults = 80;
  let lastRenderKey = "";
  let updateTimer = null;
  let observer = null;
  let switchToken = 0;

  function ui() {
    return UI[currentLang] || UI.en;
  }

  function getFavorites() {
    if (!Array.isArray(favoritesByLang[currentLang])) {
      favoritesByLang[currentLang] = [];
    }
    return favoritesByLang[currentLang];
  }

  function normalizeForMatch(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFC");
  }

  function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function languageMeta(code) {
    return LANGUAGES.find((lang) => lang.code === code) || LANGUAGES[1];
  }

  async function loadWords(langCode) {
    const meta = languageMeta(langCode || currentLang);
    if (Array.isArray(wordCache[meta.code]) && wordCache[meta.code].length) {
      wordEntries = wordCache[meta.code];
      currentLang = meta.code;
      return wordEntries;
    }

    loadingLang = true;
    try {
      const url = runtime.getURL(meta.file);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid word list");
      wordCache[meta.code] = data;
      wordEntries = data;
      currentLang = meta.code;
      console.log(`Skribbl Solver: loaded ${wordEntries.length} words (${meta.label})`);
    } catch (error) {
      console.error("Skribbl Solver: failed to load words", error);
      wordEntries = [];
      currentLang = meta.code;
    } finally {
      loadingLang = false;
    }
    return wordEntries;
  }

  function applyLanguageChrome() {
    if (!solverPanel) return;
    const t = ui();
    const langSelect = solverPanel.querySelector("#skribbl-de-lang");
    const favBtn = solverPanel.querySelector("#skribbl-de-fav-toggle");
    const closeBtn = solverPanel.querySelector("#skribbl-de-close");

    if (langSelect) {
      langSelect.value = currentLang;
      langSelect.title = t.langTitle;
    }
    if (favBtn) {
      favBtn.title = t.favTitle;
      favBtn.textContent = showOnlyFavorites ? t.favOnly : t.favAll;
    }
    if (closeBtn) closeBtn.title = t.closeTitle;
  }

  function storageGet(keys) {
    try {
      const result = storage.local.get(keys);
      if (result && typeof result.then === "function") return result;
    } catch (_) {
      // Fall through to callback API.
    }
    return new Promise((resolve) => {
      storage.local.get(keys, (value) => resolve(value || {}));
    });
  }

  function storageSet(payload) {
    try {
      const result = storage.local.set(payload);
      if (result && typeof result.then === "function") return result;
    } catch (_) {
      // Fall through to callback API.
    }
    return new Promise((resolve) => {
      storage.local.set(payload, () => resolve());
    });
  }

  function loadSettings() {
    return storageGet(["favoritesByLang", "favorites", "selectedLang"]).then((result) => {
      if (result.favoritesByLang && typeof result.favoritesByLang === "object") {
        favoritesByLang = result.favoritesByLang;
      } else if (Array.isArray(result.favorites)) {
        favoritesByLang = { de: result.favorites };
      }
      if (typeof result.selectedLang === "string" && languageMeta(result.selectedLang)) {
        currentLang = result.selectedLang;
      }
    });
  }

  function saveFavorites() {
    storageSet({ favoritesByLang });
  }

  function saveSelectedLang() {
    storageSet({ selectedLang: currentLang });
  }

  async function switchLanguage(langCode) {
    if (!langCode) return;
    const token = ++switchToken;

    if (langCode === currentLang && wordEntries.length) {
      applyLanguageChrome();
      lastRenderKey = "";
      updateSuggestions(true);
      return;
    }

    const selector = solverPanel?.querySelector("#skribbl-de-lang");
    const nextMeta = languageMeta(langCode);
    currentLang = nextMeta.code;
    loadingLang = !Array.isArray(wordCache[currentLang]) || !wordCache[currentLang].length;
    lastRenderKey = "";
    applyLanguageChrome();
    updateSuggestions(true);

    if (selector) selector.disabled = true;
    await loadWords(currentLang);
    if (token !== switchToken) return;

    saveSelectedLang();
    loadingLang = false;
    lastRenderKey = "";
    applyLanguageChrome();
    if (selector) {
      selector.value = currentLang;
      selector.disabled = false;
    }
    updateSuggestions(true);
  }

  function isVisible(el) {
    if (!el) return false;
    const style = window.getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden";
  }

  function readHintState() {
    const t = ui();
    const gameWord = document.querySelector("#game-word");
    if (!gameWord || !isVisible(gameWord)) {
      return { mode: "idle", pattern: null, message: t.waitingGame };
    }

    const description = (gameWord.querySelector(".description")?.textContent || "").trim();
    const wordEl = gameWord.querySelector(".word");
    const hintsRoot = gameWord.querySelector(".hints");
    const container = gameWord.querySelector(".hints .container");
    const drawWord = (wordEl?.textContent || "").trim();

    // Drawer mode: skribbl puts the answer into .word and hides hints.
    if (isVisible(wordEl) && drawWord && (!hintsRoot || !isVisible(hintsRoot) || !isVisible(container))) {
      return {
        mode: "drawing",
        pattern: null,
        message: t.drawing(drawWord)
      };
    }

    const hints = container
      ? Array.from(container.querySelectorAll(".hint"))
      : Array.from(gameWord.querySelectorAll(".hint"));

    if (!hints.length) {
      return {
        mode: "idle",
        pattern: null,
        message: description ? t.waitingWithDesc() : t.waitingHints
      };
    }

    let pattern = "";
    for (const hint of hints) {
      if (hint.classList.contains("uncover")) {
        const raw = hint.textContent ?? "";
        pattern += (raw === "_" || raw === "?") ? "*" : raw;
      } else {
        pattern += "*";
      }
    }

    if (!pattern) {
      return { mode: "idle", pattern: null, message: t.waitingHints };
    }

    return { mode: "guessing", pattern, message: null };
  }

  function patternToRegex(pattern) {
    const parts = [];
    for (const ch of pattern) {
      if (ch === "*") {
        parts.push(".");
      } else if (ch === " ") {
        parts.push("\\s");
      } else {
        parts.push(escapeRegex(ch));
      }
    }
    return new RegExp("^" + parts.join("") + "$", "i");
  }

  function solve(pattern) {
    if (!pattern) return [];
    const regex = patternToRegex(normalizeForMatch(pattern));
    const compactPattern = normalizeForMatch(pattern.replace(/\s+/g, ""));
    const compactRegex = patternToRegex(compactPattern);

    const matches = [];
    for (const entry of wordEntries) {
      const word = entry.word;
      const norm = normalizeForMatch(word);
      const compact = normalizeForMatch(entry.letters || word.replace(/\s+/g, ""));

      if (regex.test(norm) || compactRegex.test(compact)) {
        matches.push(entry);
      }
    }

    matches.sort((a, b) => {
      const diff = (b.difficulty || 0) - (a.difficulty || 0);
      if (diff !== 0) return diff;
      return a.word.localeCompare(b.word, currentLang);
    });

    return matches;
  }

  function getConfidence(pattern) {
    if (!pattern) return "low";
    const revealed = (pattern.match(/[^* ]/g) || []).length;
    const total = pattern.length;
    if (!total) return "low";
    const ratio = revealed / total;
    if (ratio > 0.7) return "high";
    if (ratio > 0.35) return "medium";
    return "low";
  }

  function ensureStyles() {
    if (document.getElementById("skribbl-solver-de-style")) return;
    const style = document.createElement("style");
    style.id = "skribbl-solver-de-style";
    style.textContent = `
      #skribbl-solver-de-toggle {
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 52px;
        height: 52px;
        border-radius: 0;
        border: 2px solid #3a3a3a;
        background: #141414;
        color: #fff;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 2147483646;
        box-shadow: 0 6px 18px rgba(0,0,0,.35);
        user-select: none;
      }
      #skribbl-solver-de-toggle img {
        display: block;
        width: 28px;
        height: 28px;
        image-rendering: auto;
        pointer-events: none;
      }
      #skribbl-solver-de-toggle.active {
        background: #1f1f1f;
        border-color: #555;
      }
      #skribbl-solver-de-panel {
        position: fixed;
        top: 18%;
        right: 24px;
        width: 520px;
        max-width: calc(100vw - 24px);
        max-height: min(70vh, 560px);
        display: none;
        flex-direction: column;
        gap: 10px;
        padding: 14px;
        border-radius: 0;
        border: 2px solid #3a3a3a;
        background: linear-gradient(160deg, #141414, #1a1a1a 55%, #101010);
        color: #e8e8e8;
        z-index: 2147483647;
        box-shadow: 0 12px 36px rgba(0,0,0,.4);
        font-family: "Segoe UI", "Noto Sans", sans-serif;
        user-select: none;
      }
      #skribbl-solver-de-panel .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        cursor: move;
      }
      #skribbl-solver-de-panel h2 {
        margin: 0;
        font-size: 16px;
        font-weight: 700;
        white-space: nowrap;
        margin-right: 8px;
      }
      #skribbl-solver-de-panel .controls {
        display: flex;
        gap: 6px;
        flex-wrap: nowrap;
        align-items: center;
        flex-shrink: 0;
      }
      #skribbl-solver-de-panel button,
      #skribbl-solver-de-panel select {
        border: 1px solid rgba(255,255,255,.28);
        background: rgba(255,255,255,.12);
        color: #fff;
        border-radius: 0;
        padding: 6px 9px;
        font-size: 12px;
        cursor: pointer;
      }
      #skribbl-solver-de-panel select {
        width: auto;
        min-width: 96px;
      }
      #skribbl-solver-de-panel select option {
        color: #111;
        background: #eee;
      }
      #skribbl-solver-de-panel button:hover {
        background: rgba(255,255,255,.22);
      }
      #skribbl-solver-de-panel .close-btn {
        background: #8a1f1f;
        border-color: #5c1414;
      }
      #skribbl-solver-de-pattern {
        font-family: ui-monospace, Consolas, monospace;
        font-size: 13px;
        background: rgba(0,0,0,.22);
        border-radius: 0;
        padding: 8px 10px;
        word-break: break-word;
      }
      #skribbl-solver-de-meta {
        font-size: 12px;
        opacity: .85;
      }
      #skribbl-solver-de-words {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        overflow: auto;
        max-height: 280px;
        padding-right: 2px;
      }
      .skribbl-de-word {
        border: 1px solid #333;
        border-radius: 0;
        padding: 7px 11px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        color: #bbb;
        background: #222;
        position: relative;
        box-shadow: 0 2px 8px rgba(0,0,0,.35);
      }
      .skribbl-de-word.confidence-high { background: #333; color: #fff; border-color: #555; }
      .skribbl-de-word.confidence-medium { background: #2a2a2a; color: #ddd; border-color: #444; }
      .skribbl-de-word.confidence-low { background: #222; color: #bbb; border-color: #333; }
      .skribbl-de-word.favorited::after {
        content: "★";
        position: absolute;
        top: -4px;
        right: -2px;
        color: #ffd54f;
        font-size: 11px;
      }
      .skribbl-de-word.pulse {
        animation: skribblDePulse .8s ease;
      }
      @keyframes skribblDePulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.06); }
      }
      .skribbl-de-github {
        display: inline-block;
        margin-top: 2px;
        color: #4ea1ff;
        font-size: 12px;
        text-decoration: none;
        cursor: pointer;
      }
      .skribbl-de-github:hover {
        color: #7cbcff;
        text-decoration: underline;
      }
    `;
    document.documentElement.appendChild(style);
  }

  function createToggleButton() {
    if (toggleButton) return;
    ensureStyles();
    toggleButton = document.createElement("button");
    toggleButton.id = "skribbl-solver-de-toggle";
    toggleButton.type = "button";
    toggleButton.title = "Skribbl Solver";
    toggleButton.setAttribute("aria-label", "Skribbl Solver");
    const icon = document.createElement("img");
    icon.src = runtime.getURL("icons/icon48.png");
    icon.alt = "";
    icon.width = 28;
    icon.height = 28;
    icon.draggable = false;
    toggleButton.appendChild(icon);
    toggleButton.addEventListener("click", togglePanel);
    document.body.appendChild(toggleButton);
  }

  function createPanel() {
    if (solverPanel) return;
    ensureStyles();
    solverPanel = document.createElement("div");
    solverPanel.id = "skribbl-solver-de-panel";
    const langOptions = LANGUAGES.map((lang) =>
      `<option value="${lang.code}">${lang.label}</option>`
    ).join("");

    solverPanel.innerHTML = `
      <div class="header">
        <h2>Skribbl Solver</h2>
        <div class="controls">
          <select id="skribbl-de-lang" title="Sprache">${langOptions}</select>
          <button type="button" id="skribbl-de-fav-toggle" title="Nur Favoriten">★ Alle</button>
          <button type="button" class="close-btn" id="skribbl-de-close" title="Schließen">✕</button>
        </div>
      </div>
      <div id="skribbl-solver-de-pattern">Warte auf Hinweise…</div>
      <div id="skribbl-solver-de-meta"></div>
      <div id="skribbl-solver-de-words"></div>
      <a class="skribbl-de-github" href="https://github.com/lionrealone" target="_blank" rel="noopener noreferrer">author</a>
    `;

    const langSelect = solverPanel.querySelector("#skribbl-de-lang");
    langSelect.value = currentLang;
    langSelect.addEventListener("change", (event) => {
      switchLanguage(event.target.value);
    });
    applyLanguageChrome();

    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    solverPanel.querySelector(".header").addEventListener("mousedown", (event) => {
      if (event.target.closest("button, a, select")) return;
      dragging = true;
      const rect = solverPanel.getBoundingClientRect();
      offsetX = event.clientX - rect.left;
      offsetY = event.clientY - rect.top;
      event.preventDefault();
    });


    document.addEventListener("mousemove", (event) => {
      if (!dragging) return;
      solverPanel.style.left = `${Math.max(8, event.clientX - offsetX)}px`;
      solverPanel.style.top = `${Math.max(8, event.clientY - offsetY)}px`;
      solverPanel.style.right = "auto";
    });

    document.addEventListener("mouseup", () => {
      dragging = false;
    });

    solverPanel.querySelector("#skribbl-de-close").addEventListener("click", () => {
      solverPanel.style.display = "none";
      toggleButton.classList.remove("active");
    });

    solverPanel.querySelector("#skribbl-de-fav-toggle").addEventListener("click", () => {
      showOnlyFavorites = !showOnlyFavorites;
      applyLanguageChrome();
      lastRenderKey = "";
      updateSuggestions(true);
    });

    document.body.appendChild(solverPanel);
  }

  function togglePanel() {
    createPanel();
    const visible = solverPanel.style.display === "flex";
    solverPanel.style.display = visible ? "none" : "flex";
    toggleButton.classList.toggle("active", !visible);
    if (!visible) {
      lastRenderKey = "";
      updateSuggestions(true);
    }
  }

  function fillChat(word) {
    const input = document.querySelector(
      '#game-chat form input, #game-chat input, #game-chat-input-mobile input'
    );
    if (!input) {
      navigator.clipboard?.writeText(word).catch(() => {});
      return;
    }

    input.focus();
    input.value = word;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));

    const form = input.closest("form");
    if (form) {
      if (typeof form.requestSubmit === "function") form.requestSubmit();
      else form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    }
  }

  function toggleFavorite(word) {
    const favorites = getFavorites();
    const index = favorites.indexOf(word);
    if (index >= 0) favorites.splice(index, 1);
    else favorites.push(word);
    saveFavorites();
    lastRenderKey = "";
    updateSuggestions(true);
  }

  function scheduleUpdate() {
    if (updateTimer) return;
    updateTimer = setTimeout(() => {
      updateTimer = null;
      updateSuggestions(false);
    }, 200);
  }

  function updateSuggestions(force) {
    if (!solverPanel || solverPanel.style.display === "none") return;

    const state = readHintState();
    const patternEl = solverPanel.querySelector("#skribbl-solver-de-pattern");
    const metaEl = solverPanel.querySelector("#skribbl-solver-de-meta");
    const listEl = solverPanel.querySelector("#skribbl-solver-de-words");

    const favorites = getFavorites();
    const lang = languageMeta(currentLang);
    const t = ui();

    if (loadingLang) {
      patternEl.textContent = t.loading(lang.label);
      metaEl.textContent = "";
      listEl.textContent = "";
      lastRenderKey = `loading:${currentLang}`;
      return;
    }

    if (!state.pattern) {
      const key = `idle:${state.message}:${currentLang}:${wordEntries.length}`;
      if (!force && key === lastRenderKey) return;
      lastRenderKey = key;
      patternEl.textContent = state.message;
      metaEl.textContent = wordEntries.length ? "" : t.wordsMissing;
      listEl.textContent = "";
      return;
    }

    let matches = solve(state.pattern);

    if (showOnlyFavorites) {
      matches = matches.filter((entry) => favorites.includes(entry.word));
    }

    const confidence = getConfidence(state.pattern);
    const display = state.pattern.replace(/\*/g, "_");
    const wordKey = matches.slice(0, maxResults).map((e) => e.word).join("|");
    const key = [
      currentLang,
      display,
      matches.length,
      confidence,
      showOnlyFavorites ? 1 : 0,
      wordKey
    ].join("::");

    if (!force && key === lastRenderKey) return;
    lastRenderKey = key;

    patternEl.textContent = t.pattern(display);
    const shown = matches.slice(0, maxResults);
    const confidenceLabel = (t.confidence && t.confidence[confidence]) || confidence;
    metaEl.textContent = t.hits(matches.length, confidenceLabel) +
      (matches.length > maxResults ? t.show(maxResults) : "");

    listEl.textContent = "";
    for (const entry of shown) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `skribbl-de-word confidence-${confidence}`;
      if (favorites.includes(entry.word)) button.classList.add("favorited");
      button.textContent = entry.word;
      button.title = t.wordTitle;
      button.addEventListener("click", () => {
        fillChat(entry.word);
        button.classList.add("pulse");
        setTimeout(() => button.classList.remove("pulse"), 800);
      });
      button.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        toggleFavorite(entry.word);
      });
      listEl.appendChild(button);
    }

    if (!shown.length) {
      listEl.textContent = wordEntries.length ? t.noHits : t.listMissing;
    }
  }

  function setupObserver() {
    const attach = () => {
      const target = document.querySelector("#game-word") || document.querySelector("#game");
      if (!target) {
        setTimeout(attach, 1000);
        return;
      }

      if (observer) observer.disconnect();
      observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          const node = mutation.target;
          if (node && node.closest && node.closest("#skribbl-solver-de-panel, #skribbl-solver-de-toggle, #skribbl-solver-de-style")) {
            continue;
          }
          scheduleUpdate();
          return;
        }
      });

      observer.observe(target, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["class", "style"]
      });
    };

    attach();
    setInterval(() => {
      if (solverPanel && solverPanel.style.display === "flex") {
        scheduleUpdate();
      }
    }, 1500);
  }

  async function init() {
    console.log("Skribbl Solver: starting…");
    await loadSettings();
    await loadWords(currentLang);

    const startUi = () => {
      createToggleButton();
      createPanel();
      setTimeout(() => {
        solverPanel.style.display = "flex";
        toggleButton.classList.add("active");
        updateSuggestions(true);
      }, 500);
      setupObserver();
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", startUi);
    } else {
      startUi();
    }
  }

  init();
})();
