const LEVELS = [
  { name: "Warm-up", description: "Easy patterns", seconds: 45, puzzles: [
    { type: "choice", category: "NUMBER LOGIC", icon: "∑", question: "What number comes next?", hint: "2, 4, 6, 8, ...", options: ["9", "10", "12", "14"], answer: "10", points: 10 },
    { type: "choice", category: "QUICK MATH", icon: "＋", question: "What is 7 + 5 × 2?", hint: "Remember the order of operations.", options: ["24", "17", "19", "30"], answer: "17", points: 10 },
    { type: "choice", category: "ODD ONE OUT", icon: "◇", question: "Which one does not belong?", hint: "Think about the number properties.", options: ["9", "16", "25", "27"], answer: "27", points: 10 }
  ]},
  { name: "Pattern Seeker", description: "Spot the pattern", seconds: 40, puzzles: [
    { type: "choice", category: "NUMBER LOGIC", icon: "⌁", question: "Find the next number.", hint: "3, 6, 12, 24, ...", options: ["30", "36", "48", "42"], answer: "48", points: 15 },
    { type: "choice", category: "WORD LOGIC", icon: "A↔Z", question: "If CAT becomes DBU, what does DOG become?", hint: "Each letter moves one step forward in the alphabet.", options: ["EPH", "EOG", "FPH", "DPH"], answer: "EPH", points: 15 },
    { type: "input", category: "QUICK MATH", icon: "×", question: "What is 12 squared?", hint: "12 × 12 = ?", answer: "144", points: 15 }
  ]},
  { name: "Logic Explorer", description: "Think sideways", seconds: 35, puzzles: [
    { type: "choice", category: "NUMBER LOGIC", icon: "∑", question: "What comes next?", hint: "1, 1, 2, 3, 5, 8, ...", options: ["11", "12", "13", "15"], answer: "13", points: 20 },
    { type: "choice", category: "LOGIC", icon: "◉", question: "All Bloops are Razzies. All Razzies are Lazzies. Are all Bloops Lazzies?", hint: "Follow the statements carefully.", options: ["Yes", "No", "Cannot tell"], answer: "Yes", points: 20 },
    { type: "input", category: "QUICK MATH", icon: "÷", question: "Half of 80, plus 10, equals what?", hint: "Do the half first.", answer: "50", points: 20 }
  ]},
  { name: "Mind Bender", description: "Connect the clues", seconds: 30, puzzles: [
    { type: "choice", category: "NUMBER LOGIC", icon: "⌁", question: "Find the missing number.", hint: "2, 6, 12, 20, 30, ...", options: ["36", "40", "42", "44"], answer: "42", points: 25 },
    { type: "choice", category: "WORD LOGIC", icon: "Aa", question: "Rearrange LISTEN to make a word.", hint: "It means quiet.", options: ["SILENT", "ENLISTS", "TINSEL", "INLETS"], answer: "SILENT", points: 25 },
    { type: "input", category: "QUICK MATH", icon: "％", question: "What is 15% of 200?", hint: "10% is 20 and 5% is 10.", answer: "30", points: 25 }
  ]},
  { name: "Genius Mode", description: "Master challenge", seconds: 25, puzzles: [
    { type: "choice", category: "NUMBER LOGIC", icon: "∑", question: "What comes next?", hint: "2, 3, 5, 9, 17, ...", options: ["25", "31", "33", "34"], answer: "33", points: 30 },
    { type: "choice", category: "LOGIC", icon: "◈", question: "A clock shows 3:15. What is the smaller angle between its hands?", hint: "The minute hand is at 90°. The hour hand has moved a quarter of the way from 3 to 4.", options: ["0°", "7.5°", "15°", "22.5°"], answer: "7.5°", points: 30 },
    { type: "input", category: "QUICK MATH", icon: "√", question: "What is the square root of 225?", hint: "Which number multiplied by itself equals 225?", answer: "15", points: 30 }
  ]}
];

const $ = (id) => document.getElementById(id);
let levelIndex = 0, puzzleIndex = 0, score = 0, streak = 0, secondsLeft = 45;
let timerId = null, selectedAnswer = null, answered = false, gameFinished = false;
let completedLevels = new Set();

function currentPuzzle() { return LEVELS[levelIndex].puzzles[puzzleIndex]; }

