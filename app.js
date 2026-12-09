(() => {
  const COOKIE_KEY = "learnings_progress";
  const STORAGE_KEY = "learnings_progress_backup";
  const SESSION_KEY = "learnings_session";
  const COOKIE_MAX_DAYS = 365;

  const state = {
    catalog: [],
    activeSubject: "Alle",
    currentCourse: null,
    currentIndex: 0,
    runCorrect: 0,
    runPoints: 0,
    answeredCurrent: false,
    progress: loadProgress(),
    session: loadSession(),
  };

  const els = {
    dashboardView: document.getElementById("dashboard-view"),
    lessonView: document.getElementById("lesson-view"),
    summaryView: document.getElementById("summary-view"),
    homeBtn: document.getElementById("home-btn"),
    totalPoints: document.getElementById("total-points"),
    sessionPoints: document.getElementById("session-points"),
    currentStreak: document.getElementById("current-streak"),
    playerRank: document.getElementById("player-rank"),
    playerNameDisplay: document.getElementById("player-name-display"),
    overallProgressLabel: document.getElementById("overall-progress-label"),
    overallProgressFill: document.getElementById("overall-progress-fill"),
    subjectFilters: document.getElementById("subject-filters"),
    courseGrid: document.getElementById("course-grid"),
    backToCourses: document.getElementById("back-to-courses"),
    lessonCourseTitle: document.getElementById("lesson-course-title"),
    lessonProgressFill: document.getElementById("lesson-progress-fill"),
    lessonStepLabel: document.getElementById("lesson-step-label"),
    questionTopic: document.getElementById("question-topic"),
    questionText: document.getElementById("question-text"),
    questionHintBox: document.getElementById("question-hint-box"),
    answerArea: document.getElementById("answer-area"),
    feedbackBox: document.getElementById("feedback-box"),
    hintBtn: document.getElementById("hint-btn"),
    nextBtn: document.getElementById("next-btn"),
    summaryEmoji: document.getElementById("summary-emoji"),
    summaryTitle: document.getElementById("summary-title"),
    summarySubtitle: document.getElementById("summary-subtitle"),
    summaryCorrect: document.getElementById("summary-correct"),
    summaryEarned: document.getElementById("summary-earned"),
    retryCourseBtn: document.getElementById("retry-course-btn"),
    finishCourseBtn: document.getElementById("finish-course-btn"),
    profileBtn: document.getElementById("profile-btn"),
    profileDialog: document.getElementById("profile-dialog"),
    playerNameInput: document.getElementById("player-name-input"),
    saveNameBtn: document.getElementById("save-name-btn"),
    storageInfo: document.getElementById("storage-info"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),
  };

  function defaultProgress() {
    return {
      name: "Entdecker",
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
      // Ignore storage errors in restricted environments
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
    renderStats();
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
    renderStats();
  }

  function getRank(points) {
    if (points >= 300) return "Lern-Champion";
    if (points >= 150) return "Wissens-Profi";
    if (points >= 50) return "Schlaufuchs";
    return "Starter";
  }

  function renderStats() {
    const points = state.progress.points || 0;
    els.totalPoints.textContent = String(points);
    els.sessionPoints.textContent = String(state.session.points || 0);
    els.currentStreak.textContent = String(state.session.streak || 0);
    els.playerNameDisplay.textContent = state.progress.name || "Entdecker";
    els.playerRank.textContent = getRank(points);
  }

  function renderOverallProgress() {
    const totalQuestions = state.catalog.reduce((sum, c) => sum + (c.questionCount || 0), 0);
    const totalSolved = state.catalog.reduce((sum, c) => {
      const done = state.progress.completed[c.id] || [];
      return sum + Math.min(done.length, c.questionCount || done.length);
    }, 0);
    const pct = totalQuestions > 0 ? Math.round((totalSolved / totalQuestions) * 100) : 0;
    els.overallProgressLabel.textContent = `${totalSolved} / ${totalQuestions} Aufgaben`;
    els.overallProgressFill.style.width = `${pct}%`;
  }

  function showView(viewName) {
    els.dashboardView.classList.toggle("hidden", viewName !== "dashboard");
    els.lessonView.classList.toggle("hidden", viewName !== "lesson");
    els.summaryView.classList.toggle("hidden", viewName !== "summary");
  }

  async function init() {
    renderStats();
    bindEvents();
    await loadCatalog();
    showView("dashboard");
  }

  async function loadCatalog() {
    try {
      const res = await fetch("courses/index.json");
      if (!res.ok) throw new Error("Kursverzeichnis konnte nicht geladen werden.");
      const data = await res.json();
      state.catalog = Array.isArray(data.courses) ? data.courses : [];
      renderFilters();
      renderCourses();
    } catch (err) {
      els.courseGrid.innerHTML = `<p>Kurse konnten nicht geladen werden: ${escapeHtml(err.message)}</p>`;
    }
  }

  function renderFilters() {
    const subjects = ["Alle", ...new Set(state.catalog.map((c) => c.subject))];
    els.subjectFilters.innerHTML = "";
    subjects.forEach((subject) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-chip${state.activeSubject === subject ? " active" : ""}`;
      btn.textContent = subject;
      btn.addEventListener("click", () => {
        state.activeSubject = subject;
        renderFilters();
        renderCourses();
      });
      els.subjectFilters.appendChild(btn);
    });
  }

  function renderCourses() {
    renderOverallProgress();
    const visible =
      state.activeSubject === "Alle"
        ? state.catalog
        : state.catalog.filter((c) => c.subject === state.activeSubject);

    els.courseGrid.innerHTML = "";
    visible.forEach((course) => {
      const doneIds = state.progress.completed[course.id] || [];
      const total = course.questionCount || 0;
      const pct = total > 0 ? Math.min(100, Math.round((doneIds.length / total) * 100)) : 0;
      const isFinished = total > 0 && doneIds.length >= total;

      const card = document.createElement("article");
      card.className = "course-card";
      card.innerHTML = `
        <div class="course-card-top">
          <div class="course-icon-wrap">${escapeHtml(course.icon || "📘")}</div>
          <span class="course-tag">${escapeHtml(course.subject)} · ${escapeHtml(course.ageGroup || "")}</span>
        </div>
        <h2 class="course-title">${escapeHtml(course.title)}</h2>
        <p class="course-desc">${escapeHtml(course.description || "")}</p>
        <div class="course-progress-block">
          <div class="course-progress-row">
            <span>${doneIds.length} / ${total} Aufgaben</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>
        <button class="btn ${isFinished ? "btn-secondary" : "btn-primary"}" type="button">
          ${isFinished ? "Nochmal üben ✓" : doneIds.length > 0 ? "Weiterlernen →" : "Starten →"}
        </button>
      `;
      card.querySelector("button").addEventListener("click", () => startCourse(course));
      els.courseGrid.appendChild(card);
    });
  }

  async function startCourse(courseMeta) {
    try {
      const res = await fetch(`courses/${courseMeta.file}`);
      if (!res.ok) throw new Error("Kursdatei nicht gefunden.");
      const courseData = await res.json();
      state.currentCourse = { ...courseMeta, ...courseData };
      state.currentIndex = 0;
      state.runCorrect = 0;
      state.runPoints = 0;
      showView("lesson");
      renderQuestion();
    } catch (err) {
      alert(`Kurs konnte nicht gestartet werden: ${err.message}`);
    }
  }

  function renderQuestion() {
    const questions = state.currentCourse.questions || [];
    const q = questions[state.currentIndex];
    if (!q) {
      showSummary();
      return;
    }

    state.answeredCurrent = false;
    els.lessonCourseTitle.textContent = state.currentCourse.title;
    els.lessonStepLabel.textContent = `${state.currentIndex + 1} / ${questions.length}`;
    els.lessonProgressFill.style.width = `${Math.round(((state.currentIndex + 1) / questions.length) * 100)}%`;

    els.questionTopic.textContent = q.topic || state.currentCourse.subject;
    els.questionText.textContent = q.prompt;
    els.questionHintBox.classList.add("hidden");
    els.questionHintBox.textContent = q.hint || "";
    els.hintBtn.classList.toggle("hidden", !q.hint);
    els.feedbackBox.classList.add("hidden");
    els.feedbackBox.className = "feedback-box hidden";
    els.nextBtn.classList.add("hidden");
    els.answerArea.innerHTML = "";

    if (q.type === "input") {
      renderInputQuestion(q);
    } else {
      renderMultipleChoiceQuestion(q);
    }
  }

  function renderMultipleChoiceQuestion(q) {
    const grid = document.createElement("div");
    grid.className = "options-grid";
    (q.options || []).forEach((option, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = option;
      btn.addEventListener("click", () => {
        if (state.answeredCurrent) return;
        const isCorrect = idx === q.answerIndex || option === q.answer;
        btn.classList.add(isCorrect ? "correct" : "wrong");
        grid.querySelectorAll("button").forEach((b, bIdx) => {
          b.disabled = true;
          if (!isCorrect && (bIdx === q.answerIndex || b.textContent === q.answer)) {
            b.classList.add("correct");
          }
        });
        handleAnswer(q, isCorrect, q.options?.[q.answerIndex] ?? q.answer);
      });
      grid.appendChild(btn);
    });
    els.answerArea.appendChild(grid);
  }

  function renderInputQuestion(q) {
    const form = document.createElement("form");
    form.className = "input-answer-form";

    const input = document.createElement("input");
    input.type = q.inputType || "text";
    input.placeholder = "Deine Antwort...";
    input.autocomplete = "off";
    input.required = true;

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "btn btn-primary";
    submitBtn.textContent = "Prüfen";

    form.append(input, submitBtn);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.answeredCurrent) return;
      const given = input.value.trim().toLowerCase();
      const accepted = Array.isArray(q.acceptedAnswers)
        ? q.acceptedAnswers.map((a) => String(a).trim().toLowerCase())
        : [String(q.answer).trim().toLowerCase()];
      const isCorrect = accepted.includes(given);
      input.disabled = true;
      submitBtn.disabled = true;
      handleAnswer(q, isCorrect, q.answer ?? accepted[0]);
    });

    els.answerArea.appendChild(form);
    input.focus();
  }

  function handleAnswer(q, isCorrect, expectedText) {
    state.answeredCurrent = true;
    const courseId = state.currentCourse.id;
    const doneList = state.progress.completed[courseId] || [];
    const alreadySolved = doneList.includes(q.id);

    if (isCorrect) {
      state.runCorrect += 1;
      const earned = alreadySolved ? 2 : 10;
      state.runPoints += earned;
      state.progress.points += earned;
      state.session.points += earned;
      state.session.streak += 1;

      if (!alreadySolved) {
        state.progress.completed[courseId] = [...doneList, q.id];
      }

      els.feedbackBox.className = "feedback-box correct";
      els.feedbackBox.textContent = `Super! +${earned} Punkte${q.explanation ? " · " + q.explanation : ""}`;
    } else {
      state.session.streak = 0;
      els.feedbackBox.className = "feedback-box wrong";
      els.feedbackBox.textContent = `Fast! Richtig wäre: ${expectedText}${q.explanation ? " · " + q.explanation : ""}`;
    }

    saveProgress();
    saveSession();
    els.feedbackBox.classList.remove("hidden");
    els.nextBtn.classList.remove("hidden");
  }

  function showSummary() {
    const total = (state.currentCourse.questions || []).length;
    const perfect = state.runCorrect === total;
    els.summaryEmoji.textContent = perfect ? "🏆" : "🎉";
    els.summaryTitle.textContent = perfect ? "Alles richtig!" : "Kurs beendet!";
    els.summarySubtitle.textContent = `${state.currentCourse.title}`;
    els.summaryCorrect.textContent = `${state.runCorrect} / ${total}`;
    els.summaryEarned.textContent = `+${state.runPoints}`;
    showView("summary");
  }

  function bindEvents() {
    const goHome = () => {
      renderCourses();
      showView("dashboard");
    };

    els.homeBtn.addEventListener("click", goHome);
    els.backToCourses.addEventListener("click", goHome);
    els.finishCourseBtn.addEventListener("click", goHome);

    els.retryCourseBtn.addEventListener("click", () => {
      if (state.currentCourse) startCourse(state.currentCourse);
    });

    els.hintBtn.addEventListener("click", () => {
      els.questionHintBox.classList.remove("hidden");
      els.hintBtn.classList.add("hidden");
    });

    els.nextBtn.addEventListener("click", () => {
      state.currentIndex += 1;
      renderQuestion();
    });

    els.profileBtn.addEventListener("click", () => {
      els.playerNameInput.value = state.progress.name || "";
      const solvedCount = Object.values(state.progress.completed).reduce((acc, arr) => acc + arr.length, 0);
      els.storageInfo.textContent = `Gespeichert im Cookie & Browser-Speicher: ${state.progress.points} Punkte, ${solvedCount} gelöste Aufgaben (Sitzung: ${state.session.points} Punkte).`;
      els.profileDialog.showModal();
    });

    els.saveNameBtn.addEventListener("click", () => {
      const nextName = els.playerNameInput.value.trim();
      if (nextName) {
        state.progress.name = nextName;
        saveProgress();
      }
      els.profileDialog.close();
    });

    els.resetProgressBtn.addEventListener("click", () => {
      if (!confirm("Wirklich alle Punkte und den Fortschritt zurücksetzen?")) return;
      state.progress = defaultProgress();
      state.session = { points: 0, streak: 0 };
      saveProgress();
      saveSession();
      renderCourses();
      els.profileDialog.close();
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  init();
})();
