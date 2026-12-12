// The guide: a Pokémon in the corner of each zone who explains what to do.
// Each zone picks its guide in data/zones.json, like this:
//   "guide": { "id": 16, "hello": "Welcome!", "tip": "An extra tip, if needed." }

const GUIDES_SEEN_KEY = "pokepark-guides-seen";
// How long to wait after the zone loads before the guide speaks, in milliseconds.
const GUIDE_DELAY = 1200;

const zoneGuide = document.querySelector("#zone-guide");
const guideBubble = document.querySelector("#guide-bubble");
const guideButton = document.querySelector("#guide-button");
const guideNext = document.querySelector("#guide-next");

// The guide has a lower voice than the main message box.
const guideTextBox = makeTextBox(
  guideBubble,
  document.querySelector("#guide-typed"),
  document.querySelector("#guide-spoken"),
  560,
);

let guideLines = [];
let guideLine = 0;
// A function that makes the lines. startGuide() sets it.
let makeGuideLines = (allTips) => [];

// ---------- What the guide says ----------

function getGoalLine(zoneName) {
  const names = Object.keys(zones);
  const nextZone = names[names.indexOf(zoneName) + 1];
  const pieces = countPiecesIn(zoneName);
  const needed = PIECES_PER_ZONE - pieces;
  const friendsLeft = zones[zoneName].pokemon.length - countFriendsIn(zoneName);

  if (needed > 0) {
    const opens = nextZone
      ? `Get both and the ${getZoneTitle(nextZone)} will open!`
      : "Find every piece in the park and the Sky Pavilion will open!";
    if (pieces === 0) {
      return `The first ${PIECES_PER_ZONE} friends you make here each give you a Sky Prism piece. ${opens}`;
    }
    return `You have ${pieces} of ${PIECES_PER_ZONE} Prism pieces from here. Make ${needed} more `
      + `${needed === 1 ? "friend" : "friends"} to get the rest. ${opens}`;
  }
  if (friendsLeft > 0) {
    return `You found both Prism pieces here! ${friendsLeft} more Pokémon here still want to be friends. `
      + "Befriend everyone in the park to win a trophy!";
  }
  return "Everyone here is already your friend. Wow, you are amazing!";
}

// With allTips false, the guide only says hello and gives this zone's own tip.
// The rules are the same in every zone, so the player only hears them in the
// first zone they visit, or when they click the guide to ask.
function getGuideLines(zoneName, guideName, allTips) {
  const zone = zones[zoneName];
  const lines = [`Hi there, I'm ${guideName}! ${zone.guide.hello}`];
  if (!allTips) {
    if (zone.guide.tip) {
      lines.push(zone.guide.tip);
    }
    return lines;
  }
  lines.push(getGoalLine(zoneName));

  // Once everyone is a friend, the tips are not needed anymore.
  if (countFriendsIn(zoneName) < zone.pokemon.length) {
    lines.push("To make a friend, click a Pokémon to say hi, then press Befriend.");
    if (zone.guide.tip) {
      lines.push(zone.guide.tip);
    }
  }
  return lines;
}

// ---------- Opening and closing the bubble ----------

function showGuideLine() {
  guideTextBox.show(guideLines[guideLine]);
  const isLast = guideLine === guideLines.length - 1;
  guideNext.textContent = isLast ? "Got it!" : "Next";
}

function openGuide(allTips) {
  // Make the lines again each time, because the player may have made new friends.
  guideLines = makeGuideLines(allTips);
  guideLine = 0;
  guideBubble.hidden = false;
  guideButton.setAttribute("aria-expanded", "true");
  zoneGuide.classList.remove("has-news");
  showGuideLine();
}

function closeGuide() {
  const focusWasInside = guideBubble.contains(document.activeElement);
  guideBubble.hidden = true;
  guideButton.setAttribute("aria-expanded", "false");
  if (focusWasInside) {
    guideButton.focus();
  }
}

function clickGuideNext() {
  // The first click shows the rest of the words, like in the games.
  if (!guideTextBox.isFinished()) {
    guideTextBox.show(guideLines[guideLine], false);
    return;
  }
  guideLine += 1;
  if (guideLine < guideLines.length) {
    showGuideLine();
  } else {
    closeGuide();
  }
}

guideButton.addEventListener("click", () => {
  if (guideBubble.hidden) {
    openGuide(true);
  } else {
    closeGuide();
  }
});
guideNext.addEventListener("click", clickGuideNext);
document.querySelector("#close-guide").addEventListener("click", closeGuide);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !guideBubble.hidden) {
    closeGuide();
  }
});

// ---------- Which zones the guide already explained ----------

function loadGuidesSeen() {
  try {
    return JSON.parse(localStorage.getItem(GUIDES_SEEN_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function markGuideSeen(zoneName) {
  try {
    localStorage.setItem(GUIDES_SEEN_KEY, JSON.stringify([...loadGuidesSeen(), zoneName]));
  } catch (error) {
    console.error("Could not remember the guide:", error);
  }
}

// ---------- Starting ----------

// zone.js calls this once the zone has loaded.
async function startGuide(zoneName) {
  const guide = zones[zoneName].guide;
  if (!guide) {
    return;
  }
  try {
    const details = await fetchPokemon(guide.id);
    const guideName = getName(details);
    document.querySelector("#guide-name").textContent = guideName;
    document.querySelector("#guide-sprite").src = getSprite(details);
    makeGuideLines = (allTips) => getGuideLines(zoneName, guideName, allTips);
    zoneGuide.hidden = false;

    // The first visit to a zone, the guide says hello by itself. After that it
    // waits in the corner until the player clicks it for tips.
    const seen = loadGuidesSeen();
    if (seen.includes(zoneName)) {
      return;
    }
    // Only the very first guide explains all the rules.
    const firstGuide = seen.length === 0;
    zoneGuide.classList.add("has-news");
    markGuideSeen(zoneName);
    setTimeout(() => openGuide(firstGuide), GUIDE_DELAY);
  } catch (error) {
    // The zone still works without its guide.
    console.error("Could not load the zone guide:", error);
  }
}
