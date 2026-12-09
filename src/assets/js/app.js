(() => {
  const COOKIE_KEY = "learnings_progress";
  const STORAGE_KEY = "learnings_progress_backup";
  const SESSION_KEY = "learnings_session";
  const COOKIE_MAX_DAYS = 365;

  const state = {
    progress: loadProgress(),
    session: loadSession(),
  };

  function defaultProgress() {
    return {
      name: "Lernender",
      points: 0,
      completed: {},
    };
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

  function loadSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Ignore sessionStorage errors
    }
    return { points: 0, streak: 0 };
  }

  function saveSession() {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(state.session));
    } catch {
      // Ignore sessionStorage errors
    }
    renderHeaderStats();
  }

  function awardPoints(topicId, itemId, basePoints = 10) {
    const done = state.progress.completed[topicId] || [];
    const alreadySolved = done.includes(itemId);
    const earned = alreadySolved ? 2 : basePoints;

    state.progress.points += earned;
    state.session.points += earned;
    state.session.streak += 1;

    if (!alreadySolved) {
      state.progress.completed[topicId] = [...done, itemId];
    }

    saveProgress();
    saveSession();
    return earned;
  }

  function resetStreak() {
    state.session.streak = 0;
    saveSession();
  }

  function renderHeaderStats() {
    const totalPointsEl = document.getElementById("total-points");
    const sessionPointsEl = document.getElementById("session-points");
    const streakEl = document.getElementById("current-streak");
    const playerNameEl = document.getElementById("player-name-display");

    if (totalPointsEl) totalPointsEl.textContent = String(state.progress.points || 0);
    if (sessionPointsEl) sessionPointsEl.textContent = String(state.session.points || 0);
    if (streakEl) streakEl.textContent = String(state.session.streak || 0);
    if (playerNameEl) playerNameEl.textContent = state.progress.name || "Lernender";
  }

  function initProfileModal() {
    const profileBtn = document.getElementById("profile-btn");
    const dialog = document.getElementById("profile-dialog");
    const nameInput = document.getElementById("player-name-input");
    const saveNameBtn = document.getElementById("save-name-btn");
    const storageInfo = document.getElementById("storage-info");
    const resetBtn = document.getElementById("reset-progress-btn");

    if (!profileBtn || !dialog) return;

    profileBtn.addEventListener("click", () => {
      nameInput.value = state.progress.name || "";
      const solvedCount = Object.values(state.progress.completed).reduce(
        (sum, arr) => sum + arr.length,
        0
      );
      storageInfo.textContent = `Gespeichert im Cookie & Browser-Speicher: ${state.progress.points} Punkte, ${solvedCount} gelöste Aufgaben (Sitzung: ${state.session.points} Punkte).`;
      dialog.showModal();
    });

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
      state.session = { points: 0, streak: 0 };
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

  function initQuiz() {
    const dataEl = document.getElementById("questions-data");
    const topicPage = document.querySelector("[data-topic-page]");
    if (!dataEl || !topicPage) return;

    let questions = [];
    try {
      questions = JSON.parse(dataEl.textContent || "[]");
    } catch {
      return;
    }
    if (!questions.length) return;

    const topicId = topicPage.dataset.topicId;
    const progressText = document.getElementById("quiz-progress-text");
    const progressFill = document.getElementById("quiz-progress-fill");
    const stageEl = document.getElementById("quiz-stage");
    const summaryEl = document.getElementById("quiz-summary");
    const topicEl = document.getElementById("question-topic");
    const textEl = document.getElementById("question-text");
    const hintBox = document.getElementById("question-hint-box");
    const answerArea = document.getElementById("answer-area");
    const feedbackBox = document.getElementById("feedback-box");
    const hintBtn = document.getElementById("hint-btn");
    const nextBtn = document.getElementById("next-btn");
    const summaryCorrect = document.getElementById("summary-correct");
    const summaryEarned = document.getElementById("summary-earned");
    const retryBtn = document.getElementById("retry-quiz-btn");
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
      hintBox.textContent = q.hint || "";
      hintBox.classList.add("hidden");
      hintBtn.classList.toggle("hidden", !q.hint);
      feedbackBox.className = "feedback-box hidden";
      nextBtn.classList.add("hidden");
      answerArea.innerHTML = "";

      if (q.type === "input") {
        renderInput(q);
      } else {
        renderMultipleChoice(q);
      }
    }

    function renderMultipleChoice(q) {
      const grid = document.createElement("div");
      grid.className = "options-grid";
      (q.options || []).forEach((opt, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          if (answered) return;
          const isCorrect = optIdx === q.answerIndex || opt === q.answer;
          btn.classList.add(isCorrect ? "correct" : "wrong");
          grid.querySelectorAll("button").forEach((b, bIdx) => {
            b.disabled = true;
            if (!isCorrect && (bIdx === q.answerIndex || b.textContent === q.answer)) {
              b.classList.add("correct");
            }
          });
          handleResult(q, isCorrect, q.options?.[q.answerIndex] ?? q.answer);
        });
        grid.appendChild(btn);
      });
      answerArea.appendChild(grid);
    }

    function renderInput(q) {
      const form = document.createElement("form");
      form.className = "input-answer-form";

      const input = document.createElement("input");
      input.type = q.inputType || "text";
      input.placeholder = "Antwort eingeben...";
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
        const given = input.value.trim().toLowerCase();
        const accepted = Array.isArray(q.acceptedAnswers)
          ? q.acceptedAnswers.map((a) => String(a).trim().toLowerCase())
          : [String(q.answer).trim().toLowerCase()];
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
        const earned = awardPoints(topicId, q.id, 10);
        runPoints += earned;
        feedbackBox.className = "feedback-box correct";
        feedbackBox.textContent = `Richtig (+${earned} Punkte)${q.explanation ? " · " + q.explanation : ""}`;
      } else {
        resetStreak();
        feedbackBox.className = "feedback-box wrong";
        feedbackBox.textContent = `Nicht korrekt. Lösung: ${expectedText}${q.explanation ? " · " + q.explanation : ""}`;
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

    retryBtn?.addEventListener("click", () => {
      index = 0;
      runCorrect = 0;
      runPoints = 0;
      summaryEl.classList.add("hidden");
      stageEl.classList.remove("hidden");
      startTimer();
      renderQuestion();
    });

    startTimer();
    renderQuestion();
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
  initQuiz();
  initH5P();
})();
