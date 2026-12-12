// Runs one zone page: the moving Pokémon, the info card, and the chase challenge.

const CHASE_HITS = 3;
const CHASE_SECONDS = 15;
// How long it waits between zips, in milliseconds. Bigger is easier.
const CHASE_ZIP_TIME = 1800;

const scene = document.querySelector("#scene");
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

// ---------- Moving around ----------

// How far up the scene the ground goes, in percent. Each zone sets its own.
let horizon = 25;

// Empty space to keep around every Pokémon, in pixels.
const GAP = 8;
// Where each Pokémon stands, and the box of ground that is saved for it.
let spots = new Map();
// How wide the scene was when everyone was last placed.
let placedWidth = 0;

// Picks a random spot for the Pokémon's feet, in pixels, where all of it can be seen.
function getRandomSpot(character) {
  const height = scene.clientHeight;
  const side = character.offsetWidth / 2 + GAP;
  // Its feet stay below the horizon, and its name stays below the message box.
  const messageBottom = message.offsetTop + message.offsetHeight - scene.offsetTop;
  const highest = Math.max(height * horizon / 100 + 40, messageBottom + character.offsetHeight + GAP);
  const lowest = height * 0.97;
  return {
    x: side + Math.random() * (scene.clientWidth - side * 2),
    y: highest + Math.random() * (lowest - highest),
  };
}

// The box that covers a Pokémon's whole walk, from one spot to another.
function getWalkBox(character, from, to) {
  const side = character.offsetWidth / 2 + GAP;
  return {
    left: Math.min(from.x, to.x) - side,
    right: Math.max(from.x, to.x) + side,
    top: Math.min(from.y, to.y) - character.offsetHeight - GAP / 2,
    bottom: Math.max(from.y, to.y) + GAP / 2,
  };
}

// True if the box does not touch a box saved for any other Pokémon.
function isClear(box, character, places) {
  for (const [other, place] of places) {
    const touching = box.left < place.box.right && box.right > place.box.left
      && box.top < place.box.bottom && box.bottom > place.box.top;
    if (other !== character && touching) {
      return false;
    }
  }
  return true;
}

function moveTo(character, spot) {
  character.style.left = `${(spot.x / scene.clientWidth) * 100}%`;
  character.style.top = `${(spot.y / scene.clientHeight) * 100}%`;
  // Lower on the screen means closer to you, so it goes in front of more scenery.
  character.style.zIndex = Math.round(spot.y);
}

// Gives everyone a starting spot. A small screen is a tight fit, so it tries
// many layouts and keeps the one where the fewest Pokémon are crowded.
function placeEveryone() {
  const characters = [...scene.querySelectorAll(".pokemon-character")];
  // The biggest ones go first, while there is still lots of room.
  characters.sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight);

  let fewestCrowded = Infinity;
  for (let layout = 0; layout < 500 && fewestCrowded > 0; layout += 1) {
    const places = new Map();
    let crowded = 0;
    for (const character of characters) {
      let spot;
      let box;
      let clear = false;
      for (let attempt = 0; attempt < 50 && !clear; attempt += 1) {
        spot = getRandomSpot(character);
        box = getWalkBox(character, spot, spot);
        clear = isClear(box, character, places);
      }
      if (!clear) {
        crowded += 1;
      }
      places.set(character, { spot: spot, box: box });
    }
    if (crowded < fewestCrowded) {
      fewestCrowded = crowded;
      spots = places;
    }
  }

  spots.forEach((place, character) => moveTo(character, place.spot));
  placedWidth = scene.clientWidth;
}

// Walks to a new spot, but only if nobody is in the way.
function wander(character) {
  const from = spots.get(character).spot;
  // It tries long walks first, then shorter and shorter ones.
  for (let distance = 1; distance > 0; distance -= 0.04) {
    const goal = getRandomSpot(character);
    const to = {
      x: from.x + (goal.x - from.x) * distance,
      y: from.y + (goal.y - from.y) * distance,
    };
    const box = getWalkBox(character, from, to);
    if (isClear(box, character, spots)) {
      spots.set(character, { spot: to, box: box });
      moveTo(character, to);
      return;
    }
  }
  // Every way was blocked, so it stays here until next time.
}