function startGame() {
  clearInterval(timerId);
  levelIndex = 0; puzzleIndex = 0; score = 0; streak = 0; secondsLeft = LEVELS[0].seconds;
  selectedAnswer = null; answered = false; gameFinished = false; completedLevels = new Set();
  $("game-content").classList.remove("hidden");
  $("end-screen").classList.add("hidden");
  $("score").textContent = "0";
  $("streak").innerHTML = '0 <span class="streak-flame">✦</span>';
  renderLevels();
  renderPuzzle();
  startTimer();
}

function renderLevels() {
  $("level-list").innerHTML = LEVELS.map((level, i) => {
    const state = completedLevels.has(i) ? "done" : i === levelIndex && !gameFinished ? "active" : "";
    const marker = completedLevels.has(i) ? "✓" : i + 1;
    return `<div class="level-item ${state}">
      <span class="level-bubble">${marker}</span>
      <span><strong>${level.name}</strong><span class="level-description">${level.description}</span></span>
    </div>`;
  }).join("");
  $("level").innerHTML = `${Math.min(levelIndex + 1, 5)}<span class="out-of"> / 5</span>`;
  $("level-name").textContent = LEVELS[Math.min(levelIndex, 4)].name;
}

function renderPuzzle() {
  const puzzle = currentPuzzle();
  selectedAnswer = null; answered = false;
  $("category").textContent = puzzle.category;
  $("category-icon").textContent = puzzle.icon;
  $("puzzle-symbol").textContent = puzzle.icon;
  $("question").textContent = puzzle.question;
  $("question-hint").textContent = puzzle.hint;
  $("question-count").textContent = `QUESTION ${puzzleIndex + 1} / ${LEVELS[levelIndex].puzzles.length}`;
  $("progress-fill").style.width = `${((puzzleIndex) / LEVELS[levelIndex].puzzles.length) * 100}%`;
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("submit-btn").innerHTML = 'Check answer <span>→</span>';
  $("submit-btn").disabled = false;
  $("answer-area").innerHTML = "";

  if (puzzle.type === "choice") {
    puzzle.options.forEach(option => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-option";
      button.textContent = option;
      button.addEventListener("click", () => {
        if (answered) return;
        selectedAnswer = option;
        document.querySelectorAll(".answer-option").forEach(el => el.classList.remove("selected"));
        button.classList.add("selected");
      });
      $("answer-area").appendChild(button);
    });
  } else {
    const input = document.createElement("input");
    input.className = "answer-input";
    input.id = "answer-input";
    input.type = "text";
    input.inputMode = "decimal";
    input.autocomplete = "off";
    input.placeholder = "Type your answer...";
    input.setAttribute("aria-label", "Your answer");
    input.addEventListener("keydown", e => { if (e.key === "Enter") submitAnswer(); });
    $("answer-area").appendChild(input);
    setTimeout(() => input.focus(), 50);
  }
  renderLevels();
}

function startTimer() {
  clearInterval(timerId);
  secondsLeft = LEVELS[levelIndex].seconds;
  updateTimer();
  timerId = setInterval(() => {
    if (gameFinished || answered) return;
    secondsLeft--;
    updateTimer();
    if (secondsLeft <= 0) {
      clearInterval(timerId);
      $("feedback").textContent = `Time's up! The answer was ${currentPuzzle().answer}.`;
      $("feedback").className = "feedback error";
      answered = true;
      streak = 0; updateStats();
      $("submit-btn").textContent = "Next puzzle →";
      $("submit-btn").disabled = false;
    }
  }, 1000);
}

function updateTimer() {
  $("timer").innerHTML = `${secondsLeft}<span class="seconds">s</span>`;
  $("timer").style.color = secondsLeft <= 8 ? "#ff9eab" : "";
}

function updateStats() {
  $("score").textContent = score;
  $("streak").innerHTML = `${streak} <span class="streak-flame">✦</span>`;
}

function getAnswer() {
  const puzzle = currentPuzzle();
  if (puzzle.type === "input") return ($("answer-input")?.value || "").trim();
  return selectedAnswer;
}

