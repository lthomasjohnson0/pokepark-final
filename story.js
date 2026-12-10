// Tells the story after you press start, one part at a time.

const scene = document.querySelector("#scene");
const storyPlayer = document.querySelector("#story-player");
const nextButton = document.querySelector("#next-button");
const skipLink = document.querySelector("#skip-link");

// ---------- Pictures ----------

// These use the same pieces and settings as the zones in data/zones.json.
const DAY_SKY = ["#58b4f0", "#78c8f6", "#9cdafa", "#c4ecfd"];
const NIGHT_SKY = ["#141a3c", "#1e2854", "#2c3a70", "#40508c"];

const brightPavilion = {
  sky: DAY_SKY,
  horizon: 66,
  ground: "seaGround",
  scenery: [
    { piece: "cloud", x: 14, y: 26 },
    { piece: "cloud", x: 86, y: 20 },
    { piece: "rainbow", x: 50, y: 58 },
    { piece: "skyPavilion", x: 50, y: 60 },
    { piece: "skyPrism", x: 50, y: 24 },
  ],
};

const shatteredPrism = {
  sky: NIGHT_SKY,
  horizon: 66,
  ground: "seaGround",
  scenery: [{ piece: "skyPavilion", x: 50, y: 60 }],
  particles: { piece: "prismShard", count: 16, motion: "falling" },
};

const missingMew = {
  sky: NIGHT_SKY,
  horizon: 66,
  ground: "seaGround",
  scenery: [{ piece: "skyPavilion", x: 26, y: 60 }],
};

// ---------- The story ----------

// Each part has words and a picture. These settings are optional:
//   night: true     Makes the scenery dark.
//   player: true    Shows Pikachu in the scene.
//   pokemon: [...]  Sprites to add. "shadow" shows only a dark shape.
function getStory() {
  return [
    {
      text: "Welcome to PokéPark, a place where Pokémon from all over come to play together!",
      picture: zones.meadow,
      pokemon: [{ id: 1, x: 26, y: 62 }, { id: 427, x: 50, y: 54 }, { id: 399, x: 74, y: 64 }],
    },
    {
      text: "High above the park is the Sky Pavilion. The Sky Prism above it keeps the whole park safe.",
      picture: brightPavilion,
    },
    {
      text: `But one night, the Sky Prism shattered! Its ${piecesNeeded()} pieces fell all over the park.`,
      picture: shatteredPrism,
      night: true,
    },
    {
      text: "The zones closed, one by one. And Mew, who watches over the park, disappeared...",
      picture: missingMew,
      night: true,
      pokemon: [{ id: 151, x: 68, y: 44, shadow: true }],
    },
    {
      text: `Pikachu, the park needs you! Make ${PIECES_PER_ZONE} friends in a zone. Each will give you a Prism piece, and the next zone will open.`,
      picture: zones.meadow,
      player: true,
    },
    {
      text: `Collect all ${piecesNeeded()} pieces to open the Sky Pavilion. Then find Mew and restore the Sky Prism!`,
      picture: {
        ...zones.meadow,
        scenery: [...zones.meadow.scenery, { piece: "skyPrism", x: 50, y: 30 }],
      },
      player: true,
    },
  ];
}

let story = [];
let part = 0;

async function addStoryPokemon(item) {
  const partWhenAsked = part;
  const details = await fetchPokemon(item.id);
  // If the player already went to the next part, this Pokémon is too late.
  if (part !== partWhenAsked) {
    return;
  }

  const sprite = document.createElement("img");
  sprite.className = item.shadow ? "story-pokemon shadow" : "story-pokemon";
  sprite.alt = "";
  sprite.addEventListener("load", () => {
    sprite.style.setProperty("--sprite-width", sprite.naturalWidth);
  });
  sprite.src = getSprite(details);
  sprite.style.left = `${item.x}%`;
  sprite.style.top = `${item.y}%`;
  sprite.style.zIndex = Math.round((item.y / 100) * scene.clientHeight);
  scene.append(sprite);
}

function showPart() {
  const { text, picture, night, player, pokemon } = story[part];

  scene.replaceChildren();
  scene.classList.toggle("night", night === true);
  drawScenery(scene, picture);
  storyPlayer.hidden = !player;
  (pokemon || []).forEach((item) => {
    addStoryPokemon(item).catch((error) => console.error(error));
  });

  showMessage(text);
  if (part === story.length - 1) {
    nextButton.textContent = "Let's go!";
    skipLink.hidden = true;
  }
}

function goNext() {
  if (!isMessageFinished()) {
    // The first click finishes the words. The next one moves on.
    showMessage(story[part].text, false);
  } else if (part < story.length - 1) {
    part += 1;
    showPart();
  } else {
    location.href = "map.html";
  }
}

async function startStory() {
  try {
    await zonesReady;
    story = getStory();
    showPart();
    // You can click the button or anywhere on the picture.
    nextButton.addEventListener("click", goNext);
    document.querySelector(".scene-frame").addEventListener("click", goNext);
  } catch (error) {
    showMessage(`Unable to load the story: ${error.message}`);
  }
}

startStory();