function moveEveryone() {
  // Nobody else wanders during a chase.
  if (chase) {
    return;
  }
  // If the window changed size, the old spots no longer fit.
  if (scene.clientWidth !== placedWidth) {
    placeEveryone();
    return;
  }
  // The last walks are over, so each Pokémon only needs the box it stands in.
  spots.forEach((place, character) => {
    place.box = getWalkBox(character, place.spot, place.spot);
  });
  scene.querySelectorAll(".pokemon-character").forEach(wander);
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

// ---------- Buttons to the zones before and after this one ----------

// A link with no address cannot be clicked, so that is how a closed place stays closed.
function setZoneLink(link, text, address, open) {
  link.hidden = false;
  if (open) {
    link.textContent = text;
    link.href = address;
  } else {
    link.textContent = `${text} (locked)`;
    link.removeAttribute("href");
  }
}

function showZoneLinks() {
  const names = Object.keys(zones);
  const place = names.indexOf(zoneName);
  const previous = names[place - 1];
  const next = names[place + 1];
  const nextLink = document.querySelector("#next-zone");

  // The first zone has nothing before it, so its back button stays hidden.
  if (previous) {
    const previousLink = document.querySelector("#previous-zone");
    setZoneLink(previousLink, `← ${getZoneTitle(previous)}`, `zone.html?zone=${previous}`, isZoneOpen(previous));
  }
  // After the last zone comes the Sky Pavilion.
  if (next) {
    setZoneLink(nextLink, `${getZoneTitle(next)} →`, `zone.html?zone=${next}`, isZoneOpen(next));
  } else {
    setZoneLink(nextLink, "Sky Pavilion →", "pavilion.html", isPavilionOpen());
  }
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
    showZoneLinks();
    if (hasTrophy()) {
      trophyPanel.showModal();
    }
  } else {
    showMessage(`Your browser could not save ${name}.`);
  }
  showCard(pokemon);
}

// ---------- Chase challenge: click it 3 times in 15 seconds ----------

// During a chase, the target can zip anywhere, even past the faded Pokémon.
function zip(character) {
  moveTo(character, getRandomSpot(character));
}

function startChase(pokemon) {
  chase = { pokemon: pokemon, hits: 0, secondsLeft: CHASE_SECONDS, lastHit: 0 };
  infoCard.hidden = true;
  scene.classList.add("chasing");
  pokemon.character.classList.add("chase-target");
  scene.scrollIntoView({ block: "center" });

  showChaseScore();
  zip(pokemon.character);
  chase.zipTimer = setInterval(() => zip(pokemon.character), CHASE_ZIP_TIME);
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
    zip(pokemon.character);
  }
}

function endChase(won) {
  const pokemon = chase.pokemon;
  clearInterval(chase.zipTimer);
  clearInterval(chase.countdown);
  chase = null;
  scene.classList.remove("chasing");
  pokemon.character.classList.remove("chase-target");
  // Go back to the spot that was saved for it.
  moveTo(pokemon.character, spots.get(pokemon.character).spot);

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
  // spriteReady finishes when the picture has loaded, because then we know its size.
  const spriteReady = new Promise((resolve) => {
    sprite.addEventListener("load", () => {
      sprite.style.setProperty("--sprite-width", sprite.naturalWidth);
      resolve();
    });
    sprite.addEventListener("error", resolve);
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
  scene.append(character);
  return spriteReady;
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
    showZoneLinks();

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
    // Wait for every picture and the fonts, so we know how much room each Pokémon needs.
    await Promise.all(allDetails.map((details, index) => {
      return addCharacter(details, entries[index].challenge === true);
    }));
    await document.fonts.ready;
    placeEveryone();
    scene.classList.add("ready");

    showMessage(`${entries.length} Pokémon are playing here!`);
    setInterval(moveEveryone, 3000);
    startGuide(zoneName);
  } catch (error) {
    showMessage(`Unable to load this zone: ${error.message}`);
  }
}

befriendButton.addEventListener("click", clickBefriend);
closeButton.addEventListener("click", () => {
  infoCard.hidden = true;
});

loadZone();
