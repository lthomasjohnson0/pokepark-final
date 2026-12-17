// Code that every page uses.

// The player is Pikachu (number 25), so Pikachu can never be befriended.
const PLAYER_ID = 25;
// The avatar uses the Pikachu that wears a cap. The cap is part of the animated
// sprite, so it bounces along with Pikachu.
const PLAYER_SPRITE_ID = 10148;
const FRIENDS_KEY = "pokepark-friends";
// The first 2 friends in each zone give you a Sky Prism piece, and open the next zone.
const PIECES_PER_ZONE = 2;

// ---------- Saved friends ----------

// The friends are saved as a list of Pokémon numbers, like [1, 12, 94].
function loadFriends() {
  try {
    const saved = JSON.parse(localStorage.getItem(FRIENDS_KEY)) || [];
    return saved.filter((id) => Number.isInteger(id) && id !== PLAYER_ID);
  } catch (error) {
    console.error("Could not read the saved friends:", error);
    return [];
  }
}

let friends = loadFriends();

// Returns true if the new friend was saved.
function addFriend(id) {
  const newFriends = [...friends, id];
  try {
    localStorage.setItem(FRIENDS_KEY, JSON.stringify(newFriends));
  } catch (error) {
    console.error("Could not save the new friend:", error);
    return false;
  }
  friends = newFriends;
  showPrismPieces();
  return true;
}

// ---------- Zones and Prism pieces ----------

// Everything in data/zones.json. It is null until the file loads.
let zones = null;

async function loadZones() {
  const response = await fetch("data/zones.json");
  if (!response.ok) {
    throw new Error("Could not load the zone list.");
  }
  zones = await response.json();
  showPrismPieces();
}

function countFriendsIn(zoneName) {
  return zones[zoneName].pokemon.filter((entry) => friends.includes(entry.id)).length;
}

// Friends after the second one in a zone do not give more pieces.
function countPiecesIn(zoneName) {
  return Math.min(countFriendsIn(zoneName), PIECES_PER_ZONE);
}

function countAllPieces() {
  let pieces = 0;
  Object.keys(zones).forEach((zoneName) => {
    pieces += countPiecesIn(zoneName);
  });
  return pieces;
}

function piecesNeeded() {
  return Object.keys(zones).length * PIECES_PER_ZONE;
}

// How many Pokémon there are to befriend in the whole park, counting the
// bonus friends from the mini-games.
function countEveryone() {
  let total = Object.keys(MINI_GAMES).length;
  Object.keys(zones).forEach((zoneName) => {
    total += zones[zoneName].pokemon.length;
  });
  return total;
}

function hasTrophy() {
  const everyZone = Object.keys(zones).every((zoneName) => countFriendsIn(zoneName) === zones[zoneName].pokemon.length);
  const everyBonus = Object.values(MINI_GAMES).every((game) => friends.includes(game.bonusId));
  return everyZone && everyBonus;
}

// ---------- Mini-games ----------

// Reach a mini-game's goal to befriend its bonus Pokémon, who lives in no zone.
const MINI_GAMES = {
  silhouette: {
    title: "Who's That Shadow?",
    page: "silhouette.html",
    bonusId: 132,
    bonusName: "Ditto",
    goal: 8,
    goalText: "Get 8 right",
  },
  berries: {
    title: "Berry Catch",
    page: "berries.html",
    bonusId: 213,
    bonusName: "Shuckle",
    goal: 25,
    goalText: "Score 25 points",
  },
};

const BEST_SCORES_KEY = "pokepark-best-scores";

// The best scores are saved like { "silhouette": 7, "berries": 31 }.
function loadBestScores() {
  try {
    return JSON.parse(localStorage.getItem(BEST_SCORES_KEY)) || {};
  } catch (error) {
    console.error("Could not read the best scores:", error);
    return {};
  }
}

function getBestScore(gameName) {
  return loadBestScores()[gameName] || 0;
}

// Returns true if this score beat the old best.
function saveBestScore(gameName, score) {
  if (score <= getBestScore(gameName)) {
    return false;
  }
  try {
    localStorage.setItem(BEST_SCORES_KEY, JSON.stringify({ ...loadBestScores(), [gameName]: score }));
  } catch (error) {
    console.error("Could not save the best score:", error);
  }
  return true;
}

// "meadow" becomes "Meadow Zone".
function getZoneTitle(zoneName) {
  return `${zoneName[0].toUpperCase()}${zoneName.slice(1)} Zone`;
}

// Zones open in the same order as the list in zones.json.
function isZoneOpen(zoneName) {
  const names = Object.keys(zones);
  const place = names.indexOf(zoneName);
  if (place === 0) {
    return true;
  }
  // A zone where you already have friends never locks again.
  return countPiecesIn(names[place - 1]) === PIECES_PER_ZONE || countFriendsIn(zoneName) > 0;
}

function isPavilionOpen() {
  return countAllPieces() === piecesNeeded();
}

// ---------- PokeAPI helpers ----------

async function fetchPokemon(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
  if (!response.ok) {
    throw new Error(`Could not load Pokémon number ${id}.`);
  }
  return response.json();
}

