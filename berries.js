// Berry Catch: run left and right to catch falling berries, and dodge the rocks.

const GAME_SECONDS = 45;
const LIVES = 3;
// How fast Pikachu runs, in pixels a second.
const RUN_SPEED = 480;
// How far above the bottom of the arena Pikachu stands, in pixels.
const GROUND = 18;

// What can fall. "points" is what a catch is worth. A rock costs a life instead.
const FALLING = {
  berry: { piece: "berry", points: 1 },
  goldBerry: { piece: "goldBerry", points: 3 },
  rock: { piece: "fallingRock", points: 0 },
};

const arena = document.querySelector("#arena");
const catcher = document.querySelector("#catcher");
const berryHud = document.querySelector("#berry-hud");
const startGameButton = document.querySelector("#start-game");

setPicture(document.querySelector("#arena-hills"), "hills");
setPicture(document.querySelector("#arena-grass"), "grassGround");

// Everything about the game being played right now, or null between games.
let play = null;
const keys = { left: false, right: false };

// ---------- Sounds ----------

// A low bump for when a rock hits Pikachu.
function playThud() {
  const context = getTextSound();
  if (context.state !== "running") {
    return;
  }
  const start = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(140, start);
  oscillator.frequency.exponentialRampToValueAtTime(50, start + 0.25);
  gain.gain.setValueAtTime(0.08, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + 0.25);
}

// ---------- Falling things ----------

// Rocks and gold berries get more common the longer you play.
function pickFalling(elapsed) {
  const roll = Math.random();
  const rockChance = Math.min(0.2 + elapsed * 0.004, 0.38);
  if (roll < rockChance) {
    return FALLING.rock;
  }
  if (roll < rockChance + 0.09) {
    return FALLING.goldBerry;
  }
  return FALLING.berry;
}

function dropSomething() {
  const kind = pickFalling(play.elapsed);
  const { pixels } = SCENERY[kind.piece];
  const element = document.createElement("div");
  element.className = "falling-thing";
  setPicture(element, kind.piece);
  element.style.width = artPixels(pixels[0].length);
  element.style.height = artPixels(pixels.length);
  arena.append(element);

  const width = element.offsetWidth;
  const height = element.offsetHeight;
  play.falling.push({
    kind,
    element,
    width,
    height,
    x: width / 2 + Math.random() * (arena.clientWidth - width),
    y: -height,
    // It falls faster as the game goes on.
    speed: 150 + play.elapsed * 4 + Math.random() * 60,
  });
}

// A little "+1" that floats up where a berry was caught.
function showPoints(text, x, y) {
  const pop = document.createElement("span");
  pop.className = "score-pop";
  pop.textContent = text;
  pop.style.left = `${x}px`;
  pop.style.top = `${y}px`;
  arena.append(pop);
  setTimeout(() => pop.remove(), 700);
}

function catchThing(thing) {
  if (thing.kind === FALLING.rock) {
    play.lives -= 1;
    playThud();
    catcher.classList.remove("hurt");
    // Reading the width restarts the blink, even if it was already blinking.
    void catcher.offsetWidth;
    catcher.classList.add("hurt");
  } else {
    play.score += thing.kind.points;
    playBlip(thing.kind.points > 1 ? 1500 : 1150);
    showPoints(`+${thing.kind.points}`, thing.x, thing.y);
  }
}

// ---------- The game loop ----------

function showHud() {
  const hearts = "♥".repeat(play.lives) + "♡".repeat(LIVES - play.lives);
  berryHud.textContent = `Score: ${play.score}   Lives: ${hearts}   Time: ${Math.ceil(play.timeLeft)}`;
}

function movePikachu(seconds) {
  const direction = Number(keys.right) - Number(keys.left);
  if (direction !== 0) {
    play.x += direction * RUN_SPEED * seconds;
    play.target = null;
  } else if (play.target !== null) {
    // Run toward the pointer, a little faster than with the keys.
    const distance = play.target - play.x;
    const step = Math.min(Math.abs(distance), RUN_SPEED * 1.6 * seconds);
    play.x += Math.sign(distance) * step;
  }
  const half = play.catcherWidth / 2;
  play.x = Math.min(Math.max(play.x, half), arena.clientWidth - half);
  catcher.style.transform = `translateX(${play.x - half}px)`;
}

