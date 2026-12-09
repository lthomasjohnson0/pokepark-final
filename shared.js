// Code that every page uses.

// The player is Pikachu (number 25), so Pikachu can never be befriended.
const PLAYER_ID = 25;

// Use the animated Black/White sprite, or the regular one if it is missing.
function getSprite(details) {
  const animated = details.sprites.versions["generation-v"]["black-white"].animated;
  return animated.front_default || details.sprites.front_default || "";
}

// Put the Pikachu sprite into the avatar on this page.
async function loadPlayer() {
  const player = document.querySelector(".player");
  const sprite = player.querySelector(".player-sprite");

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${PLAYER_ID}/`);
    if (!response.ok) {
      throw new Error("PokeAPI did not return Pikachu.");
    }
    // The avatar stays hidden until the sprite loads, so the hat never floats alone.
    sprite.addEventListener("load", () => player.classList.add("player-ready"));
    sprite.src = getSprite(await response.json());
  } catch (error) {
    console.error("Could not load the player avatar:", error);
  }
}

loadPlayer();
