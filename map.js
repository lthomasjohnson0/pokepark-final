// Unlocks the Sky Pavilion on the park map once the Prism has every piece.

const pavilionTile = document.querySelector("#pavilion-tile");
const pavilionNote = document.querySelector("#pavilion-note");

if (friends.length >= PRISM_PIECES) {
  // The tile has no link until now, so it cannot be opened while locked.
  pavilionTile.href = "pavilion.html";
  pavilionTile.classList.remove("locked");
  pavilionNote.textContent = "Unlocked! Someone is waiting for you...";
}
