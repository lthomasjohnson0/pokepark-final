// Runs one zone page: the moving Pokémon, the info card, and the chase challenge.

const CHASE_HITS = 3;
const CHASE_SECONDS = 15;
// How long it waits between zips, in milliseconds. Bigger is easier.
const CHASE_ZIP_TIME = 1800;

const scene = document.querySelector("#scene");
const message = document.querySelector("#message");
const typedMessage = document.querySelector("#typed-message");
const spokenMessage = document.querySelector("#spoken-message");
const infoCard = document.querySelector("#info-card");
const infoSprite = document.querySelector("#info-sprite");
const infoName = document.querySelector("#info-name");
const infoTypes = document.querySelector("#info-types");
const befriendButton = document.querySelector("#befriend-button");
const closeButton = document.querySelector("#close-card");

// The link says which zone this is, like zone.html?zone=meadow
const zoneName = new URLSearchParams(location.search).get("zone") || "meadow";

// The Pokémon on the card: { details, challenge, character }
let selected = null;
// The chase happening right now, or null if there is none.
let chase = null;

// ---------- Dialogue box ----------

// How long each letter takes, in milliseconds.
const LETTER_TIME = 30;
let typingTimer = null;

// Types the text one letter at a time. Pass false to show it all at once.
function showMessage(text, typeItOut = true) {
  // Stop typing the last message, if it was not finished.
  clearInterval(typingTimer);
  message.classList.remove("finished");
  spokenMessage.textContent = text;

  let lettersShown = typeItOut ? 0 : text.length;
  function showLetters() {
    typedMessage.textContent = text.slice(0, lettersShown);
    if (lettersShown >= text.length) {
      clearInterval(typingTimer);
      // This class turns on the blinking arrow.
      message.classList.add("finished");
    }
    lettersShown += 1;
  }

  typingTimer = setInterval(showLetters, LETTER_TIME);
  showLetters();
}

// ---------- Moving around ----------

// How far up the scene the ground goes, in percent. Each zone sets its own.
let horizon = 25;

function moveToRandomSpot(character) {
  // y is where the Pokémon's feet are. It stays on the ground, below the horizon.
  const highest = horizon + 12;
  const y = highest + Math.random() * (97 - highest);
  character.style.left = `${8 + Math.random() * 84}%`;
  character.style.top = `${y}%`;
  // Lower on the screen means closer to you, so it goes in front of more scenery.
  character.style.zIndex = Math.round((y / 100) * scene.clientHeight);
}

function moveEveryone() {
  // Nobody else wanders during a chase.
  if (!chase) {
    scene.querySelectorAll(".pokemon-character").forEach(moveToRandomSpot);
  }
}

// ---------- Haunted Zone flashlight ----------

function moveFlashlight(event) {
  document.body.style.setProperty("--light-x", `${event.clientX}px`);
  document.body.style.setProperty("--light-y", `${event.clientY}px`);
}

// "pointer" events work for both a mouse and a finger.
document.addEventListener("pointermove", moveFlashlight);
document.addEventListener("pointerdown", moveFlashlight);

// ---------- Info card ----------

function showCard(pokemon) {
  selected = pokemon;
  infoSprite.src = getSprite(pokemon.details);
  infoName.textContent = getName(pokemon.details);
  infoTypes.textContent = pokemon.details.types.map((slot) => slot.type.name).join(" / ");

  const alreadyFriends = friends.includes(pokemon.details.id);
  befriendButton.disabled = alreadyFriends;
  if (alreadyFriends) {
    befriendButton.textContent = "Already friends";
  } else if (pokemon.challenge) {
    befriendButton.textContent = "Start chase!";
  } else {
    befriendButton.textContent = "Befriend";
  }
  infoCard.hidden = false;
}

function clickPokemon(pokemon) {
  if (chase) {
    hitChase(pokemon);
    return;
  }
  playCry(pokemon.details);
  showMessage(`You met ${getName(pokemon.details)}!`);
  showCard(pokemon);
}

function clickBefriend() {
  if (selected.challenge) {
    startChase(selected);
  } else {
    befriend(selected);
  }
}

function showProgress() {
  document.querySelector("#zone-progress").textContent =
    `Prism pieces here: ${countPiecesIn(zoneName)} / ${PIECES_PER_ZONE}. `
    + `Friends here: ${countFriendsIn(zoneName)} / ${zones[zoneName].pokemon.length}.`;
}

// What to add to the "is now your friend!" message.
function getReward(piecesBefore) {
  if (countPiecesIn(zoneName) === piecesBefore) {
    return "";
  }
  if (isPavilionOpen()) {
    return " That was the last Prism piece! The Sky Pavilion is open!";
  }
  const names = Object.keys(zones);
  const nextZone = names[names.indexOf(zoneName) + 1];
  if (countPiecesIn(zoneName) === PIECES_PER_ZONE && nextZone) {
    return ` You got a Prism piece! The ${getZoneTitle(nextZone)} is open!`;
  }
  return " You got a Prism piece!";
}

