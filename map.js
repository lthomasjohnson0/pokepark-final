// Draws the park map, and shows which places are open.

const pavilionTile = document.querySelector("#pavilion-tile");
const pavilionNote = document.querySelector("#pavilion-note");
const pavilionPicture = document.querySelector("#pavilion-picture");
const mapSky = document.querySelector("#map-sky");

// ---------- The sky and the Sky Pavilion ----------

function drawSky() {
  addScenery(mapSky, null, { piece: "cloud", x: 12, y: 46 });
  addScenery(mapSky, null, { piece: "cloud", x: 86, y: 36 });
  addScenery(mapSky, null, { piece: "cloud", x: 80, y: 80 });
  addScenery(pavilionPicture, null, { piece: "skyPavilion", x: 50, y: 100 });
}

function showPavilion() {
  if (isPavilionOpen()) {
    // The tile has no link until now, so it cannot be opened while locked.
    pavilionTile.href = "pavilion.html";
    pavilionTile.classList.remove("locked");
    pavilionNote.textContent = "Unlocked! Someone is waiting for you...";
    addScenery(mapSky, null, { piece: "rainbow", x: 50, y: 82 });
  } else {
    pavilionNote.textContent = `Locked: collect ${piecesNeeded()} Prism pieces`;
  }
}

// ---------- The islands ----------

// The small line under the zone's name: its Prism pieces and friends.
function addZoneNote(tile, zoneName) {
  const note = document.createElement("span");
  note.className = "zone-note";

  if (!isZoneOpen(zoneName)) {
    note.textContent = "Locked";
  } else {
    for (let i = 1; i <= PIECES_PER_ZONE; i += 1) {
      const piece = document.createElement("img");
      piece.src = "images/prism.svg";
      const found = i <= countPiecesIn(zoneName);
      piece.alt = found ? "Prism piece found." : "Prism piece missing.";
      piece.className = found ? "" : "missing";
      note.append(piece);
    }
    note.append(`${countFriendsIn(zoneName)} / ${zones[zoneName].pokemon.length}`);
  }
  tile.querySelector(".zone-sign").append(note);
}

function showIsland(island) {
  const zoneName = island.dataset.zone;
  const tile = island.closest(".zone");
  drawIsland(island, zones[zoneName]);
  addZoneNote(tile, zoneName);
  if (!isZoneOpen(zoneName)) {
    // Without a link, it cannot be clicked.
    tile.removeAttribute("href");
    tile.classList.add("locked");
  }
}

// ---------- Mini-games ----------

// A sign for one mini-game: its bonus Pokémon, its name, and the best score.
async function addMiniGameSign(gameName) {
  const miniGame = MINI_GAMES[gameName];
  const won = friends.includes(miniGame.bonusId);

  const sign = document.createElement("a");
  sign.className = "mini-game-sign";
  sign.href = miniGame.page;

  const sprite = document.createElement("img");
  sprite.alt = "";
  // The bonus Pokémon is only a dark shape until you win it.
  sprite.classList.toggle("hidden-shape", !won);

  const title = document.createElement("span");
  title.className = "mini-game-title";
  title.textContent = miniGame.title;

  const best = document.createElement("span");
  best.textContent = `Best score: ${getBestScore(gameName)}`;

  const prize = document.createElement("span");
  prize.className = "mini-game-prize";
  prize.textContent = won ? `Friends with ${miniGame.bonusName}!` : `${miniGame.goalText} for a bonus friend`;

  sign.append(sprite, title, best, prize);
  document.querySelector("#mini-game-list").append(sign);

  const details = await fetchPokemon(miniGame.bonusId);
  sprite.src = getSprite(details);
}

function showMiniGames() {
  Object.keys(MINI_GAMES).forEach((gameName) => {
    addMiniGameSign(gameName).catch((error) => console.error("Could not show the mini-game:", error));
  });
}

async function drawMap() {
  setPicture(document.querySelector("#water"), "seaGround");
  drawSky();
  showMiniGames();

  try {
    await zonesReady;
    showPavilion();
    document.querySelectorAll(".island").forEach(showIsland);
  } catch (error) {
    document.querySelector("#map-help").textContent = `Unable to draw the map: ${error.message}`;
  }
}

drawMap();
