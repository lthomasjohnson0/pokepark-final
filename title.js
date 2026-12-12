// The start screen: a meadow backdrop, Pokémon walking by, and title music.

// ---------- Meadow backdrop ----------

const titleClouds = document.querySelector("#title-clouds");

// Clouds drift across the sky at different heights and speeds.
for (let i = 0; i < 4; i += 1) {
  const cloud = document.createElement("div");
  cloud.className = "title-cloud";
  setPicture(cloud, "cloud");
  cloud.style.top = `${4 + i * 9}%`;
  cloud.style.animationDuration = `${40 + i * 12}s`;
  // A negative delay means it is already partway across when the page opens.
  cloud.style.animationDelay = `${i * -17}s`;
  titleClouds.append(cloud);
}

setPicture(document.querySelector("#title-hills"), "hills");
setPicture(document.querySelector("#title-grass"), "grassGround");

// ---------- Pokémon walking across the grass ----------

const WALKERS = 5;
const WALK_SECONDS = 30;

// Picks a few different Pokémon from all the zones.
function pickWalkers() {
  const everyone = [];
  Object.values(zones).forEach((zone) => {
    zone.pokemon.forEach((entry) => everyone.push(entry.id));
  });
  // Shuffle, then take the first few.
  for (let i = everyone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [everyone[i], everyone[j]] = [everyone[j], everyone[i]];
  }
  return everyone.slice(0, WALKERS);
}

async function startParade() {
  await zonesReady;
  const parade = document.querySelector("#title-parade");
  const allDetails = await Promise.all(pickWalkers().map(fetchPokemon));

  allDetails.forEach((details, i) => {
    const walker = document.createElement("img");
    walker.className = "title-walker";
    walker.src = getSprite(details);
    walker.alt = "";
    // Space them out evenly, so they never bump into each other.
    walker.style.animationDelay = `${(i / WALKERS) * -WALK_SECONDS}s`;
    walker.style.animationDuration = `${WALK_SECONDS}s, 600ms`;
    // Where they stand still, for people who ask for less motion.
    walker.style.setProperty("--rest", `${10 + i * (80 / (WALKERS - 1))}%`);
    parade.append(walker);
  });
}

startParade().catch((error) => console.error("Could not start the parade:", error));

// ---------- Title music ----------
// An original little tune, played by the browser itself. Nothing to download.

const MUSIC_KEY = "pokepark-music";
const BEAT = 60 / 132 / 2; // One eighth note, in seconds, at 132 beats a minute.

// "-" holds the note before it, and "." is a rest. Each line is one bar.
const MELODY = [
  "E5 G5 C6 - B5 C6 G5 -",
  "D5 G5 B5 - A5 B5 G5 -",
  "C5 E5 A5 - G5 A5 E5 -",
  "F5 - E5 - D5 - C5 -",
  "E5 G5 C6 - D6 C6 G5 E5",
  "F5 A5 C6 - A5 F5 A5 -",
  "G5 - A5 B5 D6 - B5 G5",
  "C6 - - - . G5 A5 B5",
];

// The bass jumps between the low and high root of each bar's chord.
const BASS = ["C3", "G2", "A2", "F2", "C3", "F2", "G2", "C3"];

const NOTE_STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// "A4" is 440 Hz. Every step up the keyboard is a little higher.
function noteToFrequency(note) {
  const steps = NOTE_STEPS[note[0]] + (Number(note.slice(1)) + 1) * 12;
  return 440 * 2 ** ((steps - 69) / 12);
}

// Turn the melody into a list of notes with start times and lengths, in eighths.
function readMelody() {
  const notes = [];
  MELODY.join(" ").split(" ").forEach((token, step) => {
    if (token === "-") {
      if (notes.length > 0) {
        notes[notes.length - 1].length += 1;
      }
    } else if (token !== ".") {
      notes.push({ note: token, start: step, length: 1 });
    } else {
      // A rest ends the note before it, so a "-" after a rest does nothing.
      notes.push({ note: null, start: step, length: 1 });
    }
  });
  return notes.filter((entry) => entry.note);
}

