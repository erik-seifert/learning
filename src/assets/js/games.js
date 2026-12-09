(() => {
  const menuEl = document.getElementById("games-menu");
  const stageEl = document.getElementById("game-stage");
  const introEl = document.getElementById("game-intro");
  const mountEl = document.getElementById("game-mount");
  const titleEl = document.getElementById("active-game-title");
  const metaEl = document.getElementById("active-game-meta");
  const rulesEl = document.getElementById("active-game-rules");
  const balanceEl = document.getElementById("games-gold-balance");
  const dailyLeftEl = document.getElementById("games-daily-left");
  const exitBtn = document.getElementById("exit-game-btn");
  const confirmStartBtn = document.getElementById("confirm-start-btn");
  const cancelStartBtn = document.getElementById("cancel-start-btn");

  if (!menuEl || !stageEl || !mountEl) return;

  const GAME_META = {
    snake: {
      title: "Snake",
      rules:
        "Ziel: Sammle die roten Punkte und werde länger, ohne gegen den Rand oder dich selbst zu stoßen. Steuerung: Wischen, Daumen-Steuerkreuz oder Pfeiltasten.",
    },
    breakout: {
      title: "Breakout",
      rules:
        "Ziel: Zerstöre alle Blöcke oben mit dem Ball, ohne ihn fallen zu lassen (3 Leben). Steuerung: Schläger direkt mit Finger oder Maus ziehen (oder Pfeiltasten).",
    },
    hextris: {
      title: "Hextris",
      rules:
        "Ziel: Drehe das Sechseck so, dass mindestens 3 gleichfarbige Blöcke auf derselben Seite landen und verschwinden. Steuerung: Links/Rechts auf das Feld tippen, Buttons darunter oder Pfeiltasten.",
    },
  };

  let cleanupCurrent = null;
  let pendingGame = null;
  let pendingCost = 1;

  function syncGoldUI() {
    const gold = window.LernweltEconomy?.getGold() ?? 0;
    const dailyLeft = window.LernweltEconomy?.getDailyGoldRemaining?.() ?? 10;
    if (balanceEl) balanceEl.textContent = String(gold);
    if (dailyLeftEl) dailyLeftEl.textContent = String(dailyLeft);
    document.querySelectorAll("[data-start-game]").forEach((btn) => {
      const cost = Number(btn.dataset.cost || 1);
      const blocked = gold < cost || dailyLeft < cost;
      btn.disabled = blocked;
      btn.title =
        dailyLeft < cost
          ? "Tageslimit (10 Spiele/Tag) erreicht – morgen geht's weiter!"
          : gold < cost
          ? `Du brauchst mindestens ${cost} Goldstück(e)`
          : "";
    });
  }

  function stopActiveGame() {
    if (typeof cleanupCurrent === "function") {
      cleanupCurrent();
      cleanupCurrent = null;
    }
    pendingGame = null;
    mountEl.innerHTML = "";
    mountEl.classList.add("hidden");
    introEl?.classList.remove("hidden");
    stageEl.classList.add("hidden");
    menuEl.classList.remove("hidden");
    const LOCAL_HS_KEY = "learnings_local_highscores";
  const hsListEl = document.getElementById("highscore-list");
  const hsModeEl = document.getElementById("highscore-mode-label");
  let activeHsGame = "snake";
  let cachedScores = { snake: [], breakout: [], hextris: [] };
  let isGlobalHs = false;

  function loadLocalHighscores() {
    try {
      const raw = localStorage.getItem(LOCAL_HS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { snake: [], breakout: [], hextris: [] };
  }

  function saveLocalHighscore(game, entry) {
    const all = loadLocalHighscores();
    const list = Array.isArray(all[game]) ? all[game] : [];
    list.push(entry);
    list.sort((a, b) => b.score - a.score);
    all[game] = list.slice(0, 10);
    try {
      localStorage.setItem(LOCAL_HS_KEY, JSON.stringify(all));
    } catch {
      // ignore
    }
    return all;
  }

  function escapeText(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderHighscores() {
    if (!hsListEl) return;
    const list = cachedScores[activeHsGame] || [];
    if (hsModeEl) {
      hsModeEl.textContent = isGlobalHs
        ? "Globale Bestenliste (alle Spieler)"
        : "Lokale Bestenliste (dieses Gerät)";
    }
    if (!list.length) {
      hsListEl.innerHTML = `<p class="panel-sub">Noch keine Einträge für dieses Spiel.</p>`;
      return;
    }
    hsListEl.innerHTML = list
      .map((entry, idx) => {
        const svg = window.LernweltEconomy?.getAvatarSvg?.(entry.avatar) || "";
        return `<div class="highscore-row">
          <div class="highscore-left">
            <span class="highscore-rank">${idx + 1}.</span>
            <span class="avatar-chip avatar-chip-sm">${svg}</span>
            <strong>${escapeText(entry.name || "Lernender")}</strong>
          </div>
          <div class="highscore-right">
            <span class="highscore-date">${escapeText(entry.date || "")}</span>
            <span class="highscore-score">${Number(entry.score || 0)} Pkt.</span>
          </div>
        </div>`;
      })
      .join("");
  }

  async function fetchHighscores() {
    try {
      const res = await fetch("/api/highscore?game=all");
      if (!res.ok) throw new Error("API unavailable");
      const data = await res.json();
      if (data.configured && data.scores) {
        isGlobalHs = true;
        cachedScores = data.scores;
        renderHighscores();
        return;
      }
    } catch {
      // Fallback to local highscores (e.g. localhost without Wrangler or KV not bound)
    }
    isGlobalHs = false;
    cachedScores = loadLocalHighscores();
    renderHighscores();
  }

  async function submitHighscore(game, score) {
    if (!score || score <= 0) return;
    const player = window.LernweltEconomy?.getPlayer?.() || { name: "Lernender", avatar: "nova" };
    const entry = {
      game,
      name: player.name,
      avatar: player.avatar,
      score: Math.floor(score),
      date: new Date().toISOString().slice(0, 10),
    };
    const localAll = saveLocalHighscore(game, entry);
    try {
      const res = await fetch("/api/highscore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.configured && Array.isArray(data.scores)) {
          isGlobalHs = true;
          cachedScores[game] = data.scores;
          activeHsGame = game;
          updateHsTabButtons();
          renderHighscores();
          return;
        }
      }
    } catch {
      // Fallback below
    }
    isGlobalHs = false;
    cachedScores = localAll;
    activeHsGame = game;
    updateHsTabButtons();
    renderHighscores();
  }

  function updateHsTabButtons() {
    document.querySelectorAll("[data-hs-game]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.hsGame === activeHsGame);
    });
  }

  document.querySelectorAll("[data-hs-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeHsGame = btn.dataset.hsGame;
      updateHsTabButtons();
      renderHighscores();
    });
  });

  syncGoldUI();
  fetchHighscores();
  }

  exitBtn?.addEventListener("click", stopActiveGame);
  cancelStartBtn?.addEventListener("click", stopActiveGame);

  document.querySelectorAll("[data-start-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const game = btn.dataset.startGame;
      const cost = Number(btn.dataset.cost || 1);
      const info = GAME_META[game];
      if (!info) return;

      pendingGame = game;
      pendingCost = cost;
      titleEl.textContent = info.title;
      metaEl.textContent = `Einsatz: ${cost} 🪙 · Bereit zum Start`;
      if (rulesEl) rulesEl.textContent = info.rules;
      if (confirmStartBtn) {
        const gold = window.LernweltEconomy?.getGold() ?? 0;
        const dailyLeft = window.LernweltEconomy?.getDailyGoldRemaining?.() ?? 10;
        confirmStartBtn.textContent = `Jetzt starten (${cost} 🪙)`;
        confirmStartBtn.disabled = gold < cost || dailyLeft < cost;
      }

      menuEl.classList.add("hidden");
      stageEl.classList.remove("hidden");
      introEl?.classList.remove("hidden");
      mountEl.classList.add("hidden");
    });
  });

  confirmStartBtn?.addEventListener("click", () => {
    if (!pendingGame) return;
    if (!window.LernweltEconomy?.spendGold(pendingCost)) {
      alert(`Nicht genug Goldstücke (benötigt: ${pendingCost} 🪙). Löse zuerst ein paar Aufgaben!`);
      stopActiveGame();
      return;
    }

    introEl?.classList.add("hidden");
    mountEl.classList.remove("hidden");
    const LOCAL_HS_KEY = "learnings_local_highscores";
  const hsListEl = document.getElementById("highscore-list");
  const hsModeEl = document.getElementById("highscore-mode-label");
  let activeHsGame = "snake";
  let cachedScores = { snake: [], breakout: [], hextris: [] };
  let isGlobalHs = false;

  function loadLocalHighscores() {
    try {
      const raw = localStorage.getItem(LOCAL_HS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { snake: [], breakout: [], hextris: [] };
  }

  function saveLocalHighscore(game, entry) {
    const all = loadLocalHighscores();
    const list = Array.isArray(all[game]) ? all[game] : [];
    list.push(entry);
    list.sort((a, b) => b.score - a.score);
    all[game] = list.slice(0, 10);
    try {
      localStorage.setItem(LOCAL_HS_KEY, JSON.stringify(all));
    } catch {
      // ignore
    }
    return all;
  }

  function escapeText(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderHighscores() {
    if (!hsListEl) return;
    const list = cachedScores[activeHsGame] || [];
    if (hsModeEl) {
      hsModeEl.textContent = isGlobalHs
        ? "Globale Bestenliste (alle Spieler)"
        : "Lokale Bestenliste (dieses Gerät)";
    }
    if (!list.length) {
      hsListEl.innerHTML = `<p class="panel-sub">Noch keine Einträge für dieses Spiel.</p>`;
      return;
    }
    hsListEl.innerHTML = list
      .map((entry, idx) => {
        const svg = window.LernweltEconomy?.getAvatarSvg?.(entry.avatar) || "";
        return `<div class="highscore-row">
          <div class="highscore-left">
            <span class="highscore-rank">${idx + 1}.</span>
            <span class="avatar-chip avatar-chip-sm">${svg}</span>
            <strong>${escapeText(entry.name || "Lernender")}</strong>
          </div>
          <div class="highscore-right">
            <span class="highscore-date">${escapeText(entry.date || "")}</span>
            <span class="highscore-score">${Number(entry.score || 0)} Pkt.</span>
          </div>
        </div>`;
      })
      .join("");
  }

  async function fetchHighscores() {
    try {
      const res = await fetch("/api/highscore?game=all");
      if (!res.ok) throw new Error("API unavailable");
      const data = await res.json();
      if (data.configured && data.scores) {
        isGlobalHs = true;
        cachedScores = data.scores;
        renderHighscores();
        return;
      }
    } catch {
      // Fallback to local highscores (e.g. localhost without Wrangler or KV not bound)
    }
    isGlobalHs = false;
    cachedScores = loadLocalHighscores();
    renderHighscores();
  }

  async function submitHighscore(game, score) {
    if (!score || score <= 0) return;
    const player = window.LernweltEconomy?.getPlayer?.() || { name: "Lernender", avatar: "nova" };
    const entry = {
      game,
      name: player.name,
      avatar: player.avatar,
      score: Math.floor(score),
      date: new Date().toISOString().slice(0, 10),
    };
    const localAll = saveLocalHighscore(game, entry);
    try {
      const res = await fetch("/api/highscore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.configured && Array.isArray(data.scores)) {
          isGlobalHs = true;
          cachedScores[game] = data.scores;
          activeHsGame = game;
          updateHsTabButtons();
          renderHighscores();
          return;
        }
      }
    } catch {
      // Fallback below
    }
    isGlobalHs = false;
    cachedScores = localAll;
    activeHsGame = game;
    updateHsTabButtons();
    renderHighscores();
  }

  function updateHsTabButtons() {
    document.querySelectorAll("[data-hs-game]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.hsGame === activeHsGame);
    });
  }

  document.querySelectorAll("[data-hs-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeHsGame = btn.dataset.hsGame;
      updateHsTabButtons();
      renderHighscores();
    });
  });

  syncGoldUI();
  fetchHighscores();

    if (pendingGame === "snake") cleanupCurrent = startSnake();
    else if (pendingGame === "breakout") cleanupCurrent = startBreakout();
    else if (pendingGame === "hextris") cleanupCurrent = startHextris();
  });

  function addSwipeListener(el, onDir) {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onTouchStart = (e) => {
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
    };
    const onTouchEnd = (e) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      if (Math.abs(dx) > Math.abs(dy)) onDir(dx > 0 ? "right" : "left");
      else onDir(dy > 0 ? "down" : "up");
    };

    const onPointerDown = (e) => {
      if (e.pointerType === "touch") return;
      tracking = true;
      startX = e.clientX;
      startY = e.clientY;
    };
    const onPointerUp = (e) => {
      if (!tracking || e.pointerType === "touch") return;
      tracking = false;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      if (Math.abs(dx) > Math.abs(dy)) onDir(dx > 0 ? "right" : "left");
      else onDir(dy > 0 ? "down" : "up");
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }

  /* ---------------- SNAKE ---------------- */
  function startSnake() {
    const size = 16;
    const cell = 20;
    const canvas = document.createElement("canvas");
    canvas.width = size * cell;
    canvas.height = size * cell;
    canvas.className = "game-canvas";

    const dpad = document.createElement("div");
    dpad.className = "dpad";
    dpad.innerHTML = `
      <button type="button" class="dpad-btn dpad-up" data-dir="up" aria-label="Hoch">▲</button>
      <button type="button" class="dpad-btn dpad-left" data-dir="left" aria-label="Links">◀</button>
      <button type="button" class="dpad-btn dpad-down" data-dir="down" aria-label="Runter">▼</button>
      <button type="button" class="dpad-btn dpad-right" data-dir="right" aria-label="Rechts">▶</button>
    `;

    mountEl.append(canvas, dpad);
    const ctx = canvas.getContext("2d");

    let snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }];
    let dir = { x: 1, y: 0 };
    let nextDir = { x: 1, y: 0 };
    let food = randomFood();
    let score = 0;
    let over = false;
    let submitted = false;

    function randomFood() {
      while (true) {
        const pt = { x: Math.floor(Math.random() * size), y: Math.floor(Math.random() * size) };
        if (!snake.some((s) => s.x === pt.x && s.y === pt.y)) return pt;
      }
    }

    function setDirection(name) {
      const map = {
        up: { x: 0, y: -1 },
        down: { x: 0, y: 1 },
        left: { x: -1, y: 0 },
        right: { x: 1, y: 0 },
      };
      const d = map[name];
      if (!d) return;
      if (d.x !== -dir.x || d.y !== -dir.y) nextDir = d;
    }

    function step() {
      if (over) return;
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      if (
        head.x < 0 ||
        head.x >= size ||
        head.y < 0 ||
        head.y >= size ||
        snake.some((s) => s.x === head.x && s.y === head.y)
      ) {
        over = true;
        if (!submitted) {
          submitted = true;
          submitHighscore("snake", score);
        }
        draw();
        return;
      }
      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score += 10;
        food = randomFood();
      } else {
        snake.pop();
      }
      draw();
    }

    function draw() {
      metaEl.textContent = over ? `Game Over · Punkte: ${score}` : `Punkte: ${score}`;
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell / 2.4, 0, Math.PI * 2);
      ctx.fill();

      snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? "#38bdf8" : "#22c55e";
        ctx.fillRect(seg.x * cell + 2, seg.y * cell + 2, cell - 4, cell - 4);
      });
    }

    const onKey = (e) => {
      const map = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
      if (map[e.key]) {
        e.preventDefault();
        setDirection(map[e.key]);
      }
    };

    dpad.querySelectorAll("[data-dir]").forEach((b) => {
      b.addEventListener("click", () => setDirection(b.dataset.dir));
    });
    window.addEventListener("keydown", onKey);
    const unswipe = addSwipeListener(canvas, setDirection);
    const timer = setInterval(step, 145);
    draw();

    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", onKey);
      unswipe();
    };
  }

  /* ---------------- BREAKOUT ---------------- */
  function startBreakout() {
    const canvas = document.createElement("canvas");
    canvas.width = 340;
    canvas.height = 380;
    canvas.className = "game-canvas";
    const hint = document.createElement("p");
    hint.className = "game-hint";
    hint.textContent = "Bewege den Schläger direkt mit dem Finger, der Maus oder den Pfeiltasten.";
    mountEl.append(canvas, hint);

    const ctx = canvas.getContext("2d");
    const paddleW = 72;
    const paddleH = 12;
    let paddleX = (canvas.width - paddleW) / 2;
    let ballX = canvas.width / 2;
    let ballY = canvas.height - 40;
    let dx = 2.6;
    let dy = -2.8;
    let lives = 3;
    let score = 0;
    let status = "playing";
    let submitted = false;

    const rows = 4;
    const cols = 6;
    const brickW = 46;
    const brickH = 16;
    const bricks = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        bricks.push({
          x: 16 + c * 52,
          y: 36 + r * 24,
          alive: true,
          color: ["#2563eb", "#0284c7", "#0d9488", "#16a34a"][r],
        });
      }
    }

    function movePaddleToClientX(clientX) {
      const rect = canvas.getBoundingClientRect();
      const relX = ((clientX - rect.left) / rect.width) * canvas.width;
      paddleX = Math.max(0, Math.min(canvas.width - paddleW, relX - paddleW / 2));
    }

    const onPointerMove = (e) => {
      if (status === "playing") movePaddleToClientX(e.clientX);
    };
    const onTouchMove = (e) => {
      if (status === "playing" && e.touches[0]) movePaddleToClientX(e.touches[0].clientX);
    };
    const onKey = (e) => {
      if (e.key === "ArrowLeft") paddleX = Math.max(0, paddleX - 24);
      if (e.key === "ArrowRight") paddleX = Math.min(canvas.width - paddleW, paddleX + 24);
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);

    let rafId = 0;
    function frame() {
      if (status === "playing") {
        ballX += dx;
        ballY += dy;

        if (ballX < 7 || ballX > canvas.width - 7) dx = -dx;
        if (ballY < 7) dy = -dy;

        if (
          ballY >= canvas.height - paddleH - 18 &&
          ballY <= canvas.height - 10 &&
          ballX >= paddleX &&
          ballX <= paddleX + paddleW &&
          dy > 0
        ) {
          const hitOffset = (ballX - (paddleX + paddleW / 2)) / (paddleW / 2);
          dx = hitOffset * 3.4;
          dy = -Math.abs(dy);
        } else if (ballY > canvas.height + 10) {
          lives -= 1;
          if (lives <= 0) {
            status = "lost";
          } else {
            ballX = canvas.width / 2;
            ballY = canvas.height - 40;
            dx = 2.6;
            dy = -2.8;
          }
        }

        bricks.forEach((b) => {
          if (!b.alive) return;
          if (ballX > b.x && ballX < b.x + brickW && ballY > b.y && ballY < b.y + brickH) {
            b.alive = false;
            dy = -dy;
            score += 10;
          }
        });

        if (bricks.every((b) => !b.alive)) {
          status = "won";
        }
      }

      if (status !== "playing" && !submitted) {
        submitted = true;
        submitHighscore("breakout", score);
      }

      metaEl.textContent =
        status === "won"
          ? `Gewonnen! Punkte: ${score}`
          : status === "lost"
          ? `Runde beendet · Punkte: ${score}`
          : `Punkte: ${score} · Leben: ${lives}`;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      bricks.forEach((b) => {
        if (!b.alive) return;
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, brickW, brickH);
      });

      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(paddleX, canvas.height - paddleH - 12, paddleW, paddleH);

      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(ballX, ballY, 7, 0, Math.PI * 2);
      ctx.fill();

      if (status === "playing") {
        rafId = requestAnimationFrame(frame);
      }
    }

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }

  /* ---------------- HEXTRIS ---------------- */
  function startHextris() {
    const canvas = document.createElement("canvas");
    canvas.width = 360;
    canvas.height = 380;
    canvas.className = "game-canvas";

    const controls = document.createElement("div");
    controls.className = "hex-controls";
    controls.innerHTML = `
      <button type="button" class="btn btn-secondary" id="hex-left-btn">↺ Links drehen</button>
      <button type="button" class="btn btn-secondary" id="hex-right-btn">Rechts drehen ↻</button>
    `;

    const hint = document.createElement("p");
    hint.className = "game-hint";
    hint.textContent = "Tippe links/rechts auf das Spielfeld (oder nutze die Tasten / Pfeile).";
    mountEl.append(canvas, controls, hint);

    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const hexRadius = 44;
    const blockThickness = 16;
    const maxStack = 6;
    const dangerRadius = hexRadius + maxStack * blockThickness;
    const colors = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];

    let rotationSteps = 0;
    let visualAngle = 0;
    let lanes = Array.from({ length: 6 }, () => []);
    let falling = [];
    let particles = [];
    let popups = [];
    let pulseScale = 1;
    let score = 0;
    let over = false;
    let submitted = false;
    let spawnTimer = 0;

    function rotate(delta) {
      if (over) return;
      rotationSteps += delta;
    }

    function normalizedOffset() {
      return ((rotationSteps % 6) + 6) % 6;
    }

    function spawnBlock() {
      const lane = Math.floor(Math.random() * 6);
      const color = colors[Math.floor(Math.random() * colors.length)];
      falling.push({ lane, dist: 175, color, speed: 1.35 + Math.min(1.25, score / 400) });
    }

    function spawnMatchEffects(sideIdx, innerR, color, pts) {
      const midAngle = ((sideIdx + 0.5) * Math.PI) / 3 - Math.PI / 6 + visualAngle;
      const mx = cx + (innerR + blockThickness / 2) * Math.cos(midAngle);
      const my = cy + (innerR + blockThickness / 2) * Math.sin(midAngle);
      for (let k = 0; k < 10; k++) {
        const a = (Math.PI * 2 * k) / 10 + Math.random() * 0.4;
        const spd = 1.4 + Math.random() * 2.2;
        particles.push({
          x: mx,
          y: my,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          color,
          life: 1,
        });
      }
      popups.push({ x: mx, y: my, text: `+${pts}`, life: 1 });
      pulseScale = 1.12;
    }

    function checkMatches() {
      for (let i = 0; i < 6; i++) {
        const stack = lanes[i];
        let run = 1;
        for (let j = 1; j <= stack.length; j++) {
          if (j < stack.length && stack[j] === stack[j - 1]) {
            run += 1;
          } else {
            if (run >= 3) {
              const matchedColor = stack[j - run];
              const innerR = hexRadius + (j - run) * blockThickness;
              stack.splice(j - run, run);
              const pts = run * 10;
              score += pts;
              spawnMatchEffects(i, innerR, matchedColor, pts);
              return true;
            }
            run = 1;
          }
        }
      }
      return false;
    }

    function drawBackgroundTunnel() {
      // Subtle radial lane dividers
      ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 - Math.PI / 6;
        ctx.beginPath();
        ctx.moveTo(cx + hexRadius * Math.cos(angle), cy + hexRadius * Math.sin(angle));
        ctx.lineTo(cx + 185 * Math.cos(angle), cy + 185 * Math.sin(angle));
        ctx.stroke();
      }

      // Outer danger hexagon ring
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 - Math.PI / 6;
        const x = cx + dangerRadius * Math.cos(angle);
        const y = cy + dangerRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = "rgba(239, 68, 68, 0.35)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function drawHexagon() {
      const r = hexRadius * pulseScale;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 - Math.PI / 6 + visualAngle;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 16px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(score), cx, cy);
    }

    function drawTrapezoid(angleOffset, innerR, outerR, color) {
      const a1 = angleOffset - Math.PI / 6;
      const a2 = angleOffset + Math.PI / 3 - Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(cx + innerR * Math.cos(a1), cy + innerR * Math.sin(a1));
      ctx.lineTo(cx + innerR * Math.cos(a2), cy + innerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a1), cy + outerR * Math.sin(a1));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    let rafId = 0;
    function frame() {
      const targetAngle = (rotationSteps * Math.PI) / 3;
      visualAngle += (targetAngle - visualAngle) * 0.28;
      pulseScale += (1 - pulseScale) * 0.15;

      if (!over) {
        spawnTimer += 1;
        if (spawnTimer >= 72) {
          spawnTimer = 0;
          spawnBlock();
        }

        const offset = normalizedOffset();
        for (let i = falling.length - 1; i >= 0; i--) {
          const b = falling[i];
          b.dist -= b.speed;
          const targetSide = (b.lane - offset + 6) % 6;
          const stackHeight = lanes[targetSide].length * blockThickness;
          if (b.dist <= hexRadius + stackHeight) {
            lanes[targetSide].push(b.color);
            falling.splice(i, 1);
            while (checkMatches()) {
              // cascade
            }
            if (lanes[targetSide].length > maxStack) {
              over = true;
              if (!submitted) {
                submitted = true;
                submitHighscore("hextris", score);
              }
            }
          }
        }
      }

      metaEl.textContent = over ? `Spiel beendet · Punkte: ${score}` : `Punkte: ${score}`;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawBackgroundTunnel();

      // Stacked blocks rotate smoothly with the hexagon
      for (let side = 0; side < 6; side++) {
        const angleOffset = (side * Math.PI) / 3 + visualAngle;
        lanes[side].forEach((color, idx) => {
          const innerR = hexRadius + idx * blockThickness;
          drawTrapezoid(angleOffset, innerR, innerR + blockThickness - 1.5, color);
        });
      }

      // Falling blocks travel down fixed screen lanes
      falling.forEach((b) => {
        const laneAngle = (b.lane * Math.PI) / 3;
        drawTrapezoid(laneAngle, b.dist, b.dist + blockThickness - 1.5, b.color);
      });

      drawHexagon();

      // Update & draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.04;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Update & draw floating score popups
      for (let i = popups.length - 1; i >= 0; i--) {
        const pop = popups[i];
        pop.y -= 0.8;
        pop.life -= 0.025;
        if (pop.life <= 0) {
          popups.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = pop.life;
        ctx.fillStyle = "#fde047";
        ctx.font = "bold 14px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      if (!over || particles.length > 0 || popups.length > 0) {
        rafId = requestAnimationFrame(frame);
      }
    }

    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        rotate(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        rotate(1);
      }
    };

    const onCanvasTap = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      rotate(x < rect.width / 2 ? -1 : 1);
    };

    document.getElementById("hex-left-btn")?.addEventListener("click", () => rotate(-1));
    document.getElementById("hex-right-btn")?.addEventListener("click", () => rotate(1));
    canvas.addEventListener("pointerdown", onCanvasTap);
    window.addEventListener("keydown", onKey);

    spawnBlock();
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onCanvasTap);
      window.removeEventListener("keydown", onKey);
    };
  }

  const LOCAL_HS_KEY = "learnings_local_highscores";
  const hsListEl = document.getElementById("highscore-list");
  const hsModeEl = document.getElementById("highscore-mode-label");
  let activeHsGame = "snake";
  let cachedScores = { snake: [], breakout: [], hextris: [] };
  let isGlobalHs = false;

  function loadLocalHighscores() {
    try {
      const raw = localStorage.getItem(LOCAL_HS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { snake: [], breakout: [], hextris: [] };
  }

  function saveLocalHighscore(game, entry) {
    const all = loadLocalHighscores();
    const list = Array.isArray(all[game]) ? all[game] : [];
    list.push(entry);
    list.sort((a, b) => b.score - a.score);
    all[game] = list.slice(0, 10);
    try {
      localStorage.setItem(LOCAL_HS_KEY, JSON.stringify(all));
    } catch {
      // ignore
    }
    return all;
  }

  function escapeText(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderHighscores() {
    if (!hsListEl) return;
    const list = cachedScores[activeHsGame] || [];
    if (hsModeEl) {
      hsModeEl.textContent = isGlobalHs
        ? "Globale Bestenliste (alle Spieler)"
        : "Lokale Bestenliste (dieses Gerät)";
    }
    if (!list.length) {
      hsListEl.innerHTML = `<p class="panel-sub">Noch keine Einträge für dieses Spiel.</p>`;
      return;
    }
    hsListEl.innerHTML = list
      .map((entry, idx) => {
        const svg = window.LernweltEconomy?.getAvatarSvg?.(entry.avatar) || "";
        return `<div class="highscore-row">
          <div class="highscore-left">
            <span class="highscore-rank">${idx + 1}.</span>
            <span class="avatar-chip avatar-chip-sm">${svg}</span>
            <strong>${escapeText(entry.name || "Lernender")}</strong>
          </div>
          <div class="highscore-right">
            <span class="highscore-date">${escapeText(entry.date || "")}</span>
            <span class="highscore-score">${Number(entry.score || 0)} Pkt.</span>
          </div>
        </div>`;
      })
      .join("");
  }

  async function fetchHighscores() {
    try {
      const res = await fetch("/api/highscore?game=all");
      if (!res.ok) throw new Error("API unavailable");
      const data = await res.json();
      if (data.configured && data.scores) {
        isGlobalHs = true;
        cachedScores = data.scores;
        renderHighscores();
        return;
      }
    } catch {
      // Fallback to local highscores (e.g. localhost without Wrangler or KV not bound)
    }
    isGlobalHs = false;
    cachedScores = loadLocalHighscores();
    renderHighscores();
  }

  async function submitHighscore(game, score) {
    if (!score || score <= 0) return;
    const player = window.LernweltEconomy?.getPlayer?.() || { name: "Lernender", avatar: "nova" };
    const entry = {
      game,
      name: player.name,
      avatar: player.avatar,
      score: Math.floor(score),
      date: new Date().toISOString().slice(0, 10),
    };
    const localAll = saveLocalHighscore(game, entry);
    try {
      const res = await fetch("/api/highscore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.configured && Array.isArray(data.scores)) {
          isGlobalHs = true;
          cachedScores[game] = data.scores;
          activeHsGame = game;
          updateHsTabButtons();
          renderHighscores();
          return;
        }
      }
    } catch {
      // Fallback below
    }
    isGlobalHs = false;
    cachedScores = localAll;
    activeHsGame = game;
    updateHsTabButtons();
    renderHighscores();
  }

  function updateHsTabButtons() {
    document.querySelectorAll("[data-hs-game]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.hsGame === activeHsGame);
    });
  }

  document.querySelectorAll("[data-hs-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeHsGame = btn.dataset.hsGame;
      updateHsTabButtons();
      renderHighscores();
    });
  });

  syncGoldUI();
  fetchHighscores();
})();
