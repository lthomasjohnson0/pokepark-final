// Code that every page uses.

// The player is Pikachu (number 25), so Pikachu can never be befriended.
const PLAYER_ID = 25;
const FRIENDS_KEY = "pokepark-friends";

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
