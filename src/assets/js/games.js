(() => {
  const menuEl = document.getElementById("games-menu");
  const stageEl = document.getElementById("game-stage");
  const mountEl = document.getElementById("game-mount");
  const titleEl = document.getElementById("active-game-title");
  const metaEl = document.getElementById("active-game-meta");
  const rulesEl = document.getElementById("active-game-rules");
  const balanceEl = document.getElementById("games-gold-balance");
  const exitBtn = document.getElementById("exit-game-btn");

  if (!menuEl || !stageEl || !mountEl) return;

  let cleanupCurrent = null;

  function syncGoldUI() {
    const gold = window.LernweltEconomy?.getGold() ?? 0;
    if (balanceEl) balanceEl.textContent = String(gold);
    document.querySelectorAll("[data-start-game]").forEach((btn) => {
      const cost = Number(btn.dataset.cost || 1);
      btn.disabled = gold < cost;
      btn.title = gold < cost ? `Du brauchst mindestens ${cost} Goldstück(e)` : "";
    });
  }

  function stopActiveGame() {
    if (typeof cleanupCurrent === "function") {
      cleanupCurrent();
      cleanupCurrent = null;
    }
    mountEl.innerHTML = "";
    stageEl.classList.add("hidden");
    menuEl.classList.remove("hidden");
    /* ---------------- HEXTRIS ---------------- */
  function startHextris() {
    titleEl.textContent = "Hextris";
    if (rulesEl) {
      rulesEl.textContent = "Ziel: Drehe das Sechseck so, dass mindestens 3 gleichfarbige Blöcke auf derselben Seite landen und verschwinden. Steuerung: Links/Rechts tippen, Buttons oder Pfeiltasten.";
    }
    const canvas = document.createElement("canvas");
    canvas.width = 340;
    canvas.height = 360;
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
    const hexRadius = 42;
    const blockThickness = 15;
    const maxStack = 6;
    const colors = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];

    let rotationOffset = 0; // 0..5 steps
    let lanes = Array.from({ length: 6 }, () => []);
    let falling = [];
    let score = 0;
    let over = false;
    let spawnTimer = 0;

    function rotate(delta) {
      if (over) return;
      rotationOffset = (rotationOffset + delta + 6) % 6;
    }

    function spawnBlock() {
      const lane = Math.floor(Math.random() * 6);
      const color = colors[Math.floor(Math.random() * colors.length)];
      falling.push({ lane, dist: 165, color, speed: 1.35 + Math.min(1.2, score / 400) });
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
              stack.splice(j - run, run);
              score += run * 10;
              return true;
            }
            run = 1;
          }
        }
      }
      return false;
    }

    function drawHexagon() {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 - Math.PI / 6;
        const x = cx + hexRadius * Math.cos(angle);
        const y = cy + hexRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    function drawTrapezoid(sideIdx, innerR, outerR, color) {
      const a1 = (sideIdx * Math.PI) / 3 - Math.PI / 6;
      const a2 = ((sideIdx + 1) * Math.PI) / 3 - Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(cx + innerR * Math.cos(a1), cy + innerR * Math.sin(a1));
      ctx.lineTo(cx + innerR * Math.cos(a2), cy + innerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a1), cy + outerR * Math.sin(a1));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    let rafId = 0;
    function frame() {
      if (!over) {
        spawnTimer += 1;
        if (spawnTimer >= 72) {
          spawnTimer = 0;
          spawnBlock();
        }

        for (let i = falling.length - 1; i >= 0; i--) {
          const b = falling[i];
          b.dist -= b.speed;
          const targetSide = (b.lane - rotationOffset + 6) % 6;
          const stackHeight = lanes[targetSide].length * blockThickness;
          if (b.dist <= hexRadius + stackHeight) {
            lanes[targetSide].push(b.color);
            falling.splice(i, 1);
            while (checkMatches()) {
              // cascade
            }
            if (lanes[targetSide].length > maxStack) {
              over = true;
            }
          }
        }
      }

      metaEl.textContent = over ? `Spiel beendet · Punkte: ${score}` : `Punkte: ${score}`;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawHexagon();

      for (let side = 0; side < 6; side++) {
        lanes[side].forEach((color, idx) => {
          const innerR = hexRadius + idx * blockThickness;
          drawTrapezoid(side, innerR, innerR + blockThickness - 1, color);
        });
      }

      falling.forEach((b) => {
        const visualSide = (b.lane - rotationOffset + 6) % 6;
        drawTrapezoid(visualSide, b.dist, b.dist + blockThickness - 1, b.color);
      });

      if (!over) {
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

  syncGoldUI();
  }

  exitBtn?.addEventListener("click", stopActiveGame);

  document.querySelectorAll("[data-start-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const game = btn.dataset.startGame;
      const cost = Number(btn.dataset.cost || 1);
      if (!window.LernweltEconomy?.spendGold(cost)) {
        alert(`Nicht genug Goldstücke (benötigt: ${cost} 🪙). Löse zuerst ein paar Aufgaben!`);
        /* ---------------- HEXTRIS ---------------- */
  function startHextris() {
    titleEl.textContent = "Hextris";
    if (rulesEl) {
      rulesEl.textContent = "Ziel: Drehe das Sechseck so, dass mindestens 3 gleichfarbige Blöcke auf derselben Seite landen und verschwinden. Steuerung: Links/Rechts tippen, Buttons oder Pfeiltasten.";
    }
    const canvas = document.createElement("canvas");
    canvas.width = 340;
    canvas.height = 360;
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
    const hexRadius = 42;
    const blockThickness = 15;
    const maxStack = 6;
    const colors = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];

    let rotationOffset = 0; // 0..5 steps
    let lanes = Array.from({ length: 6 }, () => []);
    let falling = [];
    let score = 0;
    let over = false;
    let spawnTimer = 0;

    function rotate(delta) {
      if (over) return;
      rotationOffset = (rotationOffset + delta + 6) % 6;
    }

    function spawnBlock() {
      const lane = Math.floor(Math.random() * 6);
      const color = colors[Math.floor(Math.random() * colors.length)];
      falling.push({ lane, dist: 165, color, speed: 1.35 + Math.min(1.2, score / 400) });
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
              stack.splice(j - run, run);
              score += run * 10;
              return true;
            }
            run = 1;
          }
        }
      }
      return false;
    }

    function drawHexagon() {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 - Math.PI / 6;
        const x = cx + hexRadius * Math.cos(angle);
        const y = cy + hexRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    function drawTrapezoid(sideIdx, innerR, outerR, color) {
      const a1 = (sideIdx * Math.PI) / 3 - Math.PI / 6;
      const a2 = ((sideIdx + 1) * Math.PI) / 3 - Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(cx + innerR * Math.cos(a1), cy + innerR * Math.sin(a1));
      ctx.lineTo(cx + innerR * Math.cos(a2), cy + innerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a1), cy + outerR * Math.sin(a1));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    let rafId = 0;
    function frame() {
      if (!over) {
        spawnTimer += 1;
        if (spawnTimer >= 72) {
          spawnTimer = 0;
          spawnBlock();
        }

        for (let i = falling.length - 1; i >= 0; i--) {
          const b = falling[i];
          b.dist -= b.speed;
          const targetSide = (b.lane - rotationOffset + 6) % 6;
          const stackHeight = lanes[targetSide].length * blockThickness;
          if (b.dist <= hexRadius + stackHeight) {
            lanes[targetSide].push(b.color);
            falling.splice(i, 1);
            while (checkMatches()) {
              // cascade
            }
            if (lanes[targetSide].length > maxStack) {
              over = true;
            }
          }
        }
      }

      metaEl.textContent = over ? `Spiel beendet · Punkte: ${score}` : `Punkte: ${score}`;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawHexagon();

      for (let side = 0; side < 6; side++) {
        lanes[side].forEach((color, idx) => {
          const innerR = hexRadius + idx * blockThickness;
          drawTrapezoid(side, innerR, innerR + blockThickness - 1, color);
        });
      }

      falling.forEach((b) => {
        const visualSide = (b.lane - rotationOffset + 6) % 6;
        drawTrapezoid(visualSide, b.dist, b.dist + blockThickness - 1, b.color);
      });

      if (!over) {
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

  syncGoldUI();
        return;
      }
      menuEl.classList.add("hidden");
      stageEl.classList.remove("hidden");
      /* ---------------- HEXTRIS ---------------- */
  function startHextris() {
    titleEl.textContent = "Hextris";
    if (rulesEl) {
      rulesEl.textContent = "Ziel: Drehe das Sechseck so, dass mindestens 3 gleichfarbige Blöcke auf derselben Seite landen und verschwinden. Steuerung: Links/Rechts tippen, Buttons oder Pfeiltasten.";
    }
    const canvas = document.createElement("canvas");
    canvas.width = 340;
    canvas.height = 360;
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
    const hexRadius = 42;
    const blockThickness = 15;
    const maxStack = 6;
    const colors = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];

    let rotationOffset = 0; // 0..5 steps
    let lanes = Array.from({ length: 6 }, () => []);
    let falling = [];
    let score = 0;
    let over = false;
    let spawnTimer = 0;

    function rotate(delta) {
      if (over) return;
      rotationOffset = (rotationOffset + delta + 6) % 6;
    }

    function spawnBlock() {
      const lane = Math.floor(Math.random() * 6);
      const color = colors[Math.floor(Math.random() * colors.length)];
      falling.push({ lane, dist: 165, color, speed: 1.35 + Math.min(1.2, score / 400) });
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
              stack.splice(j - run, run);
              score += run * 10;
              return true;
            }
            run = 1;
          }
        }
      }
      return false;
    }

    function drawHexagon() {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 - Math.PI / 6;
        const x = cx + hexRadius * Math.cos(angle);
        const y = cy + hexRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    function drawTrapezoid(sideIdx, innerR, outerR, color) {
      const a1 = (sideIdx * Math.PI) / 3 - Math.PI / 6;
      const a2 = ((sideIdx + 1) * Math.PI) / 3 - Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(cx + innerR * Math.cos(a1), cy + innerR * Math.sin(a1));
      ctx.lineTo(cx + innerR * Math.cos(a2), cy + innerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a1), cy + outerR * Math.sin(a1));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    let rafId = 0;
    function frame() {
      if (!over) {
        spawnTimer += 1;
        if (spawnTimer >= 72) {
          spawnTimer = 0;
          spawnBlock();
        }

        for (let i = falling.length - 1; i >= 0; i--) {
          const b = falling[i];
          b.dist -= b.speed;
          const targetSide = (b.lane - rotationOffset + 6) % 6;
          const stackHeight = lanes[targetSide].length * blockThickness;
          if (b.dist <= hexRadius + stackHeight) {
            lanes[targetSide].push(b.color);
            falling.splice(i, 1);
            while (checkMatches()) {
              // cascade
            }
            if (lanes[targetSide].length > maxStack) {
              over = true;
            }
          }
        }
      }

      metaEl.textContent = over ? `Spiel beendet · Punkte: ${score}` : `Punkte: ${score}`;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawHexagon();

      for (let side = 0; side < 6; side++) {
        lanes[side].forEach((color, idx) => {
          const innerR = hexRadius + idx * blockThickness;
          drawTrapezoid(side, innerR, innerR + blockThickness - 1, color);
        });
      }

      falling.forEach((b) => {
        const visualSide = (b.lane - rotationOffset + 6) % 6;
        drawTrapezoid(visualSide, b.dist, b.dist + blockThickness - 1, b.color);
      });

      if (!over) {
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

  syncGoldUI();

      if (game === "2048") cleanupCurrent = start2048();
      else if (game === "snake") cleanupCurrent = startSnake();
      else if (game === "breakout") cleanupCurrent = startBreakout();
      else if (game === "hextris") cleanupCurrent = startHextris();
    });
  });

  function addSwipeListener(el, onDir) {
    let startX = 0;
    let startY = 0;
    const onStart = (e) => {
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
    };
    const onEnd = (e) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      if (Math.abs(dx) > Math.abs(dy)) onDir(dx > 0 ? "right" : "left");
      else onDir(dy > 0 ? "down" : "up");
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }

  /* ---------------- 2048 ---------------- */
  function start2048() {
    titleEl.textContent = "2048";
    if (rulesEl) {
      rulesEl.textContent = "Ziel: Schiebe gleiche Zahlen (2+2=4, 4+4=8 …) zusammen, bis du 2048 erreichst. Steuerung: Wischen oder Pfeiltasten.";
    }
    let score = 0;
    let grid = Array.from({ length: 4 }, () => Array(4).fill(0));
    let gameOver = false;

    const board = document.createElement("div");
    board.className = "board-2048";
    const info = document.createElement("p");
    info.className = "game-hint";
    info.textContent = "Wische über das Feld oder nutze die Pfeiltasten.";
    mountEl.append(board, info);

    function spawn() {
      const empty = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (grid[r][c] === 0) empty.push([r, c]);
        }
      }
      if (!empty.length) return;
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      grid[r][c] = Math.random() < 0.9 ? 2 : 4;
    }

    function slideRow(row) {
      const nums = row.filter((v) => v !== 0);
      for (let i = 0; i < nums.length - 1; i++) {
        if (nums[i] === nums[i + 1]) {
          nums[i] *= 2;
          score += nums[i];
          nums[i + 1] = 0;
        }
      }
      const merged = nums.filter((v) => v !== 0);
      while (merged.length < 4) merged.push(0);
      return merged;
    }

    function canMove() {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (grid[r][c] === 0) return true;
          if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
          if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
        }
      }
      return false;
    }

    function move(dir) {
      if (gameOver) return;
      const before = JSON.stringify(grid);
      if (dir === "left") {
        grid = grid.map(slideRow);
      } else if (dir === "right") {
        grid = grid.map((r) => slideRow([...r].reverse()).reverse());
      } else if (dir === "up") {
        for (let c = 0; c < 4; c++) {
          const col = slideRow([grid[0][c], grid[1][c], grid[2][c], grid[3][c]]);
          for (let r = 0; r < 4; r++) grid[r][c] = col[r];
        }
      } else if (dir === "down") {
        for (let c = 0; c < 4; c++) {
          const col = slideRow([grid[3][c], grid[2][c], grid[1][c], grid[0][c]]).reverse();
          for (let r = 0; r < 4; r++) grid[r][c] = col[r];
        }
      }
      if (JSON.stringify(grid) !== before) {
        spawn();
        if (!canMove()) gameOver = true;
        render();
      }
    }

    function render() {
      metaEl.textContent = gameOver ? `Spiel beendet · Endstand: ${score}` : `Punkte: ${score}`;
      board.innerHTML = "";
      grid.flat().forEach((val) => {
        const tile = document.createElement("div");
        tile.className = `tile-2048 tile-${val <= 2048 ? val : "max"}`;
        tile.textContent = val ? String(val) : "";
        board.appendChild(tile);
      });
    }

    const onKey = (e) => {
      const map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
      if (map[e.key]) {
        e.preventDefault();
        move(map[e.key]);
      }
    };

    window.addEventListener("keydown", onKey);
    const unswipe = addSwipeListener(board, move);
    spawn();
    spawn();
    render();

    return () => {
      window.removeEventListener("keydown", onKey);
      unswipe();
    };
  }

  /* ---------------- SNAKE ---------------- */
  function startSnake() {
    titleEl.textContent = "Snake";
    if (rulesEl) {
      rulesEl.textContent = "Ziel: Sammle die roten Punkte und werde länger, ohne gegen den Rand oder dich selbst zu stoßen. Steuerung: Wischen, Steuerkreuz oder Pfeiltasten.";
    }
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
    titleEl.textContent = "Breakout";
    if (rulesEl) {
      rulesEl.textContent = "Ziel: Zerstöre alle Blöcke oben mit dem Ball, ohne ihn fallen zu lassen (3 Leben). Steuerung: Finger/Maus ziehen oder Pfeiltasten.";
    }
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
    titleEl.textContent = "Hextris";
    if (rulesEl) {
      rulesEl.textContent = "Ziel: Drehe das Sechseck so, dass mindestens 3 gleichfarbige Blöcke auf derselben Seite landen und verschwinden. Steuerung: Links/Rechts tippen, Buttons oder Pfeiltasten.";
    }
    const canvas = document.createElement("canvas");
    canvas.width = 340;
    canvas.height = 360;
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
    const hexRadius = 42;
    const blockThickness = 15;
    const maxStack = 6;
    const colors = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];

    let rotationOffset = 0; // 0..5 steps
    let lanes = Array.from({ length: 6 }, () => []);
    let falling = [];
    let score = 0;
    let over = false;
    let spawnTimer = 0;

    function rotate(delta) {
      if (over) return;
      rotationOffset = (rotationOffset + delta + 6) % 6;
    }

    function spawnBlock() {
      const lane = Math.floor(Math.random() * 6);
      const color = colors[Math.floor(Math.random() * colors.length)];
      falling.push({ lane, dist: 165, color, speed: 1.35 + Math.min(1.2, score / 400) });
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
              stack.splice(j - run, run);
              score += run * 10;
              return true;
            }
            run = 1;
          }
        }
      }
      return false;
    }

    function drawHexagon() {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 - Math.PI / 6;
        const x = cx + hexRadius * Math.cos(angle);
        const y = cy + hexRadius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    function drawTrapezoid(sideIdx, innerR, outerR, color) {
      const a1 = (sideIdx * Math.PI) / 3 - Math.PI / 6;
      const a2 = ((sideIdx + 1) * Math.PI) / 3 - Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(cx + innerR * Math.cos(a1), cy + innerR * Math.sin(a1));
      ctx.lineTo(cx + innerR * Math.cos(a2), cy + innerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2));
      ctx.lineTo(cx + outerR * Math.cos(a1), cy + outerR * Math.sin(a1));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    let rafId = 0;
    function frame() {
      if (!over) {
        spawnTimer += 1;
        if (spawnTimer >= 72) {
          spawnTimer = 0;
          spawnBlock();
        }

        for (let i = falling.length - 1; i >= 0; i--) {
          const b = falling[i];
          b.dist -= b.speed;
          const targetSide = (b.lane - rotationOffset + 6) % 6;
          const stackHeight = lanes[targetSide].length * blockThickness;
          if (b.dist <= hexRadius + stackHeight) {
            lanes[targetSide].push(b.color);
            falling.splice(i, 1);
            while (checkMatches()) {
              // cascade
            }
            if (lanes[targetSide].length > maxStack) {
              over = true;
            }
          }
        }
      }

      metaEl.textContent = over ? `Spiel beendet · Punkte: ${score}` : `Punkte: ${score}`;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawHexagon();

      for (let side = 0; side < 6; side++) {
        lanes[side].forEach((color, idx) => {
          const innerR = hexRadius + idx * blockThickness;
          drawTrapezoid(side, innerR, innerR + blockThickness - 1, color);
        });
      }

      falling.forEach((b) => {
        const visualSide = (b.lane - rotationOffset + 6) % 6;
        drawTrapezoid(visualSide, b.dist, b.dist + blockThickness - 1, b.color);
      });

      if (!over) {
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

  syncGoldUI();
})();
