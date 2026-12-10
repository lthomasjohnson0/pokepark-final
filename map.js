// Draws the park map, and unlocks the Sky Pavilion once the Prism has every piece.

const pavilionTile = document.querySelector("#pavilion-tile");
const pavilionNote = document.querySelector("#pavilion-note");
const pavilionPicture = document.querySelector("#pavilion-picture");
const mapSky = document.querySelector("#map-sky");

// ---------- The sky and the Sky Pavilion ----------

addScenery(mapSky, null, { piece: "cloud", x: 12, y: 46 });
addScenery(mapSky, null, { piece: "cloud", x: 86, y: 36 });
addScenery(mapSky, null, { piece: "cloud", x: 80, y: 80 });

if (friends.length >= PRISM_PIECES) {
  // The tile has no link until now, so it cannot be opened while locked.
  pavilionTile.href = "pavilion.html";
  pavilionTile.classList.remove("locked");
  pavilionNote.textContent = "Unlocked! Someone is waiting for you...";
  addScenery(mapSky, null, { piece: "rainbow", x: 50, y: 82 });
}
addScenery(pavilionPicture, null, { piece: "skyPavilion", x: 50, y: 100 });

// ---------- The islands ----------

async function drawIslands() {
  setPicture(document.querySelector("#sea"), "seaGround");

  try {
    const response = await fetch("data/zones.json");
    if (!response.ok) {
      throw new Error("Could not load the zone list.");
    }
    const zones = await response.json();
    document.querySelectorAll(".island").forEach((island) => {
      drawIsland(island, zones[island.dataset.zone]);
    });
  } catch (error) {
    // The map still works without pictures. Each island is just a flat color.
    console.error("Could not draw the islands:", error);
  }
}

drawIslands();
