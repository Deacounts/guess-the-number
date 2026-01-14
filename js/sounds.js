const soundFiles = {
  correct: "sounds/correct.mp3",
  wrong: "sounds/wrong.mp3",
  click: "sounds/click.mp3",
};

const sounds = {};

export function initSounds() {
  Object.keys(soundFiles).forEach((key) => {
    sounds[key] = new Audio(soundFiles[key]);
    sounds[key].volume = 0.6;
  });
}

export function playSound(name) {
  const sound = sounds[name];
  if (!sound) return;

  sound.currentTime = 0;
  sound.play().catch(() => {});
}