function befriend(pokemon) {
  const name = getName(pokemon.details);
  const piecesBefore = countPiecesIn(zoneName);
  if (addFriend(pokemon.details.id)) {
    showMessage(`${name} is now your friend!${getReward(piecesBefore)}`);
    showProgress();
  } else {
    showMessage(`Your browser could not save ${name}.`);
  }
  showCard(pokemon);
}

// ---------- Chase challenge: click it 3 times in 15 seconds ----------

function startChase(pokemon) {
  chase = { pokemon: pokemon, hits: 0, secondsLeft: CHASE_SECONDS, lastHit: 0 };
  infoCard.hidden = true;
  scene.classList.add("chasing");
  pokemon.character.classList.add("chase-target");
  scene.scrollIntoView({ block: "center" });

  showChaseScore();
  moveToRandomSpot(pokemon.character);
  chase.zipTimer = setInterval(() => moveToRandomSpot(pokemon.character), CHASE_ZIP_TIME);
  chase.countdown = setInterval(tickChase, 1000);
}

function showChaseScore() {
  const name = getName(chase.pokemon.details);
  // The timer changes every second, so there is no time to type it out.
  showMessage(`Chase ${name}! ${chase.hits} / ${CHASE_HITS} clicks, ${chase.secondsLeft}s left`, false);
}

function tickChase() {
  chase.secondsLeft -= 1;
  if (chase.secondsLeft === 0) {
    endChase(false);
  } else {
    showChaseScore();
  }
}

function hitChase(pokemon) {
  // Ignore other Pokémon, and ignore a fast double click on the same spot.
  if (pokemon !== chase.pokemon || Date.now() - chase.lastHit < 400) {
    return;
  }
  chase.lastHit = Date.now();
  chase.hits += 1;
  if (chase.hits === CHASE_HITS) {
    endChase(true);
  } else {
    showChaseScore();
    moveToRandomSpot(pokemon.character);
  }
}

function endChase(won) {
  const pokemon = chase.pokemon;
  clearInterval(chase.zipTimer);
  clearInterval(chase.countdown);
  chase = null;
  scene.classList.remove("chasing");
  pokemon.character.classList.remove("chase-target");

  if (won) {
    playCry(pokemon.details);
    befriend(pokemon);
  } else {
    showMessage(`${getName(pokemon.details)} got away! Try again.`);
    showCard(pokemon);
  }
}

// ---------- Loading the zone ----------

function addCharacter(details, challenge) {
  const character = document.createElement("button");
  character.className = "pokemon-character";
  character.type = "button";

  const sprite = document.createElement("img");
  // Show the sprite at double size, so its pixels stay chunky like the scenery.
  sprite.addEventListener("load", () => {
    sprite.style.setProperty("--sprite-width", sprite.naturalWidth);
  });
  sprite.src = getSprite(details);
  sprite.alt = "";

  const name = document.createElement("span");
  name.className = "name-tag";
  name.textContent = getName(details);

  character.append(name, sprite);

  if (challenge) {
    const star = document.createElement("span");
    star.className = "challenge-star";
    star.textContent = "★";
    star.setAttribute("role", "img");
    star.setAttribute("aria-label", "Chase challenge");
    character.append(star);
  }

  const pokemon = { details: details, challenge: challenge, character: character };
  character.addEventListener("click", () => clickPokemon(pokemon));
  moveToRandomSpot(character);
  scene.append(character);
}

async function loadZone() {
  try {
    await zonesReady;
    if (!Object.hasOwn(zones, zoneName)) {
      throw new Error("That zone does not exist.");
    }

    // This class gives the page its zone color, scenery, or darkness.
    document.body.classList.add(`zone-${zoneName}`);

    const title = getZoneTitle(zoneName);
    document.querySelector("#zone-title").textContent = title;
    document.title = `${title} | PokéPark Adventure`;
    showProgress();

    const zone = zones[zoneName];
    horizon = zone.horizon;
    drawScenery(scene, zone);

    // Someone could type this page's address before the zone is open.
    if (!isZoneOpen(zoneName)) {
      showMessage(`This zone is still closed. Make ${PIECES_PER_ZONE} friends in the zone before it first!`);
      return;
    }

    const entries = zone.pokemon.filter((entry) => entry.id !== PLAYER_ID);
    const allDetails = await Promise.all(entries.map((entry) => fetchPokemon(entry.id)));
    allDetails.forEach((details, index) => {
      addCharacter(details, entries[index].challenge === true);
    });

    showMessage(`${entries.length} Pokémon are playing here!`);
    setInterval(moveEveryone, 3000);
  } catch (error) {
    showMessage(`Unable to load this zone: ${error.message}`);
  }
}

befriendButton.addEventListener("click", clickBefriend);
closeButton.addEventListener("click", () => {
  infoCard.hidden = true;
});

loadZone();
