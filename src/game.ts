import { getPlayerIcon } from "./utils";

const CARD_RESET_DELAY = 1500;
let firstCard: HTMLElement | null = null;
let secondCard: HTMLElement | null = null;
let currentPlayer = "";
let blueScore = 0;
let orangeScore = 0;
let matchedPairs = 0;
let totalPairs = 0;
let onGameOver: (blue: number, orange: number) => void;
let currentTheme = "code";
let resetTimer: ReturnType<typeof setTimeout>;

/**
 * Initialises the game state and binds card click events.
 * @param fieldRef - Game board element.
 * @param player - Starting player.
 * @param onFinish - Callback invoked when the game ends.
 * @param theme - Selected game theme.
 */
export function bindCardFlip(
  fieldRef: HTMLElement,
  player: string,
  onFinish: (blue: number, orange: number) => void,
  theme: string
): void {
  currentTheme = theme;
  resetGame(fieldRef, player);
  onGameOver = onFinish;
  fieldRef.addEventListener("click", handleCardClick);
}

/**
 * Resets the game state for a new round.
 * @param fieldRef - Game board element.
 * @param player - Starting player.
 */
function resetGame(fieldRef: HTMLElement, player: string): void {
  currentPlayer = player;
  blueScore = 0;
  orangeScore = 0;
  matchedPairs = 0;
  totalPairs = fieldRef.querySelectorAll(".card").length / 2;
  resetSelection();
}

/**
 * Identifies and selects the clicked card.
 * @param event - Mouse click events.
 */
function handleCardClick(event: MouseEvent): void {
  const target = event.target as HTMLElement;
  const card = target.closest(".card") as HTMLElement | null;
  if (card) selectCard(card);
}

/**
 * Flips a valid card and checks the selected pair.
 * @param card - Selected card element.
 */
function selectCard(card: HTMLElement): void {
  if (secondCard || card.classList.contains("is-flipped")) return;
  card.classList.add("is-flipped");
  revealCardLabel(card);
  if (!firstCard) {
    firstCard = card;
    return;
  }
  secondCard = card;
  checkCards();
}

/**
 * Updates the accessible label of a revealed card.
 * @param card - Revealed card element.
 */
function revealCardLabel(card: HTMLElement): void {
  const name = card.dataset.value?.split("/").pop()?.replace(".svg", "");
  card.setAttribute("aria-label", name || "Revealed card");
}

/**
 * Checks whether the selected cards match and updates the game state.
 */
function checkCards(): void {
  if (!firstCard || !secondCard) return;
  if (firstCard.dataset.value === secondCard.dataset.value) {
    addPoint();
    matchedPairs++;
    resetSelection();
    if (matchedPairs === totalPairs) endGame();
    return;
  }
  resetTimer = setTimeout(resetCards, CARD_RESET_DELAY);
}

/**
 * Invokes the game over callback with the final scores.
 */
function endGame(): void {
  onGameOver(blueScore, orangeScore);
}

/**
 * Increases the current player's score and updates the score display.
 */
function addPoint(): void {
  currentPlayer === "blue" ? blueScore++ : orangeScore++;
  const scoreRef = document.getElementById(`${currentPlayer}-score`);
  if (scoreRef) {
    scoreRef.textContent = String(currentPlayer === "blue" ? blueScore : orangeScore);
  }
}

/**
 * Flips unmatched cards back, resets the selection and switches players.
 */
function resetCards(): void {
  firstCard?.classList.remove("is-flipped");
  secondCard?.classList.remove("is-flipped");
  firstCard?.setAttribute("aria-label", "Hidden card");
  secondCard?.setAttribute("aria-label", "Hidden card");
  resetSelection();
  switchPlayer();
}

/**
 * Clears the references to both selected cards.
 */
function resetSelection(): void {
  firstCard = null;
  secondCard = null;
}

/**
 * Cancels the pending card reset timer.
 */
export function clearGameTimer(): void {
  clearTimeout(resetTimer);
}

/**
 * Switches the current player and updates the player icon.
 */
function switchPlayer(): void {
  currentPlayer = currentPlayer === "blue" ? "orange" : "blue";
  const labelRef = document.querySelector(
    ".game-header__current-player img"
  ) as HTMLImageElement;
  if (!labelRef) return;
  labelRef.src = getPlayerIcon(currentPlayer, currentTheme);
}
