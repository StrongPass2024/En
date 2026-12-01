(() => {
  const levels = window.quizLevels || [];
  const screens = ["home-screen", "quiz-screen", "result-screen"].map((id) => document.getElementById(id));
  const $ = (id) => document.getElementById(id);
  const letters = ["A", "B", "C", "D"];
  let currentLevel = null;
  let questionIndex = 0;
  let selectedAnswer = null;
  let locked = false;
  let score = 0;
  let answers = [];

  function readBestScores() {
    try { return JSON.parse(localStorage.getItem("wordwise-best-scores") || "{}"); }
    catch { return {}; }
  }
  function showScreen(id) {
    screens.forEach((screen) => screen.classList.toggle("hidden", screen.id !== id));
  }
  function saveBestScore(levelId, value) {
    const best = readBestScores();
    if (value > (best[levelId] || 0)) {
      best[levelId] = value;
      try { localStorage.setItem("wordwise-best-scores", JSON.stringify(best)); }
      catch { /* Browser storage can be disabled; the quiz still works. */ }
    }
  }
  function renderLevels() {
    const list = $("level-list");
    const best = readBestScores();
    list.innerHTML = levels.map((level) =>
      '<button class="level-card level-' + level.color + '" type="button" data-level="' + level.id + '" aria-label="ເລີ່ມຝຶກລະດັບ ' + level.name + ', ' + level.cefr + '">' +
        '<span class="level-head"><span class="level-icon" aria-hidden="true">' + level.icon + '</span><span class="level-tag">' + level.label + '</span></span>' +
        '<span class="level-title">' + level.name + '</span><span class="level-description">' + level.description + '</span>' +
        '<span class="level-bottom"><span>' + level.cefr + ' · ' + level.questions.length + ' ຄຳຖາມ</span><span class="best-score">' + (best[level.id] ? 'ຄະແນນດີສຸດ ' + best[level.id] + '/' + level.questions.length : 'ເລີ່ມຝຶກ →') + '</span></span></button>'
    ).join("");
    list.querySelectorAll("[data-level]").forEach((button) => button.addEventListener("click", () => startQuiz(button.dataset.level)));
  }
  function startQuiz(levelId) {
    currentLevel = levels.find((level) => level.id === levelId);
    if (!currentLevel) return;
    questionIndex = 0;
    selectedAnswer = null;
    locked = false;
    score = 0;
    answers = [];
    $("quiz-level-title").textContent = currentLevel.name + " · " + currentLevel.cefr;
    showScreen("quiz-screen");
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function renderQuestion() {
    const question = currentLevel.questions[questionIndex];
    selectedAnswer = null;
    locked = false;
    const count = questionIndex + 1;
    const percent = Math.round((count / currentLevel.questions.length) * 100);
    $("question-count").textContent = "ຄຳຖາມ " + count + "/" + currentLevel.questions.length;
    $("progress-percent").textContent = percent + "%";
    $("progress-bar").style.width = percent + "%";
    $("score-label").textContent = score + " ຄະແນນ";
    $("question-tag").textContent = question.topic;
    $("question-text").textContent = question.prompt;
    $("feedback").className = "feedback-box mt-5 hidden rounded-2xl p-4";
    $("feedback").textContent = "";
    $("next-button").disabled = true;
    $("next-button").innerHTML = 'ກວດຄຳຕອບ <span aria-hidden="true">→</span>';
    $("answer-list").innerHTML = question.choices.map((choice, index) =>
      '<button class="answer-option" type="button" data-answer="' + index + '" aria-pressed="false"><span class="answer-letter">' + letters[index] + '</span><span>' + choice + '</span></button>'
    ).join("");
    $("answer-list").querySelectorAll("[data-answer]").forEach((button) => button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer))));
  }
  function selectAnswer(index) {
    if (locked) return;
    selectedAnswer = index;
    $("answer-list").querySelectorAll("[data-answer]").forEach((button) => {
      const selected = Number(button.dataset.answer) === index;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    $("next-button").disabled = false;
  }
  function checkAnswer() {
    if (!locked) {
      if (selectedAnswer === null) return;
      locked = true;
      const question = currentLevel.questions[questionIndex];
      const correct = selectedAnswer === question.answer;
      if (correct) score += 1;
      answers.push({ selected: selectedAnswer, correct: correct });
      $("answer-list").querySelectorAll("[data-answer]").forEach((button) => {
        const answer = Number(button.dataset.answer);
        button.disabled = true;
        if (answer === question.answer) button.classList.add("correct");
        else if (answer === selectedAnswer) button.classList.add("incorrect");
      });
      const feedback = $("feedback");
      feedback.classList.remove("hidden");
      feedback.classList.add(correct ? "is-correct" : "is-wrong");
      feedback.innerHTML = "<strong>" + (correct ? "ຖືກຕ້ອງແລ້ວ! ✨" : "ຍັງບໍ່ຖືກ, ລອງຕໍ່ໄປເດີ!") + "</strong><br>" + question.explain;
      $("score-label").textContent = score + " ຄະແນນ";
      $("next-button").innerHTML = (questionIndex === currentLevel.questions.length - 1 ? "ເບິ່ງຜົນຄະແນນ" : "ຄຳຖາມຕໍ່ໄປ") + ' <span aria-hidden="true">→</span>';
      $("next-button").focus();
      return;
    }
    if (questionIndex < currentLevel.questions.length - 1) {
      questionIndex += 1;
      renderQuestion();
    } else showResults();
  }
  function showResults() {
    saveBestScore(currentLevel.id, score);
    const total = currentLevel.questions.length;
    const percent = Math.round((score / total) * 100);
    $("result-score").textContent = score + "/" + total;
    $("result-percent").textContent = percent + "%";
    let title = "ເຮັດໄດ້ດີ!";
    let copy = "ທຸກຄຳຖາມເປັນໂອກາດໃຫ້ຮຽນຮູ້. ຝຶກຕໍ່ໄປແລ້ວຈະເກັ່ງຂຶ້ນອີກ.";
    let emoji = "🌟";
    if (percent === 100) { title = "ສຸດຍອດຫຼາຍ!"; copy = "ຕອບຖືກທຸກຂໍ້. ມື້ນີ້ທ່ານເຮັດໄດ້ດີຫຼາຍ."; emoji = "🏆"; }
    else if (percent >= 67) { title = "ທ່ານກຳລັງກ້າວໜ້າດີ!"; copy = "ທ່ານເຂົ້າໃຈລະດັບນີ້ໄດ້ດີແລ້ວ. ທົບທວນຂໍ້ທີ່ຍັງໃໝ່ ແລ້ວຝຶກຕໍ່ໄປ."; emoji = "🎉"; }
    else if (percent < 34) { title = "ເລີ່ມໄດ້ດີ — ຝຶກຕໍ່ໄປເດີ!"; copy = "ການຮຽນຕ້ອງອາໄສການຝຶກ. ອ່ານຄຳອະທິບາຍ ແລ້ວລອງອີກຄັ້ງເມື່ອພ້ອມ."; emoji = "🌱"; }
    $("result-title").textContent = title;
    $("result-copy").textContent = copy;
    $("result-emoji").textContent = emoji;
    const missed = currentLevel.questions.map((question, index) => ({ question: question, answer: answers[index] })).filter((entry) => !entry.answer || !entry.answer.correct);
    $("review-section").classList.toggle("hidden", missed.length === 0);
    $("review-list").innerHTML = missed.map((entry) => {
      const q = entry.question;
      const picked = entry.answer ? q.choices[entry.answer.selected] : "ບໍ່ໄດ້ຕອບ";
      return '<article class="review-card"><h3 class="font-bold">' + q.prompt + '</h3><p class="review-answer mt-2">ຄຳຕອບຂອງທ່ານ: ' + picked + '</p><p class="review-correct mt-1">ຄຳຕອບທີ່ຖືກ: ' + q.choices[q.answer] + '</p><p class="mt-2 text-sm leading-6 text-slate-500">' + q.explain + '</p></article>';
    }).join("");
    showScreen("result-screen");
    renderLevels();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $("next-button").addEventListener("click", checkAnswer);
  $("back-home").addEventListener("click", () => { showScreen("home-screen"); renderLevels(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  $("result-home").addEventListener("click", () => { showScreen("home-screen"); renderLevels(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  $("retry-button").addEventListener("click", () => startQuiz(currentLevel.id));
  document.addEventListener("keydown", (event) => {
    if ($("quiz-screen").classList.contains("hidden")) return;
    if (/^[1-4]$/.test(event.key) && !locked) selectAnswer(Number(event.key) - 1);
  });
  $("year").textContent = new Date().getFullYear();
  renderLevels();
})();
