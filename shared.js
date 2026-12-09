// Code that every page uses.

// The player is Pikachu (number 25), so Pikachu can never be befriended.
const PLAYER_ID = 25;
const FRIENDS_KEY = "pokepark-friends";
// Every friend is worth one Sky Prism piece.
const PRISM_PIECES = 14;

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
    <p class="prism-count"><img src="images/prism.svg" alt=""> Prism pieces: <span id="prism-pieces"></span></p>
    <button id="friends-button" class="glossy-button" type="button">Friend List</button>
    <button id="reset-button" class="reset-button" type="button">Reset progress</button>
  </div>
  <dialog id="friends-panel" class="friends-panel" aria-labelledby="friends-title">
    <button id="close-friends" class="close-button" type="button" aria-label="Close Friend List">&times;</button>
    <h2 id="friends-title">Friend List</h2>
    <p id="friends-note" role="status"></p>
    <ul id="friends-grid" class="friends-grid"></ul>
  </dialog>
`);

function showPrismPieces() {
  // Friends after the 14th still count as friends, but the Prism is already full.
  const pieces = Math.min(friends.length, PRISM_PIECES);
  document.querySelector("#prism-pieces").textContent = `${pieces} / ${PRISM_PIECES}`;
}

showPrismPieces();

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
    friendsNote.textContent = `Friends: ${friends.length}`;
  } catch (error) {
    friendsNote.textContent = `Unable to show your friends: ${error.message}`;
  }
}

document.querySelector("#friends-button").addEventListener("click", openFriendList);
document.querySelector("#close-friends").addEventListener("click", () => friendsPanel.close());

// ---------- Reset progress ----------

function resetProgress() {
  if (confirm("Say goodbye to all your friends and start over?")) {
    localStorage.removeItem(FRIENDS_KEY);
    location.href = "map.html";
  }
}

document.querySelector("#reset-button").addEventListener("click", resetProgress);

// ---------- Player avatar ----------

async function loadPlayer() {
  const player = document.querySelector(".player");
  const sprite = player.querySelector(".player-sprite");

  try {
    const pikachu = await fetchPokemon(PLAYER_ID);
    // The avatar stays hidden until the sprite loads, so the hat never floats alone.
    sprite.addEventListener("load", () => player.classList.add("player-ready"));
    sprite.src = getSprite(pikachu);
  } catch (error) {
    console.error("Could not load the player avatar:", error);
  }
}

loadPlayer();
