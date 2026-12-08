const statusMessage = document.querySelector("#status");
const pokemonList = document.querySelector("#pokemon-list");

async function loadMeadowPokemon() {
  try {
    const zonesResponse = await fetch("data/zones.json");
    if (!zonesResponse.ok) {
      throw new Error("Could not load the zone Pokémon list.");
    }

    const zones = await zonesResponse.json();
    const meadowIds = zones.meadow;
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
      const card = document.createElement("article");
      card.className = "pokemon-card";

      const sprite = document.createElement("img");
      sprite.src = details.sprites.front_default;
      sprite.alt = details.sprites.front_default
        ? `${details.name} sprite`
        : `No sprite available for ${details.name}`;

      const name = document.createElement("h2");
      name.textContent = details.name;

      const types = document.createElement("p");
      types.textContent = details.types.map((type) => type.type.name).join(" / ");

      card.append(sprite, name, types);
      pokemonList.append(card);
    });

    statusMessage.textContent = `${pokemon.length} Pokémon found in the Meadow Zone.`;
  } catch (error) {
    statusMessage.textContent = `Unable to load Meadow Pokémon: ${error.message}`;
  }
}

loadMeadowPokemon();
