// Who's That Shadow?: name the park Pokémon from their dark shapes.

const ROUNDS = 10;
const CHOICES = 4;
// How long the answer stays on screen before the next shadow, in milliseconds.
const ANSWER_TIME = 1800;

const shadowSprite = document.querySelector("#shadow-sprite");
const shadowScore = document.querySelector("#shadow-score");
const shadowChoices = document.querySelector("#shadow-choices");
const startGameButton = document.querySelector("#start-game");

let round = 0;
let score = 0;
// Pokémon that were already the answer this game, so none comes up twice.
let usedAnswers = new Set();

// Every Pokémon from every zone.
function getParkPokemon() {
  const everyone = [];
  Object.values(zones).forEach((zone) => {
    zone.pokemon.forEach((entry) => everyone.push(entry.id));
  });
  return everyone;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// The answer comes first in the list. The choice buttons are shuffled later.
function pickRound() {
  const park = getParkPokemon();
  const answer = shuffle(park.filter((id) => !usedAnswers.has(id)))[0];
  const others = shuffle(park.filter((id) => id !== answer)).slice(0, CHOICES - 1);
  usedAnswers.add(answer);
  return [answer, ...others];
}

function showScore() {
  shadowScore.textContent = `Shadow ${round} / ${ROUNDS}. Score: ${score}`;
}

// Waits for the picture to load, so the shadow and the names show up together.
function loadPicture(img, src) {
  return new Promise((resolve) => {
    img.addEventListener("load", resolve, { once: true });
    img.addEventListener("error", resolve, { once: true });
    img.src = src;
  });
}

function makeChoiceButton(details, answer) {
  const button = document.createElement("button");
  button.className = "menu-button";
  button.type = "button";
  button.textContent = getName(details);
  button.addEventListener("click", () => choose(button, details, answer));
  return button;
}

async function nextRound() {
  round += 1;
  if (round > ROUNDS) {
    showResults(score >= game.goal ? "Amazing!" : "All done!", score);
    return;
  }
  showScore();
  shadowChoices.replaceChildren();
  showMessage("Who's that shadow?");

  try {
    const allDetails = await Promise.all(pickRound().map(fetchPokemon));
    const answer = allDetails[0];
    shadowSprite.classList.add("hidden-shape");
    await loadPicture(shadowSprite, getSprite(answer));
    shadowSprite.hidden = false;
    shadowChoices.replaceChildren(...shuffle(allDetails).map((details) => makeChoiceButton(details, answer)));
    shadowChoices.firstElementChild.focus();
  } catch (error) {
    showMessage(`Unable to load the next shadow: ${error.message}`);
    startGameButton.textContent = "Try again";
    startGameButton.hidden = false;
  }
}

function choose(button, picked, answer) {
  // Only the first click counts.
  shadowChoices.querySelectorAll("button").forEach((choice) => {
    choice.disabled = true;
    if (choice.textContent === getName(answer)) {
      choice.classList.add("right-answer");
    }
  });
  shadowSprite.classList.remove("hidden-shape");
  playCry(answer);

  if (picked.id === answer.id) {
    score += 1;
    showMessage(`That's right! It's ${getName(answer)}!`);
  } else {
    button.classList.add("wrong-answer");
    showMessage(`Oops! That was ${getName(answer)}.`);
  }
  showScore();
  setTimeout(nextRound, ANSWER_TIME);
}

async function startGame() {
  startGameButton.hidden = true;
  shadowChoices.hidden = false;
  round = 0;
  score = 0;
  usedAnswers = new Set();
  await zonesReady;
  nextRound();
}

startGameButton.addEventListener("click", startGame);
playAgain = startGame;
