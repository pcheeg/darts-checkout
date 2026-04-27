const ranges = {
  easy: { min: 40, max: 80, label: "Easy · 40–80" },
  medium: { min: 81, max: 120, label: "Medium · 81–120" },
  hard: { min: 121, max: 170, label: "Hard · 121–170" }
};

const checkoutRoutes = {
  40: "D20", 41: "9 · D16", 42: "10 · D16", 43: "11 · D16", 44: "12 · D16",
  45: "13 · D16", 46: "14 · D16", 47: "15 · D16", 48: "16 · D16", 49: "17 · D16",
  50: "18 · D16", 51: "19 · D16", 52: "20 · D16", 53: "13 · D20", 54: "14 · D20",
  55: "15 · D20", 56: "16 · D20", 57: "17 · D20", 58: "18 · D20", 59: "19 · D20",
  60: "20 · D20", 61: "T15 · D8", 62: "T10 · D16", 63: "T13 · D12", 64: "T16 · D8",
  65: "T19 · D4", 66: "T10 · D18", 67: "T17 · D8", 68: "T20 · D4", 69: "T19 · D6",
  70: "T18 · D8", 71: "T13 · D16", 72: "T16 · D12", 73: "T19 · D8", 74: "T14 · D16",
  75: "T17 · D12", 76: "T20 · D8", 77: "T19 · D10", 78: "T18 · D12", 79: "T19 · D11",
  80: "T20 · D10", 81: "T19 · D12", 82: "BULL · D16", 83: "T17 · D16", 84: "T20 · D12",
  85: "T15 · D20", 86: "T18 · D16", 87: "T17 · D18", 88: "T20 · D14", 89: "T19 · D16",
  90: "T18 · D18", 91: "T17 · D20", 92: "T20 · D16", 93: "T19 · D18", 94: "T18 · D20",
  95: "T19 · D19", 96: "T20 · D18", 97: "T19 · D20", 98: "T20 · D19", 99: "T19 · 10 · D16",
  100: "T20 · D20", 101: "T17 · BULL", 102: "T20 · 10 · D16", 103: "T19 · 10 · D18",
  104: "T18 · BULL", 105: "T19 · 16 · D16", 106: "T20 · 10 · D18", 107: "T19 · BULL",
  108: "T20 · 16 · D16", 109: "T19 · 20 · D16", 110: "T20 · 18 · D16", 111: "T19 · 14 · D20",
  112: "T20 · 20 · D16", 113: "T19 · 16 · D20", 114: "T20 · 14 · D20", 115: "T19 · 18 · D20",
  116: "T20 · 16 · D20", 117: "T20 · 17 · D20", 118: "T20 · 18 · D20", 119: "T19 · T12 · D13",
  120: "T20 · 20 · D20", 121: "T20 · T11 · D14", 122: "T18 · T18 · D7", 123: "T19 · T16 · D9",
  124: "T20 · T16 · D8", 125: "25 · T20 · D20", 126: "T19 · T19 · D6", 127: "T20 · T17 · D8",
  128: "T18 · T18 · D10", 129: "T19 · T16 · D12", 130: "T20 · T20 · D5", 131: "T20 · T13 · D16",
  132: "BULL · BULL · D16", 133: "T20 · T19 · D8", 134: "T20 · T14 · D16", 135: "BULL · T15 · D20",
  136: "T20 · T20 · D8", 137: "T20 · T19 · D10", 138: "T20 · T18 · D12", 139: "T19 · T14 · D20",
  140: "T20 · T20 · D10", 141: "T20 · T19 · D12", 142: "T20 · T14 · D20", 143: "T20 · T17 · D16",
  144: "T20 · T20 · D12", 145: "T20 · T15 · D20", 146: "T20 · T18 · D16", 147: "T20 · T17 · D18",
  148: "T20 · T20 · D14", 149: "T20 · T19 · D16", 150: "T20 · T18 · D18", 151: "T20 · T17 · D20",
  152: "T20 · T20 · D16", 153: "T20 · T19 · D18", 154: "T20 · T18 · D20", 155: "T20 · T19 · D19",
  156: "T20 · T20 · D18", 157: "T20 · T19 · D20", 158: "T20 · T20 · D19", 160: "T20 · T20 · D20",
  161: "T20 · T17 · BULL", 164: "T20 · T18 · BULL", 167: "T20 · T19 · BULL", 170: "T20 · T20 · BULL"
};

const bogeyNumbers = new Set([159, 162, 163, 165, 166, 168, 169]);

let currentLevel = localStorage.getItem("dartsDifficulty") || "easy";
let currentScore = null;
let stats = JSON.parse(localStorage.getItem("dartsStats") || '{"attempts":0,"successes":0,"streak":0}');

const els = {
  score: document.getElementById("score"),
  rangeLabel: document.getElementById("rangeLabel"),
  route: document.getElementById("route"),
  routeNote: document.getElementById("routeNote"),
  attempts: document.getElementById("attempts"),
  successes: document.getElementById("successes"),
  successRate: document.getElementById("successRate"),
  streak: document.getElementById("streak"),
  nextBtn: document.getElementById("nextBtn"),
  hitBtn: document.getElementById("hitBtn"),
  missBtn: document.getElementById("missBtn"),
  resetBtn: document.getElementById("resetBtn"),
  difficultyBtns: document.querySelectorAll(".difficulty")
};

function saveStats() {
  localStorage.setItem("dartsStats", JSON.stringify(stats));
}

function updateStats() {
  const rate = stats.attempts ? Math.round((stats.successes / stats.attempts) * 100) : 0;
  els.attempts.textContent = stats.attempts;
  els.successes.textContent = stats.successes;
  els.successRate.textContent = `${rate}%`;
  els.streak.textContent = stats.streak;
}

function randomCheckout() {
  const range = ranges[currentLevel];
  let score;
  do {
    score = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
  } while (bogeyNumbers.has(score));
  return score;
}

function nextCheckout() {
  currentScore = randomCheckout();
  els.score.textContent = currentScore;
  els.rangeLabel.textContent = ranges[currentLevel].label;
  els.route.textContent = checkoutRoutes[currentScore] || "No standard checkout";
  els.routeNote.textContent = "Throw the route, then tap Hit or Miss.";
}

function recordResult(didHit) {
  if (!currentScore) nextCheckout();
  stats.attempts += 1;
  if (didHit) {
    stats.successes += 1;
    stats.streak += 1;
  } else {
    stats.streak = 0;
  }
  saveStats();
  updateStats();
  nextCheckout();
}

function setDifficulty(level) {
  currentLevel = level;
  localStorage.setItem("dartsDifficulty", level);
  els.difficultyBtns.forEach(btn => btn.classList.toggle("active", btn.dataset.level === level));
  nextCheckout();
}

els.nextBtn.addEventListener("click", nextCheckout);
els.hitBtn.addEventListener("click", () => recordResult(true));
els.missBtn.addEventListener("click", () => recordResult(false));
els.resetBtn.addEventListener("click", () => {
  if (confirm("Reset all practice stats?")) {
    stats = { attempts: 0, successes: 0, streak: 0 };
    saveStats();
    updateStats();
  }
});

els.difficultyBtns.forEach(btn => {
  btn.addEventListener("click", () => setDifficulty(btn.dataset.level));
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
}

setDifficulty(currentLevel);
updateStats();
