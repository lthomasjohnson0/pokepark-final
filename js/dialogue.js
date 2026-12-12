// Text boxes that type out messages. The zones and the story both use them.

const message = document.querySelector("#message");

// How long each letter takes, in milliseconds.
const LETTER_TIME = 30;

// ---------- Text sounds ----------
// A tiny "blip" while the letters appear, like the text boxes in old handheld
// games. The browser makes the sound itself, so there is nothing to download.

let textSound = null;

function getTextSound() {
  if (!textSound) {
    textSound = new AudioContext();
  }
  // Browsers keep sound paused until the player clicks or presses a key.
  if (textSound.state === "suspended") {
    textSound.resume();
  }
  return textSound;
}

// Wake the sound up on the first click or key, in case the first message
// appeared before the player touched anything.
window.addEventListener("pointerdown", getTextSound, { once: true });
window.addEventListener("keydown", getTextSound, { once: true });

// A higher pitch sounds like a higher voice.
function playBlip(pitch) {
  const context = getTextSound();
  if (context.state !== "running") {
    return;
  }
  const start = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "square";
  // A slightly different pitch each time keeps it from sounding like a buzz.
  oscillator.frequency.value = pitch + Math.random() * 120;
  gain.gain.setValueAtTime(0.04, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + 0.04);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + 0.04);
}

// Only letters and numbers blip, and only every other one, so it is not too busy.
function shouldBlip(letter, place) {
  return place % 2 === 0 && /[\p{L}\p{N}]/u.test(letter);
}

// ---------- Typing ----------

// Makes a text box that can type. "box" gets the "finished" class when the words
// are done. "typed" shows the letters, and "spoken" holds the whole sentence
// for screen readers. "pitch" is how high its voice is.
function makeTextBox(box, typed, spoken, pitch) {
  let typingTimer = null;

  // Types the text one letter at a time. Pass false to show it all at once.
  function show(text, typeItOut = true) {
    // Stop typing the last message, if it was not finished.
    clearInterval(typingTimer);
    box.classList.remove("finished");
    spoken.textContent = text;

    let lettersShown = typeItOut ? 0 : text.length;
    function showLetters() {
      typed.textContent = text.slice(0, lettersShown);
      if (typeItOut && lettersShown > 0 && shouldBlip(text[lettersShown - 1], lettersShown)) {
        playBlip(pitch);
      }
      if (lettersShown >= text.length) {
        clearInterval(typingTimer);
        // This class turns on the blinking arrow.
        box.classList.add("finished");
      }
      lettersShown += 1;
    }

    typingTimer = setInterval(showLetters, LETTER_TIME);
    showLetters();
  }

  function isFinished() {
    return box.classList.contains("finished");
  }

  return { show, isFinished };
}

// The main message box at the top of the scene.
const mainTextBox = makeTextBox(
  message,
  document.querySelector("#typed-message"),
  document.querySelector("#spoken-message"),
  820,
);

function showMessage(text, typeItOut = true) {
  mainTextBox.show(text, typeItOut);
}

function isMessageFinished() {
  return mainTextBox.isFinished();
}
