// Runs the Sky Pavilion: one of your friends is secretly Mew.

const MEW_ID = 151;

const pavilionMessage = document.querySelector("#pavilion-message");
const pavilionFriends = document.querySelector("#pavilion-friends");
const ending = document.querySelector("#ending");

let mewFound = false;

function addPavilionFriend(details, isMew, mew) {
  const button = document.createElement("button");
  button.className = "pavilion-friend";
  button.type = "button";

  const sprite = document.createElement("img");
  sprite.src = getSprite(details);
  sprite.alt = "";

  const name = document.createElement("span");
  name.className = "name-tag";
  name.textContent = getName(details);

  button.append(sprite, name);
  button.addEventListener("click", () => {
    if (mewFound) {
      return;
    }
    if (isMew) {
      revealMew(button, sprite, name, mew);
    } else {
      playCry(details);
      pavilionMessage.textContent = `That really is ${getName(details)}. Keep looking!`;
      // Fade it and turn it off, so you can see who you already checked.
      button.disabled = true;
    }
  });
  pavilionFriends.append(button);
}

function revealMew(button, sprite, name, mew) {
  mewFound = true;
  sprite.src = getSprite(mew);
  name.textContent = "Mew";
  button.classList.add("mew-found");
  pavilionMessage.textContent = "It was Mew all along!";
  playCry(mew);

  // Give the player a moment to see Mew before the ending.
  setTimeout(() => {
    document.querySelector("#ending-mew").src = getSprite(mew);
    document.querySelector("#ending-goal").textContent = hasTrophy()
      ? "You even befriended everyone in the park!"
      : `You have ${friends.length} of ${countEveryone()} friends. Befriend everyone to win a trophy!`;
    ending.showModal();
  }, 2000);
}

async function loadPavilion() {
  try {
    await zonesReady;
    // Someone could type this page's address before it is unlocked.
    if (!isPavilionOpen()) {
      pavilionMessage.textContent = `The Sky Pavilion is locked. Collect all ${piecesNeeded()} Prism pieces first!`;
      return;
    }

    const mew = await fetchPokemon(MEW_ID);
    const allDetails = await Promise.all(friends.map(fetchPokemon));
    const mewSpot = Math.floor(Math.random() * allDetails.length);

    allDetails.forEach((details, index) => {
      addPavilionFriend(details, index === mewSpot, mew);
    });
    pavilionMessage.textContent = "One of your friends is secretly Mew. Can you find it?";
  } catch (error) {
    pavilionMessage.textContent = `Unable to load the Sky Pavilion: ${error.message}`;
  }
}

loadPavilion();
