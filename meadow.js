const statusMessage = document.querySelector("#status");
const pokemonList = document.querySelector("#pokemon-list");
const friendCount = document.querySelector("#friend-count");
const infoCard = document.querySelector("#pokemon-info");
const infoSprite = document.querySelector("#info-sprite");
const infoName = document.querySelector("#info-name");
const infoTypes = document.querySelector("#info-types");
const befriendButton = document.querySelector("#befriend-button");
const interactionStatus = document.querySelector("#interaction-status");
const friendsKey = "pokepark-friends";

let friends = new Set();
let selectedPokemon = null;
let currentCry = null;
let friendsLoaded = false;

function updateFriendCount() {
  friendCount.textContent = `Friends: ${friends.size}`;
}

function showPokemon(details) {
  selectedPokemon = details;
  infoSprite.src = getSprite(details);
  infoSprite.alt = `${details.name} sprite`;
  infoName.textContent = details.name;
  infoTypes.textContent = details.types.map((type) => type.type.name).join(" / ");
  infoCard.hidden = false;

  const alreadyFriends = friends.has(details.id);
  befriendButton.textContent = alreadyFriends ? "Already friends" : "Befriend";
  befriendButton.disabled = alreadyFriends;

  interactionStatus.textContent = `You met ${details.name}!`;
  if (currentCry) {
    currentCry.pause();
  }
  if (details.cries.latest) {
    currentCry = new Audio(details.cries.latest);
    currentCry.play().catch(() => {
      interactionStatus.textContent = `Could not play ${details.name}'s cry.`;
    });
  } else {
    interactionStatus.textContent = `${details.name}'s cry is unavailable.`;
  }
}

function befriendSelectedPokemon() {
  if (!selectedPokemon || friends.has(selectedPokemon.id)) {
    return;
  }

  const updatedFriends = new Set(friends);
  updatedFriends.add(selectedPokemon.id);
  try {
    localStorage.setItem(friendsKey, JSON.stringify([...updatedFriends]));
  } catch (error) {
    interactionStatus.textContent = `Could not save your friends: ${error.message}`;
    return;
  }

  friends = updatedFriends;
  updateFriendCount();
  befriendButton.textContent = "Already friends";
  befriendButton.disabled = true;
  interactionStatus.textContent = `${selectedPokemon.name} is now your friend!`;
}

function movePokemon() {
  pokemonList.querySelectorAll(".pokemon-character").forEach((character) => {
    character.style.left = `${8 + Math.random() * 84}%`;
    character.style.top = `${14 + Math.random() * 72}%`;
  });
}

befriendButton.addEventListener("click", befriendSelectedPokemon);

async function loadMeadowPokemon() {
  try {
    const savedFriends = localStorage.getItem(friendsKey);
    if (savedFriends) {
      const parsedFriends = JSON.parse(savedFriends);
      if (!Array.isArray(parsedFriends) || parsedFriends.some((id) => !Number.isInteger(id))) {
        throw new Error("The saved friends list has an invalid format.");
      }
      friends = new Set(parsedFriends.filter((id) => id !== PLAYER_ID));
    }
    updateFriendCount();
    friendsLoaded = true;

    const zonesResponse = await fetch("data/zones.json");
    if (!zonesResponse.ok) {
      throw new Error("Could not load the zone Pokémon list.");
    }

    const zones = await zonesResponse.json();
    const meadowIds = zones.meadow.filter((id) => id !== PLAYER_ID);
    const pokemon = await Promise.all(
      meadowIds.map(async (id) => {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
        if (!response.ok) {
          throw new Error(`Could not load Pokémon number ${id}.`);
        }
        return response.json();
      })
    );

    pokemon.forEach((details) => {
      const character = document.createElement("button");
      character.className = "pokemon-character";
      character.type = "button";
      character.setAttribute("aria-label", `Meet ${details.name}`);

      const sprite = document.createElement("img");
      sprite.src = getSprite(details);
      sprite.alt = `${details.name} sprite`;

      const name = document.createElement("span");
      name.textContent = details.name;

      character.append(sprite, name);
      character.addEventListener("click", () => showPokemon(details));
      pokemonList.append(character);
    });

    statusMessage.textContent = `${pokemon.length} Pokémon found in the Meadow Zone.`;
    movePokemon();
    setInterval(movePokemon, 3000);
  } catch (error) {
    statusMessage.textContent = `Unable to load the Meadow Zone: ${error.message}`;
    if (!friendsLoaded) {
      friendCount.textContent = "Friends: unavailable";
    }
  }
}

loadMeadowPokemon();
