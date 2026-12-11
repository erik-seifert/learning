(() => {
  const COOKIE_KEY = "learnings_progress";
  const STORAGE_KEY = "learnings_progress_backup";
  const SESSION_KEY = "learnings_session";
  const COOKIE_MAX_DAYS = 365;
  const POINTS_PER_GOLD = 25;
  const DAILY_GOLD_LIMIT = 10;
  const DAILY_BONUS_CAP = 30;

  const AVATARS = [
    {
      id: "nova",
      label: "Nova",
      bg: "#dbeafe",
      body: "#2563eb",
      accent: "#93c5fd",
      eyes: "single",
    },
    {
      id: "byte",
      label: "Byte",
      bg: "#e0e7ff",
      body: "#4f46e5",
      accent: "#a5b4fc",
      eyes: "double",
    },
    {
      id: "volt",
      label: "Volt",
      bg: "#fef3c7",
      body: "#d97706",
      accent: "#fcd34d",
      eyes: "visor",
    },
    {
      id: "mint",
      label: "Mint",
      bg: "#d1fae5",
      body: "#059669",
      accent: "#6ee7b7",
      eyes: "double",
    },
    {
      id: "blaze",
      label: "Blaze",
      bg: "#fee2e2",
      body: "#dc2626",
      accent: "#fca5a5",
      eyes: "horns",
    },
    {
      id: "orbit",
      label: "Orbit",
      bg: "#f3e8ff",
      body: "#7c3aed",
      accent: "#c4b5fd",
      eyes: "antenna",
    },
    {
      id: "slate",
      label: "Slate",
      bg: "#e2e8f0",
      body: "#334155",
      accent: "#94a3b8",
      eyes: "visor",
    },
    {
      id: "teal",
      label: "Teal",
      bg: "#ccfbf1",
      body: "#0d9488",
      accent: "#5eead4",
      eyes: "single",
    },
  ];

  function getAvatarSvg(avatarId) {
    const av = AVATARS.find((a) => a.id === avatarId) || AVATARS[0];
    let feature = "";
    if (av.eyes === "single") {
      feature = `<circle cx="32" cy="30" r="8.5" fill="#fff"/><circle cx="32" cy="30" r="4" fill="#0f172a"/>`;
    } else if (av.eyes === "visor") {
      feature = `<rect x="18" y="25" width="28" height="10" rx="5" fill="#0f172a"/><circle cx="26" cy="30" r="2.5" fill="${av.accent}"/><circle cx="38" cy="30" r="2.5" fill="${av.accent}"/>`;
    } else if (av.eyes === "horns") {
      feature = `<polygon points="18,18 23,8 28,17" fill="${av.accent}"/><polygon points="46,18 41,8 36,17" fill="${av.accent}"/><circle cx="25" cy="31" r="4" fill="#fff"/><circle cx="39" cy="31" r="4" fill="#fff"/><circle cx="25" cy="31" r="2" fill="#0f172a"/><circle cx="39" cy="31" r="2" fill="#0f172a"/>`;
    } else if (av.eyes === "antenna") {
      feature = `<line x1="32" y1="15" x2="32" y2="7" stroke="${av.body}" stroke-width="3"/><circle cx="32" cy="7" r="3.5" fill="${av.accent}"/><circle cx="25" cy="31" r="4" fill="#fff"/><circle cx="39" cy="31" r="4" fill="#fff"/><circle cx="25" cy="31" r="2" fill="#0f172a"/><circle cx="39" cy="31" r="2" fill="#0f172a"/>`;
    } else {
      feature = `<circle cx="25" cy="31" r="4.5" fill="#fff"/><circle cx="39" cy="31" r="4.5" fill="#fff"/><circle cx="25" cy="31" r="2.2" fill="#0f172a"/><circle cx="39" cy="31" r="2.2" fill="#0f172a"/>`;
    }
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="64" height="64" rx="32" fill="${av.bg}"/>
      <rect x="14" y="16" width="36" height="36" rx="14" fill="${av.body}"/>
      ${feature}
      <path d="M24 43 Q32 47 40 43" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  const initialProgress = loadProgress();
  const state = {
    progress: initialProgress,
    session: loadSession(initialProgress.avatar),
  };

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultProgress() {
    return {
      name: "Lernender",
      avatar: AVATARS[0].id,
      points: 0,
      spentGold: 0,
      dailyDate: todayKey(),
      dailyGoldSpent: 0,
      dailyBonusPoints: 0,
      completed: {},
    };
  }

  function ensureDailyReset() {
    const today = todayKey();
    if (state.progress.dailyDate !== today) {
      state.progress.dailyDate = today;
      state.progress.dailyGoldSpent = 0;
      state.progress.dailyBonusPoints = 0;
    }
  }

  function readCookie(name) {
    const prefix = `${name}=`;
    const parts = document.cookie.split(";").map((c) => c.trim());
    const match = parts.find((c) => c.startsWith(prefix));
    if (!match) return null;
    try {
      return JSON.parse(decodeURIComponent(match.slice(prefix.length)));
    } catch {
      return null;
    }
  }

  function writeCookie(name, value, days) {
    const maxAge = days * 24 * 60 * 60;
    const encoded = encodeURIComponent(JSON.stringify(value));
    document.cookie = `${name}=${encoded}; max-age=${maxAge}; path=/; SameSite=Lax`;
  }

  function loadProgress() {
    const fromCookie = readCookie(COOKIE_KEY);
    if (fromCookie && typeof fromCookie === "object") {
      return { ...defaultProgress(), ...fromCookie };
    }
    try {
      const fromStorage = localStorage.getItem(STORAGE_KEY);
      if (fromStorage) {
        return { ...defaultProgress(), ...JSON.parse(fromStorage) };
      }
    } catch {
      // Ignore storage errors
    }
    return defaultProgress();
  }

  function saveProgress() {
    writeCookie(COOKIE_KEY, state.progress, COOKIE_MAX_DAYS);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // Ignore storage quota errors
    }
    renderHeaderStats();
  }

  function loadSession(fallbackAvatar = AVATARS[0].id) {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.avatar) parsed.avatar = fallbackAvatar;
        return parsed;
      }
    } catch {
      // Ignore sessionStorage errors
    }
    return { points: 0, streak: 0, avatar: fallbackAvatar };
  }

  function saveSession() {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(state.session));
    } catch {
      // Ignore sessionStorage errors
    }
    renderHeaderStats();
  }

  function awardPoints(topicId, itemId, basePoints = 10, isGenerated = false) {
    ensureDailyReset();
    const done = state.progress.completed[topicId] || [];
    const alreadySolved = done.includes(itemId);

    let earned = 0;
    if (isGenerated) {
      const remainingBonus = Math.max(0, DAILY_BONUS_CAP - (state.progress.dailyBonusPoints || 0));
      earned = Math.min(basePoints, remainingBonus);
      state.progress.dailyBonusPoints = (state.progress.dailyBonusPoints || 0) + earned;
    } else if (!alreadySolved) {
      earned = basePoints;
      state.progress.completed[topicId] = [...done, itemId];
    }

    state.progress.points += earned;
    state.session.points += earned;
    state.session.streak += 1;

    saveProgress();
    saveSession();
    return earned;
  }

  function resetStreak() {
    state.session.streak = 0;
    saveSession();
  }

  function getAvailableGold() {
    const earned = Math.floor((state.progress.points || 0) / POINTS_PER_GOLD);
    return Math.max(0, earned - (state.progress.spentGold || 0));
  }

  function getDailyGoldRemaining() {
    ensureDailyReset();
    return Math.max(0, DAILY_GOLD_LIMIT - (state.progress.dailyGoldSpent || 0));
  }

  function spendGold(cost) {
    ensureDailyReset();
    if (getAvailableGold() < cost || getDailyGoldRemaining() < cost) return false;
    state.progress.spentGold = (state.progress.spentGold || 0) + cost;
    state.progress.dailyGoldSpent = (state.progress.dailyGoldSpent || 0) + cost;
    state.session.spentGold = state.progress.spentGold;
    saveProgress();
    saveSession();
    return true;
  }

  window.LernweltEconomy = {
    getGold: getAvailableGold,
    getDailyGoldRemaining,
    getDailyGoldLimit: () => DAILY_GOLD_LIMIT,
    getPointsPerGold: () => POINTS_PER_GOLD,
    spendGold,
    getPoints: () => state.progress.points || 0,
    getPlayer: () => ({
      name: state.progress.name || "Lernender",
      avatar: state.progress.avatar || AVATARS[0].id,
    }),
    getAvatarSvg,
  };

  function renderHeaderStats() {
    const totalPointsEl = document.getElementById("total-points");
    const goldCountEl = document.getElementById("gold-count");
    const sessionPointsEl = document.getElementById("session-points");
    const streakEl = document.getElementById("current-streak");
    const playerNameEl = document.getElementById("player-name-display");
    const headerAvatarEl = document.getElementById("header-avatar");
    const heroAvatarBtn = document.getElementById("hero-avatar-btn");

    const avatarId = state.progress.avatar || state.session.avatar || AVATARS[0].id;
    const svg = getAvatarSvg(avatarId);

    if (totalPointsEl) totalPointsEl.textContent = String(state.progress.points || 0);
    if (goldCountEl) goldCountEl.textContent = String(getAvailableGold());
    if (sessionPointsEl) sessionPointsEl.textContent = String(state.session.points || 0);
    if (streakEl) streakEl.textContent = String(state.session.streak || 0);
    if (playerNameEl) playerNameEl.textContent = state.progress.name || "Lernender";
    if (headerAvatarEl) headerAvatarEl.innerHTML = svg;
    if (heroAvatarBtn) heroAvatarBtn.innerHTML = svg;
  }

  function initProfileModal() {
    const profileBtn = document.getElementById("profile-btn");
    const heroAvatarBtn = document.getElementById("hero-avatar-btn");
    const dialog = document.getElementById("profile-dialog");
    const nameInput = document.getElementById("player-name-input");
    const saveNameBtn = document.getElementById("save-name-btn");
    const avatarGrid = document.getElementById("avatar-grid");
    const storageInfo = document.getElementById("storage-info");
    const devAddBtn = document.getElementById("dev-add-points-btn");
    const resetBtn = document.getElementById("reset-progress-btn");

    if (!profileBtn || !dialog) return;

    const isLocalhost =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (isLocalhost && devAddBtn) {
      devAddBtn.classList.remove("hidden");
      devAddBtn.addEventListener("click", () => {
        state.progress.points = (state.progress.points || 0) + 50;
        state.session.points = (state.session.points || 0) + 50;
        saveProgress();
        saveSession();
        openProfileModal();
        if (window.location.pathname === "/spiele/") {
          window.location.reload();
        }
      });
    }

    function renderAvatarPicker() {
      if (!avatarGrid) return;
      const activeId = state.progress.avatar || AVATARS[0].id;
      avatarGrid.innerHTML = "";
      AVATARS.forEach((av) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "radio";
        const isSelected = av.id === activeId;
        btn.setAttribute("aria-checked", isSelected ? "true" : "false");
        btn.className = `avatar-option${isSelected ? " is-selected" : ""}`;
        btn.innerHTML = `<span class="avatar-option-icon">${getAvatarSvg(av.id)}</span><span>${av.label}</span>`;
        btn.addEventListener("click", () => {
          state.progress.avatar = av.id;
          state.session.avatar = av.id;
          saveProgress();
          saveSession();
          renderAvatarPicker();
        });
        avatarGrid.appendChild(btn);
      });
    }

    function openProfileModal() {
      nameInput.value = state.progress.name || "";
      renderAvatarPicker();
      const solvedCount = Object.values(state.progress.completed).reduce(
        (sum, arr) => sum + arr.length,
        0
      );
      storageInfo.textContent = `Gespeichert im Cookie & Session: ${state.progress.points} Punkte, ${solvedCount} gelöste Aufgaben (Sitzung: ${state.session.points} Punkte).`;
      dialog.showModal();
    }

    profileBtn.addEventListener("click", openProfileModal);
    heroAvatarBtn?.addEventListener("click", openProfileModal);

    saveNameBtn?.addEventListener("click", () => {
      const nextName = nameInput.value.trim();
      if (nextName) {
        state.progress.name = nextName;
        saveProgress();
      }
      dialog.close();
    });

    resetBtn?.addEventListener("click", () => {
      if (!confirm("Lernstand und Punkte wirklich zurücksetzen?")) return;
      state.progress = defaultProgress();
      state.session = { points: 0, streak: 0, avatar: AVATARS[0].id };
      saveProgress();
      saveSession();
      dialog.close();
      window.location.reload();
    });
  }

  function initHomeStats() {
    const solvedEl = document.getElementById("total-solved-count");
    const topicsEl = document.getElementById("total-completed-topics");
    if (!solvedEl && !topicsEl) return;

    const entries = Object.values(state.progress.completed);
    const totalSolved = entries.reduce((sum, arr) => sum + arr.length, 0);
    const activeTopics = entries.filter((arr) => arr.length > 0).length;

    if (solvedEl) solvedEl.textContent = String(totalSolved);
    if (topicsEl) topicsEl.textContent = String(activeTopics);
  }

  function initTopicListStatuses() {
    const rows = document.querySelectorAll("[data-topic-row], .topic-row[data-topic-id]");
    rows.forEach((row) => {
      const topicId = row.dataset.topicId;
      const total = Number(row.dataset.totalQuestions || 0);
      const statusEl = row.querySelector("[data-topic-status]");
      if (!topicId || !statusEl) return;

      const doneCount = (state.progress.completed[topicId] || []).length;
      if (total > 0 && doneCount >= total) {
        statusEl.textContent = "Abgeschlossen";
        statusEl.classList.add("done");
      } else if (doneCount > 0) {
        statusEl.textContent = total > 0 ? `${doneCount} / ${total} gelöst` : `${doneCount} gelöst`;
      } else {
        statusEl.textContent = "Offen";
      }
    });
  }

  function initFlashcards() {
    const dataEl = document.getElementById("flashcards-data");
    const cardBtn = document.getElementById("active-flashcard");
    if (!dataEl || !cardBtn) return;

    let cards = [];
    try {
      cards = JSON.parse(dataEl.textContent || "[]");
    } catch {
      return;
    }
    if (!cards.length) return;

    const sideLabel = document.getElementById("flashcard-side-label");
    const bodyEl = document.getElementById("flashcard-body");
    const counterEl = document.getElementById("flashcard-counter");
    const prevBtn = document.getElementById("prev-card-btn");
    const nextBtn = document.getElementById("next-card-btn");
    const printBtn = document.getElementById("print-cards-btn");

    let index = 0;
    let flipped = false;

    function renderCard() {
      const card = cards[index];
      cardBtn.classList.toggle("flipped", flipped);
      sideLabel.textContent = flipped ? "Antwort" : "Frage";
      bodyEl.textContent = flipped ? card.back : card.front;
      counterEl.textContent = `${index + 1} / ${cards.length}`;
    }

    cardBtn.addEventListener("click", () => {
      flipped = !flipped;
      renderCard();
    });

    prevBtn?.addEventListener("click", () => {
      index = (index - 1 + cards.length) % cards.length;
      flipped = false;
      renderCard();
    });

    nextBtn?.addEventListener("click", () => {
      index = (index + 1) % cards.length;
      flipped = false;
      renderCard();
    });

    printBtn?.addEventListener("click", () => window.print());

    renderCard();
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function nonZeroInt(min, max) {
    let val = 0;
    while (val === 0) val = randInt(min, max);
    return val;
  }

  function formatLinear(m, b) {
    const bPart = b === 0 ? "" : b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`;
    return `f(x) = ${m}x${bPart}`;
  }

  const GENERATORS = {
    "linear-functions": () => {
      const m1 = nonZeroInt(-4, 4);
      const b1 = randInt(-6, 6);
      const fxX = randInt(-3, 4);
      const fxAns = m1 * fxX + b1;

      const m2 = nonZeroInt(-4, 4);
      const b2 = nonZeroInt(-7, 7);

      const x1 = randInt(-2, 3);
      const dx = randInt(1, 4);
      const x2 = x1 + dx;
      const y1 = randInt(-4, 5);
      const m3 = nonZeroInt(-4, 4);
      const y2 = y1 + m3 * dx;

      const m4 = nonZeroInt(-4, 4);
      const px = randInt(1, 4);
      const b4 = randInt(-6, 6);
      const py = m4 * px + b4;

      const m5 = nonZeroInt(-4, 4);
      const xZero = nonZeroInt(-5, 5);
      const b5 = -m5 * xZero;

      const ms1 = nonZeroInt(1, 4);
      const dm = nonZeroInt(1, 3);
      const ms2 = ms1 - dm; // ms1 != ms2 guaranteed
      const xs = randInt(-3, 4);
      const bs1 = randInt(-5, 5);
      const ys = ms1 * xs + bs1;
      const bs2 = ys - ms2 * xs;

      return [
        {
          id: "gen-1",
          isGenerated: true,
          type: "input",
          inputType: "number",
          topic: "Kurs 1 · Funktionswert",
          prompt: `Berechne f(${fxX}) für ${formatLinear(m1, b1)}.`,
          answer: String(fxAns),
          hint: `Setze x = ${fxX} ein: ${m1}·(${fxX}) + (${b1}).`,
          explanation: `f(${fxX}) = ${fxAns}.`,
        },
        {
          id: "gen-2",
          isGenerated: true,
          type: "multiple-choice",
          topic: "Kurs 1 · m und b ablesen",
          prompt: `Welche Steigung m und welchen y-Achsenabschnitt b hat ${formatLinear(m2, b2)}?`,
          options: [
            `m = ${m2}, b = ${b2}`,
            `m = ${b2}, b = ${m2}`,
            `m = ${-m2}, b = ${b2}`,
          ],
          answerIndex: 0,
          hint: "Vergleiche mit f(x) = m·x + b.",
          explanation: `Vor x steht m = ${m2}, die Konstante ist b = ${b2}.`,
          visual: {
            type: "linear",
            m: m2,
            b: b2,
            highlightPoint: { x: 0, y: b2, label: `P(0|${b2})` },
            caption: `y-Achsenabschnitt b = ${b2}, Steigung m = ${m2}`,
          },
        },
        {
          id: "gen-3",
          isGenerated: true,
          type: "input",
          inputType: "number",
          topic: "Kurs 2 · Steigung aus 2 Punkten",
          prompt: `Berechne die Steigung m der Geraden durch P(${x1} | ${y1}) und Q(${x2} | ${y2}).`,
          answer: String(m3),
          hint: `Nutze m = (${y2} - (${y1})) / (${x2} - (${x1})).`,
          explanation: `m = ${y2 - y1} / ${dx} = ${m3}.`,
          visual: {
            type: "linear",
            m: m3,
            b: y1 - m3 * x1,
            slopePoints: [
              { x: x1, y: y1, label: `P(${x1}|${y1})` },
              { x: x2, y: y2, label: `Q(${x2}|${y2})` },
            ],
            caption: `Steigungsdreieck: Δy = ${y2 - y1}, Δx = ${dx} ⇒ m = ${m3}`,
          },
        },
        {
          id: "gen-4",
          isGenerated: true,
          type: "input",
          inputType: "number",
          topic: "Kurs 2 · b bestimmen",
          prompt: `Eine Gerade hat die Steigung m = ${m4} und geht durch P(${px} | ${py}). Wie lautet b?`,
          answer: String(b4),
          hint: `Setze in y = m·x + b ein: ${py} = ${m4}·${px} + b.`,
          explanation: `${py} = ${m4 * px} + b ⇒ b = ${b4}.`,
          visual: {
            type: "linear",
            m: m4,
            b: b4,
            highlightPoint: { x: 0, y: b4, label: `b=${b4}` },
            caption: `Gerade durch P(${px}|${py}) schneidet y-Achse bei ${b4}`,
          },
        },
        {
          id: "gen-5",
          isGenerated: true,
          type: "input",
          inputType: "number",
          topic: "Kurs 3 · Nullstelle",
          prompt: `Berechne die Nullstelle von ${formatLinear(m5, b5)} (x-Wert).`,
          answer: String(xZero),
          hint: "Setze f(x) = 0 und löse nach x auf.",
          explanation: `${m5}x ${b5 >= 0 ? "+ " + b5 : "- " + Math.abs(b5)} = 0 ⇒ x = ${xZero}.`,
          visual: {
            type: "linear",
            m: m5,
            b: b5,
            highlightPoint: { x: xZero, y: 0, label: `N(${xZero}|0)` },
            caption: `Nullstelle N(${xZero}|0) auf der x-Achse`,
          },
        },
        {
          id: "gen-6",
          isGenerated: true,
          type: "input",
          inputType: "number",
          topic: "Kurs 3 · Schnittpunkt",
          prompt: `Bestimme die x-Koordinate des Schnittpunkts von ${formatLinear(ms1, bs1)} und g(x) = ${ms2}x ${bs2 >= 0 ? "+ " + bs2 : "- " + Math.abs(bs2)}.`,
          answer: String(xs),
          hint: "Setze f(x) = g(x) und löse nach x auf.",
          explanation: `${dm}x = ${bs2 - bs1} ⇒ x = ${xs}.`,
          visual: {
            type: "linear",
            m: ms1,
            b: bs1,
            secondLine: { m: ms2, b: bs2 },
            intersection: { x: xs, y: ys, label: `S(${xs}|${ys})` },
            caption: `Schnittpunkt S(${xs}|${ys})`,
          },
        },
        (() => {
          const propPairs = [
            { m: 0.5, label: "0,5", dx: 2, dy: 1 },
            { m: 0.8, label: "0,8", dx: 5, dy: 4 },
            { m: 1.5, label: "1,5", dx: 2, dy: 3 },
            { m: -0.5, label: "-0,5", dx: 2, dy: -1 },
            { m: -1.5, label: "-1,5", dx: 2, dy: -3 },
          ];
          const p = propPairs[randInt(0, propPairs.length - 1)];
          const xSample = p.dx * 2;
          const ySample = p.dy * 2;
          const yFmt = String(ySample).replace(".", ",");
          const dyFmt = String(p.dy).replace(".", ",");
          return {
            id: "gen-7",
            isGenerated: true,
            type: "input",
            normalize: "decimal",
            placeholder: "Zahl eingeben...",
            topic: "Kurs 1 · Proportionalität (y = m·x)",
            prompt: `Eine Wertetabelle einer proportionalen Funktion y = m·x enthält die Wertepaare (${p.dx} | ${dyFmt}) und (${xSample} | ${yFmt}). Berechne den Proportionalitätsfaktor m.`,
            answer: p.label,
            hint: "Berechne den konstanten Quotienten m = y / x.",
            explanation: `m = ${dyFmt} / ${p.dx} = ${p.label} ⇒ y = ${p.label}x.`,
            visual: {
              type: "linear",
              m: p.m,
              b: 0,
              slopePoints: [
                { x: 0, y: 0, label: "O(0|0)" },
                { x: p.dx, y: p.dy, label: `P(${p.dx}|${p.dy})` },
              ],
              caption: `Ursprungsgerade y = ${p.label}x mit Steigungsdreieck (Δx = ${p.dx}, Δy = ${p.dy})`,
            },
          };
        })(),
        (() => {
          const fracPool = [
            { eq: "y = 0,8x", m: 0.8, dx: 5, dy: 4, ok: "5 nach rechts, 4 nach oben", w1: "4 nach rechts, 5 nach oben", w2: "5 nach rechts, 4 nach unten" },
            { eq: "y = -1,5x", m: -1.5, dx: 2, dy: -3, ok: "2 nach rechts, 3 nach unten", w1: "3 nach rechts, 2 nach unten", w2: "2 nach rechts, 3 nach oben" },
            { eq: "y = 0,75x", m: 0.75, dx: 4, dy: 3, ok: "4 nach rechts, 3 nach oben", w1: "3 nach rechts, 4 nach oben", w2: "4 nach rechts, 3 nach unten" },
            { eq: "y = -0,6x", m: -0.6, dx: 5, dy: -3, ok: "5 nach rechts, 3 nach unten", w1: "3 nach rechts, 5 nach unten", w2: "5 nach rechts, 3 nach oben" },
          ];
          const f = fracPool[randInt(0, fracPool.length - 1)];
          return {
            id: "gen-8",
            isGenerated: true,
            type: "multiple-choice",
            topic: "Kurs 2 · Steigungsdreieck ab Ursprung",
            prompt: `Welches ganzzahlige Steigungsdreieck ab dem Ursprung (0 | 0) passt zu ${f.eq}?`,
            options: [f.ok, f.w1, f.w2],
            answerIndex: 0,
            hint: "Schreibe die Dezimalzahl als gekürzten Bruch Δy / Δx: Nenner nach rechts, Zähler nach oben/unten.",
            explanation: `${f.eq}: Steigungsdreieck ab (0|0) mit ${f.ok}.`,
            visual: {
              type: "linear",
              m: f.m,
              b: 0,
              slopePoints: [
                { x: 0, y: 0, label: "O(0|0)" },
                { x: f.dx, y: f.dy, label: `P(${f.dx}|${f.dy})` },
              ],
              caption: `${f.eq}: ${f.ok}`,
            },
          };
        })(),
      ];
    },
    "chemie-gase-formeln": () => {
      const k1 = randInt(2, 6);
      const k2 = randInt(2, 5);
      const k3 = randInt(2, 6);
      const gasPool = [
        { gas: "Sauerstoff (O₂)", probe: "Glimmspanprobe (Span flammt auf)", wrong: ["Kalkwasserprobe", "Knallgasprobe"] },
        { gas: "Kohlenstoffdioxid (CO₂)", probe: "Kalkwasserprobe (weiße Trübung)", wrong: ["Glimmspanprobe", "Knallgasprobe"] },
        { gas: "Wasserstoff (H₂)", probe: "Knallgasprobe (lautes Pfeifen)", wrong: ["Glimmspanprobe", "Kalkwasserprobe"] },
      ];
      const pickedGas = gasPool[randInt(0, gasPool.length - 1)];
      const symPool = [
        { name: "Eisen", sym: "Fe", wrong: ["Ei", "F", "Ir"] },
        { name: "Kupfer", sym: "Cu", wrong: ["Ku", "K", "Co"] },
        { name: "Natrium", sym: "Na", wrong: ["N", "Nt", "Ni"] },
        { name: "Kohlenstoff", sym: "C", wrong: ["K", "Co", "Ca"] },
        { name: "Stickstoff", sym: "N", wrong: ["S", "St", "Si"] },
      ];
      const pickedSym = symPool[randInt(0, symPool.length - 1)];

      return [
        {
          id: "cgen-1",
          isGenerated: true,
          type: "multiple-choice",
          topic: "Kurs 1 · Gasnachweis",
          prompt: `Wie weist man ${pickedGas.gas} eindeutig nach?`,
          options: [pickedGas.probe, ...pickedGas.wrong],
          answerIndex: 0,
          explanation: `${pickedGas.gas} erkennt man an der ${pickedGas.probe}.`,
        },
        {
          id: "cgen-2",
          isGenerated: true,
          type: "multiple-choice",
          topic: "Kurs 2 · Elementsymbol",
          prompt: `Welches Elementsymbol gehört zu ${pickedSym.name}?`,
          options: [pickedSym.sym, ...pickedSym.wrong],
          answerIndex: 0,
          explanation: `${pickedSym.name} hat das Elementsymbol ${pickedSym.sym}.`,
        },
        {
          id: "cgen-3",
          isGenerated: true,
          type: "input",
          inputType: "number",
          topic: "Kurs 3 · Atome zählen (H₂O)",
          prompt: `Wie viele Wasserstoffatome (H) stecken insgesamt in ${k1} H₂O?`,
          answer: String(k1 * 2),
          hint: `Multipliziere den Koeffizienten ${k1} mit der Indexzahl 2.`,
          explanation: `${k1} · 2 = ${k1 * 2} Wasserstoffatome.`,
        },
        {
          id: "cgen-4",
          isGenerated: true,
          type: "input",
          inputType: "number",
          topic: "Kurs 3 · Atome zählen (CO₂)",
          prompt: `Wie viele Sauerstoffatome (O) stecken insgesamt in ${k2} CO₂?`,
          answer: String(k2 * 2),
          hint: `In jedem CO₂ stecken 2 O-Atome.`,
          explanation: `${k2} · 2 = ${k2 * 2} Sauerstoffatome.`,
        },
        {
          id: "cgen-5",
          isGenerated: true,
          type: "input",
          inputType: "number",
          topic: "Kurs 3 · Alle Atome zählen (NH₃)",
          prompt: `Wie viele Atome (N und H zusammen) sind insgesamt in ${k3} NH₃ enthalten?`,
          answer: String(k3 * 4),
          hint: `Ein NH₃-Molekül hat 1 + 3 = 4 Atome.`,
          explanation: `${k3} · 4 = ${k3 * 4} Atome insgesamt.`,
        },
      ];
    },
    "english-if-clauses": () => {
      const t1Pool = [
        { ifPart: "If it rains", main: "we ___ at home.", ans: "will stay", wrong: ["would stay", "stayed"] },
        { ifPart: "If she studies", main: "she ___ the exam.", ans: "will pass", wrong: ["would pass", "passed"] },
        { ifPart: "If we hurry", main: "we ___ catch the bus.", ans: "will", wrong: ["would", "did"] },
      ];
      const t2Pool = [
        { verb: "have", past: "had", rest: "more time, I would learn Italian." },
        { verb: "know", past: "knew", rest: "his number, I would call him." },
        { verb: "win", past: "won", rest: "the prize, they would celebrate." },
      ];
      const t3Pool = [
        { verb: "see", pp: "seen", sentence: "If I had ___ you yesterday, I would have waved." },
        { verb: "write", pp: "written", sentence: "If he had ___ an email, we would have known." },
        { verb: "go", pp: "gone", sentence: "If they had ___ earlier, they would have caught the train." },
      ];
      const p1 = t1Pool[randInt(0, t1Pool.length - 1)];
      const p2 = t2Pool[randInt(0, t2Pool.length - 1)];
      const p3 = t3Pool[randInt(0, t3Pool.length - 1)];

      return [
        {
          id: "egen-1",
          isGenerated: true,
          type: "multiple-choice",
          topic: "Kurs 1 · Type I",
          prompt: `Ergänze (Type I): ${p1.ifPart}, ${p1.main}`,
          options: [p1.ans, ...p1.wrong],
          answerIndex: 0,
          explanation: `Type I nutzt im Hauptsatz will + Infinitiv (${p1.ans}).`,
        },
        {
          id: "egen-2",
          isGenerated: true,
          type: "input",
          topic: "Kurs 2 · Type II (Simple Past)",
          prompt: `Ergänze im Simple Past (Type II): If I ___ (${p2.verb}) ${p2.rest}`,
          answer: p2.past,
          hint: `Unregelmäßige Past-Form von '${p2.verb}'.`,
          explanation: `${p2.verb} → ${p2.past}.`,
        },
        {
          id: "egen-3",
          isGenerated: true,
          type: "input",
          topic: "Kurs 3 · Type III (Past Participle)",
          prompt: `Ergänze die 3. Form (Type III): ${p3.sentence} (${p3.verb})`,
          answer: p3.pp,
          hint: `Past Participle von '${p3.verb}'.`,
          explanation: `${p3.verb} → ${p3.pp}.`,
        },
        {
          id: "egen-4",
          isGenerated: true,
          type: "multiple-choice",
          topic: "Kurs 2 · Ratschlag",
          prompt: "Welche Form ist im Standard-Englisch für Ratschläge (Type II) üblich?",
          options: [
            "If I were you, I would...",
            "If I will be you, I would...",
            "If I am you, I would...",
          ],
          answerIndex: 0,
          explanation: "If I were you, I would ... (Type II).",
        },
        {
          id: "egen-5",
          isGenerated: true,
          type: "multiple-choice",
          topic: "Kurs 1–3 · Typ erkennen",
          prompt: "Welcher Typ liegt vor: 'If she had asked, I would have helped her.'?",
          options: ["Type I", "Type II", "Type III"],
          answerIndex: 2,
          explanation: "had asked + would have helped = Type III (Vergangenheit).",
        },
      ];
    },
  };

  function renderLinearVisual(v) {
    const pts = [];
    if (v.highlightPoint) pts.push(v.highlightPoint);
    if (v.intersection) pts.push(v.intersection);
    if (Array.isArray(v.slopePoints)) pts.push(...v.slopePoints);

    const maxCoord = Math.max(
      5,
      ...pts.map((p) => Math.max(Math.abs(p.x), Math.abs(p.y)) + 1),
      Math.abs(v.b || 0) + 1
    );
    const scale = 100 / maxCoord;
    const toSvg = (x, y) => [x * scale, -y * scale];

    const xMin = -maxCoord;
    const xMax = maxCoord;
    const [lx1, ly1] = toSvg(xMin, v.m * xMin + v.b);
    const [lx2, ly2] = toSvg(xMax, v.m * xMax + v.b);

    let extra = "";
    if (v.secondLine) {
      const [sx1, sy1] = toSvg(xMin, v.secondLine.m * xMin + v.secondLine.b);
      const [sx2, sy2] = toSvg(xMax, v.secondLine.m * xMax + v.secondLine.b);
      extra += `<line x1="${sx1}" y1="${sy1}" x2="${sx2}" y2="${sy2}" stroke="#7c3aed" stroke-width="2" />`;
    }
    if (Array.isArray(v.slopePoints) && v.slopePoints.length === 2) {
      const [p1, p2] = v.slopePoints;
      const [px1, py1] = toSvg(p1.x, p1.y);
      const [px2, py2] = toSvg(p2.x, p2.y);
      extra += `<polyline points="${px1},${py1} ${px2},${py1} ${px2},${py2}" fill="none" stroke="#15803d" stroke-width="1.8" stroke-dasharray="4 3" />`;
      [p1, p2].forEach((p) => {
        const [cx, cy] = toSvg(p.x, p.y);
        extra += `<circle cx="${cx}" cy="${cy}" r="3.8" fill="#15803d" />`;
        if (p.label) {
          extra += `<text x="${cx + 5}" y="${cy - 5}" font-size="9" font-weight="bold" fill="#15803d">${p.label}</text>`;
        }
      });
    }
    const mark = v.intersection || v.highlightPoint;
    if (mark) {
      const [mx, my] = toSvg(mark.x, mark.y);
      extra += `<circle cx="${mx}" cy="${my}" r="4.2" fill="#dc2626" />`;
      if (mark.label) {
        extra += `<text x="${mx + 6}" y="${my - 5}" font-size="9.5" font-weight="bold" fill="#dc2626">${mark.label}</text>`;
      }
    }

    let grid = "";
    const step = maxCoord <= 6 ? 1 : maxCoord <= 12 ? 2 : Math.ceil(maxCoord / 5);
    for (let g = -Math.floor(maxCoord / step) * step; g <= maxCoord; g += step) {
      if (g === 0) continue;
      const gx = g * scale;
      const gy = -g * scale;
      grid += `<line x1="${gx}" y1="-108" x2="${gx}" y2="108" stroke="#f1f5f9" stroke-width="0.9"/>`;
      grid += `<line x1="-108" y1="${gy}" x2="108" y2="${gy}" stroke="#f1f5f9" stroke-width="0.9"/>`;
      grid += `<line x1="${gx}" y1="-2.5" x2="${gx}" y2="2.5" stroke="#94a3b8" stroke-width="1"/>`;
      grid += `<line x1="-2.5" y1="${gy}" x2="2.5" y2="${gy}" stroke="#94a3b8" stroke-width="1"/>`;
    }

    return `<svg viewBox="-115 -115 230 230" aria-label="Koordinatensystem zur Lösung">
      ${grid}
      <line x1="-110" y1="0" x2="110" y2="0" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="0" y1="-110" x2="0" y2="110" stroke="#94a3b8" stroke-width="1.2"/>
      <text x="102" y="10" font-size="8.5" fill="#64748b">x</text>
      <text x="5" y="-101" font-size="8.5" fill="#64748b">y</text>
      <line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="#1d4ed8" stroke-width="2.2"/>
      ${extra}
    </svg>`;
  }

  function svgAtom(cx, cy, r, fill, stroke, label, textColor = "#fff") {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
      <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="${r >= 13 ? 10 : 8.5}" fill="${textColor}" font-weight="bold">${label}</text>`;
  }

  function svgArrow(x1, x2, y) {
    return `<line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}" stroke="#334155" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="${x2},${y} ${x2 - 9},${y - 5.5} ${x2 - 9},${y + 5.5}" fill="#334155"/>`;
  }

  function svgLegend(items) {
    let x = 20;
    const parts = items.map((item) => {
      const chunk = `<circle cx="${x}" cy="111" r="6" fill="${item.fill}" stroke="${item.stroke}" stroke-width="1.2"/>
        <text x="${x + 11}" y="114.5" font-size="10.5" fill="#475569">${item.label}</text>`;
      x += item.width || 115;
      return chunk;
    });
    return `<line x1="16" y1="96" x2="444" y2="96" stroke="#e2e8f0" stroke-width="1"/>${parts.join("")}`;
  }

  function renderMoleculeVisual(v) {
    if (v.formula === "CO2") {
      return `<svg viewBox="0 0 180 70" aria-label="CO2 Molekülmodell">
        ${svgAtom(58, 35, 14, "#ef4444", "#b91c1c", "O")}
        ${svgAtom(122, 35, 14, "#ef4444", "#b91c1c", "O")}
        ${svgAtom(90, 35, 16, "#334155", "#0f172a", "C")}
      </svg>`;
    }
    if (v.formula === "NH3") {
      return `<svg viewBox="0 0 180 85" aria-label="NH3 Molekülmodell">
        ${svgAtom(90, 34, 16, "#2563eb", "#1d4ed8", "N")}
        ${svgAtom(66, 54, 10, "#f1f5f9", "#475569", "H", "#0f172a")}
        ${svgAtom(90, 60, 10, "#f1f5f9", "#475569", "H", "#0f172a")}
        ${svgAtom(114, 54, 10, "#f1f5f9", "#475569", "H", "#0f172a")}
      </svg>`;
    }
    if (v.formula === "SO3") {
      return `<svg viewBox="0 0 180 95" aria-label="SO3 Molekülmodell">
        ${svgAtom(90, 22, 13, "#ef4444", "#b91c1c", "O")}
        ${svgAtom(64, 66, 13, "#ef4444", "#b91c1c", "O")}
        ${svgAtom(116, 66, 13, "#ef4444", "#b91c1c", "O")}
        ${svgAtom(90, 50, 16, "#eab308", "#a16207", "S", "#0f172a")}
      </svg>`;
    }
    if (v.formula === "N2O") {
      return `<svg viewBox="0 0 180 70" aria-label="N2O Molekülmodell">
        ${svgAtom(58, 35, 14, "#2563eb", "#1d4ed8", "N")}
        ${svgAtom(88, 35, 14, "#2563eb", "#1d4ed8", "N")}
        ${svgAtom(118, 35, 14, "#ef4444", "#b91c1c", "O")}
      </svg>`;
    }
    return "";
  }

  function renderReactionVisual(v) {
    const H = (x, y) => svgAtom(x, y, 9, "#f1f5f9", "#475569", "H", "#0f172a");
    const O = (x, y, r = 14) => svgAtom(x, y, r, "#ef4444", "#b91c1c", "O");
    const C = (x, y) => svgAtom(x, y, 15, "#334155", "#0f172a", "C");
    const N = (x, y) => svgAtom(x, y, 14, "#2563eb", "#1d4ed8", "N");
    const Cl = (x, y) => svgAtom(x, y, 15, "#16a34a", "#15803d", "Cl");
    const S = (x, y, r = 13) => svgAtom(x, y, r, "#eab308", "#a16207", "S", "#0f172a");
    const plus = (x, y = 57) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="bold" fill="#334155">+</text>`;

    if (v.reaction === "2H2+O2->2H2O") {
      return `<svg viewBox="0 0 460 125" aria-label="Teilchenmodell: 2 H2 + O2 reagiert zu 2 H2O">
        ${H(44, 34)}${H(62, 34)}
        ${H(44, 68)}${H(62, 68)}
        ${plus(98)}
        ${O(136, 50)}${O(164, 50)}
        ${svgArrow(198, 240, 50)}
        ${O(295, 44)}${H(278, 59)}${H(312, 59)}
        ${O(385, 44)}${H(368, 59)}${H(402, 59)}
        ${svgLegend([
          { fill: "#f1f5f9", stroke: "#475569", label: "H = Wasserstoffatom", width: 155 },
          { fill: "#ef4444", stroke: "#b91c1c", label: "O = Sauerstoffatom", width: 150 },
        ])}
      </svg>`;
    }

    if (v.reaction === "H2+Cl2->2HCl") {
      return `<svg viewBox="0 0 460 125" aria-label="Teilchenmodell: H2 + Cl2 reagiert zu 2 HCl">
        ${H(48, 50)}${H(66, 50)}
        ${plus(102)}
        ${Cl(142, 50)}${Cl(172, 50)}
        ${svgArrow(206, 248, 50)}
        ${Cl(296, 50)}${H(320, 50)}
        ${Cl(382, 50)}${H(406, 50)}
        ${svgLegend([
          { fill: "#f1f5f9", stroke: "#475569", label: "H = Wasserstoffatom", width: 155 },
          { fill: "#16a34a", stroke: "#15803d", label: "Cl = Chloratom", width: 130 },
        ])}
      </svg>`;
    }

    if (v.reaction === "2C+O2->2CO") {
      return `<svg viewBox="0 0 460 125" aria-label="Teilchenmodell: 2 C + O2 reagiert zu 2 CO">
        ${C(48, 31)}${C(48, 70)}
        ${plus(92)}
        ${O(134, 50)}${O(162, 50)}
        ${svgArrow(198, 240, 50)}
        ${C(286, 50)}${O(315, 50)}
        ${C(378, 50)}${O(407, 50)}
        ${svgLegend([
          { fill: "#334155", stroke: "#0f172a", label: "C = Kohlenstoffatom", width: 160 },
          { fill: "#ef4444", stroke: "#b91c1c", label: "O = Sauerstoffatom", width: 150 },
        ])}
      </svg>`;
    }

    if (v.reaction === "N2+3H2->?") {
      return `<svg viewBox="0 0 460 125" aria-label="Teilchenmodell: 1 N2 + 3 H2 reagiert zu unbekannter Produktanzahl">
        ${N(36, 50)}${N(64, 50)}
        ${plus(98)}
        ${H(132, 24)}${H(150, 24)}
        ${H(132, 50)}${H(150, 50)}
        ${H(132, 76)}${H(150, 76)}
        ${svgArrow(184, 226, 50)}
        <rect x="252" y="20" width="176" height="60" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>
        <text x="340" y="56" text-anchor="middle" font-size="24" font-weight="bold" fill="#2563eb">?</text>
        <text x="340" y="72" text-anchor="middle" font-size="9.5" fill="#64748b">Wie viele NH₃-Moleküle?</text>
        ${svgLegend([
          { fill: "#2563eb", stroke: "#1d4ed8", label: "N = Stickstoffatom", width: 150 },
          { fill: "#f1f5f9", stroke: "#475569", label: "H = Wasserstoffatom", width: 155 },
        ])}
      </svg>`;
    }

    if (v.reaction === "N2+3H2->2NH3") {
      return `<svg viewBox="0 0 460 125" aria-label="Teilchenmodell: N2 + 3 H2 reagiert zu 2 NH3">
        ${N(36, 50)}${N(64, 50)}
        ${plus(98)}
        ${H(132, 24)}${H(150, 24)}
        ${H(132, 50)}${H(150, 50)}
        ${H(132, 76)}${H(150, 76)}
        ${svgArrow(184, 226, 50)}
        ${N(290, 42)}${H(271, 59)}${H(290, 64)}${H(309, 59)}
        ${N(385, 42)}${H(366, 59)}${H(385, 64)}${H(404, 59)}
        ${svgLegend([
          { fill: "#2563eb", stroke: "#1d4ed8", label: "N = Stickstoffatom", width: 150 },
          { fill: "#f1f5f9", stroke: "#475569", label: "H = Wasserstoffatom", width: 155 },
        ])}
      </svg>`;
    }

    if (v.reaction === "2SO2+O2->2SO3") {
      return `<svg viewBox="0 0 460 125" aria-label="Teilchenmodell: 2 SO2 + O2 reagiert zu 2 SO3">
        ${O(38, 34, 11)}${O(78, 34, 11)}${S(58, 26, 13)}
        ${O(38, 78, 11)}${O(78, 78, 11)}${S(58, 70, 13)}
        ${plus(108)}
        ${O(140, 50, 11)}${O(162, 50, 11)}
        ${svgArrow(190, 230, 50)}
        ${O(290, 28, 11)}${O(271, 61, 11)}${O(309, 61, 11)}${S(290, 50, 13)}
        ${O(388, 28, 11)}${O(369, 61, 11)}${O(407, 61, 11)}${S(388, 50, 13)}
        ${svgLegend([
          { fill: "#eab308", stroke: "#a16207", label: "S = Schwefelatom", width: 150 },
          { fill: "#ef4444", stroke: "#b91c1c", label: "O = Sauerstoffatom", width: 150 },
        ])}
      </svg>`;
    }

    return "";
  }

  function renderVisualMarkup(visual) {
    if (!visual) return "";
    let svg = "";
    if (visual.type === "linear") svg = renderLinearVisual(visual);
    if (visual.type === "molecule") svg = renderMoleculeVisual(visual);
    if (visual.type === "reaction") svg = renderReactionVisual(visual);
    if (!svg) return "";
    const caption = visual.caption
      ? `<div class="feedback-visual-caption">${visual.caption}</div>`
      : "";
    return `${svg}${caption}`;
  }

  function renderSolutionVisual(visual) {
    const inner = renderVisualMarkup(visual);
    if (!inner) return "";
    const wideClass = visual.type === "reaction" ? " is-wide" : "";
    return `<div class="feedback-visual${wideClass}">${inner}</div>`;
  }

  function initQuiz() {
    const dataEl = document.getElementById("questions-data");
    const topicPage = document.querySelector("[data-topic-page]");
    const quizPanel = document.getElementById("quiz-panel");
    if (!dataEl || !topicPage || !quizPanel) return;

    const generatorName = quizPanel.dataset.generator || "";
    let baseQuestions = [];
    try {
      baseQuestions = JSON.parse(dataEl.textContent || "[]");
    } catch {
      return;
    }

    let questions =
      generatorName && GENERATORS[generatorName]
        ? GENERATORS[generatorName]()
        : baseQuestions;
    if (!questions.length) return;

    const topicId = topicPage.dataset.topicId;
    const progressText = document.getElementById("quiz-progress-text");
    const progressFill = document.getElementById("quiz-progress-fill");
    const stageEl = document.getElementById("quiz-stage");
    const summaryEl = document.getElementById("quiz-summary");
    const topicEl = document.getElementById("question-topic");
    const textEl = document.getElementById("question-text");
    const visualEl = document.getElementById("question-visual");
    const hintBox = document.getElementById("question-hint-box");
    const answerArea = document.getElementById("answer-area");
    const feedbackBox = document.getElementById("feedback-box");
    const hintBtn = document.getElementById("hint-btn");
    const nextBtn = document.getElementById("next-btn");
    const summaryCorrect = document.getElementById("summary-correct");
    const summaryEarned = document.getElementById("summary-earned");
    const retryBtn = document.getElementById("retry-quiz-btn");
    const regenBtn = document.getElementById("regen-quiz-btn");
    const summaryRegenBtn = document.getElementById("summary-regen-btn");
    const timerEl = document.getElementById("exam-timer");

    let index = 0;
    let runCorrect = 0;
    let runPoints = 0;
    let answered = false;
    let timerHandle = null;

    function startTimer() {
      if (!timerEl) return;
      const mins = Number(timerEl.dataset.minutes || 0);
      if (!mins) return;
      let remaining = mins * 60;
      clearInterval(timerHandle);
      timerHandle = setInterval(() => {
        remaining = Math.max(0, remaining - 1);
        const m = String(Math.floor(remaining / 60)).padStart(2, "0");
        const s = String(remaining % 60).padStart(2, "0");
        timerEl.textContent = `Restzeit: ${m}:${s}`;
        if (remaining === 0) clearInterval(timerHandle);
      }, 1000);
    }

    function renderQuestion() {
      const q = questions[index];
      if (!q) {
        clearInterval(timerHandle);
        stageEl.classList.add("hidden");
        summaryEl.classList.remove("hidden");
        summaryCorrect.textContent = `${runCorrect} / ${questions.length}`;
        summaryEarned.textContent = `+${runPoints}`;
        return;
      }

      answered = false;
      progressText.textContent = `Aufgabe ${index + 1} von ${questions.length}`;
      progressFill.style.width = `${Math.round(((index + 1) / questions.length) * 100)}%`;

      topicEl.textContent = q.topic || "Aufgabe";
      textEl.textContent = q.prompt;
      if (visualEl) {
        const promptVisualHtml = q.promptVisual ? renderVisualMarkup(q.promptVisual) : "";
        visualEl.innerHTML = promptVisualHtml;
        visualEl.classList.toggle("hidden", !promptVisualHtml);
      }
      hintBox.textContent = q.hint || "";
      hintBox.classList.add("hidden");
      hintBtn.classList.toggle("hidden", !q.hint);
      feedbackBox.className = "feedback-box hidden";
      nextBtn.classList.add("hidden");
      answerArea.innerHTML = "";

      if (q.type === "input") {
        renderInput(q);
      } else if (q.type === "drag") {
        renderDragQuestion(q);
      } else {
        renderMultipleChoice(q);
      }
    }

    function renderDragQuestion(q) {
      const pairs = q.pairs || [];
      const bank = document.createElement("div");
      bank.className = "drag-bank";

      const rows = document.createElement("div");
      rows.className = "drag-rows";

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "btn btn-primary";
      checkBtn.textContent = "Zuordnung prüfen";

      const rightItems = pairs.map((p, i) => ({ id: `r-${i}`, text: p.right, expectedIdx: i }));
      for (let i = rightItems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rightItems[i], rightItems[j]] = [rightItems[j], rightItems[i]];
      }

      let selectedChip = null;

      function clearSelection() {
        selectedChip?.classList.remove("is-selected");
        selectedChip = null;
      }

      function placeChipInZone(chip, zone) {
        if (answered || !chip || !zone) return;
        const existing = zone.querySelector(".drag-chip");
        if (existing && existing !== chip) {
          bank.appendChild(existing);
        }
        zone.textContent = "";
        zone.appendChild(chip);
        clearSelection();
      }

      rightItems.forEach((item) => {
        const chip = document.createElement("div");
        chip.className = "drag-chip";
        chip.textContent = item.text;
        chip.draggable = true;
        chip.dataset.expectedIdx = String(item.expectedIdx);

        chip.addEventListener("dragstart", (e) => {
          if (answered) return;
          e.dataTransfer.setData("text/plain", item.id);
          chip.id = item.id;
        });

        chip.addEventListener("click", (e) => {
          if (answered) return;
          e.stopPropagation();
          if (selectedChip === chip) {
            clearSelection();
          } else {
            clearSelection();
            selectedChip = chip;
            chip.classList.add("is-selected");
          }
        });

        bank.appendChild(chip);
      });

      bank.addEventListener("dragover", (e) => e.preventDefault());
      bank.addEventListener("drop", (e) => {
        e.preventDefault();
        if (answered) return;
        const id = e.dataTransfer.getData("text/plain");
        const chip = document.getElementById(id);
        if (chip) bank.appendChild(chip);
      });
      bank.addEventListener("click", () => {
        if (!answered && selectedChip) {
          bank.appendChild(selectedChip);
          clearSelection();
        }
      });

      const dropzones = [];
      pairs.forEach((pair, idx) => {
        const row = document.createElement("div");
        row.className = "drag-row";

        const promptBox = document.createElement("div");
        promptBox.className = "drag-prompt-box";
        promptBox.textContent = pair.left;

        const zone = document.createElement("div");
        zone.className = "drag-dropzone";
        zone.dataset.pairIdx = String(idx);
        zone.textContent = "Hier ablegen oder antippen";

        zone.addEventListener("dragover", (e) => {
          e.preventDefault();
          if (!answered) zone.classList.add("is-over");
        });
        zone.addEventListener("dragleave", () => zone.classList.remove("is-over"));
        zone.addEventListener("drop", (e) => {
          e.preventDefault();
          zone.classList.remove("is-over");
          const id = e.dataTransfer.getData("text/plain");
          const chip = document.getElementById(id);
          placeChipInZone(chip, zone);
        });
        zone.addEventListener("click", () => {
          if (selectedChip) {
            placeChipInZone(selectedChip, zone);
          } else if (!answered) {
            const existing = zone.querySelector(".drag-chip");
            if (existing) {
              bank.appendChild(existing);
              zone.textContent = "Hier ablegen oder antippen";
            }
          }
        });

        dropzones.push(zone);
        row.append(promptBox, zone);
        rows.appendChild(row);
      });

      checkBtn.addEventListener("click", () => {
        if (answered) return;
        let allCorrect = true;
        dropzones.forEach((zone, idx) => {
          const chip = zone.querySelector(".drag-chip");
          const ok = chip && Number(chip.dataset.expectedIdx) === idx;
          zone.classList.add(ok ? "correct" : "wrong");
          if (!ok) allCorrect = false;
        });
        checkBtn.disabled = true;
        const summaryText = pairs.map((p) => `${p.left} → ${p.right}`).join(" · ");
        handleResult(q, allCorrect, summaryText);
      });

      answerArea.append(bank, rows, checkBtn);
    }

    function renderMultipleChoice(q) {
      const grid = document.createElement("div");
      grid.className = "options-grid";
      const items = (q.options || []).map((opt, optIdx) => ({
        text: opt,
        isCorrect: optIdx === q.answerIndex || opt === q.answer,
      }));
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
      }
      const correctItem = items.find((item) => item.isCorrect);
      items.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = item.text;
        btn.addEventListener("click", () => {
          if (answered) return;
          btn.classList.add(item.isCorrect ? "correct" : "wrong");
          grid.querySelectorAll("button").forEach((b, bIdx) => {
            b.disabled = true;
            if (!item.isCorrect && items[bIdx].isCorrect) {
              b.classList.add("correct");
            }
          });
          handleResult(q, item.isCorrect, correctItem ? correctItem.text : q.answer);
        });
        grid.appendChild(btn);
      });
      answerArea.appendChild(grid);
    }

    function normalizeAnswer(raw, mode) {
      const subMap = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
      let val = String(raw ?? "").trim().replace(/[₀-₉]/g, (ch) => subMap[ch] || ch).toLowerCase();
      if (mode === "formula") {
        val = val.replace(/\s+/g, "");
      } else if (mode === "equation") {
        val = val
          .replace(/-->|→|⇒|=>|=/g, "->")
          .replace(/\s+/g, "");
      } else if (mode === "decimal") {
        val = val.replace(/€/g, "").replace(/\s+/g, "").replace(/−/g, "-").replace(/,/g, ".");
        const num = Number(val);
        if (!Number.isNaN(num) && val !== "") {
          val = String(num);
        }
      } else if (mode === "math-eq") {
        val = val
          .replace(/\s+/g, "")
          .replace(/−/g, "-")
          .replace(/,/g, ".")
          .replace(/[·*]/g, "")
          .replace(/^f\(x\)=/, "y=");
      }
      return val;
    }

    function renderInput(q) {
      const form = document.createElement("form");
      form.className = "input-answer-form";

      const input = document.createElement("input");
      input.type = q.inputType || "text";
      if (input.type === "number") input.step = "any";
      if (q.normalize === "decimal") input.inputMode = "decimal";
      input.placeholder = q.placeholder || "Antwort eingeben...";
      input.autocomplete = "off";
      input.required = true;

      const submitBtn = document.createElement("button");
      submitBtn.type = "submit";
      submitBtn.className = "btn btn-primary";
      submitBtn.textContent = "Prüfen";

      form.append(input, submitBtn);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (answered) return;
        const given = normalizeAnswer(input.value, q.normalize);
        const accepted = Array.isArray(q.acceptedAnswers)
          ? q.acceptedAnswers.map((a) => normalizeAnswer(a, q.normalize))
          : [normalizeAnswer(q.answer, q.normalize)];
        const isCorrect = accepted.includes(given);
        input.disabled = true;
        submitBtn.disabled = true;
        handleResult(q, isCorrect, q.answer ?? accepted[0]);
      });

      answerArea.appendChild(form);
    }

    function handleResult(q, isCorrect, expectedText) {
      answered = true;
      if (isCorrect) {
        runCorrect += 1;
        const base = q.isGenerated ? 3 : 10;
        const earned = awardPoints(topicId, q.id, base, Boolean(q.isGenerated));
        runPoints += earned;
        feedbackBox.className = "feedback-box correct";
        const ptsLabel =
          earned > 0
            ? `+${earned} Punkte`
            : q.isGenerated
            ? "Tagesbonus-Limit erreicht"
            : "bereits gelöst";
        feedbackBox.textContent = `Richtig (${ptsLabel})${q.explanation ? " · " + q.explanation : ""}`;
      } else {
        resetStreak();
        feedbackBox.className = "feedback-box wrong";
        feedbackBox.textContent = `Nicht korrekt. Lösung: ${expectedText}${q.explanation ? " · " + q.explanation : ""}`;
      }
      if (q.visual) {
        feedbackBox.insertAdjacentHTML("beforeend", renderSolutionVisual(q.visual));
      }
      feedbackBox.classList.remove("hidden");
      nextBtn.classList.remove("hidden");
    }

    hintBtn?.addEventListener("click", () => {
      hintBox.classList.remove("hidden");
      hintBtn.classList.add("hidden");
    });

    nextBtn?.addEventListener("click", () => {
      index += 1;
      renderQuestion();
    });

    function restartQuiz(regenerate = false) {
      if (regenerate && generatorName && GENERATORS[generatorName]) {
        questions = GENERATORS[generatorName]();
      }
      index = 0;
      runCorrect = 0;
      runPoints = 0;
      summaryEl.classList.add("hidden");
      stageEl.classList.remove("hidden");
      startTimer();
      renderQuestion();
    }

    retryBtn?.addEventListener("click", () => restartQuiz(false));
    regenBtn?.addEventListener("click", () => restartQuiz(true));
    summaryRegenBtn?.addEventListener("click", () => restartQuiz(true));

    startTimer();
    renderQuestion();
  }

  function initMemory() {
    const dataEl = document.getElementById("memory-data");
    const gridEl = document.getElementById("memory-grid");
    const statusEl = document.getElementById("memory-status");
    const resetBtn = document.getElementById("memory-reset-btn");
    const topicPage = document.querySelector("[data-topic-page]");
    if (!dataEl || !gridEl || !topicPage) return;

    let memData = null;
    try {
      memData = JSON.parse(dataEl.textContent || "null");
    } catch {
      return;
    }
    const pairs = memData?.pairs || [];
    if (!pairs.length) return;

    const topicId = topicPage.dataset.topicId;
    let cards = [];
    let openIndices = [];
    let matchedPairs = 0;
    let attempts = 0;
    let locked = false;

    function buildDeck() {
      cards = [];
      pairs.forEach((p, idx) => {
        cards.push({ pairId: idx, text: p.a, matched: false });
        cards.push({ pairId: idx, text: p.b, matched: false });
      });
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      openIndices = [];
      matchedPairs = 0;
      attempts = 0;
      locked = false;
      renderDeck();
    }

    function renderDeck() {
      gridEl.innerHTML = "";
      cards.forEach((card, idx) => {
        const isOpen = openIndices.includes(idx);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `memory-card${card.matched ? " is-matched" : isOpen ? " is-open" : ""}`;
        btn.disabled = card.matched;
        btn.textContent = card.matched || isOpen ? card.text : "?";
        btn.addEventListener("click", () => onCardClick(idx));
        gridEl.appendChild(btn);
      });
      if (statusEl) {
        statusEl.textContent =
          matchedPairs === pairs.length
            ? `Alle ${pairs.length} Paare in ${attempts} Zügen gefunden!`
            : `${matchedPairs} / ${pairs.length} Paare gefunden · ${attempts} Züge`;
      }
    }

    function onCardClick(idx) {
      if (locked || openIndices.includes(idx) || cards[idx].matched) return;
      openIndices.push(idx);
      renderDeck();

      if (openIndices.length === 2) {
        attempts += 1;
        const [i1, i2] = openIndices;
        if (cards[i1].pairId === cards[i2].pairId) {
          cards[i1].matched = true;
          cards[i2].matched = true;
          matchedPairs += 1;
          openIndices = [];
          if (matchedPairs === pairs.length) {
            awardPoints(topicId, "mem-complete", 10, false);
          }
          renderDeck();
        } else {
          locked = true;
          setTimeout(() => {
            openIndices = [];
            locked = false;
            renderDeck();
          }, 750);
        }
      }
    }

    resetBtn?.addEventListener("click", buildDeck);
    buildDeck();
  }

  function initH5P() {
    const container = document.getElementById("h5p-container");
    const topicPage = document.querySelector("[data-topic-page]");
    if (!container || !topicPage) return;

    const h5pPath = container.dataset.h5pPath;
    const topicId = topicPage.dataset.topicId;
    if (!h5pPath) return;

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/h5p-standalone@3.8.0/dist/main.bundle.js";
    script.onload = async () => {
      try {
        container.innerHTML = "";
        const H5PStandalone = window.H5PStandalone?.H5P;
        if (!H5PStandalone) throw new Error("H5PStandalone nicht verfügbar");
        await new H5PStandalone(container, {
          h5pJsonPath: h5pPath,
          frameJs: "https://cdn.jsdelivr.net/npm/h5p-standalone@3.8.0/dist/frame.bundle.js",
          frameCss: "https://cdn.jsdelivr.net/npm/h5p-standalone@3.8.0/dist/styles/h5p.css",
        });

        window.H5P?.externalDispatcher?.on("xAPI", (event) => {
          const verb = event?.getVerb?.();
          const score = event?.getScore?.();
          if ((verb === "answered" || verb === "completed") && typeof score === "number" && score > 0) {
            awardPoints(topicId, `h5p-${verb}`, Math.max(5, Math.round(score * 5)));
          }
        });
      } catch (err) {
        container.textContent = `H5P-Paket konnte nicht geladen werden (${err.message}).`;
      }
    };
    script.onerror = () => {
      container.textContent = "H5P-Player konnte nicht geladen werden.";
    };
    document.head.appendChild(script);
  }

  function initTopicTabs() {
    const tabButtons = document.querySelectorAll("[data-tab-target]");
    const panels = document.querySelectorAll("[data-tab-panel]");
    const jumpButtons = document.querySelectorAll("[data-tab-jump]");
    if (!tabButtons.length || !panels.length) return;

    function activateTab(targetName, updateHash = true) {
      let found = false;
      tabButtons.forEach((btn) => {
        const match = btn.dataset.tabTarget === targetName;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-selected", match ? "true" : "false");
        if (match) found = true;
      });
      if (!found) return;

      panels.forEach((panel) => {
        panel.classList.toggle("hidden", panel.dataset.tabPanel !== targetName);
      });

      if (updateHash) {
        history.replaceState(null, "", `#${targetName}`);
      }
    }

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tabTarget));
    });

    jumpButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateTab(btn.dataset.tabJump);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash) {
      activateTab(initialHash, false);
    }
  }

  renderHeaderStats();
  initProfileModal();
  initHomeStats();
  initTopicListStatuses();
  initTopicTabs();
  initFlashcards();
  initMemory();
  initQuiz();
  initH5P();
})();
