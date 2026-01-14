export const ui = {
  form: document.getElementById("guessForm"),
  input: document.getElementById("guessInput"),
  resetBtn: document.getElementById("resetBtn"),
  message: document.getElementById("message"),
  attempts: document.getElementById("attempts"),
};

export function setMessage(text = "", type = "") {
  ui.message.textContent = text;
  ui.message.className = `message ${type}`;
}

export function updateAttempts(value) {
  ui.attempts.textContent = value;
}
