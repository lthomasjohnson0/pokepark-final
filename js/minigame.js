// Code that both mini-game pages use: the header, best scores, and the results
// panel that hands out the bonus friend.
// Each page says which game it is on its body, like <body data-game="berries">.
// That name is a key in MINI_GAMES, in shared.js.

const GAME_NAME = document.body.dataset.game;
const game = MINI_GAMES[GAME_NAME];
const results = document.querySelector("#results");
const resultsBonusSprite = document.querySelector("#results-bonus-sprite");
const resultsBonusText = document.querySelector("#results-bonus-text");

function showGameHeader() {
  const goal = friends.includes(game.bonusId)
    ? `You and ${game.bonusName} are already friends. Go for a new best!`
    : `${game.goalText} to befriend ${game.bonusName}!`;
  document.querySelector("#game-goal").textContent = goal;
  document.querySelector("#game-best").textContent = `Best score: ${getBestScore(GAME_NAME)}`;
}

// Shows the bonus Pokémon in the results. It is only a dark shape until you win it.
async function showBonus(won) {
  const details = await fetchPokemon(game.bonusId);
  resultsBonusSprite.src = getSprite(details);
  resultsBonusSprite.classList.toggle("hidden-shape", !friends.includes(game.bonusId));
  if (won) {
    playCry(details);
  }
}

// Call this when a game ends. "title" is the big words at the top, like "Time's up!".
function showResults(title, score) {
  const newBest = saveBestScore(GAME_NAME, score);
  document.querySelector("#results-title").textContent = title;
  document.querySelector("#results-score").textContent = `Score: ${score}`;
  document.querySelector("#results-best").textContent = newBest
    ? "That's a new best score!"
    : `Best score: ${getBestScore(GAME_NAME)}`;

  let won = false;
  if (friends.includes(game.bonusId)) {
    resultsBonusText.textContent = `${game.bonusName} cheered you on the whole time!`;
  } else if (score >= game.goal) {
    won = addFriend(game.bonusId);
    resultsBonusText.textContent = won
      ? `${game.bonusName} was so impressed that it wants to be your friend!`
      : `Your browser could not save ${game.bonusName}.`;
  } else {
    resultsBonusText.textContent = `${game.goalText} to befriend this Pokémon!`;
  }

  results.showModal();
  showGameHeader();
  showBonus(won).catch((error) => console.error("Could not show the bonus Pokémon:", error));

  // That might have been the last friend needed for the trophy.
  if (won && hasTrophy()) {
    trophyPanel.showModal();
  }
}

// Each page sets this to its own function that starts a new round.
let playAgain = () => {};

document.querySelector("#play-again").addEventListener("click", () => {
  results.close();
  playAgain();
});

showGameHeader();
