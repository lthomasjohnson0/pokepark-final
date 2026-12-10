// The dialogue box that types out messages. The zones and the story both use it.

const message = document.querySelector("#message");
const typedMessage = document.querySelector("#typed-message");
const spokenMessage = document.querySelector("#spoken-message");

// How long each letter takes, in milliseconds.
const LETTER_TIME = 30;
let typingTimer = null;

// Types the text one letter at a time. Pass false to show it all at once.
function showMessage(text, typeItOut = true) {
  // Stop typing the last message, if it was not finished.
  clearInterval(typingTimer);
  message.classList.remove("finished");
  spokenMessage.textContent = text;

  let lettersShown = typeItOut ? 0 : text.length;
  function showLetters() {
    typedMessage.textContent = text.slice(0, lettersShown);
    if (lettersShown >= text.length) {
      clearInterval(typingTimer);
      // This class turns on the blinking arrow.
      message.classList.add("finished");
    }
    lettersShown += 1;
  }

  typingTimer = setInterval(showLetters, LETTER_TIME);
  showLetters();
}

function isMessageFinished() {
  return message.classList.contains("finished");
}