function moveFalling(seconds) {
  const floor = arena.clientHeight - GROUND;
  // Pikachu's sprite has empty space around it, so only the middle part catches.
  const catchTop = floor - play.catcherHeight * 0.75;
  const reach = play.catcherWidth * 0.35;

  play.falling = play.falling.filter((thing) => {
    thing.y += thing.speed * seconds;
    thing.element.style.transform = `translate(${thing.x - thing.width / 2}px, ${thing.y}px)`;

    const bottom = thing.y + thing.height;
    const touching = bottom >= catchTop && thing.y < floor && Math.abs(thing.x - play.x) < reach + thing.width / 2;
    if (touching) {
      catchThing(thing);
      thing.element.remove();
      return false;
    }
    // It hit the grass, so it is gone.
    if (bottom >= floor + thing.height / 2) {
      thing.element.remove();
      return false;
    }
    return true;
  });
}

function step(now) {
  if (!play) {
    return;
  }
  // If the tab was hidden for a while, do not jump ahead all at once.
  const seconds = Math.min((now - play.lastTime) / 1000, 0.05);
  play.lastTime = now;
  play.elapsed += seconds;
  play.timeLeft -= seconds;

  movePikachu(seconds);

  play.untilNextDrop -= seconds;
  if (play.untilNextDrop <= 0) {
    dropSomething();
    // Things fall more often as the game goes on.
    play.untilNextDrop = Math.max(0.35, 0.9 - play.elapsed * 0.012) * (0.7 + Math.random() * 0.6);
  }

  moveFalling(seconds);
  showHud();

  if (play.lives <= 0) {
    endGame("Ouch! Out of lives!");
  } else if (play.timeLeft <= 0) {
    endGame("Time's up!");
  } else {
    requestAnimationFrame(step);
  }
}

function startGame() {
  arena.querySelectorAll(".falling-thing, .score-pop").forEach((element) => element.remove());
  play = {
    score: 0,
    lives: LIVES,
    timeLeft: GAME_SECONDS,
    elapsed: 0,
    falling: [],
    x: arena.clientWidth / 2,
    target: null,
    untilNextDrop: 0.6,
    lastTime: performance.now(),
    catcherWidth: catcher.offsetWidth,
    catcherHeight: catcher.offsetHeight,
  };
  startGameButton.hidden = true;
  message.classList.add("out-of-the-way");
  showHud();
  requestAnimationFrame(step);
}

function endGame(title) {
  const score = play.score;
  play = null;
  startGameButton.hidden = false;
  startGameButton.textContent = "Play again";
  message.classList.remove("out-of-the-way");
  showMessage(`You scored ${score} points!`);
  showResults(title, score);
}

// ---------- Controls ----------

const KEY_DIRECTIONS = { ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right" };

document.addEventListener("keydown", (event) => {
  const direction = KEY_DIRECTIONS[event.key];
  if (play && direction) {
    keys[direction] = true;
    // Stop the arrow keys from scrolling the page while you play.
    event.preventDefault();
  }
});

document.addEventListener("keyup", (event) => {
  const direction = KEY_DIRECTIONS[event.key];
  if (direction) {
    keys[direction] = false;
  }
});

// Letting go of a key in another window would leave Pikachu running forever.
window.addEventListener("blur", () => {
  keys.left = false;
  keys.right = false;
});

// A mouse or a finger: Pikachu runs to where you point.
function pointAt(event) {
  if (play) {
    play.target = event.clientX - arena.getBoundingClientRect().left;
  }
}

arena.addEventListener("pointermove", pointAt);
arena.addEventListener("pointerdown", pointAt);

// Between games, Pikachu waits in the middle.
function centerPikachu() {
  if (!play) {
    catcher.style.transform = `translateX(${(arena.clientWidth - catcher.offsetWidth) / 2}px)`;
  }
}

centerPikachu();
window.addEventListener("resize", centerPikachu);

startGameButton.addEventListener("click", startGame);
playAgain = startGame;