const melodyNotes = readMelody();
const LOOP_STEPS = MELODY.length * 8;

let music = null;
let musicTimer = null;
let nextLoopTime = 0;

function playTone(context, output, { type, frequency, start, length, volume }) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  // Start loud, then fade a little, then stop just before the next note.
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(volume * 0.5, start + length * 0.9);
  gain.gain.linearRampToValueAtTime(0, start + length);
  oscillator.connect(gain).connect(output);
  oscillator.start(start);
  oscillator.stop(start + length);
}

// A short hiss on the off-beats, like a tiny drum machine.
function playTick(context, output, start) {
  const length = 0.04;
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * length), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  }
  const noise = context.createBufferSource();
  const gain = context.createGain();
  noise.buffer = buffer;
  gain.gain.value = 0.05;
  noise.connect(gain).connect(output);
  noise.start(start);
}

function scheduleLoop(context, output, loopStart) {
  melodyNotes.forEach(({ note, start, length }) => {
    playTone(context, output, {
      type: "square",
      frequency: noteToFrequency(note),
      start: loopStart + start * BEAT,
      length: length * BEAT,
      volume: 0.07,
    });
  });

  for (let step = 0; step < LOOP_STEPS; step += 1) {
    const root = BASS[Math.floor(step / 8)];
    const frequency = noteToFrequency(root) * (step % 2 === 0 ? 1 : 2);
    const start = loopStart + step * BEAT;
    playTone(context, output, { type: "triangle", frequency, start, length: BEAT, volume: 0.22 });
    if (step % 2 === 1) {
      playTick(context, output, start);
    }
  }
}

function startMusic() {
  if (music) {
    return;
  }
  const context = new AudioContext();
  const output = context.createGain();
  output.gain.value = 0.8;
  output.connect(context.destination);
  music = { context, output };

  // Plan the next loop a little before the current one ends, so there is no gap.
  nextLoopTime = context.currentTime + 0.1;
  const planAhead = () => {
    while (nextLoopTime < context.currentTime + 1) {
      scheduleLoop(context, output, nextLoopTime);
      nextLoopTime += LOOP_STEPS * BEAT;
    }
  };
  planAhead();
  musicTimer = setInterval(planAhead, 250);
  showMusicButton();
}

function stopMusic() {
  if (!music) {
    return;
  }
  clearInterval(musicTimer);
  music.context.close();
  music = null;
  showMusicButton();
}

const musicButton = document.querySelector("#music-button");

function showMusicButton() {
  musicButton.textContent = music ? "Music: On" : "Music: Off";
  musicButton.setAttribute("aria-pressed", String(Boolean(music)));
}

function wantsMusic() {
  return localStorage.getItem(MUSIC_KEY) !== "off";
}

musicButton.addEventListener("click", () => {
  if (music) {
    stopMusic();
    localStorage.setItem(MUSIC_KEY, "off");
  } else {
    startMusic();
    localStorage.setItem(MUSIC_KEY, "on");
  }
});

// Browsers only allow sound after the player clicks or presses a key, so the
// music starts then, unless they turned it off last time.
function startOnFirstTouch(event) {
  if (event.target === musicButton) {
    return;
  }
  window.removeEventListener("pointerdown", startOnFirstTouch);
  window.removeEventListener("keydown", startOnFirstTouch);
  if (wantsMusic()) {
    startMusic();
  }
}

window.addEventListener("pointerdown", startOnFirstTouch);
window.addEventListener("keydown", startOnFirstTouch);

// Go quiet while the tab is hidden.
document.addEventListener("visibilitychange", () => {
  if (!music) {
    return;
  }
  if (document.hidden) {
    music.context.suspend();
  } else {
    music.context.resume();
  }
});