// Use the animated Black/White sprite, or the regular one if it is missing.
function getSprite(details) {
  const animated = details.sprites.versions["generation-v"]["black-white"].animated;
  return animated.front_default || details.sprites.front_default || "";
}

// PokeAPI names are lowercase, so make the first letter a capital.
function getName(details) {
  return details.name[0].toUpperCase() + details.name.slice(1);
}

// One player for every cry, so a new cry stops the last one.
const cryPlayer = new Audio();

function playCry(details) {
  cryPlayer.src = details.cries.latest;
  cryPlayer.play().catch((error) => console.warn("The cry did not play:", error));
}

// ---------- Top bar and Friend List ----------

// Every page gets the same bar and panel, so they are added here once.
document.body.insertAdjacentHTML("afterbegin", `
  <div class="top-bar">
    <a class="site-logo" href="index.html" aria-label="PokéPark start screen"><img src="images/logo.svg" alt=""> PokéPark</a>
    <p class="prism-count"><img src="images/prism.svg" alt=""> Prism pieces: <span id="prism-pieces"></span></p>
    <img id="trophy-badge" class="trophy-badge" src="images/trophy.svg" alt="Best Friend trophy" hidden>
    <button id="friends-button" class="menu-button" type="button">Friend List</button>
    <button id="reset-button" class="reset-button" type="button">Reset progress</button>
  </div>
  <dialog id="friends-panel" class="friends-panel" aria-labelledby="friends-title">
    <button id="close-friends" class="close-button" type="button" aria-label="Close Friend List">&times;</button>
    <h2 id="friends-title">Friend List</h2>
    <p id="friends-note" role="status"></p>
    <ul id="friends-grid" class="friends-grid"></ul>
  </dialog>
  <dialog id="trophy-panel" class="friends-panel" aria-labelledby="trophy-title">
    <img class="trophy-picture" src="images/trophy.svg" alt="">
    <h2 id="trophy-title">PokéPark Best Friend!</h2>
    <p>You befriended every single Pokémon in the park. They will never forget you!</p>
    <button id="close-trophy" class="menu-button" type="button">Hooray!</button>
  </dialog>
`);

function showPrismPieces() {
  document.querySelector("#prism-pieces").textContent = `${countAllPieces()} / ${piecesNeeded()}`;
  document.querySelector("#trophy-badge").hidden = !hasTrophy();
}

// The browser's Back button can show an old copy of a page, so load it fresh.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    location.reload();
  }
});

const friendsPanel = document.querySelector("#friends-panel");
const friendsNote = document.querySelector("#friends-note");
const friendsGrid = document.querySelector("#friends-grid");

function makeFriendItem(details) {
  const item = document.createElement("li");

  const sprite = document.createElement("img");
  sprite.src = getSprite(details);
  sprite.alt = "";

  const name = document.createElement("span");
  name.className = "name-tag";
  name.textContent = getName(details);

  item.append(sprite, name);
  return item;
}

async function openFriendList() {
  friendsGrid.replaceChildren();
  friendsPanel.showModal();

  if (friends.length === 0) {
    friendsNote.textContent = "No friends yet. Go meet some Pokémon!";
    return;
  }

  friendsNote.textContent = "Calling your friends...";
  try {
    const allDetails = await Promise.all(friends.map(fetchPokemon));
    friendsGrid.replaceChildren(...allDetails.map(makeFriendItem));
    await zonesReady;
    friendsNote.textContent = hasTrophy()
      ? `Friends: ${friends.length} / ${countEveryone()}. You befriended everyone!`
      : `Friends: ${friends.length} / ${countEveryone()}. Befriend everyone to win a trophy!`;
  } catch (error) {
    friendsNote.textContent = `Unable to show your friends: ${error.message}`;
  }
}

document.querySelector("#friends-button").addEventListener("click", openFriendList);
document.querySelector("#close-friends").addEventListener("click", () => friendsPanel.close());

// ---------- Trophy for befriending everyone ----------

const trophyPanel = document.querySelector("#trophy-panel");
document.querySelector("#close-trophy").addEventListener("click", () => trophyPanel.close());

// ---------- Reset progress ----------

function resetProgress() {
  if (confirm("Say goodbye to all your friends and start over?")) {
    localStorage.removeItem(FRIENDS_KEY);
    // Starting over means the zone guides explain everything again.
    localStorage.removeItem("pokepark-guides-seen");
    localStorage.removeItem(BEST_SCORES_KEY);
    location.href = "map.html";
  }
}

document.querySelector("#reset-button").addEventListener("click", resetProgress);

// ---------- Player avatar ----------

async function loadPlayer() {
  try {
    const pikachu = await fetchPokemon(PLAYER_SPRITE_ID);
    document.querySelectorAll(".player").forEach((player) => {
      const sprite = player.querySelector(".player-sprite");
      // The avatar stays hidden until the sprite loads, so its box is never empty.
      sprite.addEventListener("load", () => player.classList.add("player-ready"));
      sprite.src = getSprite(pikachu);
    });
  } catch (error) {
    console.error("Could not load the player avatar:", error);
  }
}

loadPlayer();

// Other files wait for this with "await zonesReady" before they use the zones.
const zonesReady = loadZones();
zonesReady.catch((error) => console.error(error));