function submitAnswer() {
  if (gameFinished) return;
  if (answered) { nextPuzzle(); return; }

  const given = getAnswer();
  if (given === null || given === "") {
    $("feedback").textContent = "Choose or enter an answer first.";
    $("feedback").className = "feedback error";
    return;
  }

  const puzzle = currentPuzzle();
  const correct = String(given).trim().toLowerCase() === String(puzzle.answer).trim().toLowerCase();
  answered = true;
  clearInterval(timerId);

  if (correct) {
    const earned = puzzle.points + Math.max(0, Math.floor(secondsLeft / 5));
    score += earned; streak++;
    $("feedback").textContent = `Correct! +${earned} points. Your brain is on fire!`;
    $("feedback").className = "feedback";
    if (streak > 0 && streak % 3 === 0) celebrate();
    const chosen = document.querySelector(".answer-option.selected");
    if (chosen) chosen.classList.add("correct");
    else $("answer-area").classList.add("correct");
  } else {
    streak = 0;
    $("feedback").textContent = `Not quite! The correct answer is ${puzzle.answer}.`;
    $("feedback").className = "feedback error";
    const chosen = document.querySelector(".answer-option.selected");
    if (chosen) chosen.classList.add("wrong");
    $("game-content").classList.add("shake");
    setTimeout(() => $("game-content").classList.remove("shake"), 400);
  }

  updateStats();
  $("progress-fill").style.width = `${((puzzleIndex + 1) / LEVELS[levelIndex].puzzles.length) * 100}%`;
  $("submit-btn").innerHTML = puzzleIndex === LEVELS[levelIndex].puzzles.length - 1 && levelIndex === LEVELS.length - 1
    ? 'See results <span>→</span>' : 'Next puzzle <span>→</span>';
}

function nextPuzzle() {
  if (gameFinished) return;
  if (puzzleIndex < LEVELS[levelIndex].puzzles.length - 1) {
    puzzleIndex++;
    renderPuzzle();
    startTimer();
    return;
  }

  completedLevels.add(levelIndex);
  if (levelIndex < LEVELS.length - 1) {
    levelIndex++;
    puzzleIndex = 0;
    renderPuzzle();
    startTimer();
    celebrate();
  } else {
    finishGame(true);
  }
}

function skipPuzzle() {
  if (gameFinished) return;
  clearInterval(timerId);
  if (!answered) {
    streak = 0;
    $("feedback").textContent = `Skipped. The answer was ${currentPuzzle().answer}.`;
    $("feedback").className = "feedback error";
    updateStats();
  }
  answered = true;
  $("submit-btn").innerHTML = 'Next puzzle <span>→</span>';
}

function finishGame(won) {
  clearInterval(timerId);
  gameFinished = true;
  $("game-content").classList.add("hidden");
  $("end-screen").classList.remove("hidden");
  $("end-icon").textContent = won ? "🏆" : "✨";
  $("end-title").textContent = won ? "You're a Brain Power Hero!" : "Great effort!";
  $("end-copy").textContent = `You scored ${score} points and reached level ${levelIndex + 1}. ${won ? "You cleared every level. Brilliant work!" : "Every puzzle is a chance to grow."}`;
  $("progress-fill").style.width = "100%";
  renderLevels();
  if (won) celebrate();
}

async function saveScore() {
  const name = $("player-name").value.trim() || "Player";
  $("save-btn").disabled = true;
  $("save-message").textContent = "Saving your score...";
  $("save-message").className = "feedback";
  try {
    const response = await fetch("/api/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ player: name, score, level: levelIndex + 1 })
    });
    if (!response.ok) throw new Error("Could not save score.");
    $("save-message").textContent = "Score saved! You're on the leaderboard if your score ranks in the top 10.";
    await loadLeaderboard();
  } catch (error) {
    $("save-message").textContent = "Could not save right now. Check that Flask is running and try again.";
    $("save-message").className = "feedback error";
  } finally {
    $("save-btn").disabled = false;
  }
}

async function loadLeaderboard() {
  try {
    const response = await fetch("/api/scores");
    const scores = await response.json();
    if (!scores.length) {
      $("leaderboard").innerHTML = '<p class="empty-leaderboard">Your name could be here.</p>';
      return;
    }
    $("leaderboard").innerHTML = scores.slice(0, 5).map((entry, i) =>
      `<div class="leader-row"><span class="leader-rank">${["①","②","③","④","⑤"][i]}</span><span>${escapeHtml(entry.player)}</span><span class="leader-points">${entry.score}</span></div>`
    ).join("");
  } catch {
    $("leaderboard").innerHTML = '<p class="empty-leaderboard">Start Flask to load scores.</p>';
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function celebrate() {
  const layer = $("confetti-layer");
  const colors = ["#7fe5ce", "#9b8cff", "#f5a1e5", "#ffd48a", "#ffffff"];
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * .45}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 2400);
  }
}

$("submit-btn").addEventListener("click", submitAnswer);
$("skip-btn").addEventListener("click", skipPuzzle);
$("restart-btn").addEventListener("click", startGame);
$("save-btn").addEventListener("click", saveScore);

startGame();
loadLeaderboard();
