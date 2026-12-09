(() => {
  const form = document.getElementById("feedback-form");
  if (!form) return;

  const senderInput = document.getElementById("fb-sender");
  const categoryInput = document.getElementById("fb-category");
  const messageInput = document.getElementById("fb-message");
  const websiteInput = document.getElementById("fb-website");
  const mathLabel = document.getElementById("fb-math-label");
  const mathInput = document.getElementById("fb-math");
  const statusEl = document.getElementById("fb-status");
  const submitBtn = document.getElementById("fb-submit-btn");

  const startedAt = Date.now();
  let mathA = Math.floor(Math.random() * 8) + 2;
  let mathB = Math.floor(Math.random() * 8) + 2;

  function refreshMath() {
    mathA = Math.floor(Math.random() * 8) + 2;
    mathB = Math.floor(Math.random() * 8) + 2;
    if (mathLabel) mathLabel.textContent = `${mathA} + ${mathB}`;
    if (mathInput) mathInput.value = "";
  }

  const player = window.LernweltEconomy?.getPlayer?.();
  if (senderInput && player?.name && player.name !== "Lernender") {
    senderInput.value = player.name;
  }
  refreshMath();

  function showStatus(msg, isError) {
    statusEl.textContent = msg;
    statusEl.className = `feedback-box ${isError ? "wrong" : "correct"}`;
    statusEl.classList.remove("hidden");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = messageInput.value.trim();
    if (message.length < 5) {
      showStatus("Bitte schreibe mindestens 5 Zeichen.", true);
      return;
    }

    const ans = Number(mathInput.value);
    if (ans !== mathA + mathB) {
      showStatus("Bitte löse die Rechenaufgabe richtig.", true);
      return;
    }

    submitBtn.disabled = true;
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: categoryInput.value,
          sender: senderInput.value.trim(),
          message,
          website: websiteInput.value,
          startedAt,
          mathA,
          mathB,
          mathAnswer: ans,
          pageUrl: document.referrer || window.location.href,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showStatus(data.error || "Senden fehlgeschlagen.", true);
      } else if (data.configured === false) {
        showStatus("Danke! (Hinweis: Auf dieser Umgebung ist noch kein KV-Speicher verknüpft.)", false);
        form.reset();
        refreshMath();
      } else {
        showStatus("Vielen Dank! Dein Feedback wurde gespeichert.", false);
        form.reset();
        refreshMath();
      }
    } catch {
      showStatus("Feedback-API ist lokal ohne Cloudflare Functions nicht aktiv.", true);
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
