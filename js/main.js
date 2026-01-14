import { MIN, MAX } from "./utils.js";
import { createGameState } from "./gameState.js";
import { ui, setMessage, updateAttempts } from "./ui.js";

let state = createGameState();
let sounds = null;

/* =====================
   EVENTOS
===================== */

ui.form.addEventListener("submit", handleGuess);
ui.resetBtn.addEventListener("click", resetGame);

/* =====================
   ÁUDIO (CRIA APÓS INTERAÇÃO)
===================== */

function initSounds() {
  if (sounds) return;

  sounds = {
    click: new Audio("sounds/click.mp3"),
    correct: new Audio("sounds/correct.mp3"),
    wrong: new Audio("sounds/wrong.mp3"),
  };

  Object.values(sounds).forEach(sound => {
    sound.volume = 0.6;
  });
}

function playSound(name) {
  if (!sounds || !sounds[name]) return;
  sounds[name].currentTime = 0;
  sounds[name].play();
}

/* =====================
   LÓGICA PRINCIPAL
===================== */

function handleGuess(event) {
  event.preventDefault(); // ENTER FUNCIONA PC + CELULAR

  initSounds();           // 🔑 PRIMEIRA INTERAÇÃO
  playSound("click");

  if (state.over) return;

  const guess = Number(ui.input.value);

  if (!guess || guess < MIN || guess > MAX) {
    setMessage("Número inválido", "error");
    playSound("wrong");
    return;
  }

  state.attempts++;
  updateAttempts(state.attempts);

  if (guess === state.secret) {
    setMessage("🎉 Acertou!", "success");
    playSound("correct");
    state.over = true;
    return;
  }

  setMessage(
    guess > state.secret ? "🔼 Muito alto" : "🔽 Muito baixo",
    guess > state.secret ? "high" : "low"
  );

  playSound("wrong");
  ui.input.value = "";
  ui.input.focus();
}

function resetGame() {
  initSounds();
  playSound("click");

  state = createGameState();
  updateAttempts(0);
  setMessage("");
  ui.input.value = "";
  ui.input.focus();
}
